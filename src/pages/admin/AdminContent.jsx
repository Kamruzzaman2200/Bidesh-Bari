import { useState } from "react";
import { Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import { INITIAL_SITE_SECTIONS } from "../../data/jobCircularsData";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

const AdminContent = () => {
  const {
    destinations,
    updateDestination,
    blogs,
    addBlog,
    deleteBlog,
    stories,
    addStory,
    deleteStory,
    faqs,
    addFaq,
    deleteFaq,
    partnerLogos,
    addPartnerLogo,
    deletePartnerLogo,
    siteSections,
    updateSiteSection,
    resetSiteSections,
    activeAdminRole,
  } = useConsultancy();

  const [tab, setTab] = useState("sections");
  const [sectionDrafts, setSectionDrafts] = useState(() => ({
    hero: { ...INITIAL_SITE_SECTIONS.hero, ...(siteSections?.hero || {}) },
    jobCirculars: { ...INITIAL_SITE_SECTIONS.jobCirculars, ...(siteSections?.jobCirculars || {}) },
    dualService: { ...INITIAL_SITE_SECTIONS.dualService, ...(siteSections?.dualService || {}) },
    quickLead: { ...INITIAL_SITE_SECTIONS.quickLead, ...(siteSections?.quickLead || {}) },
  }));
  const [selectedSlug, setSelectedSlug] = useState(destinations[0]?.slug || "uk");
  const activeDest = destinations.find((d) => d.slug === selectedSlug) || destinations[0];

  const [partnerForm, setPartnerForm] = useState({ name: "", type: "Partner University" });

  const [blogForm, setBlogForm] = useState({
    title: "",
    category: "Global Visa Policy Updates & Embassy Bulletins",
    readingTime: "4 min read",
    excerpt: "",
    body: "",
  });

  const [storyForm, setStoryForm] = useState({
    clientName: "",
    segment: "Study Abroad Admissions",
    country: "United Kingdom",
    flag: "🇬🇧",
    institutionOrEmployer: "",
    visaType: "UK Student Route Visa",
    quote: "",
  });

  const [faqForm, setFaqForm] = useState({ vertical: "study", q: "", a: "" });

  const handleBlogAdd = (e) => {
    e.preventDefault();
    addBlog({
      title: blogForm.title,
      category: blogForm.category,
      readingTime: blogForm.readingTime,
      tags: ["Policy Alert", "2027"],
      excerpt: blogForm.excerpt,
      content: blogForm.body.split("\n").filter(Boolean),
      author: {
        name: "Bidesh Bari Editorial Desk",
        role: "Content & Compliance Team",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      },
    });
    setBlogForm({
      title: "",
      category: "Global Visa Policy Updates & Embassy Bulletins",
      readingTime: "4 min read",
      excerpt: "",
      body: "",
    });
    toast.success("Article published to /blog");
  };

  const handleStoryAdd = (e) => {
    e.preventDefault();
    addStory({
      ...storyForm,
      approvalDate: "December 2026",
      grantNumber: `BBC-VER-${Math.floor(1000 + Math.random() * 8000)}-[REDACTED]`,
      passportRedacted: "E088****12",
      embassyPost: "Embassy Consular Desk",
      scholarshipWon: "Verified Approval",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      videoDuration: "02:05",
      videoHighlights: "Verified client placement story.",
    });
    setStoryForm({
      clientName: "",
      segment: "Study Abroad Admissions",
      country: "United Kingdom",
      flag: "🇬🇧",
      institutionOrEmployer: "",
      visaType: "UK Student Route Visa",
      quote: "",
    });
    toast.success("Success story added to Visa Gallery");
  };

  const handleFaqAdd = (e) => {
    e.preventDefault();
    addFaq(faqForm.vertical, { q: faqForm.q, a: faqForm.a });
    setFaqForm({ ...faqForm, q: "", a: "" });
    toast.success(`Added to ${faqForm.vertical} FAQs`);
  };

  const handlePartnerAdd = (e) => {
    e.preventDefault();
    if (!partnerForm.name.trim()) return;
    addPartnerLogo({ name: partnerForm.name.trim(), type: partnerForm.type });
    setPartnerForm({ name: "", type: "Partner University" });
    toast.success("Partner added to homepage marquee");
  };

  if (!["Super Admin", "Content Editor"].includes(activeAdminRole)) {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin", "Content Editor"]}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F59]">
            Content &amp; Destination Guides CMS
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage country regulations, blog policy alerts, verified visa stories, and split FAQs
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "sections", label: "Homepage & Site Sections" },
            { id: "destinations", label: "Destination Guide Editor" },
            { id: "blogs", label: `Blog Posts (${blogs.length})` },
            { id: "stories", label: `Success Stories (${stories.length})` },
            { id: "faqs", label: "Split FAQs" },
            { id: "partners", label: `Partner Logos (${partnerLogos.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold ${
                tab === t.id ? "bg-[#071F59] text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 0. Homepage & Site Sections Live Editor */}
      {tab === "sections" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-[#071F59]">
                Editable Homepage Sections (Live CMS)
              </h2>
              <p className="text-xs text-slate-500">
                Edit hero headlines, job circular carousel copy, vertical titles, and lead desk messaging.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetSiteSections();
                setSectionDrafts(INITIAL_SITE_SECTIONS);
                toast.success("Restored all homepage section texts to defaults");
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Sections
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hero Section */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSiteSection("hero", sectionDrafts.hero);
                toast.success("Homepage Hero section saved!");
              }}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
            >
              <h3 className="text-sm font-extrabold text-[#071F59]">1. Hero Banner Section</h3>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Top License Badge</label>
                <input
                  type="text"
                  value={sectionDrafts.hero.badge}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({ ...p, hero: { ...p.hero, badge: e.target.value } }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Heading Prefix</label>
                <input
                  type="text"
                  value={sectionDrafts.hero.headingPrefix}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({ ...p, hero: { ...p.hero, headingPrefix: e.target.value } }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Study Highlight Phrase
                  </label>
                  <input
                    type="text"
                    value={sectionDrafts.hero.headingStudyHighlight}
                    onChange={(e) =>
                      setSectionDrafts((p) => ({
                        ...p,
                        hero: { ...p.hero, headingStudyHighlight: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Work Highlight Phrase
                  </label>
                  <input
                    type="text"
                    value={sectionDrafts.hero.headingWorkHighlight}
                    onChange={(e) =>
                      setSectionDrafts((p) => ({
                        ...p,
                        hero: { ...p.hero, headingWorkHighlight: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Hero Subtitle</label>
                <textarea
                  rows={3}
                  value={sectionDrafts.hero.subtitle}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({ ...p, hero: { ...p.hero, subtitle: e.target.value } }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Hero Copy
              </button>
            </form>

            {/* Job Circulars Carousel Section */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSiteSection("jobCirculars", sectionDrafts.jobCirculars);
                toast.success("Job Circulars Carousel copy saved!");
              }}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
            >
              <h3 className="text-sm font-extrabold text-[#071F59]">2. Job Circulars Carousel Section</h3>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Badge Text</label>
                <input
                  type="text"
                  value={sectionDrafts.jobCirculars.badge}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      jobCirculars: { ...p.jobCirculars, badge: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Section Heading</label>
                <input
                  type="text"
                  value={sectionDrafts.jobCirculars.heading}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      jobCirculars: { ...p.jobCirculars, heading: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Section Subtitle</label>
                <textarea
                  rows={3}
                  value={sectionDrafts.jobCirculars.subtitle}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      jobCirculars: { ...p.jobCirculars, subtitle: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-bold text-[#071F59] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sectionDrafts.jobCirculars.autoPlay !== false}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      jobCirculars: { ...p.jobCirculars, autoPlay: e.target.checked },
                    }))
                  }
                />
                Enable Auto-Slide on Homepage Carousel
              </label>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#1E40AF] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Carousel Copy
              </button>
            </form>

            {/* Dual Service Showcase Section */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSiteSection("dualService", sectionDrafts.dualService);
                toast.success("Dual-Service section copy saved!");
              }}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
            >
              <h3 className="text-sm font-extrabold text-[#071F59]">3. Dual-Service Verticals Showcase</h3>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Eyebrow Label</label>
                <input
                  type="text"
                  value={sectionDrafts.dualService.eyebrow}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      dualService: { ...p.dualService, eyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Main Heading</label>
                <input
                  type="text"
                  value={sectionDrafts.dualService.heading}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      dualService: { ...p.dualService, heading: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Showcase Copy
              </button>
            </form>

            {/* Quick Consultation Lead Desk */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSiteSection("quickLead", sectionDrafts.quickLead);
                toast.success("Quick Lead Desk section copy saved!");
              }}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
            >
              <h3 className="text-sm font-extrabold text-[#071F59]">4. Quick Consultation Lead Desk</h3>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Eyebrow Label</label>
                <input
                  type="text"
                  value={sectionDrafts.quickLead.eyebrow}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      quickLead: { ...p.quickLead, eyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Heading</label>
                <input
                  type="text"
                  value={sectionDrafts.quickLead.heading}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      quickLead: { ...p.quickLead, heading: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Subtitle</label>
                <textarea
                  rows={2}
                  value={sectionDrafts.quickLead.subtitle}
                  onChange={(e) =>
                    setSectionDrafts((p) => ({
                      ...p,
                      quickLead: { ...p.quickLead, subtitle: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Lead Desk Copy
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 1. Destination Guide Editor */}
      {tab === "destinations" && activeDest && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex flex-wrap gap-2">
            {destinations.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setSelectedSlug(d.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                  d.slug === selectedSlug
                    ? "bg-[#C9922A] text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {d.flag} {d.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Average Tuition / Year
              </label>
              <input
                type="text"
                value={activeDest.avgTuition}
                onChange={(e) => updateDestination(activeDest.slug, { avgTuition: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Living Expenses / Month
              </label>
              <input
                type="text"
                value={activeDest.livingCost}
                onChange={(e) => updateDestination(activeDest.slug, { livingCost: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Post-Study Work Visa Rules
              </label>
              <input
                type="text"
                value={activeDest.pswvDuration}
                onChange={(e) =>
                  updateDestination(activeDest.slug, { pswvDuration: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Country Visa &amp; Regulatory Overview
              </label>
              <textarea
                rows={3}
                value={activeDest.overview}
                onChange={(e) => updateDestination(activeDest.slug, { overview: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>
          <p className="text-xs text-emerald-700 font-semibold">
            Changes sync live to `/study-abroad/destinations/{activeDest.slug}`.
          </p>
        </div>
      )}

      {/* 2. Blog Posts Manager */}
      {tab === "blogs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleBlogAdd}
            className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
          >
            <h2 className="text-base font-extrabold text-[#071F59]">Publish Policy Alert / Blog</h2>
            <input
              type="text"
              required
              placeholder="Article title"
              value={blogForm.title}
              onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={blogForm.category}
              onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
            >
              <option>Global Visa Policy Updates &amp; Embassy Bulletins</option>
              <option>Study Abroad Guides &amp; University Life</option>
              <option>International Employment &amp; Relocation News</option>
              <option>Scholarship Alerts &amp; Deadlines</option>
            </select>
            <input
              type="text"
              required
              placeholder="Short summary excerpt"
              value={blogForm.excerpt}
              onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <textarea
              rows={4}
              required
              placeholder="Full article paragraphs..."
              value={blogForm.body}
              onChange={(e) => setBlogForm({ ...blogForm, body: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Publish Article
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {blogs.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#C9922A]">{b.category}</span>
                  <h3 className="font-bold text-sm text-[#071F59]">{b.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => deleteBlog(b.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Success Stories Manager */}
      {tab === "stories" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleStoryAdd}
            className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
          >
            <h2 className="text-base font-extrabold text-[#071F59]">Add Verified Success Story</h2>
            <input
              type="text"
              required
              placeholder="Client name"
              value={storyForm.clientName}
              onChange={(e) => setStoryForm({ ...storyForm, clientName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={storyForm.segment}
              onChange={(e) => setStoryForm({ ...storyForm, segment: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
            >
              <option>Study Abroad Admissions</option>
              <option>Work Placements</option>
            </select>
            <input
              type="text"
              required
              placeholder="University or Employer name"
              value={storyForm.institutionOrEmployer}
              onChange={(e) => setStoryForm({ ...storyForm, institutionOrEmployer: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder="Client testimonial quote"
              value={storyForm.quote}
              onChange={(e) => setStoryForm({ ...storyForm, quote: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#071F59] text-white text-xs font-bold"
            >
              Add to Visa Gallery
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {stories.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#0D7A6F]">{s.segment}</span>
                  <h3 className="font-bold text-sm text-[#071F59]">
                    {s.clientName} — {s.institutionOrEmployer}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => deleteStory(s.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Split FAQs Manager */}
      {tab === "faqs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleFaqAdd}
            className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
          >
            <h2 className="text-base font-extrabold text-[#071F59]">Add Split FAQ Entry</h2>
            <select
              value={faqForm.vertical}
              onChange={(e) => setFaqForm({ ...faqForm, vertical: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
            >
              <option value="study">Study Abroad FAQ Tab</option>
              <option value="work">Work Abroad FAQ Tab</option>
            </select>
            <input
              type="text"
              required
              placeholder="Question"
              value={faqForm.q}
              onChange={(e) => setFaqForm({ ...faqForm, q: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <textarea
              rows={4}
              required
              placeholder="Detailed answer"
              value={faqForm.a}
              onChange={(e) => setFaqForm({ ...faqForm, a: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#071F59] text-white text-xs font-bold"
            >
              Add FAQ Item
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {["study", "work"].map((v) => (
              <div key={v} className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#C9922A]">
                  {v === "study" ? "Study Abroad Questions" : "Work Abroad Questions"}
                </h3>
                {faqs[v].map((item, idx) => (
                  <div
                    key={item.q}
                    className="p-3 rounded-xl bg-slate-50 flex items-center justify-between gap-3"
                  >
                    <p className="text-xs font-bold text-[#071F59]">{item.q}</p>
                    <button
                      type="button"
                      onClick={() => deleteFaq(v, idx)}
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Partner Logos Manager */}
      {tab === "partners" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handlePartnerAdd}
            className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5"
          >
            <h2 className="text-base font-extrabold text-[#071F59]">Add Partner Institution / Employer</h2>
            <input
              type="text"
              required
              placeholder="e.g., University of Oxford / Siemens AG"
              value={partnerForm.name}
              onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={partnerForm.type}
              onChange={(e) => setPartnerForm({ ...partnerForm, type: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
            >
              <option>Partner University</option>
              <option>Accredited Employer</option>
            </select>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#071F59] text-white text-xs font-bold"
            >
              Add Partner to Marquee
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5">
            {partnerLogos.map((p) => (
              <div
                key={p.name}
                className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#C9922A]">{p.type}</span>
                  <h3 className="font-bold text-sm text-[#071F59]">{p.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deletePartnerLogo(p.name);
                    toast.success("Partner removed");
                  }}
                  className="p-2 rounded-lg bg-red-50 text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContent;
