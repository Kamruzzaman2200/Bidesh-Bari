import { Link } from "react-router-dom";
import { FileCheck2, ShieldCheck, Video, Stamp, Plane, ArrowRight } from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { TimelineReveal } from "../../components/MotionPrimitives";

const PHASES = [
  {
    icon: FileCheck2,
    phase: "Phase 1",
    title: "CV Review Against International Standards",
    desc: "We audit and rebuild your career profile into ATS-ready formats, Canadian NOC-mapped resumes, Europass profiles, or German Tabellarischer Lebenslauf.",
  },
  {
    icon: ShieldCheck,
    phase: "Phase 2",
    title: "Technical / Trade Verification & Language Assessment",
    desc: "Verification of degree recognition (ZAB/Anabin/ECA), trade certificates (6G Welding, NMC/BNMC Nursing, Code 95), and IELTS/OET/Goethe benchmarking.",
  },
  {
    icon: Video,
    phase: "Phase 3",
    title: "Direct Employer Virtual Interview",
    desc: "Structured technical & HR video interviews directly with vetted foreign hiring managers—supported by mock technical rehearsals.",
  },
  {
    icon: Stamp,
    phase: "Phase 4",
    title: "Job Offer & Formal Contract Attestation",
    desc: "Issuance and legal audit of your signed employment contract alongside Certificate of Sponsorship (CoS), positive LMIA, EU Blue Card approval, or MOHRE quota.",
  },
  {
    icon: Plane,
    phase: "Phase 5",
    title: "Visa Filing, Police Clearance, Medical Exam & Travel Relocation",
    desc: "Embassy Type-D / Skilled Worker filing, criminal clearance attestation, approved GAMCA/IOM medical exam, airfare coordination & arrival onboarding.",
  },
];

const RecruitmentProcess = () => {
  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Recruitment & Relocation Process Roadmap"
        description="5-phase transparent international hiring and work visa processing workflow from CV conversion to foreign arrival."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: "Recruitment Process", path: "/work-abroad/process" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
            Work Abroad Lifecycle
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Recruitment &amp; Relocation Process Roadmap
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            How we move qualified workers from initial CV screening to verified foreign sponsorship
            and safe relocation.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 max-w-4xl space-y-6">
        {PHASES.map((p, idx) => {
          const Icon = p.icon;
          return (
            <TimelineReveal key={p.phase} index={idx}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card flex flex-col sm:flex-row gap-5 items-start">
                <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C9922A]">
                    {p.phase}
                  </span>
                  <h2 className="text-xl font-extrabold text-[#071F59] mt-1 mb-2">{p.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </TimelineReveal>
          );
        })}

        <div className="bg-[#071F59] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold mb-1">Ready for Phase 1 CV Screening?</h3>
            <p className="text-xs sm:text-sm text-white/75">
              Drop your primary CV or trade certifications for our Recruitment Desk to evaluate.
            </p>
          </div>
          <Link
            to="/work-abroad/assessment"
            className="px-6 py-3.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white font-bold text-sm inline-flex items-center gap-2 shrink-0"
          >
            <span>Start Worker Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentProcess;
