import { X, ShieldCheck, CheckCircle2, Play, Lock, FileBadge2 } from "lucide-react";

/**
 * Reusable Modal for inspecting Redacted Visa Grant Letters and Video Testimonial previews
 * across Homepage and /success-stories without duplicating UI.
 */
const StoryPreviewModal = ({ story, mode = "visa", onClose }) => {
  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="bg-[#071F59] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            {mode === "visa" ? (
              <FileBadge2 className="w-5 h-5 text-[#E5B45B]" />
            ) : (
              <Play className="w-5 h-5 text-[#E5B45B]" />
            )}
            <span className="text-sm font-bold">
              {mode === "visa"
                ? "Verified Redacted Visa Grant Confirmation"
                : `Client Video Story — ${story.clientName}`}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {mode === "video" ? (
            <>
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video flex flex-col items-center justify-center text-white p-6 text-center">
                <img
                  src={story.avatar}
                  alt={story.clientName}
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="relative z-10 max-w-md space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#C9922A] flex items-center justify-center mx-auto shadow-lg">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E5B45B]">
                    Recorded Client Briefing ({story.videoDuration})
                  </p>
                  <h4 className="text-lg font-bold">{story.institutionOrEmployer}</h4>
                  <p className="text-xs text-white/80 leading-relaxed">{story.videoHighlights}</p>
                </div>
              </div>
              <blockquote className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-700 italic">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
            </>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    Official Visa Decision Extract (PII Redacted)
                  </p>
                  <h4 className="text-lg font-extrabold text-[#071F59] mt-0.5">
                    {story.flag} {story.visaType}
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  GRANTED — {story.approvalDate}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <span className="text-slate-400 block">Applicant Name</span>
                  <span className="font-bold text-[#071F59]">{story.clientName}</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <span className="text-slate-400 block">Passport Reference</span>
                  <span className="font-mono font-bold text-slate-700 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#C9922A]" />
                    {story.passportRedacted} (Masked)
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <span className="text-slate-400 block">Sponsor / Institution</span>
                  <span className="font-bold text-[#071F59]">{story.institutionOrEmployer}</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <span className="text-slate-400 block">Visa Grant ID</span>
                  <span className="font-mono font-bold text-slate-700">{story.grantNumber}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-white p-3 rounded-xl border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-[#0D7A6F] shrink-0" />
                <span>
                  Verified by Bidesh Bari Compliance Desk ({story.embassyPost}). Sensitive biometric,
                  date-of-birth, and residential identifiers are redacted to protect client privacy.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryPreviewModal;
