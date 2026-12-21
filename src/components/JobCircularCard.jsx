import { Building2, Calendar, Clock, Eye, Sparkles } from "lucide-react";

/**
 * Clean executive circular flyer card with zero badge overlap over flyer text
 * and seamless ambient framing matched to 1:1 recruitment flyers.
 */
export default function JobCircularCard({ circular, onSelect, showStatusBadge = false }) {
  return (
    <article className="group h-full bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-[0_18px_40px_-14px_rgba(7,31,89,0.16)] hover:border-blue-300 transition-all duration-300 ease-out hover:-translate-y-1 overflow-hidden flex flex-col">
      {/* Clean Header Strip Above Flyer */}
      <div className="px-4 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-slate-100">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2.5 py-1 rounded-full bg-[#F4F7FC] border border-slate-200/80 text-[11px] font-bold text-[#071F59] shrink-0">
            {circular.flag} {circular.country}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E40AF] uppercase tracking-wider truncate">
            <Building2 size={12} className="shrink-0" />
            <span className="truncate">{circular.company}</span>
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-amber-100 text-[#8A5A0A] text-[11px] font-extrabold shrink-0">
          {circular.vacancies} Posts
        </span>
      </div>

      {/* Square-Friendly Poster Frame with Ambient Blur (Zero Dark Sidebars / Zero Clutter) */}
      <div
        onClick={() => onSelect(circular)}
        className="relative mx-3 mt-3 h-72 sm:h-80 rounded-2xl bg-[#EEF3FA] border border-slate-200/70 overflow-hidden cursor-pointer flex items-center justify-center p-2.5"
      >
        {circular.circularImage ? (
          <>
            <img
              src={circular.circularImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110 pointer-events-none select-none"
            />
            <img
              src={circular.circularImage}
              alt={circular.title}
              loading="lazy"
              className="relative z-10 max-h-full max-w-full object-contain rounded-xl shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </>
        ) : (
          <div className="text-slate-400 text-xs font-semibold">Circular Flyer Preview</div>
        )}

        {/* Hover Inspect Overlay */}
        <div className="absolute inset-0 z-20 bg-[#071F59]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#071F59] text-xs font-extrabold shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform duration-250">
            <Eye size={14} /> Inspect Circular Flyer
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-[#1E40AF] text-[11px] font-bold">
              {circular.jobType}
            </span>
            {showStatusBadge ? (
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  circular.status === "Active"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {circular.status}
              </span>
            ) : (
              <span className="text-[11px] font-mono font-semibold text-slate-400">
                {circular.id}
              </span>
            )}
          </div>

          <h3 className="text-lg font-extrabold text-[#071F59] leading-snug line-clamp-1 group-hover:text-[#1E40AF] transition-colors">
            {circular.title}
          </h3>
          {circular.titleBn ? (
            <p className="text-xs font-semibold text-slate-500 mt-0.5 line-clamp-1">
              {circular.titleBn}
            </p>
          ) : null}

          {/* Pay Strip */}
          <div className="mt-3 p-3 rounded-2xl bg-[#F4F7FC] border border-slate-200/80 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase text-slate-500">Monthly Pay</span>
              <span className="text-base font-extrabold text-emerald-700">{circular.salary}</span>
            </div>
            <p className="text-xs text-slate-600 line-clamp-2">{circular.payDetails}</p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600 font-medium">
            <span className="inline-flex items-center gap-1">
              <Calendar size={13} className="text-[#C9922A] shrink-0" />
              <span>{circular.interviewDate || "Scheduled"}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} className="text-[#1E40AF] shrink-0" />
              <span>{circular.dutyHours || "8h + OT"}</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(circular)}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#071F59] to-[#1E40AF] hover:opacity-95 text-white text-xs font-extrabold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles size={13} /> View Pay &amp; Apply
        </button>
      </div>
    </article>
  );
}
