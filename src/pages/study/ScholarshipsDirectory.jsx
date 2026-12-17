import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Award, Search, Calendar, Globe2, ArrowRight, CheckCircle2 } from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

const ScholarshipsDirectory = () => {
  const { scholarships } = useConsultancy();
  const [search, setSearch] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("All");
  const [coverageFilter, setCoverageFilter] = useState("All");
  const [nationalityFilter, setNationalityFilter] = useState("");

  const filtered = useMemo(() => {
    return scholarships.filter((s) => {
      if (degreeFilter !== "All" && s.degreeLevel !== degreeFilter) return false;
      if (coverageFilter !== "All" && s.coverageType !== coverageFilter) return false;
      if (nationalityFilter.trim()) {
        const q = nationalityFilter.trim().toLowerCase();
        const elig = s.nationalityEligibility.toLowerCase();
        const isGlobalEligible =
          elig.includes("all international") ||
          elig.includes("all non-eu") ||
          elig.includes("160+ participating") ||
          elig.includes("global developing") ||
          elig.includes("commonwealth");
        const southAsiaKeywords = ["bangladesh", "india", "pakistan", "nepal", "sri lanka", "vietnam", "indonesia"];
        const matchesGlobalOrSouthAsia = isGlobalEligible && southAsiaKeywords.some((k) => k.includes(q) || q.includes(k));
        if (!elig.includes(q) && !matchesGlobalOrSouthAsia && !elig.includes("all international")) {
          return false;
        }
      }
      if (
        search.trim() &&
        !`${s.name} ${s.provider} ${s.country} ${s.coverageDetails}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [scholarships, degreeFilter, coverageFilter, nationalityFilter, search]);

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Scholarships & Financial Aid Directory"
        description="Search full-ride government scholarships (Chevening, DAAD, Australia Awards, Fulbright) and university merit waivers by nationality, degree level, and coverage."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
          { label: "Scholarships", path: "/study-abroad/scholarships" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Financial Aid Database
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Scholarships &amp; Merit Waivers Directory
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Filter university-specific, government-funded, and merit-based awards by eligibility,
            degree level, and funding coverage.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-editorial border border-slate-200 mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search scholarship or country..."
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#0D7A6F]"
            />
          </div>

          <input
            type="text"
            value={nationalityFilter}
            onChange={(e) => setNationalityFilter(e.target.value)}
            placeholder="Nationality (e.g., Bangladesh)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#0D7A6F]"
          />

          <select
            value={degreeFilter}
            onChange={(e) => setDegreeFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
          >
            <option value="All">All Degree Levels</option>
            <option>Undergraduate</option>
            <option>Postgraduate</option>
          </select>

          <select
            value={coverageFilter}
            onChange={(e) => setCoverageFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
          >
            <option value="All">All Coverage Types</option>
            <option>Full-Ride</option>
            <option>Partial Tuition Waiver</option>
            <option>Stipend</option>
          </select>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((sch) => (
            <StaggerItem key={sch.id}>
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-card bbc-card-hover h-full flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        sch.coverageType === "Full-Ride"
                          ? "bg-[#ECF8F6] text-[#0D7A6F]"
                          : sch.coverageType === "Stipend"
                          ? "bg-[#FBF5E8] text-[#A37218]"
                          : "bg-slate-100 text-[#071F59]"
                      }`}
                    >
                      {sch.coverageType}
                    </span>
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C9922A]" />
                      Deadline: {sch.deadline}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-[#C9922A] uppercase tracking-wider mb-1">
                    {sch.country} • {sch.degreeLevel}
                  </p>
                  <h3 className="text-xl font-extrabold text-[#071F59] mb-1">{sch.name}</h3>
                  <p className="text-xs text-slate-500 mb-4">{sch.provider}</p>

                  <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-slate-200/70 space-y-2 mb-4">
                    <p className="text-xs font-bold text-[#071F59] flex items-start gap-2">
                      <Award className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-0.5" />
                      <span>{sch.coverageDetails}</span>
                    </p>
                    <p className="text-xs text-slate-600 flex items-start gap-2">
                      <Globe2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>Eligible: {sch.nationalityEligibility}</span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-0.5" />
                    <span>{sch.criteria}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to="/study-abroad/assessment"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D7A6F] hover:underline"
                  >
                    Check My Scholarship Eligibility <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
};

export default ScholarshipsDirectory;
