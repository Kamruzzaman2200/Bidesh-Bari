import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Briefcase,
  CheckCircle2,
  XCircle,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { SkeletonCard, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

const JobBoard = () => {
  const { jobs, sectors } = useConsultancy();
  const [searchParams, setSearchParams] = useSearchParams();

  const country = searchParams.get("country") || "All";
  const sector = searchParams.get("sector") || "All";
  const experience = searchParams.get("experience") || "All";
  const [skillLevel, setSkillLevel] = useState("All");
  const [sponsorship, setSponsorship] = useState("All");
  const [keyword, setKeyword] = useState("");
  const [loadingShimmer, setLoadingShimmer] = useState(false);

  const pulseShimmer = () => {
    setLoadingShimmer(true);
    setTimeout(() => setLoadingShimmer(false), 300);
  };

  const syncParam = (key, val) => {
    pulseShimmer();
    const next = new URLSearchParams(searchParams);
    if (val === "All") next.delete(key);
    else next.set(key, val);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSkillLevel("All");
    setSponsorship("All");
    setKeyword("");
    setSearchParams({}, { replace: true });
    pulseShimmer();
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (job.status === "Expired") return false;
      if (country !== "All" && job.country !== country) return false;
      if (sector !== "All" && job.sector !== sector) return false;
      if (skillLevel !== "All" && job.skillLevel !== skillLevel) return false;
      if (experience !== "All" && job.experienceLevel !== experience) return false;
      if (sponsorship !== "All" && job.visaSponsorship !== sponsorship) return false;
      if (
        keyword.trim() &&
        !`${job.title} ${job.employer} ${job.location} ${job.sector}`
          .toLowerCase()
          .includes(keyword.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [jobs, country, sector, skillLevel, experience, sponsorship, keyword]);

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Live Overseas Job Board — Visa Sponsored Vacancies"
        description="Filter verified international job openings by country, sector, skill level, experience, and confirmed employer sponsorship quotas."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: "Live Job Board", path: "/work-abroad/jobs" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
            Work Abroad Recruitment
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Live Overseas Job Board
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Every listed position includes transparent base salary in local currency + USD
            equivalent, housing/flight/medical indicators, and verified visa sponsorship.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Filters */}
        <div className="bg-white rounded-3xl shadow-editorial border border-slate-200 p-5 sm:p-7 mb-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#071F59]">
              <SlidersHorizontal className="w-4 h-4 text-[#1E40AF]" />
              <span>Filter Vacancies ({filteredJobs.length} Open Roles)</span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-[#C9922A] hover:underline"
            >
              Reset All Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title, employer, city..."
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#1E40AF]"
              />
            </div>

            <select
              value={country}
              onChange={(e) => syncParam("country", e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Countries</option>
              <option>United Kingdom</option>
              <option>Germany</option>
              <option>Canada</option>
              <option>UAE</option>
              <option>Poland</option>
              <option>Saudi Arabia</option>
              <option>Ireland</option>
            </select>

            <select
              value={sector}
              onChange={(e) => syncParam("sector", e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Industry Sectors</option>
              {sectors.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.shortName}
                </option>
              ))}
            </select>

            <select
              value={skillLevel}
              onChange={(e) => {
                setSkillLevel(e.target.value);
                pulseShimmer();
              }}
              className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Skill Levels</option>
              <option>Skilled</option>
              <option>Semi-Skilled</option>
              <option>Seasonal/Contract</option>
            </select>

            <select
              value={experience}
              onChange={(e) => syncParam("experience", e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Experience</option>
              <option value="1–3 yrs">1–3 yrs</option>
              <option value="3–5 yrs">3–5 yrs</option>
              <option value="5+ yrs">5+ yrs</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-bold text-slate-500">Visa Sponsorship:</span>
            {["All", "Confirmed Employer Quota", "Yes"].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setSponsorship(opt);
                  pulseShimmer();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  sponsorship === opt
                    ? "bg-[#1E40AF] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {opt === "All" ? "Any Sponsorship" : opt}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards Grid */}
        {loadingShimmer ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredJobs.length > 0 ? (
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <StaggerItem key={job.id}>
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-card bbc-card-hover h-full flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-[11px] font-bold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {job.visaSponsorship}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 font-mono">
                        {job.id} • {job.skillLevel}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-[#071F59] mb-1">{job.title}</h2>
                    <p className="text-xs font-semibold text-slate-500 mb-4">{job.employer}</p>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-600 mb-4">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#1E40AF]" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-[#C9922A]" />
                        Exp: {job.experienceLevel}
                      </span>
                    </div>

                    {/* Salary Local + USD */}
                    <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Base Salary (Local / USD Eq.)
                        </span>
                        <span className="text-base font-extrabold text-[#071F59]">
                          {job.salaryLocal}
                        </span>
                        <span className="text-xs font-bold text-[#1E40AF] ml-2">
                          ({job.salaryUSD})
                        </span>
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
                        {job.contractLength}
                      </span>
                    </div>

                    {/* Provision Indicators */}
                    <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                      {[
                        { label: "Accommodation", ok: job.accommodationProvided },
                        { label: "Flight Allowance", ok: job.flightAllowance },
                        { label: "Medical Insurance", ok: job.medicalInsurance },
                      ].map((prov) => (
                        <span
                          key={prov.label}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${
                            prov.ok
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {prov.ok ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {prov.label}: {prov.ok ? "Yes" : "No"}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">{job.sector}</span>
                    <Link
                      to={`/work-abroad/jobs/${job.id}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-colors min-h-[44px]"
                    >
                      <span>View Details &amp; Apply</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <p className="text-lg font-bold text-[#071F59] mb-2">No open vacancies match these filters</p>
            <p className="text-sm text-slate-500 mb-5">
              Submit a general CV via our Skilled Worker Assessment or reset filters to view all active employer quotas.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#1E40AF] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
              <Link
                to="/work-abroad/assessment"
                className="px-5 py-2.5 rounded-xl border border-[#071F59] text-[#071F59] text-xs font-bold"
              >
                Skilled Worker CV Drop
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobBoard;
