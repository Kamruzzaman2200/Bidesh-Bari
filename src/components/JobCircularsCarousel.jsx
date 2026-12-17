import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Flame,
  Sparkles,
} from "lucide-react";
import { useConsultancy } from "../hooks/useConsultancy";
import JobCircularModal from "./JobCircularModal";

const AUTO_SLIDE_INTERVAL_MS = 2300;
const TRANSITION_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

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

  // Duplicate leading cards at the end so forward looping wraps without any visual snap
  const trackItems = useMemo(() => {
    if (!canSlide) return filteredCirculars;
    return [...filteredCirculars, ...filteredCirculars.slice(0, cols)];
  }, [filteredCirculars, canSlide, cols]);

  // Permanent continuous auto-slide timer (never pauses on mouse hover)
  useEffect(() => {
    if (!canSlide || totalCount <= 1) return undefined;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setIsTransitioning(true);
      setTrackIndex((prev) => (prev >= totalCount ? 0 : prev + 1));
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [canSlide, totalCount]);

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (trackIndex >= totalCount && totalCount > 0) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex % totalCount);
    }
  };

  const goNext = () => {
    if (!canSlide) return;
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
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#071F59] hover:bg-[#0E2E7A] text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              All Circulars ({activePool.length}) <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Employer / Company Filter Pills */}
        {companies.length > 2 ? (
          <div className="flex flex-wrap items-center gap-2 mb-6">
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
              Circular {activeLogicalIndex + 1} of {totalCount}
            </span>
          </div>
        ) : null}

        {/* Smooth Continuous Horizontal Track */}
        <div className="overflow-hidden -mx-3 py-2">
          <div
            onTransitionEnd={handleTransitionEnd}
            className="flex will-change-transform"
            style={{
              transform: `translate3d(-${translatePct}%, 0, 0)`,
              transitionProperty: isTransitioning ? "transform" : "none",
              transitionDuration: isTransitioning ? (shouldReduceMotion ? "180ms" : "750ms") : "0ms",
              transitionTimingFunction: TRANSITION_EASING,
            }}
          >
            {trackItems.map((circular, idx) => (
              <div
                key={`${circular.id}-${idx}`}
                style={{ flex: `0 0 ${100 / cols}%` }}
                className="px-3 shrink-0"
              >
                <article className="group h-full bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-[0_18px_38px_-12px_rgba(7,31,89,0.18)] hover:border-blue-300 transition-all duration-300 ease-out hover:-translate-y-1.5 overflow-hidden flex flex-col">
                  {/* Circular Poster Image Frame */}
                  <div
                    onClick={() => setSelectedCircular(circular)}
                    className="relative h-60 bg-gradient-to-br from-[#071F59] via-[#0B2A75] to-[#173A94] overflow-hidden cursor-pointer flex items-center justify-center p-2.5"
                  >
                    {circular.circularImage ? (
                      <img
                        src={circular.circularImage}
                        alt={circular.title}
                        className="w-full h-full object-contain rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="text-blue-200 text-xs font-semibold">Circular Flyer Preview</div>
                    )}

                    {/* Top Floating Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-white text-[11px] font-bold border border-white/15">
                        {circular.flag} {circular.country}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#C9922A] text-[#071F59] text-[11px] font-extrabold shadow-sm">
                        {circular.vacancies} Posts
                      </span>
                    </div>

                    {/* Subtle Hover Prompt */}
                    <div className="absolute inset-0 bg-[#071F59]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#071F59] text-xs font-extrabold shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                        <Eye size={14} /> Inspect Circular Flyer
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#1E40AF] uppercase tracking-wider">
                        <span className="inline-flex items-center gap-1 truncate">
                          <Building2 size={13} className="shrink-0" />
                          {circular.company}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-[#1E40AF] shrink-0">
                          {circular.jobType}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#071F59] mt-2 leading-snug group-hover:text-[#1E40AF] transition-colors">
                        {circular.title}
                      </h3>
                      {circular.titleBn ? (
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">{circular.titleBn}</p>
                      ) : null}

                      {/* Pay Details Strip */}
                      <div className="mt-3.5 p-3 rounded-2xl bg-[#F4F7FC] border border-slate-200/80 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase text-slate-500">Monthly Pay</span>
                          <span className="text-base font-extrabold text-emerald-700">{circular.salary}</span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2">{circular.payDetails}</p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={13} className="text-[#C9922A]" />
                          {circular.interviewDate || "Scheduled"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} className="text-[#1E40AF]" />
                          {circular.dutyHours || "8h + OT"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedCircular(circular)}
                        className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#071F59] to-[#1E40AF] hover:opacity-95 text-white text-xs font-extrabold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles size={13} /> View Pay &amp; Apply
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Smooth Pagination Dots */}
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
