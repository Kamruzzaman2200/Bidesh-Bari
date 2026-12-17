import { useState } from "react";
import { Shield, SlidersHorizontal, X } from "lucide-react";
import { useConsultancy } from "../hooks/useConsultancy";

function readInitialConsent() {
  try {
    const saved = localStorage.getItem("bbc_cookie_consent");
    if (!saved) return { hasSaved: false, analytics: true, marketing: false };
    const parsed = JSON.parse(saved);
    return {
      hasSaved: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return { hasSaved: false, analytics: true, marketing: false };
  }
}

const CookieConsent = () => {
  const { cookieModalOpen, setCookieModalOpen } = useConsultancy();
  const [initial] = useState(readInitialConsent);
  const [showBanner, setShowBanner] = useState(!initial.hasSaved);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(initial.analytics);
  const [marketingEnabled, setMarketingEnabled] = useState(initial.marketing);

  const savePreferences = (analytics, marketing) => {
    const payload = {
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem("bbc_cookie_consent", JSON.stringify(payload));
    setAnalyticsEnabled(analytics);
    setMarketingEnabled(marketing);
    setShowBanner(false);
    setCookieModalOpen(false);
  };

  if (!showBanner && !cookieModalOpen) return null;

  return (
    <>
      {showBanner && !cookieModalOpen && (
        <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:max-w-lg z-50 bg-white rounded-2xl shadow-2xl border border-slate-200 p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#071F59]/10 text-[#071F59] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-[#071F59]">Privacy &amp; Cookie Controls</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                We use essential cookies to keep Study &amp; Work assessments functioning cleanly, and
                optional analytics scripts (blocked until consent) to improve advisory matching.
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => savePreferences(true, true)}
                  className="px-4 py-2 rounded-lg bg-[#071F59] hover:bg-[#0A2567] text-white text-xs font-bold transition-colors"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences(false, false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-bold text-[#071F59] hover:underline"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Customize
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {cookieModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setCookieModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#071F59]">Cookie &amp; Script Preferences</h3>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#071F59]">Essential Session Cookies</p>
                  <p className="text-xs text-slate-500">Required for portal authentication &amp; assessment state.</p>
                </div>
                <span className="text-[11px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Always On
                </span>
              </div>

              <label className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between cursor-pointer">
                <div className="pr-4">
                  <p className="font-bold text-[#071F59]">GA4 &amp; GTM Analytics</p>
                  <p className="text-xs text-slate-500">Measures funnel conversion without sharing PII.</p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="toggle toggle-sm toggle-primary"
                />
              </label>

              <label className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between cursor-pointer">
                <div className="pr-4">
                  <p className="font-bold text-[#071F59]">Conversion Pixels</p>
                  <p className="text-xs text-slate-500">Remains blocked unless explicitly enabled.</p>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="toggle toggle-sm toggle-primary"
                />
              </label>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => savePreferences(false, false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analyticsEnabled, marketingEnabled)}
                className="flex-1 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent;
