import { Link, useParams } from "react-router-dom";
import { Clock, DollarSign, ShieldCheck, CheckCircle2, ArrowRight, Globe2 } from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { RevealSection } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

const WorkVisaPrograms = () => {
  const { country = "uk" } = useParams();
  const { workVisaTracks } = useConsultancy();
  const current =
    workVisaTracks.find((t) => t.slug === country.toLowerCase()) || workVisaTracks[0];

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title={`${current.title} — Work Permit Guide`}
        description={`Detailed guide to ${current.title}: processing time (${current.processingTime}), salary thresholds (${current.minSalary}), requirements, and PR transitions.`}
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: current.country, path: `/work-abroad/visas/${current.slug}` },
        ]}
      />

      {/* Region Selector Bar */}
      <div className="bg-white border-b border-slate-200 lg:sticky lg:top-[104px] z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {workVisaTracks.map((t) => (
            <Link
              key={t.slug}
              to={`/work-abroad/visas/${t.slug}`}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                t.slug === current.slug
                  ? "bg-[#1E40AF] text-white shadow"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {t.flag} {t.country}
            </Link>
          ))}
        </div>
      </div>

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
            {current.flag} National Work Permit Track
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">{current.title}</h1>
          <p className="text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            {current.summary}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl -mt-6 space-y-8">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200">
            <Clock className="w-5 h-5 text-[#1E40AF] mb-2" />
            <p className="text-[11px] font-bold uppercase text-slate-400">Processing Duration</p>
            <p className="text-base font-extrabold text-[#071F59] mt-1">{current.processingTime}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200">
            <DollarSign className="w-5 h-5 text-[#C9922A] mb-2" />
            <p className="text-[11px] font-bold uppercase text-slate-400">Minimum Salary Threshold</p>
            <p className="text-sm font-extrabold text-[#071F59] mt-1">{current.minSalary}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200">
            <Globe2 className="w-5 h-5 text-[#0D7A6F] mb-2" />
            <p className="text-[11px] font-bold uppercase text-slate-400">Long-Term PR Transition</p>
            <p className="text-sm font-extrabold text-[#071F59] mt-1">{current.prPathway}</p>
          </div>
        </div>

        {/* Specific Sub-Tracks */}
        <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card space-y-5">
          <h2 className="text-xl font-extrabold text-[#071F59]">Eligible Permit Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {current.tracks.map((tr) => (
              <div key={tr.name} className="p-5 rounded-2xl bg-[#EFF6FF] border border-[#1E40AF]/15">
                <h3 className="font-extrabold text-[#1E40AF] mb-2">{tr.name}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{tr.highlights}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Compliance Checklist */}
        <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card">
          <h2 className="text-xl font-extrabold text-[#071F59] mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1E40AF]" />
            Mandatory Documentation &amp; Sponsorship Rules
          </h2>
          <ul className="space-y-3 mb-7">
            {current.requirements.map((req) => (
              <li key={req} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-1" />
                <span>{req}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/work-abroad/jobs"
              className="px-6 py-3 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-bold inline-flex items-center gap-2"
            >
              <span>Explore Active Sponsored Vacancies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/work-abroad/assessment"
              className="px-6 py-3 rounded-xl border border-[#071F59] text-[#071F59] text-sm font-bold"
            >
              Submit CV for Eligibility Check
            </Link>
          </div>
        </RevealSection>
      </div>
    </div>
  );
};

export default WorkVisaPrograms;
