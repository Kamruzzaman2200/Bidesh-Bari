import { useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  Flame,
  ImagePlus,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import { validateUploadFile } from "../../utils/analytics";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

const COUNTRY_PRESETS = [
  { country: "Qatar", flag: "🇶🇦" },
  { country: "UAE", flag: "🇦🇪" },
  { country: "Saudi Arabia", flag: "🇸🇦" },
  { country: "Germany", flag: "🇩🇪" },
  { country: "United Kingdom", flag: "🇬🇧" },
  { country: "Poland", flag: "🇵🇱" },
  { country: "Canada", flag: "🇨🇦" },
  { country: "Romania", flag: "🇷🇴" },
  { country: "Singapore", flag: "🇸🇬" },
];

const EMPTY_CIRCULAR = {
  id: "",
  title: "",
  titleBn: "",
  company: "Qatar Energy",
  companyBn: "",
  country: "Qatar",
  flag: "🇶🇦",
  jobType: "Full-Time",
  sector: "Oil, Gas & Petrochemical (Energy)",
  vacancies: 50,
  salary: "QAR 2,000 / mo",
  payDetails: "Basic QAR 2,000 / month + Paid Overtime + Free Accommodation, Food & Transport.",
  dutyHours: "8 Hours + Overtime",
  ageLimit: "21 – 45 Years",
  interviewDate: "18 Dec 2026 (Direct Delegate Interview)",
  benefits: "Free Accommodation, Food, Transport, Medical & Return Air Ticket",
  description: "",
  requirementsText: "Valid Passport (minimum 1+ year)\nRelevant GCC / Industrial Experience\nTrade Skill Test Readiness",
  circularImage: "",
  officialNoticeImage: "",
  featuredOnHome: true,
  status: "Active",
};

const toDraft = (c) => ({
  ...EMPTY_CIRCULAR,
  ...c,
  requirementsText: Array.isArray(c.requirements) ? c.requirements.join("\n") : "",
});

export default function AdminCirculars() {
  const {
    jobCirculars,
    siteSections,
    activeAdminRole,
    addCircular,
    updateCircular,
    deleteCircular,
    resetCirculars,
    updateSiteSection,
  } = useConsultancy();

  const [query, setQuery] = useState("");
  const [companyFilter, setCompanyFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CIRCULAR);

  const [sectionDraft, setSectionDraft] = useState(() => ({
    badge: siteSections?.jobCirculars?.badge || "",
    heading: siteSections?.jobCirculars?.heading || "",
    subtitle: siteSections?.jobCirculars?.subtitle || "",
    autoPlay: siteSections?.jobCirculars?.autoPlay !== false,
  }));

  const companies = useMemo(
    () => ["All", ...Array.from(new Set(jobCirculars.map((c) => c.company).filter(Boolean)))],
    [jobCirculars]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobCirculars.filter((c) => {
      if (companyFilter !== "All" && c.company !== companyFilter) return false;
      if (!q) return true;
      return `${c.title} ${c.titleBn || ""} ${c.company} ${c.country} ${c.salary} ${c.jobType} ${c.id}`
        .toLowerCase()
        .includes(q);
    });
  }, [jobCirculars, companyFilter, query]);

  if (!["Super Admin", "Work Recruiter", "Content Editor"].includes(activeAdminRole)) {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin", "Work Recruiter", "Content Editor"]}
      />
    );
  }

  const totalVacancies = jobCirculars
    .filter((c) => c.status === "Active")
    .reduce((acc, c) => acc + (Number(c.vacancies) || 0), 0);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_CIRCULAR);
    setModalOpen(true);
  };

  const openEdit = (circular) => {
    setEditingId(circular.id);
    setForm(toDraft(circular));
    setModalOpen(true);
  };

  const handleImageUpload = (e, targetKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a JPG, PNG, or WebP circular flyer image.");
      return;
    }
    const check = validateUploadFile(file);
    if (!check.valid) {
      toast.error(check.error);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, [targetKey]: reader.result }));
      toast.success("Circular image attached!");
    };
    reader.readAsDataURL(file);
  };

  const handleCountryChange = (countryName) => {
    const preset = COUNTRY_PRESETS.find((p) => p.country === countryName);
    setForm((prev) => ({
      ...prev,
      country: countryName,
      flag: preset ? preset.flag : prev.flag,
    }));
  };

  const handleSaveCircular = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.company.trim()) {
      toast.error("Title and Company Name are required.");
      return;
    }
    const payload = {
      ...form,
      title: form.title.trim(),
      company: form.company.trim(),
      vacancies: Number(form.vacancies) || 1,
      requirements: form.requirementsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };
    delete payload.requirementsText;

    if (editingId) {
      updateCircular(editingId, payload);
      toast.success(`Updated circular ${editingId}`);
    } else {
      addCircular(payload);
      toast.success(`Published circular "${payload.title}"`);
    }
    setModalOpen(false);
  };

  const handleSaveSection = (e) => {
    e.preventDefault();
    updateSiteSection("jobCirculars", sectionDraft);
    toast.success("Homepage & Job Circulars section heading updated!");
  };

  return (
    <div className="space-y-6">
      {/* Top Header Bar */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F59] flex items-center gap-2">
            <Flame className="w-6 h-6 text-[#C9922A]" /> Job Circulars &amp; Carousel CMS
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {jobCirculars.filter((c) => c.status === "Active").length} active circulars •{" "}
            <strong className="text-[#071F59]">{totalVacancies} open vacancies</strong> across GCC &amp;
            overseas delegates. Every pay detail, title, country, job type &amp; flyer updates live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              resetCirculars();
              toast.success("Restored official circular flyers from assets.");
            }}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restore Defaults
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="px-4 py-2.5 rounded-xl bg-[#071F59] hover:bg-[#1E40AF] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Job Circular
          </button>
        </div>
      </div>

      {/* Homepage & Section Copy Settings */}
      <form
        onSubmit={handleSaveSection}
        className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#071F59] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C9922A]" /> Carousel Section Heading &amp; Slide Settings
            </h2>
            <p className="text-xs text-slate-500">
              Controls the section header and auto-slide behavior on both Homepage and{" "}
              <span className="font-mono">/work-abroad/circulars</span>.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#071F59] bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200 cursor-pointer">
            <input
              type="checkbox"
              checked={sectionDraft.autoPlay}
              onChange={(e) => setSectionDraft((p) => ({ ...p, autoPlay: e.target.checked }))}
            />
            Auto-Slide Homepage Carousel
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Eyebrow Badge
            </label>
            <input
              type="text"
              value={sectionDraft.badge}
              onChange={(e) => setSectionDraft((p) => ({ ...p, badge: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Section Heading
            </label>
            <input
              type="text"
              value={sectionDraft.heading}
              onChange={(e) => setSectionDraft((p) => ({ ...p, heading: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 font-semibold"
            />
          </div>
          <div className="md:col-span-3 flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-1 w-full">
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Section Subtitle
              </label>
              <input
                type="text"
                value={sectionDraft.subtitle}
                onChange={(e) => setSectionDraft((p) => ({ ...p, subtitle: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-[#17338C] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> Save Section Copy
            </button>
          </div>
        </div>
      </form>

      {/* Filter & Circulars Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter circular title, salary, ID..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200"
            />
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {companies.map((comp) => (
              <button
                key={comp}
                type="button"
                onClick={() => setCompanyFilter(comp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  companyFilter === comp
                    ? "bg-[#071F59] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {comp}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="pb-3 pr-4">Flyer</th>
                <th className="pb-3 pr-4">Title &amp; Company</th>
                <th className="pb-3 pr-4">Country / Job Type</th>
                <th className="pb-3 pr-4">Pay &amp; Vacancies</th>
                <th className="pb-3 pr-4">Home Slide</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <div className="w-14 h-14 rounded-xl bg-slate-900 overflow-hidden border border-slate-200 flex items-center justify-center shrink-0">
                      {c.circularImage ? (
                        <img src={c.circularImage} alt={c.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[10px] text-slate-400">No Img</span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="font-bold text-[#071F59]">{c.title}</p>
                    {c.titleBn ? <p className="text-xs text-slate-500">{c.titleBn}</p> : null}
                    <p className="text-[11px] text-[#1E40AF] font-semibold flex items-center gap-1 mt-0.5">
                      <Building2 size={11} /> {c.company} • <span className="font-mono text-slate-400">{c.id}</span>
                    </p>
                  </td>
                  <td className="py-3 pr-4 text-xs">
                    <span className="font-bold text-[#071F59] block">
                      {c.flag} {c.country}
                    </span>
                    <span className="text-slate-500">{c.jobType}</span>
                  </td>
                  <td className="py-3 pr-4 text-xs">
                    <span className="font-extrabold text-emerald-700 block">{c.salary}</span>
                    <span className="text-slate-600">{c.vacancies} Posts</span>
                    <span className="block text-[11px] text-slate-400 flex items-center gap-1">
                      <Calendar size={10} /> {c.interviewDate}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() => updateCircular(c.id, { featuredOnHome: !c.featuredOnHome })}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                        c.featuredOnHome !== false
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {c.featuredOnHome !== false ? "On Carousel" : "Hidden"}
                    </button>
                  </td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() =>
                        updateCircular(c.id, { status: c.status === "Active" ? "Closed" : "Active" })
                      }
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                        c.status === "Active"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {c.status}
                    </button>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(c)}
                        aria-label={`Edit ${c.title}`}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#071F59] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteCircular(c.id);
                          toast.success("Job circular deleted");
                        }}
                        aria-label={`Delete ${c.title}`}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Circular Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
              <h2 className="text-xl font-extrabold text-[#071F59]">
                {editingId ? `Edit Job Circular (${editingId})` : "Publish New Job Circular"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCircular} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Job Title (English) *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Welder 6G Multi-Skill"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bengali Subtitle</label>
                <input
                  type="text"
                  value={form.titleBn}
                  onChange={(e) => setForm({ ...form, titleBn: e.target.value })}
                  placeholder="e.g., ওয়েল্ডার 6G"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Employer / Company *</label>
                <input
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sector / Category</label>
                <input
                  type="text"
                  value={form.sector}
                  onChange={(e) => setForm({ ...form, sector: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Country</label>
                  <input
                    list="bbc-circular-countries"
                    value={form.country}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                  <datalist id="bbc-circular-countries">
                    {COUNTRY_PRESETS.map((p) => (
                      <option key={p.country} value={p.country} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Flag</label>
                  <input
                    type="text"
                    value={form.flag}
                    onChange={(e) => setForm({ ...form, flag: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Job Type</label>
                  <select
                    value={form.jobType}
                    onChange={(e) => setForm({ ...form, jobType: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                  >
                    <option>Full-Time</option>
                    <option>Contract</option>
                    <option>Project Hire</option>
                    <option>Seasonal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Total Posts *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.vacancies}
                    onChange={(e) => setForm({ ...form, vacancies: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Headline Monthly Pay *</label>
                <input
                  type="text"
                  required
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                  placeholder="e.g., QAR 2,800 / mo"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Interview Date</label>
                <input
                  type="text"
                  value={form.interviewDate}
                  onChange={(e) => setForm({ ...form, interviewDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Duty Hours &amp; OT</label>
                <input
                  type="text"
                  value={form.dutyHours}
                  onChange={(e) => setForm({ ...form, dutyHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Age Limit</label>
                <input
                  type="text"
                  value={form.ageLimit}
                  onChange={(e) => setForm({ ...form, ageLimit: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detailed Pay Breakdown (Basic + Overtime + Benefits)
                </label>
                <textarea
                  rows={2}
                  value={form.payDetails}
                  onChange={(e) => setForm({ ...form, payDetails: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Employer Benefits Strip</label>
                <input
                  type="text"
                  value={form.benefits}
                  onChange={(e) => setForm({ ...form, benefits: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Role Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Candidate Requirements (One per line)
                </label>
                <textarea
                  rows={3}
                  value={form.requirementsText}
                  onChange={(e) => setForm({ ...form, requirementsText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>

              {/* Circular Image Upload / URL */}
              <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-[#071F59] flex items-center gap-1.5">
                    <ImagePlus className="w-4 h-4 text-[#1E40AF]" /> Circular Poster Image
                  </label>
                  <label className="px-3 py-1.5 rounded-lg bg-[#071F59] text-white text-xs font-bold cursor-pointer">
                    Upload Flyer Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e, "circularImage")}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={form.circularImage?.startsWith("data:") ? "[Uploaded Image Data]" : form.circularImage || ""}
                  onChange={(e) => setForm({ ...form, circularImage: e.target.value })}
                  placeholder="Or paste external image URL (https://...)"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
                {form.circularImage ? (
                  <img
                    src={form.circularImage}
                    alt="Circular preview"
                    className="h-32 w-auto rounded-xl border border-slate-200 bg-slate-900 object-contain"
                  />
                ) : null}
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-bold">
                <label className="flex items-center gap-2 cursor-pointer text-[#071F59]">
                  <input
                    type="checkbox"
                    checked={form.featuredOnHome}
                    onChange={(e) => setForm({ ...form, featuredOnHome: e.target.checked })}
                  />
                  Show in Homepage Circulars Carousel Slide
                </label>
                <div className="flex items-center gap-2">
                  <span>Status:</span>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="px-2.5 py-1 rounded-lg border border-blue-200 bg-white font-bold"
                  >
                    <option value="Active">Active</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#071F59] to-[#1E40AF] text-white text-sm font-extrabold shadow-md cursor-pointer"
                >
                  {editingId ? "Save Circular Updates" : "Publish Job Circular"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
