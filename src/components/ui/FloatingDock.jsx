import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Compass } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Aceternity UI FloatingDock (macOS proximity magnification dock)
 * Powered by mouseX MotionValue + getBoundingClientRect distance + useSpring physics.
 */
export function FloatingDock({ items = [], desktopClassName, mobileClassName, onHoverItem }) {
  return (
    <>
      <FloatingDockDesktop
        items={items}
        className={desktopClassName}
        onHoverItem={onHoverItem}
      />
      <FloatingDockMobile
        items={items}
        className={mobileClassName}
        onHoverItem={onHoverItem}
      />
    </>
  );
}

function FloatingDockMobile({ items, className, onHoverItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative md:hidden flex flex-col items-start", className)}>
      <AnimatePresence>
        {open ? (
          <motion.div
            layoutId="bbc-floating-dock-mobile"
            className="mb-3 flex flex-wrap gap-2.5 p-3 rounded-2xl bg-white border border-slate-200 shadow-lg"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: 8,
                  scale: 0.9,
                  transition: { delay: idx * 0.03 },
                }}
                transition={{ delay: (items.length - 1 - idx) * 0.04 }}
              >
                <Link
                  to={item.href}
                  onMouseEnter={() => onHoverItem?.(item.slug || null)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-[#071F59] shadow-sm hover:border-[#C9922A]"
                >
                  <span className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <span>{item.shortLabel || item.title}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 shadow-md text-xs font-extrabold text-[#071F59] cursor-pointer"
      >
        <Compass className="h-4 w-4 text-[#C9922A]" />
        <span>{open ? "Hide Quick Destination Dock" : `Quick Destination Dock (${items.length})`}</span>
      </button>
    </div>
  );
}

function FloatingDockDesktop({ items, className, onHoverItem }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => {
        mouseX.set(Infinity);
        onHoverItem?.(null);
      }}
      className={cn(
        "mx-auto hidden md:inline-flex h-20 gap-3.5 items-end rounded-3xl bg-white border border-slate-200/90 px-5 pb-3.5 shadow-editorial",
        className
      )}
    >
      {items.map((item) => (
        <DockIconContainer
          mouseX={mouseX}
          key={item.title}
          item={item}
          onHoverItem={onHoverItem}
        />
      ))}
    </motion.div>
  );
}

function DockIconContainer({ mouseX, item, onHoverItem }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const maxSize = shouldReduceMotion ? 52 : 84;
  const maxInner = shouldReduceMotion ? 44 : 74;

  const widthTransform = useTransform(distance, [-150, 0, 150], [48, maxSize, 48]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [48, maxSize, 48]);
  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [40, maxInner, 40]);
  const heightTransformIcon = useTransform(distance, [-150, 0, 150], [40, maxInner, 40]);

  const springConfig = { mass: 0.1, stiffness: 150, damping: 12 };
  const width = useSpring(widthTransform, springConfig);
  const height = useSpring(heightTransform, springConfig);
  const widthIcon = useSpring(widthTransformIcon, springConfig);
  const heightIcon = useSpring(heightTransformIcon, springConfig);

  return (
    <Link to={item.href} aria-label={item.title}>
      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => {
          setHovered(true);
          onHoverItem?.(item.slug || null);
        }}
        onMouseLeave={() => setHovered(false)}
        className="aspect-square rounded-full bg-gradient-to-br from-[#F4F7FC] to-slate-200 border border-slate-200/90 flex items-center justify-center relative shadow-sm hover:shadow-md hover:border-[#C9922A] transition-colors cursor-pointer"
      >
        <AnimatePresence>
          {hovered ? (
            <motion.div
              initial={{ opacity: 0, y: 10, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 4, x: "-50%" }}
              transition={{ duration: 0.18 }}
              className="px-3 py-1 whitespace-pre rounded-lg bg-[#071F59] text-white border border-[#C9922A]/40 absolute left-1/2 -top-10 w-fit text-[11px] font-bold shadow-lg pointer-events-none z-30"
            >
              <span>{item.title}</span>
              {item.badge ? (
                <span className="ml-1.5 text-[#F5D38E]">• {item.badge}</span>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.div
          style={{ width: widthIcon, height: heightIcon }}
          className="rounded-full overflow-hidden flex items-center justify-center relative"
        >
          {item.icon}
        </motion.div>
      </motion.div>
    </Link>
  );
}
