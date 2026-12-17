import { Link } from "react-router-dom";
import { FileText, Languages, Landmark, Fingerprint, PlaneTakeoff, ArrowRight } from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { TimelineReveal, RevealSection } from "../../components/MotionPrimitives";

const STAGES = [
  {
    icon: FileText,
    stage: "Stage 01 • Weeks 1–2",
    title: "Academic Profiling & Transcript Verification",
    details:
      "Review of SSC/HSC/A-Levels, Bachelor transcripts, degree certificates, and gap justification. Germany/EU targets initiate APS or uni-assist VPD verification early.",
  },
  {
    icon: Languages,
    stage: "Stage 02 • Weeks 2–4",
    title: "English Proficiency & SOP Drafting",
    details:
      "Calibration against target university thresholds (IELTS Academic 6.0–7.0, PTE 58–68, TOEFL iBT 80–100) alongside custom Genuine Student (GS) / Statement of Purpose review.",
  },
  {
    icon: Landmark,
    stage: "Stage 03 • Weeks 5–10",
    title: "Offer Letter, Tuition Deposit & Certified Financial Solvency",
    details:
      "Conditional-to-Unconditional conversion, CAS / LOA + PAL / eCoE / I-20 issuance. Strict bank balance auditing: UK 28-day liquid rule, Canada GIC ($20,635), Germany Blocked Account (€11,904).",
  },
  {
    icon: Fingerprint,
    stage: "Stage 04 • Weeks 11–14",
    title: "Embassy Filing, Biometrics & Mock Credibility Interviews",
    details:
      "DS-160 / UKVI / IRCC / ImmiAccount submission, panel physician medical exam, VFS biometric enrollment, and 1-on-1 consular mock interviews.",
  },
  {
    icon: PlaneTakeoff,
    stage: "Stage 05 • Weeks 15–16",
    title: "Visa Stamping, Accommodation & Pre-Departure Briefing",
    details:
      "Flight routing, student accommodation lock-in, foreign exchange card setup, and airport arrival compliance pack.",
  },
];

const AdmissionsRoadmap = () => {
  return (
    <div className="bg-[#F7F9FC] pb-20">
      <PageMeta
        title="Admission & Student Visa Process Roadmap"
        description="Interactive timeline covering documentation, English score benchmarks, certified bank statement rules, and biometrics timelines."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
          { label: "Admissions Roadmap", path: "/study-abroad/admissions" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#34D399] mb-2">
            Step-by-Step Timeline
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Admission &amp; Student Visa Process Roadmap
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Every documentation milestone, standardized English threshold, and financial rule mapped
            for transparent execution.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Alternating Slide-In Timeline */}
        <div className="max-w-4xl mx-auto space-y-6">
          {STAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <TimelineReveal key={item.stage} index={idx}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card flex flex-col sm:flex-row gap-5 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-[#ECF8F6] text-[#0D7A6F] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C9922A]">
                      {item.stage}
                    </span>
                    <h2 className="text-xl font-extrabold text-[#071F59] mt-1 mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.details}</p>
                  </div>
                </div>
              </TimelineReveal>
            );
          })}
        </div>

        {/* English & Bank Solvency Threshold Table */}
        <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card">
          <h2 className="text-2xl font-extrabold text-[#071F59] mb-6">
            Destination Compliance Benchmarks (English &amp; Financial Proof)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                  <th className="pb-3 pr-4">Destination</th>
                  <th className="pb-3 pr-4">IELTS / PTE / TOEFL</th>
                  <th className="pb-3 pr-4">Financial Rule</th>
                  <th className="pb-3">Avg Visa Processing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-4 pr-4 font-bold text-[#071F59]">🇬🇧 United Kingdom</td>
                  <td className="py-4 pr-4">IELTS 6.0–6.5 / PTE 59+ / TOEFL 80+</td>
                  <td className="py-4 pr-4">28-Day Continuous Liquid Balance + Tuition Deposit</td>
                  <td className="py-4">10–15 Working Days</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-bold text-[#071F59]">🇨🇦 Canada</td>
                  <td className="py-4 pr-4">IELTS 6.5 (min 6.0) / PTE 60+</td>
                  <td className="py-4 pr-4">GIC CAD $20,635+ + 1st Yr Tuition + PAL</td>
                  <td className="py-4">4–8 Weeks</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-bold text-[#071F59]">🇦🇺 Australia</td>
                  <td className="py-4 pr-4">IELTS 6.5 / PTE 58+</td>
                  <td className="py-4 pr-4">AUD $29,710 Living Capacity + eCoE + OSHC</td>
                  <td className="py-4">3–6 Weeks</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-bold text-[#071F59]">🇩🇪 Germany</td>
                  <td className="py-4 pr-4">IELTS 6.5 / Goethe B2-C1</td>
                  <td className="py-4 pr-4">Blocked Account (Sperrkonto) €11,904</td>
                  <td className="py-4">4–8 Weeks</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-bold text-[#071F59]">🇺🇸 United States</td>
                  <td className="py-4 pr-4">TOEFL 80+ / IELTS 6.5+</td>
                  <td className="py-4 pr-4">Liquid Sponsor Solvency matching Year 1 I-20</td>
                  <td className="py-4">Immediate at Interview</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/study-abroad/resources"
              className="px-6 py-3 rounded-xl border border-[#071F59] text-[#071F59] font-bold text-sm hover:bg-[#071F59] hover:text-white transition-colors"
            >
              Download PDF Checklists
            </Link>
            <Link
              to="/study-abroad/assessment"
              className="px-6 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Start Free Profile Evaluation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealSection>
      </div>
    </div>
  );
};

export default AdmissionsRoadmap;
