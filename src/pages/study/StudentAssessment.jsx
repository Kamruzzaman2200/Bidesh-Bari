import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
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

const DEST_OPTIONS = [
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "United States",
  "Ireland",
  "New Zealand",
];

const STEPS = [
  "Identity & Contact",
  "Academic Profile",
  "Language & Readiness",
  "Ambitions & Funding",
  "Document Upload",
];

const StudentAssessment = () => {
  const { submitLead } = useConsultancy();
  const [step, setStep] = useState(1);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    whatsappPhone: "",
    currentCity: "Dhaka, Bangladesh",
    highestEducation: "Bachelor's Degree",
    discipline: "IT & Computer Science",
    gpa: "",
    graduationYear: "2025",
    englishTest: "IELTS",
    overallScore: "",
    listening: "",
    reading: "",
    writing: "",
    speaking: "",
    preferredDestinations: ["United Kingdom", "Canada"],
    targetDegree: "Postgraduate (Master's)",
    plannedIntake: "Fall (September 2027)",
    annualBudget: "$20,000 – $35,000 / year",
    attachment: null,
    consent: true,
  });

  const toggleDest = (d) => {
    setForm((prev) => {
      const exists = prev.preferredDestinations.includes(d);
      return {
        ...prev,
        preferredDestinations: exists
          ? prev.preferredDestinations.filter((x) => x !== d)
          : [...prev.preferredDestinations, d],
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
      toast.success(`Attached & stored: ${res.metadata.originalName}`);
    } catch {
      toast.error("Failed to save document in browser storage.");
    }
  };

  const validateCurrentStep = () => {
    if (step === 1 && (!form.fullName.trim() || !form.email.trim() || !form.whatsappPhone.trim())) {
      toast.error("Please enter your full name, email, and WhatsApp phone.");
      return false;
    }
    if (step === 2 && !form.gpa.trim()) {
      toast.error("Please enter your aggregate GPA / percentage.");
      return false;
    }
    if (step === 4 && form.preferredDestinations.length === 0) {
      toast.error("Please select at least one preferred study destination.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.consent) {
      toast.error("Please accept the GDPR / Personal Data consent checkbox.");
      return;
    }

    const moduleSummary =
      form.englishTest === "None"
        ? "Not Taken Yet"
        : `${form.overallScore || "Pending"} (L:${form.listening || "-"} R:${form.reading || "-"} W:${form.writing || "-"} S:${form.speaking || "-"})`;

    const lead = submitLead({
      vertical: "study",
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.whatsappPhone.trim(),
      targetCountry: form.preferredDestinations.join(", "),
      source: "Student Free Assessment (5-Step)",
      details: {
        currentCity: form.currentCity,
        highestEducation: form.highestEducation,
        discipline: form.discipline,
        gpa: form.gpa,
        graduationYear: form.graduationYear,
        englishTest: form.englishTest,
        englishScore: moduleSummary,
        targetDegree: form.targetDegree,
        plannedIntake: form.plannedIntake,
        budget: form.annualBudget,
        attachment: form.attachment,
      },
    });

    setSubmittedLead(lead);
    toast.success(`Assessment complete! Reference: ${lead.referenceId}`);
  };

  if (submittedLead) {
    return (
      <div className="bg-[#F7F9FC] min-h-[75vh] py-16 px-4">
        <PageMeta title="Student Assessment Confirmed" />
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-editorial border border-slate-200 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#ECF8F6] text-[#0D7A6F] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
            Study Profile Submitted Successfully!
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Assigned Study Abroad Counselor:{" "}
            <strong className="text-[#071F59]">{submittedLead.assignedCounselor}</strong>. Your
            tailored university shortlist &amp; scholarship eligibility matrix will arrive within 24
            hours.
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
              to="/book-consultation?vertical=study"
              className="px-6 py-3 rounded-xl bg-[#0D7A6F] text-white text-sm font-bold"
            >
              Book Counseling Slot
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Free Student Profile Assessment (5-Step)"
        description="Complete our 5-step Study Abroad assessment for personalized university shortlisting, scholarship matching, and student visa feasibility feedback."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
          { label: "Student Assessment", path: "/study-abroad/assessment" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#34D399] mb-2">
            <GraduationCap className="w-4 h-4" />
            Study Abroad Evaluation
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Free Student Assessment Form</h1>
          <p className="text-sm text-white/75 mt-2">
            Step {step} of 5 — {STEPS[step - 1]}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl -mt-6">
        <div className="bg-white rounded-3xl shadow-editorial border border-slate-200 p-6 sm:p-10">
          {/* Progress Bar */}
          <div className="grid grid-cols-5 gap-2 mb-8">
            {STEPS.map((label, idx) => {
              const num = idx + 1;
              const active = num <= step;
              return (
                <div key={label} className="space-y-1.5">
                  <div
                    className={`h-2 rounded-full transition-colors ${
                      active ? "bg-[#0D7A6F]" : "bg-slate-200"
                    }`}
                  />
                  <p
                    className={`text-[10px] font-bold hidden sm:block ${
                      num === step ? "text-[#0D7A6F]" : "text-slate-400"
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
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g., Zarin Tasnim"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="student@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.whatsappPhone}
                    onChange={(e) => setForm({ ...form, whatsappPhone: e.target.value })}
                    placeholder="+880 1711-000000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Current City / Country
                  </label>
                  <input
                    type="text"
                    value={form.currentCity}
                    onChange={(e) => setForm({ ...form, currentCity: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Highest Level of Education
                  </label>
                  <select
                    value={form.highestEducation}
                    onChange={(e) => setForm({ ...form, highestEducation: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                  >
                    <option>HSC / A-Levels / Grade 12</option>
                    <option>Diploma</option>
                    <option>Bachelor&apos;s Degree</option>
                    <option>Master&apos;s Degree</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Academic Discipline / Stream
                  </label>
                  <input
                    type="text"
                    value={form.discipline}
                    onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                    placeholder="e.g., Computer Science / BBA / Science"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Aggregate GPA / Percentage *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.gpa}
                    onChange={(e) => setForm({ ...form, gpa: e.target.value })}
                    placeholder="e.g., CGPA 3.55 / 4.00 or 82%"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Year of Graduation
                  </label>
                  <input
                    type="text"
                    value={form.graduationYear}
                    onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                    placeholder="2025"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      English Proficiency Test
                    </label>
                    <select
                      value={form.englishTest}
                      onChange={(e) => setForm({ ...form, englishTest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                    >
                      <option value="IELTS">IELTS Academic</option>
                      <option value="PTE">PTE Academic</option>
                      <option value="TOEFL">TOEFL iBT</option>
                      <option value="None">None / Planning to Sit</option>
                    </select>
                  </div>
                  {form.englishTest !== "None" && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Overall Band / Score
                      </label>
                      <input
                        type="text"
                        value={form.overallScore}
                        onChange={(e) => setForm({ ...form, overallScore: e.target.value })}
                        placeholder="e.g., 6.5 or 62 or 92"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                      />
                    </div>
                  )}
                </div>

                {form.englishTest !== "None" && (
                  <div>
                    <p className="text-xs font-bold text-slate-600 mb-2">
                      Individual Module Scores (Optional)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { key: "listening", label: "Listening" },
                        { key: "reading", label: "Reading" },
                        { key: "writing", label: "Writing" },
                        { key: "speaking", label: "Speaking" },
                      ].map((m) => (
                        <input
                          key={m.key}
                          type="text"
                          value={form[m.key]}
                          onChange={(e) => setForm({ ...form, [m.key]: e.target.value })}
                          placeholder={m.label}
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Preferred Study Destinations (Multi-Select) *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DEST_OPTIONS.map((d) => {
                      const selected = form.preferredDestinations.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => toggleDest(d)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                            selected
                              ? "bg-[#0D7A6F] border-[#0D7A6F] text-white"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:border-[#0D7A6F]"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Target Degree
                    </label>
                    <select
                      value={form.targetDegree}
                      onChange={(e) => setForm({ ...form, targetDegree: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                    >
                      <option>Foundation Pathway</option>
                      <option>Undergraduate (Bachelor&apos;s)</option>
                      <option>Postgraduate (Master&apos;s)</option>
                      <option>Diploma</option>
                      <option>Doctorate (PhD)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Planned Intake Season
                    </label>
                    <select
                      value={form.plannedIntake}
                      onChange={(e) => setForm({ ...form, plannedIntake: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                    >
                      <option>Fall (September 2027)</option>
                      <option>Spring (January 2028)</option>
                      <option>Summer (May 2027)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Annual Available Budget
                    </label>
                    <select
                      value={form.annualBudget}
                      onChange={(e) => setForm({ ...form, annualBudget: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold outline-none"
                    >
                      <option>Under $15,000 / year (Tuition-Free / Scholarship)</option>
                      <option>$15,000 – $25,000 / year</option>
                      <option>$20,000 – $35,000 / year</option>
                      <option>$35,000+ / year</option>
                    </select>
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
                      ? "border-[#0D7A6F] bg-[#ECF8F6]"
                      : "border-slate-300 bg-slate-50"
                  }`}
                >
                  <UploadCloud className="w-10 h-10 text-[#0D7A6F] mx-auto mb-3" />
                  <p className="text-sm font-bold text-[#071F59] mb-1">
                    Upload Academic Transcripts or CV (Optional)
                  </p>
                  <p className="text-xs text-slate-500 mb-4">
                    Drag &amp; drop or browse (.pdf, .docx, .doc, .jpg, .png — max 5MB)
                  </p>
                  <label className="inline-block px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold cursor-pointer">
                    Select File
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files[0]) handleFile(e.target.files[0]);
                      }}
                    />
                  </label>

                  {form.attachment && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0D7A6F]">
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
                    className="mt-0.5 accent-[#0D7A6F]"
                  />
                  <span>
                    I explicitly consent under GDPR &amp; Personal Data Protection standards for
                    Bidesh Bari Consultancy to store and evaluate my academic records solely for
                    university admissions &amp; visa assessment.
                  </span>
                </label>
              </div>
            )}

            {/* Wizard Footer Buttons */}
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
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white text-sm font-bold"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white text-sm font-bold shadow-lg"
                >
                  Submit Student Assessment
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentAssessment;
