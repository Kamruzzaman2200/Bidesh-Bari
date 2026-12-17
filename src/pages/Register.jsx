import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";
import logoImg from "../assets/logo 2.png";
import PageMeta from "../components/PageMeta";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { CreateUser, GoogleLogin } = useAuth();
  const { register, handleSubmit, getValues, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    CreateUser(data.email, data.password)
      .then(() => {
        Swal.fire({
          title: "Account Created!",
          text: "Welcome to Bidesh Bari Consultancy Portal.",
          icon: "success",
          confirmButtonColor: "#071F59",
        }).then(() => navigate("/"));
      })
      .catch((error) => {
        let errorMessage = "Unable to register.";
        if (error.code === "auth/email-already-in-use") errorMessage = "Email already registered.";
        if (error.code === "auth/weak-password") errorMessage = "Password is too weak.";
        Swal.fire({
          title: "Registration Failed",
          text: errorMessage,
          icon: "error",
          confirmButtonColor: "#071F59",
        });
      });
  };

  const handleGoogleSignIn = () => {
    GoogleLogin()
      .then(() => navigate("/"))
      .catch((error) => {
        Swal.fire({
          title: "Google Sign-In Failed",
          text: error.message,
          icon: "error",
          confirmButtonColor: "#071F59",
        });
      });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[#F7F9FC] py-12 px-4">
      <PageMeta title="Create Client Account" />
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-editorial overflow-hidden border border-slate-200">
        <div className="p-8 sm:p-10">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF2FB] text-[#071F59] flex items-center justify-center mx-auto mb-3">
              <UserPlus className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#071F59]">Create Client Account</h1>
            <p className="text-xs text-slate-500 mt-1">Track assessments &amp; consultations</p>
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
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#071F59] pr-11"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "At least 6 characters" },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <span className="text-red-500 text-xs">{errors.password.message}</span>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#071F59] pr-11"
                  {...register("confirmPassword", {
                    required: "Confirm password",
                    validate: (val) => val === getValues("password") || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="text-red-500 text-xs">{errors.confirmPassword.message}</span>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#071F59] hover:bg-[#0A2567] text-white font-bold text-xs uppercase tracking-widest transition-colors"
            >
              Register Account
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
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 text-[#071F59] py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-50"
          >
            Continue with Google
          </button>

          <p className="text-center text-xs text-slate-500 mt-6">
            Already registered?{" "}
            <NavLink to="/login" className="text-[#C9922A] font-bold hover:underline">
              Sign In
            </NavLink>
          </p>
        </div>

        <div className="bg-[#071F59] text-white p-8 sm:p-10 hidden md:flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl">
              <img src={logoImg} alt="Bidesh Bari" className="h-10 w-auto" />
            </div>
            <div>
              <p className="font-extrabold text-lg">Bidesh Bari</p>
              <p className="text-[10px] uppercase tracking-widest text-[#E5B45B]">Consultancy</p>
            </div>
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold leading-tight">
              Begin Your Global Journey
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Create your profile for streamlined university shortlisting, overseas job
              applications, and real-time visa milestone tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
