import { useState, useRef, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Globe,
  GraduationCap,
  Briefcase,
  Menu,
  X,
  ArrowRight,
  CalendarCheck,
  Search,
  Award,
  FileCheck2,
  Building2,
  ShieldCheck,
  BookOpen,
  ScrollText,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import logoImg from "../assets/logo 2.png";
import useAuth from "../hooks/useAuth";
import { UserDropdown } from "./home/UserDropdown";
import {
  NavbarMenuBar,
  NavbarMenuItem,
  NavbarProductItem,
  NavbarHoveredLink,
} from "./ui/NavbarMenu";
import { useConsultancy } from "../hooks/useConsultancy";
import { AGENCY_CONTACT, buildWhatsAppUrl } from "../utils/analytics";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const { locale, setLocale, destinations, jobCirculars, staffRoles } = useConsultancy();
  const isStaff =
    user?.email === "sohel.eightb@gmail.com" ||
    staffRoles.some((s) => s.email.toLowerCase() === (user?.email || "").toLowerCase());
  const featuredStudy = destinations?.[0];
  const featuredCircular = jobCirculars?.find((c) => c.circularImage);
  const { pathname } = useLocation();
  const [openMega, setOpenMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTabOverride, setMobileTabOverride] = useState(null);
  const navRef = useRef(null);

  const mobileTab =
    mobileTabOverride || (pathname.startsWith("/work-abroad") ? "work" : "study");

  const closeMenus = () => {
    setOpenMega(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMega(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isStudyActive = pathname.startsWith("/study-abroad");
  const isWorkActive = pathname.startsWith("/work-abroad");

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80">
      {/* Top Utility Bar */}
      <div className="bg-[#071F59] text-white/90 text-[11px] sm:text-xs">
        <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <a
              href={`tel:+${AGENCY_CONTACT.rawPhone}`}
              className="inline-flex items-center gap-1 hover:text-[#E5B45B] transition-colors font-medium whitespace-nowrap"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5B45B] shrink-0" />
              <span>{AGENCY_CONTACT.phone}</span>
            </a>
            <a
              href={`mailto:${AGENCY_CONTACT.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#E5B45B] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E5B45B]" />
              <span>{AGENCY_CONTACT.email}</span>
            </a>
            <span className="hidden xl:inline-flex items-center gap-1.5 text-white/70">
              <Clock className="w-3.5 h-3.5 text-[#E5B45B]" />
              {AGENCY_CONTACT.hours}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0 ml-auto">
            <Link
              to="/track-status"
              onClick={closeMenus}
              className="inline-flex items-center gap-1 text-white/85 hover:text-[#E5B45B] transition-colors font-medium whitespace-nowrap"
            >
              <FileCheck2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5B45B] shrink-0" />
              <span className="hidden sm:inline">{locale === "BN" ? "ভিসা স্ট্যাটাস" : "Track Visa"}</span>
              <span className="sm:hidden">{locale === "BN" ? "স্ট্যাটাস" : "Track"}</span>
            </Link>
            <a
              href={buildWhatsAppUrl(pathname)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#128C7E]/90 hover:bg-[#128C7E] text-white font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3 h-3 shrink-0" />
              <span className="hidden min-[380px]:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setLocale(locale === "EN" ? "BN" : "EN")}
              aria-label="Toggle Locale Language"
              className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Globe className="w-3 h-3 text-[#E5B45B] shrink-0" />
              <span>{locale}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        <NavLink to="/" onClick={closeMenus} className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0 group">
          <img
            src={logoImg}
            alt="Bidesh Bari Consultancy Logo"
            className="h-9 sm:h-11 lg:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 shrink-0"
          />
          <div className="leading-tight">
            <span className="block text-sm sm:text-base lg:text-lg font-extrabold text-[#071F59] tracking-tight whitespace-nowrap">
              Bidesh Bari
            </span>
            <span className="block text-[9px] sm:text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C9922A] whitespace-nowrap">
              Consultancy
            </span>
          </div>
        </NavLink>

        <div className="hidden lg:flex items-center">
          <NavbarMenuBar setActive={setOpenMega}>
            {/* STUDY ABROAD */}
            <NavbarMenuItem
              setActive={setOpenMega}
              active={openMega}
              item="study"
              label={locale === "BN" ? "বিদেশে উচ্চশিক্ষা" : "Study Abroad"}
              icon={GraduationCap}
              isRouteActive={isStudyActive}
              align="left"
              triggerClassName={
                isStudyActive || openMega === "study"
                  ? "bg-[#ECF8F6] text-[#0D7A6F]"
                  : "hover:text-[#0D7A6F]"
              }
            >
              <div className="w-[620px] grid grid-cols-12 gap-6">
                <div className="col-span-5 border-r border-slate-100 pr-5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#0D7A6F] mb-2.5">
                    Country Study Guides
                  </p>
                  <div className="space-y-0.5">
                    {[
                      { label: "🇬🇧 United Kingdom", slug: "uk" },
                      { label: "🇨🇦 Canada", slug: "canada" },
                      { label: "🇦🇺 Australia", slug: "australia" },
                      { label: "🇩🇪 Germany (Tuition-Free)", slug: "germany" },
                      { label: "🇺🇸 United States", slug: "usa" },
                      { label: "🇮🇪 Ireland", slug: "ireland" },
                      { label: "🇳🇿 New Zealand", slug: "new-zealand" },
                    ].map((c) => (
                      <NavbarHoveredLink
                        key={c.slug}
                        to={`/study-abroad/destinations/${c.slug}`}
                        onClick={closeMenus}
                        className="hover:bg-[#ECF8F6] hover:text-[#0D7A6F]"
                      >
                        <span>{c.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                      </NavbarHoveredLink>
                    ))}
                  </div>
                </div>
                <div className="col-span-7 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#071F59] mb-2">
                      Student Tools &amp; Admissions
                    </p>
                    {featuredStudy?.heroImage ? (
                      <NavbarProductItem
                        title={`Study in ${featuredStudy.name} 2027`}
                        description={featuredStudy.tagline}
                        to={`/study-abroad/destinations/${featuredStudy.slug}`}
                        src={featuredStudy.heroImage}
                        badge="Popular"
                        onClick={closeMenus}
                      />
                    ) : null}
                    <Link
                      to="/study-abroad"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <GraduationCap className="w-4 h-4 text-[#0D7A6F] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Study Abroad Overview</p>
                        <p className="text-xs text-slate-500">Live intake deadlines &amp; academic pathway hub</p>
                      </div>
                    </Link>
                    <Link
                      to="/study-abroad/courses"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <Search className="w-4 h-4 text-[#0D7A6F] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">University &amp; Course Finder</p>
                        <p className="text-xs text-slate-500">Filter 350+ universities by tuition &amp; degree</p>
                      </div>
                    </Link>
                    <Link
                      to="/study-abroad/scholarships"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <Award className="w-4 h-4 text-[#C9922A] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Scholarship Directory</p>
                        <p className="text-xs text-slate-500">Chevening, DAAD, merit waivers &amp; stipends</p>
                      </div>
                    </Link>
                    <Link
                      to="/study-abroad/admissions"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-[#0D7A6F] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Admissions Roadmap &amp; Test Guides</p>
                        <p className="text-xs text-slate-500">IELTS/PTE benchmarks, SOP &amp; visa checklists</p>
                      </div>
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      to="/study-abroad/resources"
                      onClick={closeMenus}
                      className="text-xs font-bold text-[#071F59] hover:text-[#0D7A6F]"
                    >
                      Download PDF Guides →
                    </Link>
                    <Link
                      to="/study-abroad/assessment"
                      onClick={closeMenus}
                      className="px-4 py-2 rounded-lg bg-[#0D7A6F] hover:bg-[#095E55] text-white text-xs font-bold transition-colors"
                    >
                      Free Student Assessment
                    </Link>
                  </div>
                </div>
              </div>
            </NavbarMenuItem>

            {/* WORK ABROAD */}
            <NavbarMenuItem
              setActive={setOpenMega}
              active={openMega}
              item="work"
              label={locale === "BN" ? "বিদেশে কর্মসংস্থান" : "Work Abroad"}
              icon={Briefcase}
              isRouteActive={isWorkActive}
              align="center"
              triggerClassName={
                isWorkActive || openMega === "work"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "hover:text-[#1E40AF]"
              }
            >
              <div className="w-[640px] grid grid-cols-12 gap-6">
                <div className="col-span-5 border-r border-slate-100 pr-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#1E40AF] mb-2.5">
                      Work Visa &amp; Permit Tracks
                    </p>
                    <div className="space-y-1">
                      {[
                        { label: "🇬🇧 UK Skilled & Care Worker", slug: "uk" },
                        { label: "🇪🇺 EU Blue Card (DE / PL / CZ)", slug: "eu" },
                        { label: "🇨🇦 Canada LMIA & PNP Permits", slug: "canada" },
                        { label: "🇦🇪 UAE & Saudi Employment Visas", slug: "middle-east" },
                      ].map((v) => (
                        <NavbarHoveredLink
                          key={v.slug}
                          to={`/work-abroad/visas/${v.slug}`}
                          onClick={closeMenus}
                          className="hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
                        >
                          <span>{v.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                        </NavbarHoveredLink>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <p className="text-[11px] font-bold text-[#071F59] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#C9922A]" />
                      Verified Employer Quotas
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Every vacancy is contract-audited under Gov. License RL-2489.
                    </p>
                  </div>
                </div>
                <div className="col-span-7 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#071F59] mb-2">
                      Recruitment &amp; Job Circulars
                    </p>
                    {featuredCircular?.circularImage ? (
                      <NavbarProductItem
                        title="20+ Live Qatar & GCC Circulars"
                        description={`${featuredCircular.title} (${featuredCircular.salary}) & direct delegate interviews`}
                        to="/work-abroad/circulars"
                        src={featuredCircular.circularImage}
                        badge="Live"
                        onClick={closeMenus}
                      />
                    ) : null}
                    <Link
                      to="/work-abroad/circulars"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl bg-blue-50/70 hover:bg-blue-100/70 border border-blue-100 transition-colors"
                    >
                      <ScrollText className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Official Job Circulars &amp; Flyers</p>
                        <p className="text-xs text-slate-600">Qatar Energy &amp; GCC verified circulars, QAR pay &amp; interviews</p>
                      </div>
                    </Link>
                    <Link
                      to="/work-abroad"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <Briefcase className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Work Abroad Hub</p>
                        <p className="text-xs text-slate-500">Legal sponsorship, open quotas &amp; salary scales</p>
                      </div>
                    </Link>
                    <Link
                      to="/work-abroad/jobs"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <Search className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Live Overseas Job Board</p>
                        <p className="text-xs text-slate-500">Filter sponsored roles with housing &amp; flight perks</p>
                      </div>
                    </Link>
                    <Link
                      to="/work-abroad/sectors"
                      onClick={closeMenus}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#071F59]">Industry Sectors &amp; Roadmap</p>
                        <p className="text-xs text-slate-500">Healthcare, IT, MEP Construction, Hospitality &amp; Logistics</p>
                      </div>
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/work-abroad/process"
                      onClick={closeMenus}
                      className="text-xs font-bold text-[#071F59] hover:text-[#1E40AF]"
                    >
                      Recruitment Process →
                    </Link>
                    <Link
                      to="/work-abroad/assessment"
                      onClick={closeMenus}
                      className="px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-colors"
                    >
                      Skilled Worker Assessment &amp; CV Drop
                    </Link>
                  </div>
                </div>
              </div>
            </NavbarMenuItem>

            <NavLink
              to="/success-stories"
              onMouseEnter={() => setOpenMega(null)}
              onClick={closeMenus}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-xs xl:text-sm font-semibold transition-all min-h-[40px] inline-flex items-center whitespace-nowrap ${
                  isActive
                    ? "bg-white text-[#071F59] shadow-sm ring-1 ring-slate-200/80"
                    : "text-slate-700 hover:text-[#071F59] hover:bg-white/70"
                }`
              }
            >
              Success Stories
            </NavLink>

            {/* AGENCY & INSIGHTS */}
            <NavbarMenuItem
              setActive={setOpenMega}
              active={openMega}
              item="resources"
              label="Agency & Insights"
              align="right"
              triggerClassName="font-semibold"
            >
              <div className="w-[270px] space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#C9922A] px-3 pb-1">
                  Resources &amp; Verification
                </p>
                <NavbarHoveredLink to="/blog" onClick={closeMenus}>
                  <span>Blog &amp; Visa Bulletins</span>
                </NavbarHoveredLink>
                <NavbarHoveredLink to="/faqs" onClick={closeMenus}>
                  <span>Split FAQs (Study vs Work)</span>
                </NavbarHoveredLink>
                <NavbarHoveredLink to="/track-status" onClick={closeMenus}>
                  <span>Application Status Tracker</span>
                </NavbarHoveredLink>
                <NavbarHoveredLink to="/about" onClick={closeMenus}>
                  <span>About Us &amp; Governance</span>
                </NavbarHoveredLink>
                <NavbarHoveredLink to="/contact" onClick={closeMenus}>
                  <span>Office Branches &amp; Contact</span>
                </NavbarHoveredLink>
              </div>
            </NavbarMenuItem>

            <NavLink
              to="/contact"
              onMouseEnter={() => setOpenMega(null)}
              onClick={closeMenus}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-xs xl:text-sm font-semibold transition-all min-h-[40px] inline-flex items-center whitespace-nowrap ${
                  isActive
                    ? "bg-white text-[#071F59] shadow-sm ring-1 ring-slate-200/80"
                    : "text-slate-700 hover:text-[#071F59] hover:bg-white/70"
                }`
              }
            >
              Branches
            </NavLink>
          </NavbarMenuBar>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {user ? (
            <div className="hidden sm:flex items-center">
              <UserDropdown />
            </div>
          ) : (
            <NavLink
              to="/login"
              onClick={closeMenus}
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold uppercase tracking-wider text-[#071F59] hover:border-[#071F59] hover:bg-slate-50 transition-colors h-10 whitespace-nowrap"
            >
              Portal Login
            </NavLink>
          )}

          <span className="hidden sm:block h-6 w-px bg-slate-200" aria-hidden="true" />

          <Link
            to="/book-consultation"
            onClick={closeMenus}
            className="hidden min-[360px]:inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#C9922A]/20 transition-all h-9 sm:h-10 whitespace-nowrap shrink-0"
          >
            <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="hidden sm:inline">Book Free Consultation</span>
            <span className="sm:hidden">Consult</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="relative lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 bg-slate-50/80 text-[#071F59] hover:bg-slate-100 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            {user && !mobileOpen ? (
              <span
                className="sm:hidden absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
                aria-hidden="true"
              />
            ) : null}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-t border-slate-200 max-h-[82vh] overflow-y-auto px-4 py-5 space-y-5 shadow-2xl"
          >
            {/* Signed-in User Account Card (Mobile) */}
            {user ? (
              <div className="p-3.5 rounded-2xl bg-[#F4F7FC] border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      alt="User avatar"
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#071F59]/15 shrink-0"
                      src={
                        user.photoURL ||
                        `https://ui-avatars.com/api/?name=${
                          user.email ? user.email.charAt(0).toUpperCase() : "B"
                        }&background=071F59&color=ffffff&size=128`
                      }
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#071F59] truncate">
                        {user.displayName || "Bidesh Bari Client"}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      closeMenus();
                      logOut().catch((error) => console.error("Error logging out:", error));
                    }}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-red-500 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    aria-label="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/track-status"
                    onClick={closeMenus}
                    className="flex-1 py-2 px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#071F59] inline-flex items-center justify-center gap-1.5"
                  >
                    <FileCheck2 className="w-3.5 h-3.5 text-[#0D7A6F]" /> Track Visa
                  </Link>
                  {isStaff ? (
                    <Link
                      to="/admin"
                      onClick={closeMenus}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-[#E5B45B]" /> Admin CRM
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* Primary Mobile Consultation CTA */}
            <Link
              to="/book-consultation"
              onClick={closeMenus}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#C9922A] to-[#B07B1D] text-white text-xs font-extrabold shadow-md"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Free Consultation</span>
            </Link>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
              <button
                type="button"
                onClick={() => setMobileTabOverride("study")}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  mobileTab === "study" ? "bg-[#0D7A6F] text-white shadow" : "text-slate-600"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Study Abroad
              </button>
              <button
                type="button"
                onClick={() => setMobileTabOverride("work")}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  mobileTab === "work" ? "bg-[#1E40AF] text-white shadow" : "text-slate-600"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Work Abroad
              </button>
            </div>

            {mobileTab === "study" ? (
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D7A6F] px-2 mb-2">
                  Study Abroad Navigation
                </p>
                {[
                  { to: "/study-abroad", label: "Study Abroad Hub" },
                  { to: "/study-abroad/courses", label: "University & Course Finder" },
                  { to: "/study-abroad/scholarships", label: "Scholarships & Financial Aid" },
                  { to: "/study-abroad/admissions", label: "Admissions & Visa Roadmap" },
                  { to: "/study-abroad/resources", label: "Test Prep & PDF Guides" },
                  { to: "/study-abroad/destinations/uk", label: "Country Guides (UK, CA, AU, DE, US)" },
                  { to: "/study-abroad/assessment", label: "Free Student Assessment →" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenus}
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#ECF8F6] hover:text-[#0D7A6F]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E40AF] px-2 mb-2">
                  Work Abroad Navigation
                </p>
                {[
                  { to: "/work-abroad", label: "Work Abroad Hub" },
                  { to: "/work-abroad/circulars", label: "Official Job Circulars & Flyers" },
                  { to: "/work-abroad/jobs", label: "Live Overseas Job Board" },
                  { to: "/work-abroad/visas/uk", label: "Work Visa & Permit Tracks" },
                  { to: "/work-abroad/sectors", label: "In-Demand Industry Sectors" },
                  { to: "/work-abroad/process", label: "Recruitment & Relocation Process" },
                  { to: "/work-abroad/assessment", label: "Skilled Worker CV Drop →" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenus}
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
              <Link to="/success-stories" onClick={closeMenus} className="px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700 text-center">
                Success Stories
              </Link>
              <Link to="/track-status" onClick={closeMenus} className="px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700 text-center">
                Track Visa Status
              </Link>
              <Link to="/blog" onClick={closeMenus} className="px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700 text-center">
                Blog &amp; Bulletins
              </Link>
              <Link to="/faqs" onClick={closeMenus} className="px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700 text-center">
                Split FAQs
              </Link>
              <Link to="/about" onClick={closeMenus} className="px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700 text-center">
                About Agency
              </Link>
              <Link to="/contact" onClick={closeMenus} className="px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700 text-center">
                Office Branches
              </Link>
            </div>

            {!user && (
              <Link
                to="/login"
                onClick={closeMenus}
                className="block w-full py-3 rounded-xl border border-[#071F59] text-[#071F59] text-center text-xs font-bold uppercase tracking-wider"
              >
                Portal / Admin Login
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
