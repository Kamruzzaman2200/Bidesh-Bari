import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { GraduationCap, Briefcase, CalendarCheck, Award, ArrowRight } from "lucide-react";
import { useConsultancy } from "../../hooks/useConsultancy";
import { LEAD_STAGES } from "../../data/consultancyData";

const AdminDashboard = () => {
  const { studyLeads, workLeads, courses, jobs, bookings, blogs, stories, destinations, activeAdminRole } = useConsultancy();

  const isStudyOnly = activeAdminRole === "Study Counselor";
  const isWorkOnly = activeAdminRole === "Work Recruiter";
  const isContentOnly = activeAdminRole === "Content Editor";

  if (isContentOnly) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
              Content &amp; Marketing Assets Overview
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Scoped for <strong>Content Editor</strong> — client leads &amp; bookings are isolated.
            </p>
          </div>
          <Link
            to="/admin/content"
            className="px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center gap-1.5 self-start"
          >
            Open Content CMS <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {[
            { label: "Destination Guides", val: destinations.length, note: "Study & Work profiles" },
            { label: "Published Blog Bulletins", val: blogs.length, note: "News, Policy & Scholarships" },
            { label: "Verified Visa Stories", val: stories.length, note: "Redacted gallery cards" },
            { label: "Split FAQ Categories", val: 2, note: "Study vs Work isolated" },
          ].map((c) => (
            <div key={c.label} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <p className="text-3xl font-extrabold text-[#071F59]">{c.val}</p>
              <p className="text-xs font-bold text-slate-600 mt-1">{c.label}</p>
              <p className="text-[11px] text-[#C9922A] mt-0.5">{c.note}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const stageChartData = LEAD_STAGES.map((stage) => ({
    stage: stage.replace(" Received", "").replace(" Complete", ""),
    study: isWorkOnly ? 0 : studyLeads.filter((l) => l.stage === stage).length,
    work: isStudyOnly ? 0 : workLeads.filter((l) => l.stage === stage).length,
  }));

  const weeklyTrend = [
    { day: "Mon", study: 6, work: 4 },
    { day: "Tue", study: 9, work: 7 },
    { day: "Wed", study: 7, work: 8 },
    { day: "Thu", study: 11, work: 6 },
    { day: "Sat", study: 14, work: 9 },
    { day: "Sun", study: studyLeads.length + 5, work: workLeads.length + 4 },
  ];

  const scopedBookings = bookings.filter((b) =>
    isStudyOnly ? b.vertical === "study" : isWorkOnly ? b.vertical === "work" : true
  );

  const visibleLeads = [
    ...(isWorkOnly ? [] : studyLeads),
    ...(isStudyOnly ? [] : workLeads),
  ].slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
            Consultancy Operations Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Scoped for <strong>{activeAdminRole}</strong> — Study Abroad &amp; Work Abroad queues
            remain strictly segregated.
          </p>
        </div>
        <Link
          to="/admin/leads"
          className="px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center gap-1.5 self-start"
        >
          Open Lead Kanban CRM <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {!isWorkOnly && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#ECF8F6] text-[#0D7A6F] flex items-center justify-center mb-3">
              <GraduationCap className="w-5 h-5" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F59]">{studyLeads.length}</p>
            <p className="text-xs font-bold text-slate-600 mt-1">Active Study Abroad Leads</p>
            <p className="text-[11px] text-[#0D7A6F] mt-0.5">{courses.length} cataloged programs</p>
          </div>
        )}

        {!isStudyOnly && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center mb-3">
              <Briefcase className="w-5 h-5" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F59]">{workLeads.length}</p>
            <p className="text-xs font-bold text-slate-600 mt-1">Active Work Abroad Leads</p>
            <p className="text-[11px] text-[#1E40AF] mt-0.5">
              {jobs.filter((j) => j.status === "Active").length} active job vacancies
            </p>
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#FBF5E8] text-[#C9922A] flex items-center justify-center mb-3">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F59]">{scopedBookings.length}</p>
          <p className="text-xs font-bold text-slate-600 mt-1">Scheduled Consultations</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Virtual &amp; Branch Appointments</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FB] text-[#071F59] flex items-center justify-center mb-3">
            <Award className="w-5 h-5" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F59]">94.6%</p>
          <p className="text-xs font-bold text-slate-600 mt-1">Audit Compliance Rate</p>
          <p className="text-[11px] text-slate-400 mt-0.5">CAS / CoS / Blue Card Verified</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-base font-extrabold text-[#071F59] mb-1">
            Weekly Inquiry Intake (Study vs Work)
          </h3>
          <p className="text-xs text-slate-400 mb-4">Segregated conversion trajectory</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              {!isWorkOnly && (
                <Area type="monotone" dataKey="study" stroke="#0D7A6F" fill="#0D7A6F" fillOpacity={0.18} name="Study Leads" />
              )}
              {!isStudyOnly && (
                <Area type="monotone" dataKey="work" stroke="#1E40AF" fill="#1E40AF" fillOpacity={0.18} name="Work Leads" />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-base font-extrabold text-[#071F59] mb-1">
            Pipeline Distribution by Stage
          </h3>
          <p className="text-xs text-slate-400 mb-4">Current files across 6 CRM milestones</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stageChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="stage" tick={{ fontSize: 10 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              {!isWorkOnly && <Bar dataKey="study" fill="#0D7A6F" radius={[6, 6, 0, 0]} name="Study" />}
              {!isStudyOnly && <Bar dataKey="work" fill="#1E40AF" radius={[6, 6, 0, 0]} name="Work" />}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Scoped Leads */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-base font-extrabold text-[#071F59] mb-4">Recent Lead Activity</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="pb-3 pr-4">Reference ID</th>
                <th className="pb-3 pr-4">Client</th>
                <th className="pb-3 pr-4">Vertical</th>
                <th className="pb-3 pr-4">Destination</th>
                <th className="pb-3">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleLeads.map((l) => (
                <tr key={l.id}>
                  <td className="py-3 pr-4 font-mono text-xs font-bold text-[#071F59]">
                    {l.referenceId}
                  </td>
                  <td className="py-3 pr-4 font-semibold text-slate-800">{l.fullName}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        l.vertical === "study"
                          ? "bg-[#ECF8F6] text-[#0D7A6F]"
                          : "bg-[#EFF6FF] text-[#1E40AF]"
                      }`}
                    >
                      {l.vertical === "study" ? "Study" : "Work"}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-600">{l.targetCountry}</td>
                  <td className="py-3 text-xs font-bold text-[#C9922A]">{l.stage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
