import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Lock } from "lucide-react";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";
import logoImg from "../assets/logo 2.png";
import PageMeta from "../components/PageMeta";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { Login: EmailLogin, GoogleLogin, ResetPassword } = useAuth();
  const { register, handleSubmit, getValues, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from?.pathname || "/";

  const handleForgotPassword = () => {
    const prefill = getValues("email") || "";
    Swal.fire({
      title: "Reset Password",
      input: "email",
      inputValue: prefill,
      inputLabel: "Enter your registered portal email",
      inputPlaceholder: "name@example.com",
      showCancelButton: true,
      confirmButtonText: "Send Reset Link",
      confirmButtonColor: "#071F59",
      inputValidator: (value) => (!value ? "Please enter a valid email address" : undefined),
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        ResetPassword(result.value)
          .then(() => {
            Swal.fire({
              title: "Reset Email Sent",
              text: `Check ${result.value} (and spam folder) for your password reset link.`,
              icon: "success",
              confirmButtonColor: "#071F59",
            });
          })
          .catch((err) => {
            Swal.fire({
              title: "Reset Failed",
              text: err.message,
              icon: "error",
              confirmButtonColor: "#071F59",
            });
          });
      }
    });
  };

  const onSubmit = (data) => {
    EmailLogin(data.email, data.password)
      .then(() => {
        Swal.fire({
          title: "Welcome Back!",
          text: "Signed in to Bidesh Bari Consultancy Portal.",
          icon: "success",
          timer: 1400,
          showConfirmButton: false,
        }).then(() => {
          navigate(redirectTarget, { replace: true });
        });
      })
      .catch((error) => {
        let errorMessage = "Invalid email or password.";
        if (error.code === "auth/user-not-found") errorMessage = "No account found with this email.";
        if (error.code === "auth/wrong-password") errorMessage = "Incorrect password.";
        Swal.fire({
          title: "Sign In Failed",
          text: errorMessage,
          icon: "error",
          confirmButtonColor: "#071F59",
        });
      });
  };

  const handleGoogleSignIn = () => {
    GoogleLogin()
      .then(() => navigate(redirectTarget, { replace: true }))
      .catch((error) => {
        Swal.fire({
          title: "Google Sign-In Error",
          text: error.message,
          icon: "error",
          confirmButtonColor: "#071F59",
        });
      });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[#F7F9FC] py-12 px-4">
      <PageMeta title="Client & Staff Portal Login" />
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-editorial overflow-hidden border border-slate-200">
        {/* Brand Side */}
        <div className="bg-[#071F59] text-white p-8 sm:p-10 hidden md:flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#C9922A]/20 blur-2xl" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="bg-white p-2 rounded-xl">
              <img src={logoImg} alt="Bidesh Bari" className="h-10 w-auto" />
            </div>
            <div>
              <p className="font-extrabold text-lg">Bidesh Bari</p>
              <p className="text-[10px] uppercase tracking-widest text-[#E5B45B]">Consultancy</p>
            </div>
          </div>
          <div className="relative z-10 space-y-3">
            <h2 className="text-3xl font-extrabold leading-tight">
              Client &amp; Advisor Portal
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Sign in to manage consultations, review Study or Work abroad assessments, or access
              role-based Admin CRM dashboards.
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="p-8 sm:p-10">
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF2FB] text-[#071F59] flex items-center justify-center mx-auto mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#071F59]">Sign In</h1>
            <p className="text-xs text-slate-500 mt-1">Access your Bidesh Bari account</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#071F59]"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] font-bold text-[#C9922A] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#071F59] pr-11"
                  {...register("password", { required: "Password is required" })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#071F59]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <span className="text-red-500 text-xs">{errors.password.message}</span>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#071F59] hover:bg-[#0A2567] text-white font-bold text-xs uppercase tracking-widest transition-colors"
            >
              Sign In Securely
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px bg-slate-200 flex-1" />
            <span className="text-[10px] font-bold uppercase text-slate-400">or</span>
            <div className="h-px bg-slate-200 flex-1" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 text-[#071F59] py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
              <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
              <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
              <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-slate-500 mt-6">
            New to Bidesh Bari?{" "}
            <NavLink to="/register" className="text-[#C9922A] font-bold hover:underline">
              Create Client Account
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
