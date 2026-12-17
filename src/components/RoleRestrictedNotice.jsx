import { ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

const RoleRestrictedNotice = ({ activeRole, requiredRoles }) => (
  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm text-center max-w-lg mx-auto my-8 space-y-4">
    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
      <ShieldAlert className="w-6 h-6" />
    </div>
    <h2 className="text-xl font-extrabold text-[#071F59]">Module Restricted by RBAC Policy</h2>
    <p className="text-sm text-slate-600">
      Your active role (<strong className="text-[#071F59]">{activeRole}</strong>) does not have
      permission to access this module. Permitted roles:{" "}
      <span className="font-semibold">{requiredRoles.join(", ")}</span>.
    </p>
    <Link
      to="/admin"
      className="inline-block px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold"
    >
      Return to Role Dashboard
    </Link>
  </div>
);

export default RoleRestrictedNotice;
