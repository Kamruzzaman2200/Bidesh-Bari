import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  GraduationCap,
  Briefcase,
  Video,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  Download,
  MessageCircle,
  UserCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../components/PageMeta";
import { useConsultancy } from "../hooks/useConsultancy";
import { downloadConsultationICS } from "../utils/downloads";
import { AGENCY_CONTACT } from "../utils/analytics";

const TIME_SLOTS = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
];

const BookConsultation = () => {
  const [searchParams] = useSearchParams();
  const { counselors, branches, bookings, createBooking } = useConsultancy();

  const [vertical, setVertical] = useState(
    searchParams.get("vertical") === "work" ? "work" : "study"
  );
  const [modality, setModality] = useState("Virtual"); // 'Virtual' | 'In-Person'
  const [branchId, setBranchId] = useState(branches[0]?.id || "dhaka-hq");
  const [date, setDate] = useState(() => {
    const d = new Date(Date.now() + 86400000 * 2);
    return d.toISOString().slice(0, 10);
  });

  const verticalCounselors = counselors.filter((c) => c.vertical === vertical);
  const [selectedCounselorId, setSelectedCounselorId] = useState(verticalCounselors[0]?.id || "");
  const counselorId = verticalCounselors.some((c) => c.id === selectedCounselorId)
    ? selectedCounselorId
    : verticalCounselors[0]?.id || "";
  const [timeSlot, setTimeSlot] = useState("11:00 AM");

  const [client, setClient] = useState({
    name: "",
    email: "",
    phone: "",
    objectives: "",
    consent: true,
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const isSlotTaken = (slot) =>
    bookings.some(
      (b) =>
        b.status !== "Cancelled" &&
        b.date === date &&
        b.timeSlot === slot &&
        b.counselorId === counselorId
    );

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!client.name.trim() || !client.email.trim() || !client.phone.trim()) {
      toast.error("Please enter your name, email, and WhatsApp/phone.");
      return;
    }
    if (isSlotTaken(timeSlot)) {
      toast.error("Selected slot is already booked. Please choose another time.");
      return;
    }
    if (!client.consent) {
      toast.error("Please accept the privacy consent to confirm.");
      return;
    }

    const created = createBooking({
      vertical,
      modality,
      branchId,
      date,
      timeSlot,
      counselorId,
      clientName: client.name.trim(),
      clientEmail: client.email.trim(),
      clientPhone: client.phone.trim(),
      objectives: client.objectives.trim(),
    });
    setConfirmedBooking(created);
    toast.success(`Consultation Confirmed (${created.referenceId})`);
  };

  if (confirmedBooking) {
    const waText = `Hello Bidesh Bari! My consultation ${confirmedBooking.referenceId} is confirmed for ${confirmedBooking.date} at ${confirmedBooking.timeSlot} with ${confirmedBooking.counselorName}.`;
    return (
      <div className="bg-[#F7F9FC] min-h-[80vh] py-16 px-4">
        <PageMeta title="Consultation Confirmed" />
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-editorial border border-slate-200 space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              Calendar Event &amp; Confirmation Dispatched
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
              Consultation Booked — {confirmedBooking.referenceId}
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#F7F9FC] p-5 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[11px] font-bold uppercase text-slate-400 block">
                Advisory Focus
              </span>
              <span className="font-bold text-[#071F59]">
                {confirmedBooking.vertical === "study"
                  ? "Study Abroad Consultation"
                  : "Work Abroad Consultation"}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase text-slate-400 block">
                Assigned Counselor
              </span>
              <span className="font-bold text-[#071F59]">{confirmedBooking.counselorName}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase text-slate-400 block">
                Date &amp; 30-Min Slot
              </span>
              <span className="font-bold text-[#071F59]">
                {confirmedBooking.date} • {confirmedBooking.timeSlot}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase text-slate-400 block">
                Modality / Location
              </span>
              <span className="font-bold text-[#071F59]">{confirmedBooking.branchName}</span>
            </div>
          </div>

          {confirmedBooking.meetingUrl && (
            <div className="p-4 rounded-2xl bg-[#EEF2FB] border border-[#071F59]/15 space-y-1">
              <p className="text-xs font-bold uppercase text-[#071F59]">
                Unique Virtual Meeting Room Link
              </p>
              <p className="font-mono text-xs sm:text-sm font-bold text-[#1E40AF] break-all">
                {confirmedBooking.meetingUrl}
              </p>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900 space-y-1">
            <p className="font-bold">SMS / WhatsApp Transactional Confirmation Queued</p>
            <p>
              Confirmation sent to <strong>{confirmedBooking.clientEmail}</strong> and{" "}
              <strong>{confirmedBooking.clientPhone}</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => downloadConsultationICS(confirmedBooking)}
              className="flex-1 py-3.5 px-5 rounded-xl bg-[#071F59] hover:bg-[#0A2567] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Calendar Invite (.ics)
            </button>
            <a
              href={`https://wa.me/${AGENCY_CONTACT.rawPhone}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-5 rounded-xl bg-[#128C7E] hover:bg-[#0D7569] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Send Copy to My WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Book Free Consultation — Study or Work Abroad"
        description="Schedule a 30-minute virtual Zoom/Google Meet session or in-person branch visit with Bidesh Bari Study Counselors or Overseas Recruiters."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Book Consultation", path: "/book-consultation" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Real-Time Advisory Scheduler
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Book a Free 30-Minute Consultation
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Isolated counselor pools ensure Study Abroad applicants meet academic specialists and
            Work Abroad candidates meet licensed recruitment officers.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl -mt-6">
        <form
          onSubmit={handleConfirm}
          className="bg-white rounded-3xl shadow-editorial border border-slate-200 p-6 sm:p-10 space-y-8"
        >
          {/* Step 1: Vertical Routing */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C9922A] mb-3">
              Step 1 • Select Advisory Focus
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setVertical("study")}
                className={`p-5 rounded-2xl border-2 text-left flex items-start gap-4 transition-all ${
                  vertical === "study"
                    ? "border-[#0D7A6F] bg-[#ECF8F6]"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#0D7A6F] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#071F59]">Study Abroad Consultation</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Admissions, scholarships, SOP strategy, CAS/LOA &amp; Student Visa audit.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setVertical("work")}
                className={`p-5 rounded-2xl border-2 text-left flex items-start gap-4 transition-all ${
                  vertical === "work"
                    ? "border-[#1E40AF] bg-[#EFF6FF]"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#1E40AF] text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#071F59]">Work Abroad Consultation</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Verified employer quotas, EU Blue Card / UK Skilled Worker / LMIA &amp; CV audit.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Step 2: Modality Selection */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C9922A] mb-3">
              Step 2 • Modality Selection
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setModality("Virtual")}
                className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                  modality === "Virtual"
                    ? "border-[#071F59] bg-[#EEF2FB]"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Video className="w-5 h-5 text-[#071F59]" />
                <div>
                  <p className="text-sm font-extrabold text-[#071F59]">
                    Virtual Meeting (Zoom / Google Meet)
                  </p>
                  <p className="text-xs text-slate-500">Auto-generates instant secure video URL</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setModality("In-Person")}
                className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                  modality === "In-Person"
                    ? "border-[#071F59] bg-[#EEF2FB]"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <MapPin className="w-5 h-5 text-[#C9922A]" />
                <div>
                  <p className="text-sm font-extrabold text-[#071F59]">
                    In-Person Office Branch Visit
                  </p>
                  <p className="text-xs text-slate-500">Dhaka, Chattogram, Sylhet or Bhola</p>
                </div>
              </button>
            </div>

            {modality === "In-Person" && (
              <div className="mt-4">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Select Physical Office Branch
                </label>
                <select
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#071F59] outline-none"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.city} — {b.address}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Step 3: Counselor Pool, Date & 30-min Availability Slots */}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C9922A]">
              Step 3 • Counselor Pool &amp; 30-Minute Time Slot
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Select Specialist ({vertical === "study" ? "Study Counselor" : "Work Recruiter"})
                </label>
                <div className="space-y-2">
                  {verticalCounselors.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCounselorId(c.id)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                        counselorId === c.id
                          ? "border-[#071F59] bg-[#EEF2FB]"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <UserCheck className="w-4 h-4 text-[#071F59]" />
                        <div>
                          <p className="text-xs sm:text-sm font-bold text-[#071F59]">{c.name}</p>
                          <p className="text-[11px] text-slate-500">{c.role}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[#C9922A]">★ {c.rating}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    <Calendar className="w-3.5 h-3.5 inline mr-1" />
                    Select Consultation Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#071F59] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    <Clock className="w-3.5 h-3.5 inline mr-1" />
                    Available 30-Min Slots (BST)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const taken = isSlotTaken(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={taken}
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                            taken
                              ? "bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed"
                              : timeSlot === slot
                              ? "bg-[#071F59] text-white border-[#071F59]"
                              : "bg-white text-slate-700 border-slate-200 hover:border-[#071F59]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Client Briefing */}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C9922A]">
              Step 4 • Client Briefing
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={client.name}
                  onChange={(e) => setClient({ ...client, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={client.email}
                  onChange={(e) => setClient({ ...client, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  WhatsApp / Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={client.phone}
                  onChange={(e) => setClient({ ...client, phone: e.target.value })}
                  placeholder="01912150992"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Brief Statement of Objectives
              </label>
              <textarea
                rows={3}
                value={client.objectives}
                onChange={(e) => setClient({ ...client, objectives: e.target.value })}
                placeholder="Share your target country, intake/job role, IELTS/experience summary, or key questions..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={client.consent}
                onChange={(e) => setClient({ ...client, consent: e.target.checked })}
                className="mt-0.5 accent-[#071F59]"
              />
              <span>
                I consent to receive calendar invites (.ics) and SMS/WhatsApp appointment reminders
                from Bidesh Bari Consultancy.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-[#C9922A] hover:bg-[#A37218] text-white font-extrabold text-sm shadow-lg transition-colors"
          >
            Confirm Free Consultation &amp; Generate Calendar Invite
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookConsultation;
