import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  UploadCloud,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileText,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../../components/PageMeta";
import { useConsultancy } from "../../hooks/useConsultancy";
import { validateUploadFile } from "../../utils/analytics";
import { saveAttachmentFile } from "../../utils/cvStorage";

const TARGET_NATIONS = [
  "United Kingdom",
  "Germany",
  "Canada",
  "UAE",
  "Saudi Arabia",
  "Poland",
  "Ireland",
  "Australia",
];

const STEPS = [
  "Contact Information",
  "Professional Background",
  "Qualifications & Skills",
  "Preferences & Eligibility",
  "Mandatory CV Upload",
];

const WorkerAssessment = () => {
  const { submitLead, sectors } = useConsultancy();
  const [step, setStep] = useState(1);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState({
    fullLegalName: "",
    email: "",
    phone: "",
    currentResidence: "Dhaka, Bangladesh",
    jobTitle: "",
    sector: "Information Technology & Software Engineering",
    yearsExperience: "3–5 yrs",
    highestQualification: "Bachelor's Degree / BEng",
    certifications: "",
    languages: "English (Fluent / IELTS 6.5)",
    targetCountries: ["Germany", "United Kingdom"],
    passportStatus: "Yes",
    relocationDate: "2027-02-01",
    attachment: null,
    consent: true,
  });

  const toggleCountry = (c) => {
    setForm((prev) => {
      const exists = prev.targetCountries.includes(c);
      return {
        ...prev,
        targetCountries: exists
          ? prev.targetCountries.filter((x) => x !== c)
          : [...prev.targetCountries, c],
      };
    });
  };

  const handleFile = async (file) => {
    const res = validateUploadFile(file);
    if (!res.valid) {
      toast.error(res.error);
      return;
    }
    try {
      await saveAttachmentFile(res.metadata.storageKey, file);
      setForm((prev) => ({
        ...prev,
        attachment: { ...res.metadata, storedInVault: true },
      }));
      toast.success(`Resume uploaded & stored: ${res.metadata.originalName}`);
    } catch {
      toast.error("Failed to save uploaded CV in browser storage.");
    }
  };

  const validateCurrentStep = () => {
    if (step === 1 && (!form.fullLegalName.trim() || !form.email.trim() || !form.phone.trim())) {
      toast.error("Please fill in your full legal name, email, and phone number.");
      return false;
    }
    if (step === 2 && !form.jobTitle.trim()) {
      toast.error("Please enter your current job title or trade.");
      return false;
    }
    if (step === 4 && form.targetCountries.length === 0) {
      toast.error("Please select at least one target country.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.attachment) {
      toast.error("A primary CV / Resume attachment (.pdf, .docx, max 5MB) is mandatory.");
      return;
    }
    if (!form.consent) {
      toast.error("Please accept the GDPR / Personal Data consent checkbox.");
      return;
    }

    const lead = submitLead({
      vertical: "work",
      fullName: form.fullLegalName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      targetCountry: form.targetCountries.join(", "),
      source: "Skilled Worker Assessment & CV Drop (5-Step)",
      details: {
        currentResidence: form.currentResidence,
        jobTitle: form.jobTitle,
        sector: form.sector,
        experience: form.yearsExperience,
        qualification: form.highestQualification,
        certifications: form.certifications,
        languages: form.languages,
        passportStatus: form.passportStatus,
        relocationDate: form.relocationDate,
        attachment: form.attachment,
      },
    });

    setSubmittedLead(lead);
    toast.success(`Profile received! Ref: ${lead.referenceId}`);
  };

  if (submittedLead) {
    return (
      <div className="bg-[#F7F9FC] min-h-[75vh] py-16 px-4">
        <PageMeta title="Skilled Worker Assessment Submitted" />
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-editorial border border-slate-200 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
            CV &amp; Skilled Worker Profile Submitted!
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Assigned Overseas Recruiter:{" "}
            <strong className="text-[#071F59]">{submittedLead.assignedCounselor}</strong>. Your
            skills profile will be benchmarked against active employer quotas within 24–48 hours.
          </p>
          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-slate-200 font-mono text-base font-extrabold text-[#071F59]">
            Tracking ID: {submittedLead.referenceId}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/track-status"
              className="px-6 py-3 rounded-xl bg-[#071F59] text-white text-sm font-bold"
            >
              Track Application Status
            </Link>
            <Link
              to="/book-consultation?vertical=work"
              className="px-6 py-3 rounded-xl bg-[#1E40AF] text-white text-sm font-bold"
            >
              Book Recruiter Call
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Skilled Worker Assessment & Mandatory CV Drop"
        description="Submit your CV and trade/technical credentials for overseas employer matching, international CV conversion, and work permit verification."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: "Worker Assessment", path: "/work-abroad/assessment" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-2">
            <Briefcase className="w-4 h-4" />
            Work Abroad Screening
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Skilled Worker Assessment &amp; CV Drop
          </h1>
          <p className="text-sm text-white/75 mt-2">
            Step {step} of 5 — {STEPS[step - 1]}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl -mt-6">
        <div className="bg-white rounded-3xl shadow-editorial border border-slate-200 p-6 sm:p-10">
          {/* Progress */}
          <div className="grid grid-cols-5 gap-2 mb-8">
            {STEPS.map((label, idx) => {
              const num = idx + 1;
              const active = num <= step;
              return (
                <div key={label} className="space-y-1.5">
                  <div
                    className={`h-2 rounded-full transition-colors ${
                      active ? "bg-[#1E40AF]" : "bg-slate-200"
                    }`}
                  />
                  <p
                    className={`text-[10px] font-bold hidden sm:block ${
                      num === step ? "text-[#1E40AF]" : "text-slate-400"
                    }`}
                  >
                    {num}. {label}
                  </p>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Legal Name (As Per Passport) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullLegalName}
                    onChange={(e) => setForm({ ...form, fullLegalName: e.target.value })}
                    placeholder="e.g., Shafiqul Islam"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="candidate@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+880 1711-000000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Current Residence
                  </label>
                  <input
                    type="text"
                    value={form.currentResidence}
                    onChange={(e) => setForm({ ...form, currentResidence: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Current Job Title / Primary Trade *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.jobTitle}
                    onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                    placeholder="e.g., Registered Nurse, Senior DevOps Engineer, 6G Pipe Welder"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Core Industry / Trade Sector
                  </label>
                  <select
                    value={form.sector}
                    onChange={(e) => setForm({ ...form, sector: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                  >
                    {sectors.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Total Years of Direct Experience
                  </label>
                  <select
                    value={form.yearsExperience}
                    onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                  >
                    <option>1–3 yrs</option>
                    <option>3–5 yrs</option>
                    <option>5+ yrs</option>
                  </select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Highest Technical / Vocational Qualification or Degree
                  </label>
                  <input
                    type="text"
                    value={form.highestQualification}
                    onChange={(e) => setForm({ ...form, highestQualification: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Industry Certifications / Trade Licenses
                  </label>
                  <input
                    type="text"
                    value={form.certifications}
                    onChange={(e) => setForm({ ...form, certifications: e.target.value })}
                    placeholder="e.g., AWS CKA, BNMC Nursing License, OSHA, ASME 6G, Heavy License CE"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Language Proficiencies
                  </label>
                  <input
                    type="text"
                    value={form.languages}
                    onChange={(e) => setForm({ ...form, languages: e.target.value })}
                    placeholder="e.g., English IELTS 6.5 / OET B, German A2/B1"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Target Hiring Countries (Multi-Select) *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TARGET_NATIONS.map((c) => {
                      const active = form.targetCountries.includes(c);
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => toggleCountry(c)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                            active
                              ? "bg-[#1E40AF] border-[#1E40AF] text-white"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:border-[#1E40AF]"
                          }`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Current Valid Passport Status
                    </label>
                    <select
                      value={form.passportStatus}
                      onChange={(e) => setForm({ ...form, passportStatus: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                    >
                      <option value="Yes">Yes (Valid 1+ Year)</option>
                      <option value="Expiring Soon">Expiring Soon (&lt; 6 Months)</option>
                      <option value="No">No / Applied for Renewal</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Earliest Available Relocation Date
                    </label>
                    <input
                      type="date"
                      value={form.relocationDate}
                      onChange={(e) => setForm({ ...form, relocationDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
                  }}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${
                    dragActive
                      ? "border-[#1E40AF] bg-[#EFF6FF]"
                      : "border-slate-300 bg-slate-50"
                  }`}
                >
                  <UploadCloud className="w-10 h-10 text-[#1E40AF] mx-auto mb-3" />
                  <p className="text-sm font-bold text-[#071F59] mb-1">
                    Mandatory Document Upload: Primary CV / Resume *
                  </p>
                  <p className="text-xs text-slate-500 mb-4">
                    Whitelisted MIME types: .pdf, .docx, .doc (Max 5MB ceiling)
                  </p>
                  <label className="inline-block px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold cursor-pointer">
                    Select Resume File
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files[0]) handleFile(e.target.files[0]);
                      }}
                    />
                  </label>

                  {form.attachment && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#1E40AF]">
                      <FileText className="w-4 h-4" />
                      <span>
                        {form.attachment.originalName} ({form.attachment.sizeKB} KB)
                      </span>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attachment: null })}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 accent-[#1E40AF]"
                  />
                  <span>
                    I explicitly consent under GDPR &amp; Recruitment Privacy rules for Bidesh Bari
                    Consultancy to audit my qualifications and present my profile to verified
                    foreign sponsoring employers.
                  </span>
                </label>
              </div>
            )}

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (validateCurrentStep()) setStep(step + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-bold"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white text-sm font-bold shadow-lg"
                >
                  Submit Skilled Worker Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WorkerAssessment;
