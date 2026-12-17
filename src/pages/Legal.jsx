import PageMeta from "../components/PageMeta";
import { ShieldAlert, Lock, FileText } from "lucide-react";

const Legal = () => {
  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Legal, Privacy Policy & Anti-Fraud Disclaimer"
        description="Bidesh Bari Consultancy Privacy Policy, Terms of Service, GDPR data handling, and official Anti-Fraud / Recruitment Disclaimer."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Legal & Compliance", path: "/legal" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Regulatory &amp; Legal Compliance
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Privacy, Terms &amp; Anti-Fraud Policy
          </h1>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl -mt-6 space-y-6">
        <section id="antifraud" className="bg-white rounded-3xl p-7 sm:p-9 border-2 border-[#C9922A]/40 shadow-card space-y-3">
          <h2 className="text-xl font-extrabold text-[#071F59] flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#C9922A]" />
            Anti-Fraud &amp; Recruitment Disclaimer
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Bidesh Bari Consultancy Ltd. (Govt. License RL-2489) strictly conducts payments only via
            official corporate bank accounts and itemized agency receipts. We do <strong>never</strong>{" "}
            authorize third-party cash agents, personal mobile wallets, or guaranteed embassy visa
            promises—visa decisions rest exclusively with sovereign immigration authorities.
          </p>
        </section>

        <section id="privacy" className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-card space-y-3">
          <h2 className="text-xl font-extrabold text-[#071F59] flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#0D7A6F]" />
            Privacy Policy &amp; GDPR Data Protection
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Uploaded transcripts, CVs, and identity records are restricted strictly to PDF, DOC/DOCX,
            JPEG, and PNG formats up to 5MB, stored with randomized access identifiers. Personal data
            is processed exclusively with explicit consent for academic admission or employer
            sponsorship screening and is never sold to external marketers.
          </p>
        </section>

        <section id="terms" className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-card space-y-3">
          <h2 className="text-xl font-extrabold text-[#071F59] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#1E40AF]" />
            Terms of Service
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Clients are responsible for submitting authentic, unaltered academic transcripts,
            financial solvency documentation, and trade credentials. Submission of fraudulent
            documents results in immediate file termination without refund and statutory compliance
            reporting where legally mandated.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Legal;
