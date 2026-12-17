import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

const PROFESSIONAL_AUTO_SLIDE_MS = 4200;

function CarouselSlide({ slide, index, current, handleSlideClick, renderSlideContent }) {
  const slideRef = useRef(null);
  const xRef = useRef(0);
  const yRef = useRef(0);
  const frameRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const animate = () => {
      if (slideRef.current) {
        slideRef.current.style.setProperty("--x", `${xRef.current}px`);
        slideRef.current.style.setProperty("--y", `${yRef.current}px`);
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [shouldReduceMotion]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const el = slideRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    xRef.current = e.clientX - (r.left + Math.floor(r.width / 2));
    yRef.current = e.clientY - (r.top + Math.floor(r.height / 2));
  };

  const handleMouseLeave = () => {
    xRef.current = 0;
    yRef.current = 0;
  };

  const isActive = current === index;

  return (
    <div className="[perspective:1200px] [transform-style:preserve-3d] shrink-0">
      <li
        ref={slideRef}
        onClick={() => handleSlideClick(index, isActive)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative flex flex-col w-[84vw] sm:w-[420px] md:w-[440px] max-w-[440px] h-[510px] sm:h-[525px] mx-3 sm:mx-4 rounded-3xl transition-all duration-500 ease-out select-none cursor-pointer",
          isActive ? "z-20 opacity-100" : "z-10 opacity-60 hover:opacity-85"
        )}
        style={{
          transform:
            !isActive && !shouldReduceMotion
              ? "scale(0.94) rotateX(8deg)"
              : "scale(1) rotateX(0deg)",
          transformOrigin: "bottom",
          transition: "transform 0.55s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.45s ease",
        }}
      >
        <div
          className={cn(
            "w-full h-full rounded-3xl overflow-hidden bg-white border transition-shadow duration-300",
            isActive
              ? "border-blue-300 shadow-[0_24px_50px_-14px_rgba(7,31,89,0.22)]"
              : "border-slate-200/80 shadow-md"
          )}
          style={{
            transform:
              isActive && !shouldReduceMotion
                ? "translate3d(calc(var(--x, 0px) / 36), calc(var(--y, 0px) / 36), 0)"
                : "none",
          }}
        >
          {renderSlideContent(slide, isActive)}
        </div>
      </li>
    </div>
  );
}

/**
 * Aceternity UI-style 3D perspective Carousel with permanent auto-slide
 * tuned to a calm, readable 4.2-second interval.
 */
export function AceternityCarousel({
  slides = [],
  currentIndex,
  onIndexChange,
  onActiveSlideAction,
  renderSlideContent,
  autoPlayMs = PROFESSIONAL_AUTO_SLIDE_MS,
}) {
  const [internalCurrent, setInternalCurrent] = useState(0);
  const current = typeof currentIndex === "number" ? currentIndex : internalCurrent;
  const shouldReduceMotion = useReducedMotion();

  const updateIndex = (nextIdx) => {
    if (onIndexChange) onIndexChange(nextIdx);
    else setInternalCurrent(nextIdx);
  };

  const count = slides.length;
  const safeCurrent = count > 0 ? current % count : 0;

  // Permanent professional auto-slide interval (restarts cleanly after manual clicks)
  useEffect(() => {
    if (count <= 1) return undefined;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      const next = safeCurrent + 1 >= count ? 0 : safeCurrent + 1;
      if (onIndexChange) onIndexChange(next);
      else setInternalCurrent(next);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [count, safeCurrent, autoPlayMs, onIndexChange]);

  const handlePreviousClick = () => {
    if (count <= 1) return;
    const prev = safeCurrent - 1;
    updateIndex(prev < 0 ? count - 1 : prev);
  };

  const handleNextClick = () => {
    if (count <= 1) return;
    const next = safeCurrent + 1;
    updateIndex(next >= count ? 0 : next);
  };

  const handleSlideClick = (index, isActive) => {
    if (isActive && onActiveSlideAction) {
      onActiveSlideAction(slides[index]);
    } else if (safeCurrent !== index) {
      updateIndex(index);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className="relative w-full"
      aria-roledescription="carousel"
      aria-label="Job Circulars Showcase Carousel"
    >
      {/* Centered Active Slide Viewport */}
      <div className="relative w-[84vw] sm:w-[420px] md:w-[440px] max-w-[440px] h-[525px] sm:h-[540px] mx-auto">
        <ul
          className="absolute flex mx-[-12px] sm:mx-[-16px] will-change-transform"
          style={{
            transform: `translate3d(-${(safeCurrent * 100) / count}%, 0, 0)`,
            transition: shouldReduceMotion
              ? "transform 250ms ease"
              : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {slides.map((slide, index) => (
            <CarouselSlide
              key={slide.id || index}
              slide={slide}
              index={index}
              current={safeCurrent}
              handleSlideClick={handleSlideClick}
              renderSlideContent={renderSlideContent}
            />
          ))}
        </ul>
      </div>

      {/* Controls & Sleek Auto-Slide Progress Bar */}
      {count > 1 ? (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePreviousClick}
              title="Previous circular"
              aria-label="Previous job circular"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-white border border-slate-200 hover:border-[#071F59] hover:bg-[#071F59] text-[#071F59] hover:text-white shadow-sm hover:-translate-y-0.5 active:translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-[#071F59] shadow-sm">
              {safeCurrent + 1} / {count}
            </span>

            <button
              type="button"
              onClick={handleNextClick}
              title="Next circular"
              aria-label="Next job circular"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-white border border-slate-200 hover:border-[#071F59] hover:bg-[#071F59] text-[#071F59] hover:text-white shadow-sm hover:-translate-y-0.5 active:translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Clickable Dots */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap max-w-md px-4">
            {slides.map((s, idx) => (
              <button
                key={s.id || idx}
                type="button"
                aria-label={`Select circular ${idx + 1}`}
                onClick={() => updateIndex(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  idx === safeCurrent ? "w-7 bg-[#071F59]" : "w-2 bg-slate-300 hover:bg-slate-400"
                )}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
