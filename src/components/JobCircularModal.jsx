import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  Users,
  X,
  ZoomIn,
  FileText,
  UploadCloud,
} from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../hooks/useConsultancy";
import { AGENCY_CONTACT, validateUploadFile } from "../utils/analytics";
import { saveAttachmentFile } from "../utils/cvStorage";

function CircularModalContent({ circular, onClose }) {
  const { submitLead } = useConsultancy();
  const [imageTab, setImageTab] = useState("flyer");
  const [zoomed, setZoomed] = useState(false);
  const [submittedCode, setSubmittedCode] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    passportStatus: "Valid Passport (1+ Year)",
    experienceYears: "2–5 Years Experience",
    notes: "",
    attachment: null,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed, onClose]);

  const activeImg =
    imageTab === "notice" && circular.officialNoticeImage
      ? circular.officialNoticeImage
      : circular.circularImage;

  const handleCvUpload = async (file) => {
    const res = validateUploadFile(file);
    if (!res.valid) {
      toast.error(res.error);
      return;
    }
    try {
      await saveAttachmentFile(res.metadata.storageKey, file);
      setForm((p) => ({ ...p, attachment: { ...res.metadata, storedInVault: true } }));
      toast.success(`CV attached: ${res.metadata.originalName}`);
    } catch {
      toast.error("Failed to save uploaded CV.");
    }
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) {
      toast.error("Please enter your full name and mobile number.");
      return;
    }
    const created = submitLead({
      vertical: "work",
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || "applicant@bideshbari.local",
      targetCountry: circular.country,
      source: `Job Circular (${circular.id})`,
      details: {
        role: circular.title,
        employer: circular.company,
        salaryPackage: circular.salary,
        passportStatus: form.passportStatus,
        experience: form.experienceYears,
        ...(form.notes.trim() ? { notes: form.notes.trim() } : {}),
        ...(form.attachment ? { attachment: form.attachment } : {}),
      },
    });
    setSubmittedCode(created.referenceId);
    toast.success(`Application registered for ${circular.title}! Tracking ID: ${created.referenceId}`);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#041132]/80 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="circular-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Top Header */}
        <div className="bg-gradient-to-r from-[#071F59] via-[#0E2F7A] to-[#1E40AF] text-white px-5 sm:px-7 py-4 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20">
                {circular.flag} {circular.country}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C9922A] text-[#071F59] font-bold">
                {circular.jobType}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-100 border border-emerald-300/30">
                {circular.vacancies} Vacancies
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200">
                ID: {circular.id}
              </span>
            </div>
            <h2 id="circular-modal-title" className="text-xl sm:text-2xl font-extrabold leading-tight">
              {circular.title}
              {circular.titleBn ? (
                <span className="block sm:inline sm:ml-2 text-sm sm:text-base font-medium text-amber-200">
                  ({circular.titleBn})
                </span>
              ) : null}
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 mt-1 flex items-center gap-1.5">
              <Building2 size={14} className="text-[#F5D38E] shrink-0" />
              <span>{circular.company}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close job circular dialog"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F7F9FC]">
          {/* Left Column: Flyer Image + Role Specs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setImageTab("flyer")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      imageTab === "flyer"
                        ? "bg-[#071F59] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Original Job Circular
                  </button>
                  {circular.officialNoticeImage ? (
                    <button
                      type="button"
                      onClick={() => setImageTab("notice")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        imageTab === "notice"
                          ? "bg-[#071F59] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      Official Delegate Notice
                    </button>
                  ) : null}
                </div>
                {activeImg ? (
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
                  >
                    <ZoomIn size={14} /> Full Screen Flyer
                  </button>
                ) : null}
              </div>

              <div
                onClick={() => activeImg && setZoomed(true)}
                className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-200 flex items-center justify-center max-h-[380px] cursor-zoom-in group"
              >
                {activeImg ? (
                  <img
                    src={activeImg}
                    alt={`${circular.title} circular flyer`}
                    className="w-full max-h-[380px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="py-20 text-center text-slate-400 text-sm">
                    No circular flyer image attached.
                  </div>
                )}
              </div>
            </div>

            {/* Compensation & Key Facts Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-xl p-3.5 border border-slate-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <DollarSign size={13} className="text-emerald-600" /> Basic Pay
                </p>
                <p className="text-base font-extrabold text-[#071F59] mt-1">{circular.salary}</p>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-slate-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Users size={13} className="text-blue-600" /> Total Posts
                </p>
                <p className="text-base font-extrabold text-[#071F59] mt-1">{circular.vacancies} Persons</p>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-slate-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Calendar size={13} className="text-amber-600" /> Interview
                </p>
                <p className="text-sm font-extrabold text-[#071F59] mt-1">{circular.interviewDate || "Scheduled"}</p>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-slate-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Clock size={13} className="text-indigo-600" /> Duty & Age
                </p>
                <p className="text-xs font-bold text-[#071F59] mt-1">
                  {circular.dutyHours || "8 Hours + OT"}
                  {circular.ageLimit ? ` • Age ${circular.ageLimit}` : ""}
                </p>
              </div>
            </div>

            {/* Pay Details, Benefits & Requirements */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div>
                <h3 className="text-sm font-extrabold text-[#071F59] flex items-center gap-2">
                  <FileCheck2 size={16} className="text-[#C9922A]" /> Pay Details & Employer Benefits
                </h3>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{circular.payDetails}</p>
                {circular.benefits ? (
                  <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mt-2.5">
                    Benefits: {circular.benefits}
                  </p>
                ) : null}
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-[#071F59] flex items-center gap-2">
                  <Briefcase size={16} className="text-[#1E40AF]" /> Role Overview
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{circular.description}</p>
              </div>

              {Array.isArray(circular.requirements) && circular.requirements.length > 0 ? (
                <div>
                  <h3 className="text-sm font-extrabold text-[#071F59] mb-2 flex items-center gap-2">
                    <UserCheck size={16} className="text-[#1E40AF]" /> Candidate Requirements
                  </h3>
                  <ul className="space-y-1.5">
                    {circular.requirements.map((req, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right Column: Direct Registration / Apply Form */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm sticky top-0">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
                <ShieldCheck size={15} /> Direct Delegate Interview Registration
              </div>
              <h3 className="text-lg font-extrabold text-[#071F59] mt-1">
                Apply for {circular.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Submit your details to reserve your interview slot with our recruitment desk.
              </p>

              {submittedCode ? (
                <div className="mt-5 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 size={36} className="text-emerald-600 mx-auto" />
                  <h4 className="font-extrabold text-[#071F59]">Registration Confirmed</h4>
                  <p className="text-xs text-slate-600">
                    Your tracking reference ID is{" "}
                    <span className="font-mono font-bold text-[#071F59]">{submittedCode}</span>. Bring your
                    original passport, 2 photographs, and trade certificates to our office before the interview date.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedCode(null)}
                    className="text-xs font-bold text-[#1E40AF] hover:underline cursor-pointer"
                  >
                    Submit another candidate
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="mt-4 space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name (as per Passport) *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g., Md. Rakibul Islam"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="01XXXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="name@email.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Passport Status</label>
                      <select
                        value={form.passportStatus}
                        onChange={(e) => setForm((p) => ({ ...p, passportStatus: e.target.value }))}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      >
                        <option>Valid Passport (1+ Year)</option>
                        <option>MRP / E-Passport Ready</option>
                        <option>Renewal in Progress</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Gulf / Trade Experience</label>
                      <select
                        value={form.experienceYears}
                        onChange={(e) => setForm((p) => ({ ...p, experienceYears: e.target.value }))}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      >
                        <option>1–2 Years Experience</option>
                        <option>2–5 Years Experience</option>
                        <option>5+ Years GCC Experience</option>
                        <option>Fresher / Trade Certified</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Trade Certificate / Additional Notes
                    </label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                      placeholder="Mention GCC experience, BMET/Technical card, or license details..."
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-300 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-600 min-w-0">
                      <FileText size={15} className="text-[#1E40AF] shrink-0" />
                      <span className="truncate font-medium">
                        {form.attachment
                          ? `${form.attachment.originalName} (${form.attachment.sizeKB} KB)`
                          : "Attach CV / Passport Copy (Optional, PDF/DOCX/JPG)"}
                      </span>
                    </div>
                    <label className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#1E40AF] text-[11px] font-bold text-[#071F59] inline-flex items-center gap-1 cursor-pointer shrink-0">
                      <UploadCloud size={13} />
                      {form.attachment ? "Change" : "Upload CV"}
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files?.[0]) handleCvUpload(e.target.files[0]);
                        }}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#071F59] to-[#1E40AF] hover:opacity-95 text-white font-bold text-sm shadow-lg transition-all cursor-pointer"
                  >
                    Submit Circular Application
                  </button>
                </form>
              )}

              {/* Direct Agency Contact Strip */}
              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                <p className="font-bold text-[#071F59] uppercase tracking-wider text-[11px]">
                  Direct Recruitment Desk
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={AGENCY_CONTACT.phoneHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#071F59] font-semibold"
                  >
                    <Phone size={13} /> {AGENCY_CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={AGENCY_CONTACT.emailHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#071F59] font-semibold"
                  >
                    <Mail size={13} /> {AGENCY_CONTACT.email}
                  </a>
                </div>
                <p className="flex items-start gap-1.5 text-[11px] text-slate-500 pt-1">
                  <MapPin size={13} className="shrink-0 mt-0.5 text-[#C9922A]" />
                  <span>Gulshan-2 & Motijheel Desk, Dhaka — Bring original passport on interview day.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Image Lightbox */}
      {zoomed && activeImg ? (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            setZoomed(false);
          }}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close full screen flyer"
          >
            <X size={20} />
          </button>
          <img
            src={activeImg}
            alt={`${circular.title} full size flyer`}
            className="max-w-full max-h-[92vh] object-contain rounded-lg shadow-2xl"
          />
        </div>
      ) : null}
    </div>
  );
}

export default function JobCircularModal({ circular, onClose }) {
  return (
    <AnimatePresence>
      {circular ? (
        <CircularModalContent key={circular.id} circular={circular} onClose={onClose} />
      ) : null}
    </AnimatePresence>
  );
}
