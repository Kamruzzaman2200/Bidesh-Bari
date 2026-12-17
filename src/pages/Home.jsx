import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Search,
  Globe2,
  Building2,
  ShieldCheck,
  Users,
  Play,
  FileBadge2,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../components/PageMeta";
import {
  AnimatedCounter,
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "../components/MotionPrimitives";
import StoryPreviewModal from "../components/StoryPreviewModal";
import JobCircularsCarousel from "../components/JobCircularsCarousel";
import { HeroParallaxBanner, AnimatedHeadlineWords } from "../components/ui/HeroParallax";
import { FloatingDock } from "../components/ui/FloatingDock";
import { useConsultancy } from "../hooks/useConsultancy";

const HERO_BG =
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1800&q=80";

const ACADEMIC_STEPS = [
  { step: "01", title: "Profile Evaluation", desc: "Transcript, GPA, language & budget diagnostic." },
  { step: "02", title: "Course Selection", desc: "Shortlist QS-ranked universities & scholarship fits." },
  { step: "03", title: "Documentation & SOP", desc: "Academic SOP drafting, LOR & financial audit." },
  { step: "04", title: "Offer Letter", desc: "Receive CAS / LOA / CoE / I-20 from sponsor." },
  { step: "05", title: "Visa Issuance", desc: "Mock credibility interview, biometrics & pre-departure." },
];

const EMPLOYMENT_STEPS = [
  { step: "01", title: "CV Screening", desc: "Europass, Canadian & German Lebenslauf formatting." },
  { step: "02", title: "Trade Assessment", desc: "Skill certification, degree recognition & language test." },
  { step: "03", title: "Employer Interview", desc: "Direct virtual panel with verified foreign employers." },
  { step: "04", title: "Sponsorship Offer", desc: "Signed CoS, LMIA, Blue Card or MOHRE contract." },
  { step: "05", title: "Work Permit Processing", desc: "Embassy filing, medical, police clearance & flight." },
];

const Home = () => {
  const navigate = useNavigate();
  const { destinations, stories, submitLead, sectors, partnerLogos, siteSections } = useConsultancy();
  const heroCopy = siteSections?.hero || {};
  const dualCopy = siteSections?.dualService || {};
  const quickLeadCopy = siteSections?.quickLead || {};
  const carouselRef = useRef(null);
  const [activeDockSlug, setActiveDockSlug] = useState(null);

  const destinationDockItems = useMemo(
    () =>
      destinations.map((dest) => ({
        slug: dest.slug,
        title: `${dest.flag} ${dest.name}`,
        shortLabel: dest.shortName || dest.name,
        badge: dest.opportunities,
        href:
          dest.slug === "uae"
            ? "/work-abroad/visas/middle-east"
            : `/study-abroad/destinations/${dest.slug}`,
        icon: (
          <img
            src={dest.heroImage}
            alt={dest.name}
            className="w-full h-full object-cover"
          />
        ),
      })),
    [destinations]
  );

  // Quick Search Widget state
  const [searchTab, setSearchTab] = useState("study"); // 'study' | 'work'
  const [studyQuery, setStudyQuery] = useState({
    country: "United Kingdom",
    degree: "Postgraduate",
    field: "IT",
  });
  const [workQuery, setWorkQuery] = useState({
    country: "Germany",
    sector: "Information Technology & Software Engineering",
    experience: "3–5 yrs",
  });

  // How It Works state
  const [journeyTab, setJourneyTab] = useState("study");

  // Success Stories filter + modal state
  const [storyFilter, setStoryFilter] = useState("All");
  const [previewModal, setPreviewModal] = useState({ story: null, mode: "visa" });

  // Quick Lead Capture Form state
  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    dialCode: "+880",
    phone: "",
    vertical: "study",
    consent: true,
  });
  const [leadSubmitted, setLeadSubmitted] = useState(null);

  const handleStudySearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      country: studyQuery.country,
      degree: studyQuery.degree,
      field: studyQuery.field,
    });
    navigate(`/study-abroad/courses?${params.toString()}`);
  };

  const handleWorkSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      country: workQuery.country,
      sector: workQuery.sector,
      experience: workQuery.experience,
    });
    navigate(`/work-abroad/jobs?${params.toString()}`);
  };

  const scrollDestinations = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const filteredStories =
    storyFilter === "All"
      ? stories
      : stories.filter((s) =>
          storyFilter === "Study"
            ? s.segment === "Study Abroad Admissions"
            : s.segment === "Work Placements"
        );

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.email.trim() || !leadForm.phone.trim()) return;
    if (!leadForm.consent) {
      toast.error("Please confirm data privacy opt-in to submit your inquiry.");
      return;
    }
    const created = submitLead({
      vertical: leadForm.vertical,
      fullName: leadForm.name.trim(),
      email: leadForm.email.trim(),
      phone: `${leadForm.dialCode} ${leadForm.phone.trim()}`,
      targetCountry: leadForm.vertical === "study" ? "United Kingdom" : "Germany",
      source: "Homepage Quick Consultation Form",
    });
    setLeadSubmitted(created);
    toast.success(`Inquiry received! Reference: ${created.referenceId}`);
    setLeadForm({ name: "", email: "", dialCode: "+880", phone: "", vertical: "study", consent: true });
  };

  return (
    <div className="bg-[#F7F9FC]">
      <PageMeta
        title="Home — Study Abroad & Overseas Work Visa Advisory"
        description="Bidesh Bari Consultancy is a licensed study abroad and international employment placement agency offering university admissions, scholarships, and verified overseas job sponsorships."
      />

      {/* 1. HERO SECTION (Clean Compact Hero with Scroll Parallax + Animated Text) */}
      <HeroParallaxBanner
        backgroundImage={HERO_BG}
        backgroundAlt="Global higher education and international career opportunities"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-6"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{heroCopy.badge || "Govt. Licensed Advisory • RL-2489 • Study & Work Isolation"}</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight mb-6">
              <AnimatedHeadlineWords
                text={heroCopy.headingPrefix || "Your Trusted Home for"}
                baseDelay={0.05}
              />
              <AnimatedHeadlineWords
                text={heroCopy.headingStudyHighlight || "Global Education"}
                baseDelay={0.26}
                className="font-serif italic font-normal text-[#E5B45B]"
              />
              <AnimatedHeadlineWords text="&" baseDelay={0.38} />
              <AnimatedHeadlineWords
                text={heroCopy.headingWorkHighlight || "Verified Careers"}
                baseDelay={0.44}
                className="font-serif italic font-normal text-[#34D399]"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {heroCopy.subtitle ||
                "Bidesh Bari Consultancy guides prospective international students into top global universities and connects skilled professionals directly with sponsored overseas employers—through two specialized, conflict-free advisory divisions."}
            </motion.p>

            {/* Dual Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/study-abroad"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#0D7A6F] hover:bg-[#0B675E] text-white font-bold text-sm shadow-xl shadow-[#0D7A6F]/30 transition-all hover:-translate-y-0.5 min-h-[44px]"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Explore Study Abroad</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/work-abroad"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-xl shadow-[#2563EB]/30 transition-all hover:-translate-y-0.5 min-h-[44px]"
              >
                <Briefcase className="w-5 h-5" />
                <span>Explore Work Abroad</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Secondary Action */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center justify-center gap-6"
            >
              <Link
                to="/book-consultation"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5B45B] hover:text-white transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span className="underline underline-offset-4">Book Free Consultation</span>
              </Link>
              <Link
                to="/work-abroad/circulars"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span className="underline underline-offset-4">View Live Job Circulars</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </HeroParallaxBanner>

      {/* 2. QUICK SEARCH & ELIGIBILITY WIDGET (Floating over Hero Boundary) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-24 sm:-mt-28 mb-16">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-editorial border border-slate-200/90 overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70">
            <button
              type="button"
              onClick={() => setSearchTab("study")}
              className={`flex items-center justify-center gap-2.5 py-4 px-4 text-xs sm:text-sm font-extrabold transition-all border-b-2 ${
                searchTab === "study"
                  ? "border-[#0D7A6F] bg-white text-[#0D7A6F]"
                  : "border-transparent text-slate-500 hover:text-[#071F59]"
              }`}
            >
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Find a University / Course</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchTab("work")}
              className={`flex items-center justify-center gap-2.5 py-4 px-4 text-xs sm:text-sm font-extrabold transition-all border-b-2 ${
                searchTab === "work"
                  ? "border-[#1E40AF] bg-white text-[#1E40AF]"
                  : "border-transparent text-slate-500 hover:text-[#071F59]"
              }`}
            >
              <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Search Overseas Jobs</span>
            </button>
          </div>

          <div className="p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {searchTab === "study" ? (
                <motion.form
                  key="study-search"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleStudySearchSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
                >
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Destination Country
                    </label>
                    <select
                      value={studyQuery.country}
                      onChange={(e) => setStudyQuery({ ...studyQuery, country: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none focus:border-[#0D7A6F]"
                    >
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>United States</option>
                      <option>Ireland</option>
                      <option>New Zealand</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Target Degree
                    </label>
                    <select
                      value={studyQuery.degree}
                      onChange={(e) => setStudyQuery({ ...studyQuery, degree: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none focus:border-[#0D7A6F]"
                    >
                      <option value="Undergraduate">Bachelor (Undergraduate)</option>
                      <option value="Postgraduate">Master (Postgraduate)</option>
                      <option value="Diploma">Diploma / Co-op</option>
                      <option value="Doctorate">Doctorate (PhD)</option>
                      <option value="Foundation">Foundation Pathway</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Field of Study
                    </label>
                    <select
                      value={studyQuery.field}
                      onChange={(e) => setStudyQuery({ ...studyQuery, field: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none focus:border-[#0D7A6F]"
                    >
                      <option value="IT">IT & Computer Science</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Business">Business & Finance</option>
                      <option value="Health">Health & Nursing</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors min-h-[46px]"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search Programs</span>
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="work-search"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleWorkSearchSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
                >
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Preferred Country
                    </label>
                    <select
                      value={workQuery.country}
                      onChange={(e) => setWorkQuery({ ...workQuery, country: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none focus:border-[#1E40AF]"
                    >
                      <option>Germany</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>UAE</option>
                      <option>Poland</option>
                      <option>Saudi Arabia</option>
                      <option>Ireland</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Industry Sector
                    </label>
                    <select
                      value={workQuery.sector}
                      onChange={(e) => setWorkQuery({ ...workQuery, sector: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none focus:border-[#1E40AF]"
                    >
                      {sectors.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Experience Level
                    </label>
                    <select
                      value={workQuery.experience}
                      onChange={(e) => setWorkQuery({ ...workQuery, experience: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none focus:border-[#1E40AF]"
                    >
                      <option value="1–3 yrs">1–3 Years</option>
                      <option value="3–5 yrs">3–5 Years</option>
                      <option value="5+ yrs">5+ Years</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors min-h-[46px]"
                  >
                    <Search className="w-4 h-4" />
                    <span>Find Sponsored Jobs</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. ANIMATED IMPACT METRICS */}
      <RevealSection className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: CheckCircle2, value: 5200, suffix: "+", label: "Total Visas Approved", tone: "text-[#071F59]" },
            { icon: Globe2, value: 350, suffix: "+", label: "Partner Universities Worldwide", tone: "text-[#0D7A6F]" },
            { icon: Building2, value: 1250, suffix: "+", label: "Verified Employer Placements", tone: "text-[#1E40AF]" },
            { icon: Users, value: 42, suffix: "+", label: "Licensed Immigration Advisers", tone: "text-[#C9922A]" },
          ].map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-card bbc-card-hover flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${m.tone}`} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Verified
                  </span>
                </div>
                <p className={`text-3xl sm:text-4xl font-extrabold ${m.tone}`}>
                  <AnimatedCounter target={m.value} suffix={m.suffix} />
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{m.label}</p>
              </div>
            );
          })}
        </div>
      </RevealSection>

      {/* 3B. ANIMATED JOB CIRCULARS CAROUSEL */}
      <JobCircularsCarousel showFeaturedOnly={true} />

      {/* 4. DUAL-SERVICE SHOWCASE */}
      <RevealSection className="py-16 bg-white border-y border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9922A] mb-2">
              {dualCopy.eyebrow || "Two Isolated Advisory Verticals"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071F59]">
              {dualCopy.heading || "Tailored Pathways for Students & Skilled Workers"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Card: Study Abroad */}
            <div className="rounded-3xl border border-[#0D7A6F]/20 bg-gradient-to-br from-[#ECF8F6]/70 to-white p-7 sm:p-9 shadow-card bbc-card-hover flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D7A6F] text-white text-xs font-bold mb-5">
                  <GraduationCap className="w-4 h-4" />
                  <span>Study Abroad Division</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071F59] mb-3">
                  Academic Admissions &amp; Scholarships
                </h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Dedicated counselors match your GPA, English test readiness, and budget to top
                  accredited universities worldwide with high visa compliance accuracy.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "University Shortlisting across 350+ QS & National Institutions",
                    "Statement of Purpose (SOP) & Genuine Student (GS) Assistance",
                    "Embassy Mock Credibility Interviews & Financial Solvency Audits",
                    "Merit & Government Scholarship Matching (Chevening, DAAD, Merit)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-[#0D7A6F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#0D7A6F]/15">
                <Link
                  to="/study-abroad"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white text-sm font-bold transition-colors"
                >
                  <span>Explore Academic Pathways</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/study-abroad/assessment"
                  className="text-sm font-bold text-[#0D7A6F] hover:underline"
                >
                  Free Student Assessment
                </Link>
              </div>
            </div>

            {/* Right Card: Work Abroad */}
            <div className="rounded-3xl border border-[#1E40AF]/20 bg-gradient-to-br from-[#EFF6FF]/70 to-white p-7 sm:p-9 shadow-card bbc-card-hover flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E40AF] text-white text-xs font-bold mb-5">
                  <Briefcase className="w-4 h-4" />
                  <span>Work Abroad Recruitment</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071F59] mb-3">
                  Direct Employer Sponsorship &amp; Permits
                </h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Licensed global recruiters verify employer work quotas, format international CVs,
                  and manage legal work permit filings end-to-end.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "International CV Formatting (Europass, Canadian & German Lebenslauf)",
                    "Direct Employer Virtual Interview Scheduling & Trade Assessments",
                    "Sponsorship Work Permit Filings (CoS, EU Blue Card, LMIA, MOHRE)",
                    "Pre-Departure Legal Briefings, Medical, Police & Housing Checks",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#1E40AF]/15">
                <Link
                  to="/work-abroad"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-bold transition-colors"
                >
                  <span>Explore Employment Pathways</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work-abroad/assessment"
                  className="text-sm font-bold text-[#1E40AF] hover:underline"
                >
                  Upload CV &amp; Apply
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 5. FEATURED DESTINATIONS CAROUSEL */}
      <RevealSection className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9922A] mb-2">
                Global Presence
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071F59]">
                Featured Study &amp; Hiring Destinations
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollDestinations(-1)}
                aria-label="Scroll destinations left"
                className="w-11 h-11 rounded-xl bg-white border border-slate-200 hover:border-[#071F59] flex items-center justify-center text-[#071F59] shadow-sm transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollDestinations(1)}
                aria-label="Scroll destinations right"
                className="w-11 h-11 rounded-xl bg-white border border-slate-200 hover:border-[#071F59] flex items-center justify-center text-[#071F59] shadow-sm transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Aceternity Floating Dock Interactive Country Switcher */}
          <div className="mb-8 flex justify-center">
            <FloatingDock items={destinationDockItems} onHoverItem={setActiveDockSlug} />
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {destinations.map((dest) => {
              const targetUrl =
                dest.slug === "uae"
                  ? "/work-abroad/visas/middle-east"
                  : `/study-abroad/destinations/${dest.slug}`;
              const badgeColor =
                dest.opportunities === "Dual Opportunities"
                  ? "bg-[#071F59] text-white"
                  : dest.opportunities === "Study"
                  ? "bg-[#0D7A6F] text-white"
                  : "bg-[#1E40AF] text-white";
              const isHighlighted = activeDockSlug === dest.slug;

              return (
                <Link
                  key={dest.slug}
                  to={targetUrl}
                  className={`group min-w-[290px] sm:min-w-[320px] max-w-[320px] snap-start bg-white rounded-3xl border shadow-card transition-all duration-300 overflow-hidden flex flex-col ${
                    isHighlighted
                      ? "border-[#C9922A] ring-2 ring-[#C9922A]/50 shadow-xl -translate-y-1.5"
                      : "border-slate-200/80 bbc-card-hover"
                  }`}
                >
                  <div className="relative h-48 overflow-hidden bg-slate-200">
                    <img
                      src={dest.heroImage}
                      alt={dest.name}
                      loading="lazy"
                      className="w-full h-full object-cover bbc-img-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold shadow ${badgeColor}`}
                    >
                      {dest.opportunities}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-xl font-extrabold">
                        {dest.flag} {dest.name}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-slate-600 leading-relaxed">{dest.tagline}</p>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#071F59]">
                      <span>{dest.hasStudy ? `PSWV: ${dest.pswvDuration}` : "2–10 Yr Residency"}</span>
                      <span className="inline-flex items-center gap-1 text-[#C9922A] group-hover:translate-x-1 transition-transform">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* 6. HOW IT WORKS (Step-by-Step Interactive Toggle) */}
      <RevealSection className="py-16 sm:py-20 bg-[#071F59] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
                Transparent Execution
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                How It Works — Step by Step
              </h2>
            </div>

            <div className="inline-flex p-1.5 rounded-2xl bg-white/10 border border-white/15 self-start">
              <button
                type="button"
                onClick={() => setJourneyTab("study")}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  journeyTab === "study"
                    ? "bg-[#0D7A6F] text-white shadow"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Academic Journey
              </button>
              <button
                type="button"
                onClick={() => setJourneyTab("work")}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  journeyTab === "work"
                    ? "bg-[#2563EB] text-white shadow"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Employment Journey
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={journeyTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
            >
              {(journeyTab === "study" ? ACADEMIC_STEPS : EMPLOYMENT_STEPS).map((s, idx) => (
                <div
                  key={s.step}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors relative"
                >
                  <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#C9922A] text-white mb-4">
                    Step {idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-white/75 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </RevealSection>

      {/* 7. CLIENT SUCCESS STORIES & PARTNER MARQUEE */}
      <RevealSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9922A] mb-2">
                Scan-Verified Approvals
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071F59]">
                Client Success Stories &amp; Visa Grants
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Study", "Work"].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStoryFilter(f)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                    storyFilter === f
                      ? "bg-[#071F59] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {f === "All" ? "All Approvals" : f === "Study" ? "Study Admissions" : "Work Placements"}
                </button>
              ))}
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.slice(0, 6).map((story) => (
              <StaggerItem key={story.id}>
                <div className="bg-[#F7F9FC] rounded-3xl border border-slate-200/80 p-6 shadow-sm bbc-card-hover h-full flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={story.avatar}
                          alt={story.clientName}
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
                        />
                        <div>
                          <h3 className="font-bold text-sm text-[#071F59]">{story.clientName}</h3>
                          <p className="text-xs text-slate-500">
                            {story.flag} {story.country} • {story.approvalDate}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          story.segment.includes("Study")
                            ? "bg-[#ECF8F6] text-[#0D7A6F]"
                            : "bg-[#EFF6FF] text-[#1E40AF]"
                        }`}
                      >
                        {story.segment.includes("Study") ? "Study" : "Work"}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-[#C9922A] mb-2">
                      {story.institutionOrEmployer}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewModal({ story, mode: "visa" })}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071F59] hover:text-[#C9922A]"
                    >
                      <FileBadge2 className="w-4 h-4" />
                      View Redacted Visa
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewModal({ story, mode: "video" })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#071F59] hover:border-[#071F59]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Watch ({story.videoDuration})
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="text-center mt-10">
            <Link
              to="/success-stories"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#071F59] text-[#071F59] hover:bg-[#071F59] hover:text-white text-sm font-bold transition-colors"
            >
              View Full Visa Approval Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Seamless Infinite Partner Marquee */}
        <div className="mt-16 pt-10 border-t border-slate-100 overflow-hidden">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400 mb-6">
            Accredited Partner Universities &amp; Verified Overseas Enterprise Employers
          </p>
          <div className="relative overflow-hidden">
            <div className="animate-marquee gap-6">
              {[...partnerLogos, ...partnerLogos].map((p, idx) => (
                <div
                  key={`${p.name}-${idx}`}
                  className="mx-3 px-6 py-3.5 rounded-2xl bg-[#F7F9FC] border border-slate-200/80 flex items-center gap-3 shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-[#C9922A]" />
                  <div>
                    <p className="text-sm font-bold text-[#071F59] whitespace-nowrap">{p.name}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {p.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 8. QUICK CONSULTATION LEAD FORM */}
      <RevealSection className="py-16 sm:py-20 bg-[#F7F9FC] border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-editorial border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-[#071F59] text-white p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E5B45B] mb-2">
                  {quickLeadCopy.eyebrow || "Fast-Track Lead Desk"}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
                  {quickLeadCopy.heading || "Speak With a Specialist Today"}
                </h2>
                <p className="text-sm text-white/75 leading-relaxed">
                  {quickLeadCopy.subtitle ||
                    "Select your pathway below so your request routes directly to either our Academic Admissions Counselors or Licensed Overseas Recruiters—never mixed."}
                </p>
              </div>
              <div className="mt-8 space-y-2.5 text-xs text-white/80">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
                  Instant Reference ID for Live Status Tracking
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
                  Zero Hidden Charges on Initial Assessments
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-8">
              {leadSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#071F59]">
                    Inquiry Routed to{" "}
                    {leadSubmitted.vertical === "study" ? "Study Abroad Team" : "Work Abroad Team"}
                  </h3>
                  <p className="text-sm text-slate-600">
                    Assigned Advisor: <strong>{leadSubmitted.assignedCounselor}</strong>
                  </p>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm font-bold text-[#071F59]">
                    Reference ID: {leadSubmitted.referenceId}
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Link
                      to="/track-status"
                      className="px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold"
                    >
                      Track My Application
                    </Link>
                    <button
                      type="button"
                      onClick={() => setLeadSubmitted(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  {/* Radio Selection: Study Abroad vs Work Abroad */}
                  <div>
                    <label className="block text-xs font-bold text-[#071F59] mb-2">
                      * I am interested in:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label
                        className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-xs sm:text-sm font-bold transition-all ${
                          leadForm.vertical === "study"
                            ? "border-[#0D7A6F] bg-[#ECF8F6] text-[#0D7A6F]"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        <input
                          type="radio"
                          name="homeVertical"
                          checked={leadForm.vertical === "study"}
                          onChange={() => setLeadForm({ ...leadForm, vertical: "study" })}
                          className="accent-[#0D7A6F]"
                        />
                        <span>Study Abroad</span>
                      </label>
                      <label
                        className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-xs sm:text-sm font-bold transition-all ${
                          leadForm.vertical === "work"
                            ? "border-[#1E40AF] bg-[#EFF6FF] text-[#1E40AF]"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        <input
                          type="radio"
                          name="homeVertical"
                          checked={leadForm.vertical === "work"}
                          onChange={() => setLeadForm({ ...leadForm, vertical: "work" })}
                          className="accent-[#1E40AF]"
                        />
                        <span>Work Abroad</span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        placeholder="Your full legal name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#071F59] outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#071F59] outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={leadForm.dialCode}
                        onChange={(e) => setLeadForm({ ...leadForm, dialCode: e.target.value })}
                        className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold outline-none"
                      >
                        <option value="+880">🇧🇩 +880</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+1">🇨🇦/🇺🇸 +1</option>
                        <option value="+61">🇦🇺 +61</option>
                        <option value="+49">🇩🇪 +49</option>
                        <option value="+971">🇦🇪 +971</option>
                      </select>
                      <input
                        type="tel"
                        required
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        placeholder="1912-150992"
                        className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#071F59] outline-none text-sm"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={leadForm.consent}
                      onChange={(e) => setLeadForm({ ...leadForm, consent: e.target.checked })}
                      className="mt-0.5 accent-[#071F59]"
                    />
                    <span>
                      I agree to receive consultation guidance and consent to Bidesh Bari Consultancy&apos;s
                      Privacy Policy.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white font-bold text-sm transition-colors shadow-md"
                  >
                    Request Free Expert Guidance
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </RevealSection>

      <StoryPreviewModal
        story={previewModal.story}
        mode={previewModal.mode}
        onClose={() => setPreviewModal({ story: null, mode: "visa" })}
      />
    </div>
  );
};

export default Home;
