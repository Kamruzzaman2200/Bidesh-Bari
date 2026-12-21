import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { useConsultancy } from "../hooks/useConsultancy";
import JobCircularCard from "./JobCircularCard";
import JobCircularModal from "./JobCircularModal";

const AUTO_SLIDE_INTERVAL_MS = 3800;
const SLIDE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const getBreakpointCols = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

export default function JobCircularsCarousel({ showFeaturedOnly = true }) {
  const { jobCirculars, siteSections } = useConsultancy();
  const shouldReduceMotion = useReducedMotion();
  const sectionCopy = siteSections?.jobCirculars || {};

  const [cols, setCols] = useState(getBreakpointCols);
  const [companyFilter, setCompanyFilter] = useState("All");
  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [manualNonce, setManualNonce] = useState(0);
  const [selectedCircular, setSelectedCircular] = useState(null);

  useEffect(() => {
    const handleResize = () => setCols(getBreakpointCols());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const activePool = useMemo(() => {
    const base = jobCirculars.filter((c) => c.status === "Active");
    const scoped = showFeaturedOnly ? base.filter((c) => c.featuredOnHome !== false) : base;
    return scoped.length > 0 ? scoped : base;
  }, [jobCirculars, showFeaturedOnly]);

  const companies = useMemo(() => {
    const unique = Array.from(new Set(activePool.map((c) => c.company).filter(Boolean)));
    return ["All", ...unique];
  }, [activePool]);

  const filteredCirculars = useMemo(() => {
    if (companyFilter === "All") return activePool;
    return activePool.filter((c) => c.company === companyFilter);
  }, [activePool, companyFilter]);

  const totalCount = filteredCirculars.length;
  const canSlide = totalCount > cols;

  // Append leading cols clones for seamless infinite forward scrolling (zero backward rewind)
  const trackItems = useMemo(() => {
    if (!canSlide) return filteredCirculars;
    return [...filteredCirculars, ...filteredCirculars.slice(0, cols)];
  }, [filteredCirculars, canSlide, cols]);

  // Permanent smooth auto-slide timer; manualNonce restarts countdown cleanly after clicks
  useEffect(() => {
    if (!canSlide || totalCount <= 1) return undefined;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setIsTransitioning(true);
      setTrackIndex((prev) => (prev >= totalCount ? 1 : prev + 1));
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [canSlide, totalCount, manualNonce]);

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (trackIndex >= totalCount && totalCount > 0) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex % totalCount);
    }
  };

  const goNext = () => {
    if (!canSlide) return;
    setManualNonce((n) => n + 1);
    if (trackIndex >= totalCount) {
      setIsTransitioning(false);
      setTrackIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setTrackIndex(1);
        });
      });
    } else {
      setIsTransitioning(true);
      setTrackIndex((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    if (!canSlide) return;
    setManualNonce((n) => n + 1);
    if (trackIndex <= 0) {
      setIsTransitioning(false);
      setTrackIndex(totalCount);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setTrackIndex(totalCount - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setTrackIndex((prev) => prev - 1);
    }
  };

  const goToIndex = (targetIdx) => {
    if (!canSlide) return;
    setManualNonce((n) => n + 1);
    setIsTransitioning(true);
    setTrackIndex(targetIdx);
  };

  if (activePool.length === 0) return null;

  const activeLogicalIndex = totalCount > 0 ? trackIndex % totalCount : 0;
  const translatePct = canSlide ? (trackIndex * 100) / cols : 0;

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-[#F4F7FC] to-white border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1E40AF] text-xs font-extrabold uppercase tracking-wider">
              <Flame size={14} className="text-amber-500" />
              {sectionCopy.badge || "Live Overseas Recruitment Circulars"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071F59] tracking-tight mt-3">
              {sectionCopy.heading || "Latest Verified Job Circulars & Delegate Interviews"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              {sectionCopy.subtitle ||
                "Inspect official employer circulars with transparent QAR salary packages, overtime benefits, and confirmed Dhaka delegate interview dates."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {canSlide ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous job circular"
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#071F59] hover:text-white hover:border-[#071F59] text-[#071F59] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next job circular"
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#071F59] hover:text-white hover:border-[#071F59] text-[#071F59] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            ) : null}
            <Link
              to="/work-abroad/circulars"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#071F59] hover:bg-[#0E2E7A] text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              All Circulars ({activePool.length}) <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Employer / Company Filter Pills */}
        {companies.length > 2 ? (
          <div className="flex flex-wrap items-center gap-2 mb-7">
            {companies.map((company) => {
              const active = companyFilter === company;
              return (
                <button
                  key={company}
                  type="button"
                  onClick={() => {
                    setIsTransitioning(false);
                    setCompanyFilter(company);
                    setTrackIndex(0);
                    setManualNonce((n) => n + 1);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1E40AF] text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#1E40AF] hover:text-[#1E40AF]"
                  }`}
                >
                  {company}
                </button>
              );
            })}
            <span className="ml-auto text-xs font-semibold text-slate-500">
              Showing {activeLogicalIndex + 1} of {totalCount}
            </span>
          </div>
        ) : null}

        {/* Full-Width Balanced Seamless Carousel Track (Zero Left Void) */}
        <div className="overflow-hidden -mx-3 py-2">
          <div
            onTransitionEnd={handleTransitionEnd}
            className="flex will-change-transform"
            style={{
              transform: `translate3d(-${translatePct}%, 0, 0)`,
              transitionProperty: isTransitioning ? "transform" : "none",
              transitionDuration: isTransitioning ? (shouldReduceMotion ? "180ms" : "650ms") : "0ms",
              transitionTimingFunction: SLIDE_EASING,
            }}
          >
            {trackItems.map((circular, idx) => (
              <div
                key={`${circular.id}-${idx}`}
                style={{ flex: `0 0 ${100 / cols}%` }}
                className="px-3 shrink-0"
              >
                <JobCircularCard circular={circular} onSelect={setSelectedCircular} />
              </div>
            ))}
          </div>
        </div>

        {/* Clean Pagination Dots */}
        {canSlide ? (
          <div className="mt-7 flex items-center justify-center gap-1.5 flex-wrap">
            {filteredCirculars.map((c, idx) => {
              const isActive = idx === activeLogicalIndex;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Jump to circular ${idx + 1}: ${c.title}`}
                  onClick={() => goToIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? "w-7 bg-[#071F59]" : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>
        ) : null}
      </div>

      <JobCircularModal circular={selectedCircular} onClose={() => setSelectedCircular(null)} />
    </section>
  );
}
