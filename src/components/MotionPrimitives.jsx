import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLocation } from "react-router-dom";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

/**
 * Lightweight branded top progress indicator on route change (max 600ms <= 800ms spec).
 */
export const RouteProgressBar = () => {
  const { pathname } = useLocation();

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[3px] bg-transparent pointer-events-none">
      <motion.div
        key={pathname}
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: [1, 1, 0] }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        style={{ transformOrigin: "left" }}
        className="h-full bg-gradient-to-r from-[#071F59] via-[#C9922A] to-[#0D7A6F]"
      />
    </div>
  );
};

/**
 * Section Entrances: translateY(24px) -> 0, opacity 0 -> 1, easeOutExpo, 600ms.
 */
export const RevealSection = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Grid Staggering: 100ms sequential stagger per sibling card.
 */
export const StaggerGrid = ({ children, className = "" }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.05 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.1,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = "" }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: EASE_OUT_EXPO },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Timeline Items: alternating slide-in (odd: -20px, even: +20px) + opacity fade.
 */
export const TimelineReveal = ({ children, index = 0, className = "" }) => {
  const fromX = index % 2 === 0 ? -20 : 20;
  return (
    <motion.div
      initial={{ opacity: 0, x: fromX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated Impact Counter: triggers in viewport, 2-second ease-out numerical transition from 0.
 */
export const AnimatedCounter = ({ target, suffix = "", durationMs = 2000 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(Math.round(target * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

/**
 * Layout-matching shimmering Skeleton Card (1.5s gradient shimmer).
 */
export const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-sm">
    <div className="flex items-center justify-between">
      <div className="h-4 w-28 rounded-full skeleton-shimmer" />
      <div className="h-6 w-16 rounded-full skeleton-shimmer" />
    </div>
    <div className="h-6 w-4/5 rounded-lg skeleton-shimmer" />
    <div className="h-4 w-3/5 rounded-lg skeleton-shimmer" />
    <div className="grid grid-cols-2 gap-3 pt-2">
      <div className="h-10 rounded-xl skeleton-shimmer" />
      <div className="h-10 rounded-xl skeleton-shimmer" />
    </div>
    <div className="h-10 w-full rounded-xl skeleton-shimmer" />
  </div>
);
