import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingTouchpoints from "../components/FloatingTouchpoints";
import CookieConsent from "../components/CookieConsent";
import { RouteProgressBar } from "../components/MotionPrimitives";

const Mainlayout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetEl = document.getElementById(hash.slice(1));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0F172A]">
      <RouteProgressBar />
      <Toaster position="top-right" />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingTouchpoints />
      <CookieConsent />
    </div>
  );
};

export default Mainlayout;
