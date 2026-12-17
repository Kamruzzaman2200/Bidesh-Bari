import { useState } from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle, PhoneCall, X, CheckCircle2, GraduationCap, Briefcase } from "lucide-react";
import toast from "react-hot-toast";
import { buildWhatsAppUrl } from "../utils/analytics";
import { useConsultancy } from "../hooks/useConsultancy";

const FloatingTouchpoints = () => {
  const { pathname } = useLocation();
  const { submitLead } = useConsultancy();
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [vertical, setVertical] = useState(pathname.startsWith("/work-abroad") ? "work" : "study");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+880");
  const [consent, setConsent] = useState(true);
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleOpen = () => {
    setVertical(pathname.startsWith("/work-abroad") ? "work" : "study");
    setSubmittedRef(null);
    setCallbackOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    if (!consent) {
      toast.error("Please accept the privacy consent to request a callback.");
      return;
    }
    const lead = submitLead({
      vertical,
      fullName: name.trim(),
      phone: `${countryCode} ${phone.trim()}`,
      targetCountry: vertical === "study" ? "United Kingdom" : "Germany",
      source: "Floating Callback Micro-Modal",
      details: { callbackPage: pathname },
    });
    setSubmittedRef(lead.referenceId);
    setName("");
    setPhone("");
    toast.success(`Callback scheduled! Reference: ${lead.referenceId}`);
  };

  return (
    <>
      {/* Bottom-Left: Request Callback Widget */}
      <div className="fixed bottom-5 left-5 z-40">
        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#071F59] hover:bg-[#0A2567] text-white text-xs sm:text-sm font-bold shadow-xl shadow-[#071F59]/30 border border-white/15 transition-transform hover:-translate-y-0.5 min-h-[44px]"
        >
          <PhoneCall className="w-4 h-4 text-[#E5B45B]" />
          <span>Request Callback</span>
        </button>
      </div>

      {/* Bottom-Right: Context-Aware WhatsApp Chat Link */}
      <div className="fixed bottom-5 right-5 z-40">
        <a
          href={buildWhatsAppUrl(pathname)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Bidesh Bari"
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#128C7E] hover:bg-[#0D7569] text-white text-xs sm:text-sm font-bold shadow-xl shadow-[#128C7E]/30 transition-transform hover:-translate-y-0.5 min-h-[44px]"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp Advisor</span>
        </a>
      </div>

      {/* Request Callback Micro-Modal */}
      {callbackOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setCallbackOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 relative"
          >
            <button
              type="button"
              onClick={() => setCallbackOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>

            {submittedRef ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#071F59]">Callback Logged!</h3>
                <p className="text-sm text-slate-600">
                  A dedicated{" "}
                  <span className="font-bold">
                    {vertical === "study" ? "Study Abroad Counselor" : "Work Abroad Recruiter"}
                  </span>{" "}
                  will reach out within 30 minutes during office hours.
                </p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-[#071F59]">
                  Reference ID: {submittedRef}
                </div>
                <button
                  type="button"
                  onClick={() => setCallbackOpen(false)}
                  className="w-full py-3 rounded-xl bg-[#071F59] text-white text-sm font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#C9922A] mb-1">
                  Rapid Telephone Advisory
                </p>
                <h3 className="text-xl font-extrabold text-[#071F59] mb-4">
                  Request a Free Callback
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Strict Vertical Separation Toggle */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Select Advisory Department *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setVertical("study")}
                        className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                          vertical === "study"
                            ? "border-[#0D7A6F] bg-[#ECF8F6] text-[#0D7A6F]"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <GraduationCap className="w-4 h-4" />
                        Study Abroad
                      </button>
                      <button
                        type="button"
                        onClick={() => setVertical("work")}
                        className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                          vertical === "work"
                            ? "border-[#1E40AF] bg-[#EFF6FF] text-[#1E40AF]"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <Briefcase className="w-4 h-4" />
                        Work Abroad
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#071F59] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="px-2.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold outline-none"
                      >
                        <option value="+880">🇧🇩 +880</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+1">🇨🇦/🇺🇸 +1</option>
                        <option value="+61">🇦🇺 +61</option>
                        <option value="+49">🇩🇪 +49</option>
                        <option value="+971">🇦🇪 +971</option>
                      </select>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="1912-150992"
                        className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#071F59] outline-none text-sm"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 accent-[#071F59]"
                    />
                    <span>
                      I consent to Bidesh Bari Consultancy processing my contact details for
                      advisory callback under GDPR & Personal Data Protection rules.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white font-bold text-sm transition-colors"
                  >
                    Call Me Back
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingTouchpoints;
