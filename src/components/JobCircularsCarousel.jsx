import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  Clock,
  Eye,
  Flame,
  Sparkles,
} from "lucide-react";
import { useConsultancy } from "../hooks/useConsultancy";
import { AceternityCarousel } from "./ui/AceternityCarousel";
import JobCircularModal from "./JobCircularModal";

const AUTO_SLIDE_MS = 4200;

export default function JobCircularsCarousel({ showFeaturedOnly = true }) {
  const { jobCirculars, siteSections } = useConsultancy();
  const sectionCopy = siteSections?.jobCirculars || {};
  const shouldReduceMotion = useReducedMotion();

  const [companyFilter, setCompanyFilter] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCircular, setSelectedCircular] = useState(null);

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

  if (activePool.length === 0) return null;

  const totalCount = filteredCirculars.length;
  const activeLogicalIndex = totalCount > 0 ? currentIndex % totalCount : 0;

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

          <Link
            to="/work-abroad/circulars"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#071F59] hover:bg-[#0E2E7A] text-white text-xs sm:text-sm font-bold shadow-md transition-colors self-start lg:self-auto"
          >
            All Circulars ({activePool.length}) <ArrowRight size={15} />
          </Link>
        </div>

        {/* Employer / Company Filter Pills */}
        {companies.length > 2 ? (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {companies.map((company) => {
              const active = companyFilter === company;
              return (
                <button
                  key={company}
                  type="button"
                  onClick={() => {
                    setCompanyFilter(company);
                    setCurrentIndex(0);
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

        {/* Aceternity 3D Perspective Auto-Sliding Carousel */}
        <AceternityCarousel
          slides={filteredCirculars}
          currentIndex={activeLogicalIndex}
          onIndexChange={setCurrentIndex}
          onActiveSlideAction={(circular) => setSelectedCircular(circular)}
          autoPlayMs={AUTO_SLIDE_MS}
          renderSlideContent={(circular, isActive) => (
            <article className="group h-full flex flex-col bg-white overflow-hidden">
              {/* Circular Poster Image Frame */}
              <div className="relative h-60 sm:h-64 bg-gradient-to-br from-[#071F59] via-[#0B2A75] to-[#173A94] overflow-hidden flex items-center justify-center p-2.5 shrink-0">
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

                {/* Hover Inspect Indicator */}
                {isActive ? (
                  <div className="absolute inset-0 bg-[#071F59]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#071F59] text-xs font-extrabold shadow-lg">
                      <Eye size={14} /> Inspect Circular Flyer
                    </span>
                  </div>
                ) : null}

                {/* Subtle Auto-Slide Cadence Progress Bar on Active Card */}
                {isActive && totalCount > 1 && !shouldReduceMotion ? (
                  <motion.div
                    key={`${circular.id}-${activeLogicalIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E5B45B] via-[#34D399] to-[#60A5FA]"
                  />
                ) : null}
              </div>

              {/* Clean Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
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

                  <h3 className="text-lg font-extrabold text-[#071F59] mt-1.5 leading-snug line-clamp-1">
                    {circular.title}
                  </h3>
                  {circular.titleBn ? (
                    <p className="text-xs font-semibold text-slate-500 mt-0.5 line-clamp-1">
                      {circular.titleBn}
                    </p>
                  ) : null}

                  {/* Pay Details Strip */}
                  <div className="mt-2.5 p-2.5 rounded-2xl bg-[#F4F7FC] border border-slate-200/80 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase text-slate-500">Monthly Pay</span>
                      <span className="text-sm sm:text-base font-extrabold text-emerald-700">
                        {circular.salary}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{circular.payDetails}</p>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} className="text-[#C9922A]" />
                      {circular.interviewDate || "Scheduled"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} className="text-[#1E40AF]" />
                      {circular.dutyHours || "8h + OT"}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCircular(circular);
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#071F59] to-[#1E40AF] hover:opacity-95 text-white text-xs font-extrabold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles size={13} /> View Pay &amp; Apply
                </button>
              </div>
            </article>
          )}
        />
      </div>

      <JobCircularModal circular={selectedCircular} onClose={() => setSelectedCircular(null)} />
    </section>
  );
}
