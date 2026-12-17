import { useState } from "react";
import { Calendar, Clock, Video, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

const AdminBookings = () => {
  const { bookings, counselors, activeAdminRole, updateBooking } = useConsultancy();
  const [verticalFilter, setVerticalFilter] = useState("all");

  if (activeAdminRole === "Content Editor") {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin", "Study Counselor", "Work Recruiter"]}
      />
    );
  }

  const isStudyLocked = activeAdminRole === "Study Counselor";
  const isWorkLocked = activeAdminRole === "Work Recruiter";

  const scoped = bookings.filter((b) => {
    if (isStudyLocked && b.vertical !== "study") return false;
    if (isWorkLocked && b.vertical !== "work") return false;
    if (verticalFilter !== "all" && b.vertical !== verticalFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F59]">
            Consultation Booking Manager
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Cancel, reschedule, or reassign sessions across Study Counselors and Work Recruiters
          </p>
        </div>

        {!isStudyLocked && !isWorkLocked && (
          <div className="flex gap-2">
            {["all", "study", "work"].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVerticalFilter(v)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize ${
                  verticalFilter === v
                    ? "bg-[#071F59] text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {v === "all" ? "All Bookings" : `${v} Desk`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {scoped.map((b) => {
          const matchingCounselors = counselors.filter((c) => c.vertical === b.vertical);
          return (
            <div
              key={b.id}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
            >
              <div className="lg:col-span-5 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#071F59]">{b.referenceId}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      b.vertical === "study"
                        ? "bg-[#ECF8F6] text-[#0D7A6F]"
                        : "bg-[#EFF6FF] text-[#1E40AF]"
                    }`}
                  >
                    {b.vertical}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      b.status === "Confirmed"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#071F59]">{b.clientName}</h3>
                <p className="text-xs text-slate-500">
                  {b.clientEmail} • {b.clientPhone}
                </p>
                {b.objectives && (
                  <p className="text-xs text-slate-600 italic line-clamp-2">&ldquo;{b.objectives}&rdquo;</p>
                )}
              </div>

              <div className="lg:col-span-4 space-y-2 text-xs">
                <p className="flex items-center gap-1.5 font-semibold text-[#071F59]">
                  {b.modality === "Virtual" ? (
                    <Video className="w-4 h-4 text-[#1E40AF]" />
                  ) : (
                    <MapPin className="w-4 h-4 text-[#C9922A]" />
                  )}
                  {b.branchName}
                </p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="date"
                    value={b.date}
                    onChange={(e) => {
                      updateBooking(b.id, { date: e.target.value });
                      toast.success("Booking date rescheduled");
                    }}
                    className="px-2 py-1 rounded-lg border border-slate-200 text-xs font-bold"
                  />
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-bold text-[#071F59]">{b.timeSlot}</span>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                    Assigned Counselor (Reassign)
                  </label>
                  <select
                    value={b.counselorId}
                    onChange={(e) => {
                      const next = matchingCounselors.find((c) => c.id === e.target.value);
                      updateBooking(b.id, {
                        counselorId: e.target.value,
                        counselorName: next?.name || b.counselorName,
                      });
                      toast.success(`Reassigned to ${next?.name}`);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-[#071F59]"
                  >
                    {matchingCounselors.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                {b.status === "Confirmed" ? (
                  <button
                    type="button"
                    onClick={() => {
                      updateBooking(b.id, { status: "Cancelled" });
                      toast.success("Booking cancelled");
                    }}
                    className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold"
                  >
                    Cancel Session
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      updateBooking(b.id, { status: "Confirmed" });
                      toast.success("Booking restored");
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold"
                  >
                    Restore Confirmed
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminBookings;
