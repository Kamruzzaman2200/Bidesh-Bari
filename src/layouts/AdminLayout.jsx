import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Briefcase,
  ScrollText,
  CalendarCheck,
  FileEdit,
  BarChart3,
  Menu,
  LogOut,
  Home,
  Shield,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import { useConsultancy } from "../hooks/useConsultancy";
import logoImg from "../assets/logo 2.png";

const ROLE_NAV_ACCESS = {
  "Super Admin": ["overview", "leads", "courses", "jobs", "circulars", "bookings", "content", "analytics"],
  "Study Counselor": ["overview", "leads", "courses", "bookings"],
  "Work Recruiter": ["overview", "leads", "jobs", "circulars", "bookings"],
  "Content Editor": ["overview", "circulars", "content"],
};

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logOut } = useAuth();
  const { activeAdminRole, setActiveAdminRole } = useConsultancy();
  const navigate = useNavigate();

  const allowedKeys = ROLE_NAV_ACCESS[activeAdminRole] || ROLE_NAV_ACCESS["Super Admin"];

  const allNavItems = [
    { key: "overview", path: "/admin", end: true, label: "CRM Overview", icon: LayoutDashboard },
    { key: "leads", path: "/admin/leads", label: "Leads Mini-CRM", icon: Users },
    { key: "courses", path: "/admin/courses", label: "Universities & Courses", icon: GraduationCap },
    { key: "jobs", path: "/admin/jobs", label: "Job Vacancy Manager", icon: Briefcase },
    { key: "circulars", path: "/admin/circulars", label: "Job Circulars CMS", icon: ScrollText },
    { key: "bookings", path: "/admin/bookings", label: "Booking Manager", icon: CalendarCheck },
    { key: "content", path: "/admin/content", label: "Content & Guides CMS", icon: FileEdit },
    { key: "analytics", path: "/admin/analytics", label: "Analytics & RBAC Audit", icon: BarChart3 },
  ];

  const visibleNavItems = allNavItems.filter((item) => allowedKeys.includes(item.key));

  const sidebarLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#C9922A] text-white shadow-lg shadow-[#C9922A]/25"
        : "text-white/75 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex">
      <Toaster position="top-right" />

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-[#071F59] flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:flex`}
      >
        <div className="p-5 border-b border-white/10">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="bg-white p-1.5 rounded-xl">
              <img src={logoImg} alt="Bidesh Bari" className="h-9 w-auto" />
            </div>
            <div>
              <p className="text-white font-extrabold text-base leading-tight">Bidesh Bari</p>
              <p className="text-[#E5B45B] text-[10px] font-bold uppercase tracking-widest">
                Admin CRM &amp; CMS
              </p>
            </div>
          </NavLink>
        </div>

        {/* RBAC Role Switcher (For Super Admin Verification) */}
        <div className="px-4 pt-4">
          <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#E5B45B] flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              Active RBAC Role View
            </label>
            <select
              value={activeAdminRole}
              onChange={(e) => setActiveAdminRole(e.target.value)}
              className="w-full px-2.5 py-2 rounded-lg bg-[#05153D] text-white text-xs font-bold border border-white/15 outline-none"
            >
              <option value="Super Admin">Super Admin (Global)</option>
              <option value="Study Counselor">Study Counselor (Study Only)</option>
              <option value="Work Recruiter">Work Recruiter (Work Only)</option>
              <option value="Content Editor">Content Editor (CMS Only)</option>
            </select>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={sidebarLinkClass}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <img
              src={
                user?.photoURL ||
                `https://ui-avatars.com/api/?name=${user?.email?.charAt(0) || "A"}&background=C9922A&color=fff&size=64`
              }
              alt="Staff"
              className="w-9 h-9 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <p className="text-white text-xs font-bold truncate">
                {user?.displayName || "Admin Officer"}
              </p>
              <p className="text-white/50 text-[10px] truncate">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <NavLink
              to="/"
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold"
            >
              <Home className="w-3.5 h-3.5" /> Public Site
            </NavLink>
            <button
              type="button"
              onClick={() => logOut().then(() => navigate("/"))}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-30 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#071F59]"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Bidesh Bari Operations • Role:{" "}
              <span className="text-[#071F59]">{activeAdminRole}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-emerald-800">CRM Sync Active</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
