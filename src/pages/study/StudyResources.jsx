import { Download, FileText, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import PageMeta from "../../components/PageMeta";
import { RevealSection } from "../../components/MotionPrimitives";
import { downloadResourceDocument } from "../../utils/downloads";

const TEST_BENCHMARKS = [
  {
    name: "IELTS Academic",
    scale: "0.0 – 9.0 Bands",
    target: "6.0 – 7.0 Overall (min 5.5–6.0 per band)",
    validity: "2 Years",
    notes: "Universally accepted across UK (UKVI), Canada (SDS/Non-SDS), Australia, Ireland, Germany & USA.",
  },
  {
    name: "PTE Academic",
    scale: "10 – 90 Points",
    target: "58 – 68 Overall",
    validity: "2 Years",
    notes: "AI-scored fast 48-hour results; widely accepted by Australian, UK, Irish & Canadian universities.",
  },
  {
    name: "TOEFL iBT",
    scale: "0 – 120 Points",
    target: "80 – 100 Overall",
    validity: "2 Years",
    notes: "Preferred benchmark across US R1 research universities, Canada, Germany & merit fellowships.",
  },
  {
    name: "GRE General",
    scale: "260 – 340 Points",
    target: "305 – 325+ (Quant 158+)",
    validity: "5 Years",
    notes: "Key for funded US MS/PhD fellowships and selective German TU programs (e.g., RWTH Aachen, TUM).",
  },
  {
    name: "GMAT Focus",
    scale: "205 – 805 Points",
    target: "615+ (Top Business Schools)",
    validity: "5 Years",
    notes: "Required or strongly boosts scholarship awards for MBA, Master in Finance & Business Analytics.",
  },
];

const DOWNLOADS = [
  {
    key: "student-visa-checklist",
    title: "Student Visa Document Checklist",
    format: "PDF Pack • Updated 2027",
    desc: "Country-by-country checklist covering CAS/LOA/eCoE/I-20, 28-day liquidity rules, medical exams, and biometrics.",
  },
  {
    key: "sop-blueprint",
    title: "SOP Drafting Blueprint",
    format: "PDF Guide • Admissions & Visa Approved",
    desc: "5-section structural formula for Genuine Student (GS) & Statement of Purpose essays without generic clichés.",
  },
  {
    key: "financial-affidavit",
    title: "Financial Affidavit Templates",
    format: "PDF Template • Notary Ready",
    desc: "Ready-to-customize sponsor financial declaration template for parental & corporate sponsorship filings.",
  },
];

const StudyResources = () => {
  const handleDownload = (doc) => {
    downloadResourceDocument(doc.key);
    toast.success(`Downloading ${doc.title}.pdf`);
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Test Prep Benchmarks & Downloadable PDF Resources"
        description="Academic testing benchmarks for IELTS, PTE, TOEFL, GRE, GMAT and downloadable PDF visa checklists, SOP blueprints, and financial affidavit templates."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
          { label: "Test Prep & Resources", path: "/study-abroad/resources" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#34D399] mb-2">
            Academic Readiness Kit
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Test Prep &amp; Downloadable Resources
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Score conversion targets and instant downloadable compliance templates prepared by our
            admissions &amp; visa compliance officers.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Downloadable PDF Documents Block */}
        <RevealSection>
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-[#071F59] flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#0D7A6F]" />
              Free Downloadable PDF Kits
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any resource below to immediately download a structured PDF template.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOWNLOADS.map((doc) => (
              <div
                key={doc.key}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card bbc-card-hover flex flex-col justify-between space-y-5"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#ECF8F6] text-[#0D7A6F] text-[11px] font-bold mb-3">
                    {doc.format}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071F59] mb-2">{doc.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{doc.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="w-full py-3 rounded-xl bg-[#071F59] hover:bg-[#0D7A6F] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors min-h-[44px]"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Academic Testing Benchmarks */}
        <RevealSection className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#071F59] flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#C9922A]" />
                Standardized Testing Benchmarks
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Minimum admission and visa thresholds across IELTS, PTE, TOEFL, GRE &amp; GMAT
              </p>
            </div>
            <Link
              to="/study-abroad/assessment"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D7A6F] hover:underline"
            >
              Submit Scores for University Matching <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEST_BENCHMARKS.map((t) => (
              <div
                key={t.name}
                className="p-5 rounded-2xl bg-[#F7F9FC] border border-slate-200/80 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-[#071F59]">{t.name}</h3>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                    Valid {t.validity}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#0D7A6F]">Target: {t.target}</p>
                <p className="text-[11px] text-slate-500 font-semibold">Scale: {t.scale}</p>
                <p className="text-xs text-slate-600 leading-relaxed pt-1 flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9922A] shrink-0 mt-0.5" />
                  <span>{t.notes}</span>
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </div>
  );
};

export default StudyResources;
