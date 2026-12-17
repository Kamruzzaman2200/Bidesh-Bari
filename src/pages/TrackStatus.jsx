import { useState } from "react";
import { Search, CheckCircle2, Clock, Phone, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../components/PageMeta";
import { useConsultancy } from "../hooks/useConsultancy";
import { TRACKING_MILESTONES } from "../data/consultancyData";
import { AGENCY_CONTACT } from "../utils/analytics";

const TrackStatus = () => {
  const { findApplicationStatus } = useConsultancy();
  const [referenceId, setReferenceId] = useState("");
  const [contact, setContact] = useState("");
  const [record, setRecord] = useState(null);
  const [searched, setSearched] = useState(false);

  const performLookup = (refVal, contactVal) => {
    const found = findApplicationStatus(refVal, contactVal);
    setRecord(found || null);
    setSearched(true);
    if (!found) {
      toast.error("No matching client file found. Verify your Reference ID & Email/Phone.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLookup(referenceId, contact);
  };

  const fillDemo = (refVal, contactVal) => {
    setReferenceId(refVal);
    setContact(contactVal);
    performLookup(refVal, contactVal);
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Application & Visa Status Tracker"
        description="Track real-time 5-milestone visa progress for enrolled Study Abroad and Work Abroad clients at Bidesh Bari Consultancy."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Track Status", path: "/track-status" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Client Case Portal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Application &amp; Visa Status Tracker
          </h1>
          <p className="text-sm sm:text-base text-white/75">
            Verify live progression across document verification, offer issuance, embassy submission,
            biometrics, and final visa decision.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl -mt-6 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-editorial border border-slate-200">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Application Reference ID *
              </label>
              <input
                type="text"
                required
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                placeholder="e.g., BBC-STU-2026-1042"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-sm outline-none focus:border-[#071F59]"
              />
            </div>
            <div className="md:col-span-5">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Registered Email or Phone *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="zarin.tasnim@example.com or +880..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
              />
            </div>
            <button
              type="submit"
              className="md:col-span-2 py-3 px-4 rounded-xl bg-[#071F59] hover:bg-[#0A2567] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 min-h-[46px]"
            >
              <Search className="w-4 h-4" />
              Verify
            </button>
          </form>

          {/* Sample Demo Shortcuts */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-400">Sample Live Files:</span>
            <button
              type="button"
              onClick={() => fillDemo("BBC-STU-2026-1042", "zarin.tasnim@example.com")}
              className="px-3 py-1.5 rounded-lg bg-[#ECF8F6] text-[#0D7A6F] font-bold hover:underline"
            >
              Study Demo (BBC-STU-2026-1042)
            </button>
            <button
              type="button"
              onClick={() => fillDemo("BBC-WRK-2026-2089", "shafiqul.eng@example.com")}
              className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#1E40AF] font-bold hover:underline"
            >
              Work Demo (BBC-WRK-2026-2089)
            </button>
          </div>
        </div>

        {record ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 5-Milestone Progression */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold mb-1.5 ${
                      record.vertical === "study"
                        ? "bg-[#ECF8F6] text-[#0D7A6F]"
                        : "bg-[#EFF6FF] text-[#1E40AF]"
                    }`}
                  >
                    {record.vertical === "study" ? "Study Abroad File" : "Work Abroad File"} •{" "}
                    {record.targetCountry}
                  </span>
                  <h2 className="text-xl font-extrabold text-[#071F59]">{record.fullName}</h2>
                  <p className="text-xs font-mono text-slate-500">
                    Ref: {record.referenceId} • Current CRM Stage: {record.stage}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" /> Encrypted Verification
                </span>
              </div>

              <div className="space-y-4">
                {TRACKING_MILESTONES.map((milestone, idx) => {
                  const done = idx <= (record.milestoneIndex ?? 0);
                  const current = idx === (record.milestoneIndex ?? 0);
                  return (
                    <div
                      key={milestone}
                      className={`p-4 rounded-2xl border flex items-start gap-3.5 transition-all ${
                        done
                          ? "bg-[#F7F9FC] border-[#071F59]/20"
                          : "bg-white border-slate-200/70 opacity-60"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          done
                            ? "bg-[#0D7A6F] text-white"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-extrabold text-[#071F59]">
                            Milestone {idx + 1}: {milestone}
                          </p>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              current
                                ? "bg-[#C9922A] text-white"
                                : done
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {current ? "Latest Update" : done ? "Completed" : "Pending"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Assigned Case Officer Contact Card */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-[#071F59] text-white rounded-3xl p-6 shadow-card space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#E5B45B]">
                  Assigned Case Officer
                </p>
                <div>
                  <h3 className="text-xl font-extrabold">{record.assignedCounselor}</h3>
                  <p className="text-xs text-white/70">
                    {record.vertical === "study"
                      ? "Senior Study Abroad Counselor"
                      : "Licensed Overseas Recruitment Officer"}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-white/15 text-xs">
                  <a
                    href={`tel:+${AGENCY_CONTACT.rawPhone}`}
                    className="flex items-center gap-2 text-white/90 hover:text-[#E5B45B]"
                  >
                    <Phone className="w-4 h-4 text-[#E5B45B]" />
                    {AGENCY_CONTACT.phone}
                  </a>
                  <a
                    href={`mailto:${AGENCY_CONTACT.email}`}
                    className="flex items-center gap-2 text-white/90 hover:text-[#E5B45B]"
                  >
                    <Mail className="w-4 h-4 text-[#E5B45B]" />
                    {AGENCY_CONTACT.email}
                  </a>
                </div>

                <a
                  href={`https://wa.me/${AGENCY_CONTACT.rawPhone}?text=${encodeURIComponent(
                    `Hello ${record.assignedCounselor}, checking status update on Ref ${record.referenceId}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#128C7E] hover:bg-[#0D7569] text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Message Officer on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ) : (
          searched && (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
              <p className="text-lg font-bold text-[#071F59] mb-1">Record Not Found</p>
              <p className="text-sm text-slate-500">
                Double-check your Reference ID (e.g. BBC-STU-2026-1042) and registered email or phone.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default TrackStatus;
