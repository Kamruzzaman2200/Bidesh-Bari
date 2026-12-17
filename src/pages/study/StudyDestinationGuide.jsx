import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  GraduationCap,
  Wallet,
  Briefcase,
  Calendar,
  Award,
  CheckSquare,
  Square,
  ArrowRight,
  Building2,
} from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { RevealSection } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

const StudyDestinationGuide = () => {
  const { country = "uk" } = useParams();
  const { destinations } = useConsultancy();
  const studyCountries = destinations.filter((d) => d.hasStudy);
  const current =
    studyCountries.find((d) => d.slug === country.toLowerCase()) || studyCountries[0];

  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (idx) => {
    setCheckedItems((prev) => ({
      ...prev,
      [`${current.slug}-${idx}`]: !prev[`${current.slug}-${idx}`],
    }));
  };

  return (
    <div className="bg-[#F7F9FC] pb-20">
      <PageMeta
        title={`Study in ${current.name} — Tuition, Intakes & Student Visa Guide`}
        description={`Complete study guide for ${current.name}: average tuition (${current.avgTuition}), living costs, ${current.pswvDuration} post-study work rights, top universities, and visa checklist.`}
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
          { label: current.name, path: `/study-abroad/destinations/${current.slug}` },
        ]}
      />

      {/* Country Switcher Bar */}
      <div className="bg-white border-b border-slate-200 lg:sticky lg:top-[104px] z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {studyCountries.map((d) => (
            <Link
              key={d.slug}
              to={`/study-abroad/destinations/${d.slug}`}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                d.slug === current.slug
                  ? "bg-[#0D7A6F] text-white shadow"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {d.flag} {d.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-[#071F59] text-white py-14 sm:py-20 overflow-hidden">
        <img
          src={current.heroImage}
          alt={current.name}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05153D]/95 via-[#071F59]/85 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#34D399] mb-2">
              {current.flag} Study Destination Guide
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
              Study in {current.name}
            </h1>
            <p className="text-base text-white/80 leading-relaxed mb-7">{current.overview}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/study-abroad/courses?country=${encodeURIComponent(current.name)}`}
                className="px-5 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white text-sm font-bold inline-flex items-center gap-2"
              >
                <span>Browse {current.shortName} Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/study-abroad/assessment"
                className="px-5 py-3 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white text-sm font-bold"
              >
                Free Eligibility Check
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Metrics */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#ECF8F6] text-[#0D7A6F] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Average Tuition / Year
              </p>
              <p className="text-lg font-extrabold text-[#071F59] mt-0.5">{current.avgTuition}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FBF5E8] text-[#C9922A] flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Living Expenses / Month
              </p>
              <p className="text-lg font-extrabold text-[#071F59] mt-0.5">{current.livingCost}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Post-Study Work Visa (PSWV)
              </p>
              <p className="text-lg font-extrabold text-[#071F59] mt-0.5">{current.pswvDuration}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Ranked Institutions & Intakes */}
        <div className="lg:col-span-7 space-y-8">
          <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card">
            <h2 className="text-xl font-extrabold text-[#071F59] mb-5 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#0D7A6F]" />
              Top Partner Educational Institutions
            </h2>
            <div className="space-y-3">
              {current.topUniversities.map((uni, i) => (
                <div
                  key={uni.name}
                  className="p-4 rounded-2xl bg-[#F7F9FC] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#071F59] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      #{i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-[#071F59]">{uni.name}</h3>
                      <p className="text-xs text-slate-500">
                        {uni.city} • {uni.highlight}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#ECF8F6] text-[#0D7A6F] text-xs font-bold self-start sm:self-center">
                    {uni.rank}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card">
            <h2 className="text-xl font-extrabold text-[#071F59] mb-5 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#C9922A]" />
              Admission Intake Cycles &amp; Submission Windows
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                    <th className="pb-3 pr-4">Intake Cycle</th>
                    <th className="pb-3 pr-4">Application Window</th>
                    <th className="pb-3">Priority Tier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {current.intakes.map((intake) => (
                    <tr key={intake.cycle}>
                      <td className="py-3.5 pr-4 font-bold text-[#071F59]">{intake.cycle}</td>
                      <td className="py-3.5 pr-4 text-slate-600">{intake.window}</td>
                      <td className="py-3.5">
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                          {intake.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealSection>
        </div>

        {/* Right: Interactive Student Visa Checklist */}
        <div className="lg:col-span-5">
          <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card sticky top-36">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0D7A6F]">
                Visa Compliance Audit
              </span>
              <Award className="w-5 h-5 text-[#C9922A]" />
            </div>
            <h2 className="text-xl font-extrabold text-[#071F59] mb-1">
              {current.visaSubclass}
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Click items below to verify your personal documentation readiness:
            </p>

            <div className="space-y-3 mb-6">
              {current.visaChecklist.map((item, idx) => {
                const isChecked = !!checkedItems[`${current.slug}-${idx}`];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    className={`w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
                      isChecked
                        ? "bg-[#ECF8F6] border-[#0D7A6F]/30 text-[#071F59]"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-[#0D7A6F] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-xs leading-relaxed ${isChecked ? "font-semibold" : ""}`}>
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              to="/book-consultation?vertical=study"
              className="block w-full py-3.5 rounded-xl bg-[#071F59] hover:bg-[#0A2567] text-white text-center text-sm font-bold transition-colors"
            >
              Book {current.shortName} Visa Audit Session
            </Link>
          </RevealSection>
        </div>
      </div>
    </div>
  );
};

export default StudyDestinationGuide;
