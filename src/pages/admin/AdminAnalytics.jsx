import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { ShieldCheck, UserPlus, History } from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

const AdminAnalytics = () => {
  const {
    studyLeads,
    workLeads,
    bookings,
    staffRoles,
    auditLogs,
    activeAdminRole,
    addStaffRole,
    updateStaffRole,
  } = useConsultancy();

  const [staffForm, setStaffForm] = useState({
    name: "",
    email: "",
    role: "Study Counselor",
    verticalAccess: "Study Leads, Universities, Study Bookings",
  });

  if (activeAdminRole !== "Super Admin") {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin"]}
      />
    );
  }

  const verticalPie = [
    { name: "Study Abroad Leads", value: studyLeads.length, color: "#0D7A6F" },
    { name: "Work Abroad Leads", value: workLeads.length, color: "#1E40AF" },
  ];

  const countryMap = {};
  [...studyLeads, ...workLeads].forEach((l) => {
    const first = (l.targetCountry || "Other").split(",")[0].trim();
    countryMap[first] = (countryMap[first] || 0) + 1;
  });
  const countryData = Object.entries(countryMap).map(([country, count]) => ({ country, count }));

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!staffForm.name.trim() || !staffForm.email.trim()) return;
    addStaffRole(staffForm);
    setStaffForm({
      name: "",
      email: "",
      role: "Study Counselor",
      verticalAccess: "Study Leads, Universities, Study Bookings",
    });
    toast.success("Staff RBAC role provisioned");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
          Analytics, RBAC Access &amp; System Audit Logs
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Super Admin oversight across Study vs Work demand, role provisioning, and security logs
        </p>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-base font-extrabold text-[#071F59] mb-4">
            Lead Isolation Ratio (Study vs Work)
          </h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={verticalPie}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
              >
                {verticalPie.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 text-xs font-bold mt-2">
            <span className="text-[#0D7A6F]">Study: {studyLeads.length}</span>
            <span className="text-[#1E40AF]">Work: {workLeads.length}</span>
            <span className="text-[#C9922A]">Bookings: {bookings.length}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-base font-extrabold text-[#071F59] mb-4">
            Target Country Demand Breakdown
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={countryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="country" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#071F59" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* RBAC Staff Provisioning */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-extrabold text-[#071F59] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C9922A]" />
            Role-Based Access Control (RBAC) Directory
          </h2>
          <div className="space-y-2.5">
            {staffRoles.map((stf) => (
              <div
                key={stf.id}
                className="p-3.5 rounded-xl bg-[#F7F9FC] border border-slate-200 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-[#071F59]">{stf.name}</p>
                  <p className="text-xs text-slate-500">
                    {stf.email} • {stf.verticalAccess}
                  </p>
                </div>
                <select
                  value={stf.role}
                  onChange={(e) => {
                    updateStaffRole(stf.id, e.target.value);
                    toast.success("Role updated");
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-[#071F59]"
                >
                  <option>Super Admin</option>
                  <option>Study Counselor</option>
                  <option>Work Recruiter</option>
                  <option>Content Editor</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleAddStaff}
          className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
        >
          <h2 className="text-base font-extrabold text-[#071F59] flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-[#0D7A6F]" />
            Provision New Staff Role
          </h2>
          <input
            type="text"
            required
            placeholder="Officer Full Name"
            value={staffForm.name}
            onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            type="email"
            required
            placeholder="officer@bideshbariconsultancy.com"
            value={staffForm.email}
            onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <select
            value={staffForm.role}
            onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
          >
            <option>Study Counselor</option>
            <option>Work Recruiter</option>
            <option>Content Editor</option>
            <option>Super Admin</option>
          </select>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#071F59] text-white text-xs font-bold"
          >
            Assign Staff Role
          </button>
        </form>
      </div>

      {/* Audit Log Inspection */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-extrabold text-[#071F59] flex items-center gap-2">
          <History className="w-5 h-5 text-[#1E40AF]" />
          Recent System Audit Logs
        </h2>
        <div className="space-y-2 text-xs">
          {auditLogs.slice(0, 10).map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex flex-wrap items-center justify-between gap-2"
            >
              <div>
                <span className="font-bold text-[#071F59]">{log.action}</span>
                <span className="text-slate-500 ml-2">→ {log.target}</span>
              </div>
              <div className="text-slate-400 font-mono text-[11px]">
                {log.actor} • {new Date(log.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
