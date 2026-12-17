import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  Eye,
  FileCheck2,
  Filter,
  Flame,
  Phone,
  Search,
  Users,
  ZoomIn,
  X,
} from "lucide-react";
import { useConsultancy } from "../../hooks/useConsultancy";
import { OFFICIAL_DELEGATE_NOTICE_IMAGE } from "../../data/jobCircularsData";
import { AGENCY_CONTACT } from "../../utils/analytics";
import PageMeta from "../../components/PageMeta";
import JobCircularModal from "../../components/JobCircularModal";

export default function JobCirculars() {
  const { jobCirculars, siteSections } = useConsultancy();
  const shouldReduceMotion = useReducedMotion();
  const sectionCopy = siteSections?.jobCirculars || {};

  const [query, setQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [companyFilter, setCompanyFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("Active");
  const [selectedCircular, setSelectedCircular] = useState(null);
  const [showOfficialNotice, setShowOfficialNotice] = useState(false);

  const countries = useMemo(
    () => ["All", ...Array.from(new Set(jobCirculars.map((c) => c.country).filter(Boolean)))],
    [jobCirculars]
  );
  const companies = useMemo(
    () => ["All", ...Array.from(new Set(jobCirculars.map((c) => c.company).filter(Boolean)))],
    [jobCirculars]
  );
  const jobTypes = useMemo(
    () => ["All", ...Array.from(new Set(jobCirculars.map((c) => c.jobType).filter(Boolean)))],
    [jobCirculars]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobCirculars.filter((c) => {
      if (statusFilter !== "All" && c.status !== statusFilter) return false;
      if (countryFilter !== "All" && c.country !== countryFilter) return false;
      if (companyFilter !== "All" && c.company !== companyFilter) return false;
      if (typeFilter !== "All" && c.jobType !== typeFilter) return false;
      if (!q) return true;
      const haystack = `${c.title} ${c.titleBn || ""} ${c.company} ${c.country} ${c.salary} ${c.payDetails} ${c.sector} ${c.jobType}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [jobCirculars, statusFilter, countryFilter, companyFilter, typeFilter, query]);

  const totalVacancies = useMemo(
    () => filtered.reduce((sum, item) => sum + (Number(item.vacancies) || 0), 0),
    [filtered]
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <PageMeta
        title="Overseas Job Circulars & Delegate Interviews"
        description="Explore verified Qatar Energy and GCC job circulars, QAR monthly salary tables, overtime packages, and upcoming direct delegate interviews at Bidesh Bari Consultancy."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: "Job Circulars", path: "/work-abroad/circulars" },
        ]}
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#071F59] via-[#0D2B74] to-[#1E40AF] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-extrabold uppercase tracking-wider text-[#F5D38E]">
              <Flame size={14} /> {sectionCopy.badge || "Official Recruitment Circulars"}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {sectionCopy.heading || "Latest Overseas Job Circulars"}
            </h1>
            <p className="text-blue-100 text-sm sm:text-base max-w-2xl leading-relaxed">
              {sectionCopy.subtitle ||
                "Verified trade, technical, supervisor, and engineering demand letters with clear basic salary, overtime rules, free accommodation, and scheduled interview dates."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-[11px] text-blue-200 uppercase font-bold">Matching Circulars</p>
                <p className="text-xl font-extrabold">{filtered.length} Trades</p>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-[11px] text-blue-200 uppercase font-bold">Total Open Positions</p>
                <p className="text-xl font-extrabold text-[#F5D38E]">{totalVacancies}+ Posts</p>
              </div>
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="px-4 py-2.5 rounded-2xl bg-[#C9922A] hover:bg-[#b58122] text-[#071F59] font-extrabold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Phone size={16} /> Call Desk: {AGENCY_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Official Delegate Summary Card */}
          <div className="lg:col-span-4">
            <div
              onClick={() => setShowOfficialNotice(true)}
              className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-3.5 hover:bg-white/15 transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="flex items-center gap-1.5 text-[#F5D38E]">
                  <FileCheck2 size={15} /> Official Delegate Interview Notice
                </span>
                <span className="inline-flex items-center gap-1 text-blue-100 group-hover:underline">
                  <ZoomIn size={13} /> View
                </span>
              </div>
              <img
                src={OFFICIAL_DELEGATE_NOTICE_IMAGE}
                alt="Official Delegate Interview Summary Notice"
                className="w-full h-36 object-cover object-top rounded-xl border border-white/15"
              />
              <p className="text-[11px] text-blue-100 mt-2">
                Direct Delegate Interviews: 18 Dec (Qatar Energy) & 19–21 Dec 2026 (Stainless Steel / Steel Welder / Aluminium Tech).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-4 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search trade, salary, company, country..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
            />
          </div>
          <div className="md:col-span-2">
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Countries" : c}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"
            >
              {companies.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Employers" : c}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"
            >
              {jobTypes.map((t) => (
                <option key={t} value={t}>
                  {t === "All" ? "All Job Types" : t}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"
            >
              <option value="Active">Active Only</option>
              <option value="All">All Statuses</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </section>

      {/* Circulars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
            <Filter size={32} className="text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-extrabold text-[#071F59]">No job circulars match your filter</h3>
            <p className="text-sm text-slate-500 mt-1">Try resetting the country, employer, or search query.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCountryFilter("All");
                setCompanyFilter("All");
                setTypeFilter("All");
                setStatusFilter("Active");
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((circular, idx) => (
              <motion.article
                key={circular.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-shadow duration-300 overflow-hidden flex flex-col"
              >
                <div
                  onClick={() => setSelectedCircular(circular)}
                  className="relative h-64 bg-gradient-to-br from-[#071F59] via-[#0D2E82] to-[#1E40AF] p-3 flex items-center justify-center overflow-hidden cursor-pointer"
                >
                  {circular.circularImage ? (
                    <img
                      src={circular.circularImage}
                      alt={circular.title}
                      className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : null}

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/75 text-white text-[11px] font-bold">
                      {circular.flag} {circular.country}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#C9922A] text-[#071F59] text-[11px] font-extrabold">
                      {circular.vacancies} Vacancies
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-[#071F59]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-white text-[#071F59] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-lg">
                      <Eye size={14} /> Open Full Circular
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#1E40AF]">
                      <span className="inline-flex items-center gap-1 truncate">
                        <Building2 size={13} /> {circular.company}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded shrink-0 ${
                          circular.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {circular.status}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-[#071F59] mt-2 leading-snug">
                      {circular.title}
                    </h2>
                    {circular.titleBn ? (
                      <p className="text-xs font-semibold text-slate-500 mt-0.5">{circular.titleBn}</p>
                    ) : null}

                    <div className="mt-3 p-3 rounded-2xl bg-[#F4F7FC] border border-slate-200/80 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase text-slate-500">Pay Package</span>
                        <span className="text-base font-extrabold text-emerald-700">{circular.salary}</span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">{circular.payDetails}</p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={13} className="text-[#C9922A]" />
                        {circular.interviewDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users size={13} className="text-[#1E40AF]" />
                        {circular.jobType} • {circular.dutyHours}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCircular(circular)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#071F59] hover:bg-[#1E40AF] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Inspect Circular & Apply Now <ArrowRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Bottom Work Abroad Cross-Link */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-[#071F59]">
              Looking for European or Caregiver / Hospitality Job Openings?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Browse our European Schengen & UK skilled worker job board alongside GCC delegate circulars.
            </p>
          </div>
          <Link
            to="/work-abroad/jobs"
            className="px-5 py-3 rounded-xl bg-[#1E40AF] hover:bg-[#1D358F] text-white text-sm font-bold inline-flex items-center gap-2 shrink-0"
          >
            Explore Global Job Board <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <JobCircularModal circular={selectedCircular} onClose={() => setSelectedCircular(null)} />

      {/* Fullscreen Official Notice Modal */}
      {showOfficialNotice ? (
        <div
          className="fixed inset-0 z-[95] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowOfficialNotice(false)}
        >
          <button
            type="button"
            onClick={() => setShowOfficialNotice(false)}
            className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close official delegate notice"
          >
            <X size={20} />
          </button>
          <img
            src={OFFICIAL_DELEGATE_NOTICE_IMAGE}
            alt="Official Delegate Interview Summary Notice"
            className="max-w-full max-h-[92vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      ) : null}
    </div>
  );
}
