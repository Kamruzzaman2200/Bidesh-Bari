import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarCheck,
  Compass,
  FileSearch,
  GraduationCap,
  Home,
  Mail,
  MapPin,
  Phone,
  Plane,
  ScrollText,
  Search,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import { AGENCY_CONTACT } from "../utils/analytics";

const QUICK_ROUTES = [
  {
    title: "Official Job Circulars",
    desc: "Qatar Energy & GCC delegate circulars, salaries & interview dates",
    to: "/work-abroad/circulars",
    tag: "Work Abroad",
    tone: "blue",
    icon: ScrollText,
  },
  {
    title: "University & Course Finder",
    desc: "Filter accredited degrees across UK, Canada, Germany & Australia",
    to: "/study-abroad/courses",
    tag: "Study Abroad",
    tone: "teal",
    icon: GraduationCap,
  },
  {
    title: "Live Overseas Job Board",
    desc: "Verified European, UK, Canada & Middle East employment contracts",
    to: "/work-abroad/jobs",
    tag: "Work Abroad",
    tone: "blue",
    icon: Briefcase,
  },
  {
    title: "Track Visa Application",
    desc: "Check real-time embassy milestone status using your reference ID",
    to: "/track-status",
    tag: "Client Portal",
    tone: "gold",
    icon: FileSearch,
  },
  {
    title: "Scholarships & Financial Aid",
    desc: "Merit awards, tuition fee waivers & government grants directory",
    to: "/study-abroad/scholarships",
    tag: "Study Abroad",
    tone: "teal",
    icon: GraduationCap,
  },
  {
    title: "Book Free Consultation",
    desc: "Schedule an isolated Study or Work advisory session in Dhaka",
    to: "/book-consultation",
    tag: "Advisory",
    tone: "gold",
    icon: CalendarCheck,
  },
];

const NotFound = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");

  const matchingRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_ROUTES;
    return QUICK_ROUTES.filter((item) =>
      `${item.title} ${item.desc} ${item.tag} ${item.to}`.toLowerCase().includes(q)
    );
  }, [query]);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (matchingRoutes.length > 0) {
      navigate(matchingRoutes[0].to);
    }
  };

  return (
    <div className="min-h-[82vh] bg-[#F7F9FC] relative overflow-hidden">
      <PageMeta
        title="404 — Page Not Found"
        description="The page you requested could not be found. Navigate to Bidesh Bari Consultancy Study Abroad or Work Abroad pathways."
      />

      {/* Dark Navy Passport Header Canvas */}
      <section className="relative bg-gradient-to-br from-[#05153D] via-[#071F59] to-[#0D2B74] text-white pt-14 pb-28 sm:pb-32 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C9922A]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#0D7A6F]/20 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5D38E] mb-6"
          >
            <Compass className="w-4 h-4" />
            <span>Error 404 • Uncharted Destination</span>
          </motion.div>

          {/* Stylized Floating 404 Badge */}
          <div className="relative flex items-center justify-center mb-4">
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-4 px-8 py-4 rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl"
            >
              <span className="text-6xl sm:text-8xl font-black tracking-tighter bg-gradient-to-b from-white via-blue-100 to-[#E5B45B] bg-clip-text text-transparent">
                404
              </span>
              <div className="h-14 w-px bg-white/20 hidden sm:block" />
              <div className="hidden sm:flex flex-col items-start text-left">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#34D399]">
                  <Plane className="w-4 h-4" /> Flight Reroute Ready
                </span>
                <span className="text-xs text-blue-100/80 font-mono mt-1 max-w-[220px] truncate">
                  {pathname}
                </span>
              </div>
            </motion.div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            This Page Isn&apos;t on Our Itinerary
          </h1>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-2xl mx-auto mt-3 leading-relaxed">
            The link may have moved or the URL was mistyped. Search our active routes below or jump
            directly to our Study Abroad, Job Circulars, and Visa Tracking portals.
          </p>

          {/* Primary Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Go Back
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9922A] hover:bg-[#b58122] text-[#071F59] text-xs sm:text-sm font-extrabold shadow-lg transition-colors"
            >
              <Home className="w-4 h-4" /> Return to Homepage
            </Link>
            <Link
              to="/work-abroad/circulars"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E40AF] hover:bg-[#1D358F] border border-blue-400/30 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <ScrollText className="w-4 h-4" /> Browse Job Circulars
            </Link>
          </div>
        </div>
      </section>

      {/* Elevated Quick Search & Recovery Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-16 relative z-20 space-y-8">
        {/* Search Input Card */}
        <form
          onSubmit={handleQuickSearch}
          className="bg-white rounded-2xl shadow-xl border border-slate-200 p-3 sm:p-4 flex flex-col sm:flex-row gap-3 items-center"
        >
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find what you were looking for (e.g., Circulars, Courses, UK, Visa Tracking)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#071F59]"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#071F59] hover:bg-[#0E2E7A] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            Jump to Best Match <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Filtered Route Directory */}
        {matchingRoutes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchingRoutes.map((route) => {
              const Icon = route.icon;
              const badgeStyles =
                route.tone === "teal"
                  ? "bg-[#ECF8F6] text-[#0D7A6F]"
                  : route.tone === "blue"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "bg-amber-50 text-[#9B6B16]";

              return (
                <Link
                  key={route.to}
                  to={route.to}
                  className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#071F59] shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#071F59] flex items-center justify-center group-hover:bg-[#071F59] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeStyles}`}>
                        {route.tag}
                      </span>
                    </div>
                    <h2 className="font-extrabold text-[#071F59] text-base group-hover:text-[#1E40AF] transition-colors">
                      {route.title}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{route.desc}</p>
                  </div>
                  <span className="text-xs font-bold text-[#071F59] inline-flex items-center gap-1 pt-2 border-t border-slate-100">
                    Open Page <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3">
            <p className="text-sm font-bold text-[#071F59]">No quick route matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#071F59] cursor-pointer"
            >
              Show All Shortcuts
            </button>
          </div>
        )}

        {/* Dual-Division + Direct Contact Help Footer Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9922A]">
              Need Direct Assistance?
            </span>
            <h3 className="text-xl font-extrabold text-[#071F59]">
              Reach Bidesh Bari Consultancy Advisory Desk
            </h3>
            <p className="text-xs text-slate-600 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9922A] shrink-0" />
              Gulshan-2 Circle &amp; Motijheel Commercial Desk, Dhaka (Gov. License RL-2489)
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={AGENCY_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold hover:bg-[#1E40AF] transition-colors"
            >
              <Phone className="w-4 h-4" /> Call {AGENCY_CONTACT.phoneDisplay}
            </a>
            <a
              href={AGENCY_CONTACT.emailHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#071F59] text-xs font-bold transition-colors"
            >
              <Mail className="w-4 h-4" /> {AGENCY_CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
