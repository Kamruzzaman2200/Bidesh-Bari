import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "../../lib/utils";

const TEXT_EASE = [0.22, 1, 0.36, 1];

/**
 * Staggered word-by-word masked slide reveal animation for hero headlines.
 */
export function AnimatedHeadlineWords({ text = "", className = "", baseDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const words = String(text).trim().split(/\s+/).filter(Boolean);

  return (
    <>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: shouldReduceMotion ? 0 : baseDelay + idx * 0.055,
              ease: TEXT_EASE,
            }}
            className={cn("inline-block will-change-transform", className)}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/**
 * Compact executive Hero section with spring-smoothed scroll parallax depth
 * on the background imagery and foreground hero typography.
 */
export function HeroParallaxBanner({ backgroundImage, backgroundAlt = "", children, className }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 260, damping: 32, bounce: 0 };

  const bgY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 90]),
    springConfig
  );
  const bgScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [1, shouldReduceMotion ? 1 : 1.08]),
    springConfig
  );
  const textY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 48]),
    springConfig
  );
  const textOpacity = useSpring(
    useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.92, shouldReduceMotion ? 1 : 0.35]),
    springConfig
  );

  return (
    <section
      ref={ref}
      className={cn(
        "relative bg-[#071F59] text-white overflow-hidden pt-16 pb-36 sm:pb-40 lg:pt-24 lg:pb-44",
        className
      )}
    >
      {/* Parallax Campus / Background Layer */}
      <div className="absolute inset-0 overflow-hidden">
        {backgroundImage ? (
          <motion.img
            src={backgroundImage}
            alt={backgroundAlt}
            style={{ y: bgY, scale: bgScale }}
            className="w-full h-full object-cover opacity-20 will-change-transform"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-br from-[#05153D]/95 via-[#071F59]/90 to-[#0A2567]/85" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C9922A]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#0D7A6F]/20 blur-3xl pointer-events-none" />
      </div>

      {/* Parallax Foreground Hero Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
