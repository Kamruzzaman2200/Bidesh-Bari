import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useConsultancy } from "../hooks/useConsultancy";
import { LoaderOne } from "./ui/Loader";

const SUPER_ADMIN_EMAIL = "sohel.eightb@gmail.com";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { staffRoles } = useConsultancy();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F9FC]">
        <div className="text-center space-y-4">
          <LoaderOne variant="brand" dotClassName="h-4 w-4" />
          <p className="text-[#071F59]/75 text-xs font-bold uppercase tracking-widest">
            Verifying Access...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const isAuthorized =
    user.email?.toLowerCase() === SUPER_ADMIN_EMAIL ||
    staffRoles.some(
      (s) => s.status === "Active" && s.email.toLowerCase() === user.email?.toLowerCase()
    );

  if (!isAuthorized) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default AdminRoute;
