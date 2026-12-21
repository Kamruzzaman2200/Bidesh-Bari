import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  FileCheck2,
  ArrowLeft,
  X,
  UploadCloud,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../../components/PageMeta";
import { useConsultancy } from "../../hooks/useConsultancy";
import { trackEvent, validateUploadFile } from "../../utils/analytics";
import { saveAttachmentFile } from "../../utils/cvStorage";

const JobDetail = () => {
  const { id } = useParams();
  const { jobs, submitLead } = useConsultancy();
  const job = jobs.find((j) => j.id === id) || jobs[0];

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [appliedRef, setAppliedRef] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    experienceYears: job?.experienceLevel || "3–5 yrs",
    passportStatus: "Yes",
    attachment: null,
    consent: true,
  });

  if (!job) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#071F59] mb-2">Vacancy Not Found</h1>
          <Link to="/work-abroad/jobs" className="text-sm font-bold text-[#1E40AF] hover:underline">
            Return to Overseas Job Board
          </Link>
        </div>
      </div>
    );
  }

  const jobPostingSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.responsibilities.join(" ")} Certifications: ${job.certifications.join(", ")}`,
    datePosted: job.postedDate,
    employmentType: job.contractLength,
    hiringOrganization: {
      "@type": "Organization",
      name: job.employer,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: job.country,
      },
    },
  };

  const handleFileChange = async (file) => {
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
      toast.success(`CV attached & stored: ${res.metadata.originalName}`);
    } catch {
      toast.error("Failed to store CV file.");
    }
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!form.attachment) {
      toast.error("Please attach your CV/Resume (.pdf, .docx, max 5MB) to apply.");
      return;
    }
    if (!form.consent) {
      toast.error("Please confirm GDPR consent before submitting.");
      return;
    }

    const created = submitLead({
      vertical: "work",
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      targetCountry: job.country,
      source: `Job Board Application (${job.id})`,
      details: {
        jobId: job.id,
        jobTitle: job.title,
        employer: job.employer,
        sector: job.sector,
        experience: form.experienceYears,
        passportStatus: form.passportStatus,
        attachment: form.attachment,
      },
    });
    trackEvent("job_application", { jobId: job.id, country: job.country });
    setAppliedRef(created.referenceId);
    toast.success(`Application submitted! Ref: ${created.referenceId}`);
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title={`${job.title} (${job.country})`}
        description={`Apply for ${job.title} in ${job.location} with ${job.employer}. Salary: ${job.salaryLocal} (${job.salaryUSD}). Visa sponsorship: ${job.visaSponsorship}.`}
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: "Job Board", path: "/work-abroad/jobs" },
          { label: job.id, path: `/work-abroad/jobs/${job.id}` },
        ]}
        jsonLd={jobPostingSchema}
      />

      <div className="bg-[#071F59] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <Link
            to="/work-abroad/jobs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD] hover:text-white mb-5"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Overseas Job Board
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold">
                  {job.visaSponsorship}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-white/85 text-xs font-mono">
                  {job.id}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold mb-2">{job.title}</h1>
              <p className="text-sm sm:text-base text-white/80 font-medium">{job.employer}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setAppliedRef(null);
                setDrawerOpen(true);
              }}
              className="px-7 py-4 rounded-2xl bg-[#C9922A] hover:bg-[#A37218] text-white font-bold text-sm shadow-xl shrink-0 min-h-[44px]"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl -mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Job Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-editorial border border-slate-200 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-slate-200/80">
                <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1">
                  Base Salary (Local &amp; USD)
                </span>
                <p className="text-xl font-extrabold text-[#071F59]">{job.salaryLocal}</p>
                <p className="text-xs font-bold text-[#1E40AF]">{job.salaryUSD}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-slate-200/80">
                <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1">
                  Contract &amp; Location
                </span>
                <p className="text-sm font-extrabold text-[#071F59]">{job.contractLength}</p>
                <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#1E40AF]" /> {job.location}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-[#071F59] mb-3">
                Key Responsibilities
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1E40AF] shrink-0 mt-1" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-[#071F59] mb-3">
                Mandatory Certifications &amp; Qualifications
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {job.certifications.map((c, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <FileCheck2 className="w-4 h-4 text-[#C9922A] shrink-0 mt-1" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Provision Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-200 space-y-4">
            <h3 className="text-base font-extrabold text-[#071F59]">
              Contract Provision Indicators
            </h3>
            <div className="space-y-2.5 text-sm">
              {[
                { label: "Accommodation Provided", ok: job.accommodationProvided },
                { label: "Flight Allowance", ok: job.flightAllowance },
                { label: "Medical Insurance", ok: job.medicalInsurance },
              ].map((p) => (
                <div
                  key={p.label}
                  className="p-3 rounded-xl bg-[#F7F9FC] border border-slate-200/70 flex items-center justify-between"
                >
                  <span className="text-xs font-bold text-slate-700">{p.label}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                      p.ok ? "text-emerald-700" : "text-slate-500"
                    }`}
                  >
                    {p.ok ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Yes
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> No
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#EFF6FF] border border-[#1E40AF]/15 text-xs text-slate-700 space-y-1.5">
              <p className="font-bold text-[#1E40AF] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Experience Required: {job.experienceLevel}
              </p>
              <p className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-slate-500" />
                Skill Category: {job.skillLevel}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setAppliedRef(null);
                setDrawerOpen(true);
              }}
              className="w-full py-3.5 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-bold transition-colors"
            >
              Apply Now With CV
            </button>
          </div>
        </div>
      </div>

      {/* Application Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/65 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#1E40AF]">
                    Direct Employer Application • {job.id}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#071F59] mt-0.5">{job.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 rounded-full bg-slate-100 text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {appliedRef ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                  <h4 className="text-2xl font-extrabold text-[#071F59]">Application Received!</h4>
                  <p className="text-sm text-slate-600">
                    Your CV has been routed directly to our{" "}
                    <strong>Work Abroad Recruitment Desk</strong> for ATS formatting &amp; employer
                    shortlisting.
                  </p>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm font-bold text-[#071F59]">
                    Reference ID: {appliedRef}
                  </div>
                  <div className="flex gap-3 justify-center pt-2">
                    <Link
                      to="/track-status"
                      className="px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold"
                    >
                      Track Status
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Legal Name (As Per Passport) *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+880 1711-..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1E40AF]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Direct Experience
                      </label>
                      <select
                        value={form.experienceYears}
                        onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
                      >
                        <option>1–3 yrs</option>
                        <option>3–5 yrs</option>
                        <option>5+ yrs</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Valid Passport?
                      </label>
                      <select
                        value={form.passportStatus}
                        onChange={(e) => setForm({ ...form, passportStatus: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
                      >
                        <option>Yes</option>
                        <option>Expiring Soon</option>
                        <option>No</option>
                      </select>
                    </div>
                  </div>

                  {/* Mandatory CV Upload */}
                  <div className="p-5 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-center">
                    <UploadCloud className="w-8 h-8 text-[#1E40AF] mx-auto mb-2" />
                    <p className="text-xs font-bold text-[#071F59] mb-1">
                      Mandatory CV / Resume Upload *
                    </p>
                    <p className="text-[11px] text-slate-500 mb-3">.pdf, .docx, .doc (Max 5MB)</p>
                    <label className="inline-block px-4 py-2 rounded-lg bg-[#071F59] text-white text-xs font-bold cursor-pointer">
                      Attach CV
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files[0]) handleFileChange(e.target.files[0]);
                        }}
                      />
                    </label>
                    {form.attachment && (
                      <p className="mt-3 text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                        <FileText className="w-4 h-4" />
                        {form.attachment.originalName} ({form.attachment.sizeKB} KB)
                      </p>
                    )}
                  </div>

                  <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-0.5 accent-[#1E40AF]"
                    />
                    <span>
                      I authorize Bidesh Bari Consultancy to share my redacted skills profile with
                      the verified hiring sponsor for this role.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-bold"
                  >
                    Submit Direct Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
