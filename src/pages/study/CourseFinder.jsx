import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  GraduationCap,
  Award,
  X,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../../components/PageMeta";
import { SkeletonCard, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";
import { trackEvent } from "../../utils/analytics";

const CourseFinder = () => {
  const { courses, submitLead } = useConsultancy();
  const [searchParams, setSearchParams] = useSearchParams();

  const country = searchParams.get("country") || "All";
  const degree = searchParams.get("degree") || "All";
  const discipline = searchParams.get("field") || "All";
  const intake = searchParams.get("intake") || "All";
  const [maxTuition, setMaxTuition] = useState(50000);
  const [keyword, setKeyword] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);

  // Program Inquiry Modal State
  const [inquiryCourse, setInquiryCourse] = useState(null);
  const [inquiryForm, setInquiryForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [inquiryRef, setInquiryRef] = useState(null);

  // Brief shimmer skeleton feedback on filter change
  const triggerFilterShimmer = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 320);
  };

  const syncParam = (key, val) => {
    triggerFilterShimmer();
    const next = new URLSearchParams(searchParams);
    if (val === "All") next.delete(key);
    else next.set(key, val);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setMaxTuition(50000);
    setKeyword("");
    setSearchParams({}, { replace: true });
    triggerFilterShimmer();
  };

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (country !== "All" && c.country !== country) return false;
      if (degree !== "All" && c.degreeLevel !== degree) return false;
      if (discipline !== "All" && c.discipline !== discipline) return false;
      if (intake !== "All" && !(c.intakeMonths || []).includes(intake)) return false;
      if (c.annualTuitionUSD > maxTuition) return false;
      if (
        keyword.trim() &&
        !`${c.university} ${c.programName} ${c.campus}`
          .toLowerCase()
          .includes(keyword.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [courses, country, degree, discipline, intake, maxTuition, keyword]);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryCourse) return;
    const created = submitLead({
      vertical: "study",
      fullName: inquiryForm.name.trim(),
      email: inquiryForm.email.trim(),
      phone: inquiryForm.phone.trim(),
      targetCountry: inquiryCourse.country,
      source: `Course Finder Inquiry (${inquiryCourse.id})`,
      details: {
        courseId: inquiryCourse.id,
        courseTitle: `${inquiryCourse.programName} — ${inquiryCourse.university}`,
        targetDegree: inquiryCourse.degreeLevel,
        discipline: inquiryCourse.discipline,
        notes: inquiryForm.notes,
      },
    });
    trackEvent("course_inquiry", { courseId: inquiryCourse.id, university: inquiryCourse.university });
    setInquiryRef(created.referenceId);
    toast.success(`Inquiry sent for ${inquiryCourse.programName}`);
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="University & Course Finder Directory"
        description="Search accredited undergraduate, postgraduate, doctoral, and diploma courses across the UK, Canada, Australia, Germany, USA, Ireland, and New Zealand."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
          { label: "Course Finder", path: "/study-abroad/courses" },
        ]}
      />

      {/* Header */}
      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#34D399] mb-2">
            Study Abroad Directory
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            University &amp; Course Finder
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Real-time faceted filter across QS-ranked partner institutions, annual tuition ranges,
            and upcoming intake deadlines.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Faceted Filter Panel */}
        <div className="bg-white rounded-3xl shadow-editorial border border-slate-200 p-5 sm:p-7 mb-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#071F59]">
              <SlidersHorizontal className="w-4 h-4 text-[#0D7A6F]" />
              <span>Filter Programs ({filtered.length} matches)</span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-[#C9922A] hover:underline"
            >
              Reset All Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search university, course, city..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-[#0D7A6F]"
              />
            </div>

            <select
              value={country}
              onChange={(e) => syncParam("country", e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Countries</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Germany</option>
              <option>United States</option>
              <option>Ireland</option>
              <option>New Zealand</option>
            </select>

            <select
              value={degree}
              onChange={(e) => syncParam("degree", e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Degree Levels</option>
              <option>Undergraduate</option>
              <option>Postgraduate</option>
              <option>Doctorate</option>
              <option>Diploma</option>
              <option>Foundation</option>
            </select>

            <select
              value={discipline}
              onChange={(e) => syncParam("field", e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Disciplines</option>
              <option value="IT">IT &amp; Computing</option>
              <option value="Engineering">Engineering</option>
              <option value="Business">Business &amp; Analytics</option>
              <option value="Health">Health &amp; Nursing</option>
            </select>

            <select
              value={intake}
              onChange={(e) => syncParam("intake", e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
            >
              <option value="All">All Intakes</option>
              <option>January</option>
              <option>February</option>
              <option>May</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
            </select>
          </div>

          {/* Tuition Fee Range Slider */}
          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center justify-between sm:w-64">
              <span className="text-xs font-bold text-slate-600">Max Annual Tuition (USD):</span>
              <span className="text-xs font-extrabold text-[#0D7A6F]">
                Up to ${maxTuition.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50000}
              step={2500}
              value={maxTuition}
              onChange={(e) => setMaxTuition(Number(e.target.value))}
              className="range range-xs range-accent flex-1"
            />
          </div>
        </div>

        {/* Directory Results */}
        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course) => (
              <StaggerItem key={course.id}>
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-card bbc-card-hover h-full flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#ECF8F6] text-[#0D7A6F] text-[11px] font-bold">
                        {course.globalRank}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 font-mono">
                        {course.id}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-[#C9922A] uppercase tracking-wider mb-1">
                      {course.university}
                    </p>
                    <h3 className="text-lg font-extrabold text-[#071F59] leading-snug mb-3">
                      {course.programName}
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#0D7A6F]" />
                        <span>
                          {course.campus}, {course.country}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-[#0D7A6F]" />
                        <span>
                          {course.degreeLevel} • {course.discipline} • {course.duration}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#C9922A]" />
                        <span>Deadline: {course.deadline} ({course.intakeMonths.join(", ")})</span>
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-slate-200/70 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">
                        Annual Tuition
                      </span>
                      <span className="text-sm font-extrabold text-[#071F59]">
                        {course.tuitionDisplay}
                      </span>
                      <p className="text-[11px] text-[#0D7A6F] font-semibold flex items-center gap-1 pt-1">
                        <Award className="w-3.5 h-3.5" /> {course.scholarshipAvailable}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setInquiryCourse(course);
                      setInquiryRef(null);
                      setInquiryForm({ name: "", email: "", phone: "", notes: "" });
                    }}
                    className="w-full py-3 rounded-xl bg-[#071F59] hover:bg-[#0D7A6F] text-white text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
                  >
                    Inquire About This Program
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <p className="text-lg font-bold text-[#071F59] mb-2">
              No matching university programs found
            </p>
            <p className="text-sm text-slate-500 mb-5">
              Try increasing your tuition ceiling or clearing one of the country/intake filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-xl bg-[#0D7A6F] text-white text-xs font-bold"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Pre-filled Program Inquiry Modal */}
      {inquiryCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          onClick={() => setInquiryCourse(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={() => setInquiryCourse(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>

            {inquiryRef ? (
              <div className="text-center py-4 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-extrabold text-[#071F59]">Program Inquiry Logged</h3>
                <p className="text-sm text-slate-600">
                  Your Study Counselor is reviewing eligibility for{" "}
                  <strong>{inquiryCourse.programName}</strong>.
                </p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm font-bold text-[#071F59]">
                  Reference ID: {inquiryRef}
                </div>
                <button
                  type="button"
                  onClick={() => setInquiryCourse(null)}
                  className="w-full py-3 rounded-xl bg-[#071F59] text-white text-sm font-bold"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#ECF8F6] text-[#0D7A6F] text-[11px] font-bold mb-2">
                  Course ID: {inquiryCourse.id}
                </span>
                <h3 className="text-xl font-extrabold text-[#071F59] mb-1">
                  {inquiryCourse.programName}
                </h3>
                <p className="text-xs text-slate-500 mb-5">
                  {inquiryCourse.university} ({inquiryCourse.country}) • {inquiryCourse.tuitionDisplay}
                </p>

                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                      placeholder="Student full name"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={inquiryForm.email}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                        placeholder="student@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                        placeholder="+880 1711-..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      GPA &amp; IELTS/PTE Status (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={inquiryForm.notes}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0D7A6F]"
                      placeholder="e.g., BSc CGPA 3.45, IELTS 6.5 targeting Sept 2027 intake..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white text-sm font-bold"
                  >
                    Submit Course Inquiry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseFinder;
