import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

const SPRING_TRANSITION = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

/**
 * Aceternity UI-style floating pill navigation bar container.
 */
export function NavbarMenuBar({ setActive, children, className }) {
  return (
    <nav
      aria-label="Main Navigation"
      onMouseLeave={() => setActive(null)}
      className={cn(
        "relative rounded-full border border-slate-200/90 bg-slate-50/85 backdrop-blur-md shadow-sm flex items-center justify-center gap-1 px-2 py-1.5",
        className
      )}
    >
      {children}
    </nav>
  );
}

/**
 * Aceternity UI-style MenuItem with shared spring layoutId="bbc-navbar-active" morphing popover.
 */
export function NavbarMenuItem({
  setActive,
  active,
  item,
  label,
  icon: Icon,
  isRouteActive = false,
  align = "center",
  triggerClassName,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = active === item;

  const alignClasses = {
    left: "left-0",
    center: "left-1/2 -translate-x-1/2",
    right: "right-0",
  };

  return (
    <div onMouseEnter={() => setActive(item)} className="relative">
      <button
        type="button"
        onClick={() => setActive(isOpen ? null : item)}
        aria-expanded={isOpen}
        className={cn(
          "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs xl:text-sm font-bold transition-all min-h-[40px] cursor-pointer whitespace-nowrap",
          isRouteActive || isOpen
            ? "bg-white text-[#071F59] shadow-sm ring-1 ring-slate-200/80"
            : "text-slate-700 hover:text-[#071F59] hover:bg-white/70",
          triggerClassName
        )}
      >
        {Icon ? <Icon className="w-4 h-4 shrink-0" /> : null}
        <span>{label}</span>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 transition-transform duration-200",
            isOpen ? "rotate-180" : ""
          )}
        />
      </button>

      {active !== null ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0.15 } : SPRING_TRANSITION}
        >
          {isOpen ? (
            <div
              className={cn(
                "absolute top-full pt-3 z-50",
                alignClasses[align] || alignClasses.center
              )}
            >
              <motion.div
                transition={shouldReduceMotion ? { duration: 0.15 } : SPRING_TRANSITION}
                layoutId="bbc-navbar-active"
                className="bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-200/90 shadow-2xl"
              >
                <motion.div layout className="w-max max-w-[92vw] h-full p-5 sm:p-6">
                  {children}
                </motion.div>
              </motion.div>
            </div>
          ) : null}
        </motion.div>
      ) : null}
    </div>
  );
}

/**
 * Aceternity ProductItem spotlight link for featured visual previews inside menus.
 */
export function NavbarProductItem({ title, description, to, src, badge, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 transition-all group"
    >
      <div className="relative w-24 h-16 rounded-lg overflow-hidden bg-slate-900 shrink-0 shadow-sm border border-slate-200">
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge ? (
          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-[#071F59]/85 text-[9px] font-extrabold text-[#F5D38E]">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="max-w-[13rem]">
        <h4 className="text-sm font-extrabold text-[#071F59] group-hover:text-[#1E40AF] transition-colors leading-snug">
          {title}
        </h4>
        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}

/**
 * Clean hovered link inside Aceternity dropdown panels.
 */
export function NavbarHoveredLink({ to, onClick, className, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100/80 hover:text-[#071F59] transition-colors",
        className
      )}
    >
      {children}
    </Link>
  );
}
