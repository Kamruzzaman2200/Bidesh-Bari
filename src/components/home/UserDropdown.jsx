import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { LayoutDashboard, FileCheck2, CalendarCheck, LogOut } from "lucide-react";
import { useConsultancy } from "../../hooks/useConsultancy";

export const UserDropdown = () => {
  const { user, logOut } = useAuth();
  const { staffRoles } = useConsultancy();

  const isStaff =
    user?.email === "sohel.eightb@gmail.com" ||
    staffRoles.some((s) => s.email.toLowerCase() === (user?.email || "").toLowerCase());

  const handleLogout = () => {
    logOut().catch((error) => console.error("Error logging out:", error));
  };

  return (
    <div className="dropdown dropdown-end shrink-0">
      <div
        tabIndex={0}
        role="button"
        aria-label="Open account menu"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-[#071F59]/20 hover:border-[#C9922A] transition-all duration-200 shadow-sm cursor-pointer bg-slate-100"
      >
        <img
          alt="User avatar"
          className="w-full h-full object-cover"
          src={
            user?.photoURL ||
            `https://ui-avatars.com/api/?name=${
              user?.email ? user.email.charAt(0).toUpperCase() : "B"
            }&background=071F59&color=ffffff&size=128`
          }
          referrerPolicy="no-referrer"
        />
      </div>

      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content mt-3 z-[60] p-3 shadow-2xl bg-white border border-slate-200 rounded-2xl w-64 space-y-1"
      >
        <li className="px-3 py-2.5 border-b border-slate-100 mb-1 cursor-default hover:bg-transparent">
          <div>
            <span className="font-bold text-[#071F59] block truncate text-sm">
              {user?.displayName || "Bidesh Bari Client"}
            </span>
            <span className="text-xs text-slate-500 block truncate font-medium mt-0.5">
              {user?.email}
            </span>
          </div>
        </li>

        <li>
          <NavLink
            to="/track-status"
            className="hover:bg-slate-50 hover:text-[#071F59] transition-colors rounded-xl text-sm font-semibold text-slate-700 py-2.5 flex items-center gap-2.5"
          >
            <FileCheck2 className="w-4 h-4 text-[#0D7A6F]" />
            Track Visa Status
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/book-consultation"
            className="hover:bg-slate-50 hover:text-[#071F59] transition-colors rounded-xl text-sm font-semibold text-slate-700 py-2.5 flex items-center gap-2.5"
          >
            <CalendarCheck className="w-4 h-4 text-[#C9922A]" />
            Book Consultation
          </NavLink>
        </li>

        {isStaff && (
          <li>
            <NavLink
              to="/admin"
              className="hover:bg-[#EEF2FB] text-[#071F59] transition-colors rounded-xl text-sm font-bold py-2.5 flex items-center gap-2.5"
            >
              <LayoutDashboard className="w-4 h-4 text-[#071F59]" />
              Admin CRM & CMS
            </NavLink>
          </li>
        )}

        <li className="mt-1 border-t border-slate-100 pt-2">
          <button
            onClick={handleLogout}
            className="hover:bg-red-50 hover:text-red-600 transition-colors rounded-xl text-xs font-bold text-red-500 py-2.5 uppercase tracking-wider flex items-center gap-2.5"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};
