import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Building2 } from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../components/PageMeta";
import { useConsultancy } from "../hooks/useConsultancy";

const Contact = () => {
  const { branches, submitLead } = useConsultancy();
  const [selectedBranchId, setSelectedBranchId] = useState(branches[0]?.id || "dhaka-hq");
  const activeBranch = branches.find((b) => b.id === selectedBranchId) || branches[0];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vertical: "study",
    message: "",
  });
  const [sentRef, setSentRef] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return;
    const created = submitLead({
      vertical: form.vertical,
      fullName: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      targetCountry: form.vertical === "study" ? "United Kingdom" : "Germany",
      source: `Branch Contact Form (${activeBranch.city})`,
      details: { message: form.message, branch: activeBranch.city },
    });
    setSentRef(created.referenceId);
    toast.success(`Message logged! Reference: ${created.referenceId}`);
    setForm({ name: "", phone: "", email: "", vertical: "study", message: "" });
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Office Branches & Contact Us"
        description="Visit Bidesh Bari Consultancy offices in Dhaka (Gulshan-2 HQ), Chattogram, Sylhet, and Bhola or send an advisory inquiry."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Branches & Contact", path: "/contact" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Nationwide Advisory Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Office Branches &amp; Direct Contact
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Select a branch below to inspect physical office addresses, dedicated phone lines,
            local advisory desks, and interactive Google Maps directions.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-6 space-y-10">
        {/* Interactive Multi-Branch Selector */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-editorial border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {branches.map((branch) => {
            const active = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranchId(branch.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? "bg-[#071F59] border-[#071F59] text-white shadow-lg"
                    : "bg-[#F7F9FC] border-slate-200 text-[#071F59] hover:border-[#071F59]"
                }`}
              >
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2 ${
                    active ? "bg-[#C9922A] text-white" : "bg-white text-[#C9922A]"
                  }`}
                >
                  {branch.badge}
                </span>
                <p className="font-extrabold text-sm">{branch.city}</p>
                <p className={`text-xs mt-1 ${active ? "text-white/75" : "text-slate-500"}`}>
                  {branch.phone}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Branch Profile + Map + Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#EEF2FB] text-[#071F59] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#C9922A]">
                    {activeBranch.badge}
                  </span>
                  <h2 className="text-xl font-extrabold text-[#071F59]">{activeBranch.city}</h2>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-600">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#071F59] shrink-0 mt-1" />
                  <span>{activeBranch.address}</span>
                </p>
                <a
                  href={`tel:${activeBranch.phone.replace(/\s|-/g, "")}`}
                  className="flex items-center gap-2.5 font-bold text-[#071F59] hover:text-[#C9922A]"
                >
                  <Phone className="w-4 h-4 text-[#C9922A]" />
                  <span>{activeBranch.phone}</span>
                </a>
                <a
                  href={`mailto:${activeBranch.email}`}
                  className="flex items-center gap-2.5 hover:text-[#071F59]"
                >
                  <Mail className="w-4 h-4 text-[#0D7A6F]" />
                  <span>{activeBranch.email}</span>
                </a>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{activeBranch.hours}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Branch Specialist Desks
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeBranch.desks.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1 rounded-lg bg-[#F7F9FC] border border-slate-200 text-xs font-semibold text-[#071F59]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">
                  Branch Lead: <strong className="text-[#071F59]">{activeBranch.coordinator}</strong>
                </p>
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 bg-white">
              <iframe
                title={`${activeBranch.city} Google Map`}
                src={activeBranch.mapUrl}
                className="w-full h-[300px]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-card border border-slate-200">
              <h2 className="text-2xl font-extrabold text-[#071F59] mb-1">
                Send an Inquiry to {activeBranch.city}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Routed directly to the selected branch coordinator.
              </p>

              {sentRef ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-extrabold text-[#071F59]">Inquiry Logged!</h3>
                  <p className="text-sm text-slate-600">
                    Reference ID: <strong className="font-mono">{sentRef}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSentRef(null)}
                    className="px-6 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Advisory Department *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, vertical: "study" })}
                        className={`py-2.5 rounded-xl border text-xs font-bold ${
                          form.vertical === "study"
                            ? "bg-[#ECF8F6] border-[#0D7A6F] text-[#0D7A6F]"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        Study Abroad Desk
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, vertical: "work" })}
                        className={`py-2.5 rounded-xl border text-xs font-bold ${
                          form.vertical === "work"
                            ? "bg-[#EFF6FF] border-[#1E40AF] text-[#1E40AF]"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        Work Abroad Desk
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message *</label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can our branch advisors assist you?"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#071F59]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#071F59] hover:bg-[#0A2567] text-white font-bold text-sm transition-colors"
                  >
                    Send Message to {activeBranch.city}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
