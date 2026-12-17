import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import logoImg from "../../assets/logo 2.png";
import { cn } from "../../lib/utils";

/**
 * Aceternity UI LoaderOne-inspired bouncing wave dots loader.
 */
export function LoaderOne({ className, dotClassName, variant = "brand" }) {
  const shouldReduceMotion = useReducedMotion();

  const transition = (index) => ({
    duration: 0.9,
    repeat: Infinity,
    repeatType: "loop",
    delay: index * 0.18,
    ease: "easeInOut",
  });

  const variantClasses = {
    brand: [
      "border-[#071F59]/30 bg-gradient-to-b from-[#1E40AF] to-[#071F59]",
      "border-[#C9922A]/40 bg-gradient-to-b from-[#F5D38E] to-[#C9922A]",
      "border-[#0D7A6F]/40 bg-gradient-to-b from-[#34D399] to-[#0D7A6F]",
    ],
    light: [
      "border-white/30 bg-gradient-to-b from-white to-blue-200",
      "border-[#F5D38E]/50 bg-gradient-to-b from-[#FFE29A] to-[#C9922A]",
      "border-emerald-200/40 bg-gradient-to-b from-emerald-200 to-emerald-400",
    ],
    neutral: [
      "border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300",
      "border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300",
      "border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300",
    ],
  };

  const dotColors = variantClasses[variant] || variantClasses.brand;

  return (
    <div
      role="status"
      aria-label="Loading content"
      className={cn("flex items-center justify-center gap-2", className)}
    >
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          initial={{ y: 0 }}
          animate={shouldReduceMotion ? { opacity: [0.5, 1, 0.5] } : { y: [0, -10, 0] }}
          transition={transition(index)}
          className={cn(
            "h-3.5 w-3.5 rounded-full border shadow-sm will-change-transform",
            dotColors[index],
            dotClassName
          )}
        />
      ))}
    </div>
  );
}

/**
 * Branded full-screen website boot preloader featuring LoaderOne.
 */
export function WebsitePreloader() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 220 : 720;
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="bbc-site-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-gradient-to-br from-[#05153D] via-[#071F59] to-[#0B2A75] text-white px-4 select-none"
        >
          {/* Ambient glow rings */}
          <div className="absolute w-80 h-80 rounded-full bg-[#C9922A]/15 blur-3xl pointer-events-none" />
          <div className="absolute w-72 h-72 rounded-full bg-[#0D7A6F]/15 blur-3xl translate-x-24 translate-y-16 pointer-events-none" />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center gap-5"
          >
            <div className="bg-white p-3.5 rounded-2xl shadow-2xl border border-white/20">
              <img
                src={logoImg}
                alt="Bidesh Bari Consultancy"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>

            <div>
              <p className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                Bidesh Bari Consultancy
              </p>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5B45B] mt-1">
                Study Abroad &amp; Verified Overseas Careers
              </p>
            </div>

            <div className="pt-2">
              <LoaderOne variant="light" dotClassName="h-4 w-4" />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
