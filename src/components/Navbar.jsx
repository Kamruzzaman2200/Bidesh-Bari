import { useState, useRef, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Globe,
  GraduationCap,
  Briefcase,
  ChevronDown,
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
} from "lucide-react";
import logoImg from "../assets/logo 2.png";
import useAuth from "../hooks/useAuth";
import { UserDropdown } from "./home/UserDropdown";
import { useConsultancy } from "../hooks/useConsultancy";
import { AGENCY_CONTACT, buildWhatsAppUrl } from "../utils/analytics";

const Navbar = () => {
  const { user } = useAuth();
  const { locale, setLocale } = useConsultancy();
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href={`tel:+${AGENCY_CONTACT.rawPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E5B45B] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5B45B]" />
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

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <Link
              to="/track-status"
              onClick={closeMenus}
              className="inline-flex items-center gap-1 text-white/85 hover:text-[#E5B45B] transition-colors font-medium"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-[#E5B45B]" />
              <span>{locale === "BN" ? "ভিসা স্ট্যাটাস" : "Track Visa"}</span>
            </Link>
            <a
              href={buildWhatsAppUrl(pathname)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#128C7E]/90 hover:bg-[#128C7E] text-white font-semibold transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setLocale(locale === "EN" ? "BN" : "EN")}
              aria-label="Toggle Locale Language"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
            >
              <Globe className="w-3 h-3 text-[#E5B45B]" />
              <span>{locale}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <NavLink to="/" onClick={closeMenus} className="flex items-center gap-2.5 shrink-0 group">
          <img
            src={logoImg}
            alt="Bidesh Bari Consultancy Logo"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-extrabold text-[#071F59] tracking-tight">
              Bidesh Bari
            </span>
            <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9922A]">
              Consultancy
            </span>
          </div>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {/* STUDY ABROAD */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMega("study")}
            onMouseLeave={() => setOpenMega(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMega(openMega === "study" ? null : "study")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all min-h-[44px] ${
                isStudyActive || openMega === "study"
                  ? "bg-[#ECF8F6] text-[#0D7A6F]"
                  : "text-[#0F172A] hover:bg-slate-100"
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[#0D7A6F]" />
              <span>{locale === "BN" ? "বিদেশে উচ্চশিক্ষা" : "Study Abroad"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMega === "study" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMega === "study" && (
              <div className="absolute left-0 top-full pt-2 w-[660px] z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-6 grid grid-cols-12 gap-6">
                  <div className="col-span-5 border-r border-slate-100 pr-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#0D7A6F] mb-3">
                      Country Study Guides
                    </p>
                    <div className="space-y-1.5">
                      {[
                        { label: "🇬🇧 United Kingdom", slug: "uk" },
                        { label: "🇨🇦 Canada", slug: "canada" },
                        { label: "🇦🇺 Australia", slug: "australia" },
                        { label: "🇩🇪 Germany (Tuition-Free)", slug: "germany" },
                        { label: "🇺🇸 United States", slug: "usa" },
                        { label: "🇮🇪 Ireland", slug: "ireland" },
                        { label: "🇳🇿 New Zealand", slug: "new-zealand" },
                      ].map((c) => (
                        <Link
                          key={c.slug}
                          to={`/study-abroad/destinations/${c.slug}`}
                          onClick={closeMenus}
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#ECF8F6] hover:text-[#0D7A6F] transition-colors"
                        >
                          <span>{c.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-7 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#071F59] mb-3">
                        Student Tools &amp; Admissions
                      </p>
                      <Link
                        to="/study-abroad"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <GraduationCap className="w-5 h-5 text-[#0D7A6F] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Study Abroad Overview</p>
                          <p className="text-xs text-slate-500">Live intake deadlines &amp; academic pathway hub</p>
                        </div>
                      </Link>
                      <Link
                        to="/study-abroad/courses"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <Search className="w-5 h-5 text-[#0D7A6F] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">University &amp; Course Finder</p>
                          <p className="text-xs text-slate-500">Filter 350+ universities by tuition, degree &amp; intake</p>
                        </div>
                      </Link>
                      <Link
                        to="/study-abroad/scholarships"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <Award className="w-5 h-5 text-[#C9922A] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Scholarship Directory</p>
                          <p className="text-xs text-slate-500">Chevening, DAAD, merit waivers &amp; stipends</p>
                        </div>
                      </Link>
                      <Link
                        to="/study-abroad/admissions"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <BookOpen className="w-5 h-5 text-[#0D7A6F] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Admissions Roadmap &amp; Test Resources</p>
                          <p className="text-xs text-slate-500">IELTS/PTE benchmarks, SOP blueprints &amp; visa checklists</p>
                        </div>
                      </Link>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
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
              </div>
            )}
          </div>

          {/* WORK ABROAD */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMega("work")}
            onMouseLeave={() => setOpenMega(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMega(openMega === "work" ? null : "work")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all min-h-[44px] ${
                isWorkActive || openMega === "work"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-[#0F172A] hover:bg-slate-100"
              }`}
            >
              <Briefcase className="w-4 h-4 text-[#1E40AF]" />
              <span>{locale === "BN" ? "বিদেশে কর্মসংস্থান" : "Work Abroad"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMega === "work" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMega === "work" && (
              <div className="absolute left-0 top-full pt-2 w-[640px] z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-6 grid grid-cols-12 gap-6">
                  <div className="col-span-5 border-r border-slate-100 pr-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#1E40AF] mb-3">
                      Work Visa &amp; Permit Tracks
                    </p>
                    <div className="space-y-1.5">
                      {[
                        { label: "🇬🇧 UK Skilled & Care Worker", slug: "uk" },
                        { label: "🇪🇺 EU Blue Card (DE / PL / CZ)", slug: "eu" },
                        { label: "🇨🇦 Canada LMIA & PNP Permits", slug: "canada" },
                        { label: "🇦🇪 UAE & Saudi Employment Visas", slug: "middle-east" },
                      ].map((v) => (
                        <Link
                          key={v.slug}
                          to={`/work-abroad/visas/${v.slug}`}
                          onClick={closeMenus}
                          className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#1E40AF] transition-colors"
                        >
                          <span>{v.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                        </Link>
                      ))}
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
                  <div className="col-span-7 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#071F59] mb-3">
                        Recruitment &amp; Job Placement
                      </p>
                      <Link
                        to="/work-abroad"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <Briefcase className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Work Abroad Hub</p>
                          <p className="text-xs text-slate-500">Legal sponsorship, open quotas &amp; salary scales</p>
                        </div>
                      </Link>
                      <Link
                        to="/work-abroad/circulars"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-100/70 border border-blue-100 transition-colors"
                      >
                        <ScrollText className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Official Job Circulars &amp; Flyers</p>
                          <p className="text-xs text-slate-600">Qatar Energy &amp; GCC verified circulars, QAR pay &amp; interviews</p>
                        </div>
                      </Link>
                      <Link
                        to="/work-abroad/jobs"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <Search className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Live Overseas Job Board</p>
                          <p className="text-xs text-slate-500">Filter sponsored roles with housing &amp; flight perks</p>
                        </div>
                      </Link>
                      <Link
                        to="/work-abroad/sectors"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <Building2 className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">In-Demand Industry Sectors</p>
                          <p className="text-xs text-slate-500">Healthcare, IT, MEP Construction, Hospitality &amp; Logistics</p>
                        </div>
                      </Link>
                      <Link
                        to="/work-abroad/process"
                        onClick={closeMenus}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <FileCheck2 className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#071F59]">Recruitment Lifecycle Roadmap</p>
                          <p className="text-xs text-slate-500">International CV formatting, trade verification &amp; visa filing</p>
                        </div>
                      </Link>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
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
              </div>
            )}
          </div>

          <NavLink
            to="/success-stories"
            onClick={closeMenus}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center ${
                isActive ? "text-[#071F59] bg-slate-100" : "text-slate-700 hover:text-[#071F59] hover:bg-slate-50"
              }`
            }
          >
            Success Stories
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenMega("resources")}
            onMouseLeave={() => setOpenMega(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMega(openMega === "resources" ? null : "resources")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#071F59] hover:bg-slate-50 transition-colors min-h-[44px]"
            >
              <span>Agency &amp; Insights</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openMega === "resources" && (
              <div className="absolute left-0 top-full pt-2 w-60 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-2 space-y-1">
                  <Link to="/blog" onClick={closeMenus} className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#071F59]">
                    Blog &amp; Visa Bulletins
                  </Link>
                  <Link to="/faqs" onClick={closeMenus} className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#071F59]">
                    Split FAQs (Study vs Work)
                  </Link>
                  <Link to="/track-status" onClick={closeMenus} className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#071F59]">
                    Application Status Tracker
                  </Link>
                  <Link to="/about" onClick={closeMenus} className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#071F59]">
                    About Us &amp; Governance
                  </Link>
                  <Link to="/contact" onClick={closeMenus} className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#071F59]">
                    Office Branches &amp; Contact
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink
            to="/contact"
            onClick={closeMenus}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center ${
                isActive ? "text-[#071F59] bg-slate-100" : "text-slate-700 hover:text-[#071F59] hover:bg-slate-50"
              }`
            }
          >
            Branches
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <UserDropdown />
          ) : (
            <NavLink
              to="/login"
              onClick={closeMenus}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold uppercase tracking-wider text-[#071F59] hover:border-[#071F59] hover:bg-slate-50 transition-colors min-h-[44px]"
            >
              Portal Login
            </NavLink>
          )}

          <Link
            to="/book-consultation"
            onClick={closeMenus}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#C9922A]/20 transition-all min-h-[44px]"
          >
            <CalendarCheck className="w-4 h-4 hidden sm:inline" />
            <span>Book Free Consultation</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-[#071F59] hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-[82vh] overflow-y-auto px-4 py-5 space-y-5 shadow-xl">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
            <button
              type="button"
              onClick={() => setMobileTabOverride("study")}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                mobileTab === "study" ? "bg-[#0D7A6F] text-white shadow" : "text-slate-600"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Study Abroad
            </button>
            <button
              type="button"
              onClick={() => setMobileTabOverride("work")}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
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
                  className="block px-3 py-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#ECF8F6] hover:text-[#0D7A6F]"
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
                  className="block px-3 py-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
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
        </div>
      )}
    </header>
  );
};

export default Navbar;
