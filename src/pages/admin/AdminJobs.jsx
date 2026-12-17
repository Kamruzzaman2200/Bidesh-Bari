import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

const EMPTY_JOB = {
  title: "",
  employer: "",
  country: "Germany",
  location: "",
  sector: "Information Technology & Software Engineering",
  jobType: "Full-Time",
  skillLevel: "Skilled",
  experienceLevel: "3–5 yrs",
  visaSponsorship: "Confirmed Employer Quota",
  salaryLocal: "€55,000 / year",
  salaryUSD: "$60,000 / year",
  accommodationProvided: false,
  flightAllowance: true,
  medicalInsurance: true,
  contractLength: "2-Year Renewable",
  status: "Active",
  responsibilities: ["Execute core technical duties per employer contract."],
  certifications: ["Relevant trade/degree credential & valid passport."],
};

const toJobForm = (job) => ({
  ...EMPTY_JOB,
  ...job,
  responsibilitiesText: Array.isArray(job.responsibilities) ? job.responsibilities.join("\n") : "",
  certificationsText: Array.isArray(job.certifications) ? job.certifications.join("\n") : "",
});

const AdminJobs = () => {
  const { jobs, workLeads, sectors, activeAdminRole, addJob, updateJob, deleteJob } = useConsultancy();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_JOB);

  if (!["Super Admin", "Work Recruiter"].includes(activeAdminRole)) {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin", "Work Recruiter"]}
      />
    );
  }

  const countApplicants = (jobId) =>
    workLeads.filter((l) => l.details?.jobId === jobId || l.source?.includes(jobId)).length;

  const openAdd = () => {
    setEditingId(null);
    setForm(toJobForm(EMPTY_JOB));
    setModalOpen(true);
  };

  const openEdit = (job) => {
    setEditingId(job.id);
    setForm(toJobForm(job));
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      responsibilities: (form.responsibilitiesText || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      certifications: (form.certificationsText || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };
    delete payload.responsibilitiesText;
    delete payload.certificationsText;

    if (editingId) {
      updateJob(editingId, payload);
      toast.success("Job vacancy updated");
    } else {
      addJob(payload);
      toast.success("Job vacancy published");
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F59]">Job Vacancy Manager</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {jobs.filter((j) => j.status === "Active").length} active openings synced to the
            Overseas Job Board
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-bold inline-flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" /> Post Overseas Job
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
              <th className="pb-3 pr-4">Job ID</th>
              <th className="pb-3 pr-4">Role &amp; Employer</th>
              <th className="pb-3 pr-4">Country / Salary</th>
              <th className="pb-3 pr-4">Direct Applicants</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono text-xs font-bold text-slate-500">
                  {job.id}
                </td>
                <td className="py-3.5 pr-4">
                  <p className="font-bold text-[#071F59]">{job.title}</p>
                  <p className="text-xs text-slate-500">{job.employer}</p>
                </td>
                <td className="py-3.5 pr-4 text-xs">
                  <span className="font-bold text-[#1E40AF] block">
                    {job.country} {job.jobType ? `• ${job.jobType}` : ""}
                  </span>
                  <span className="text-slate-600">{job.salaryLocal}</span>
                </td>
                <td className="py-3.5 pr-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-xs font-bold">
                    {countApplicants(job.id)} Applicants
                  </span>
                </td>
                <td className="py-3.5 pr-4">
                  <button
                    type="button"
                    onClick={() =>
                      updateJob(job.id, {
                        status: job.status === "Active" ? "Expired" : "Active",
                      })
                    }
                    className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                      job.status === "Active"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {job.status}
                  </button>
                </td>
                <td className="py-3.5">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(job)}
                      className="p-2 rounded-lg bg-slate-100 text-[#071F59]"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteJob(job.id);
                        toast.success("Vacancy deleted");
                      }}
                      className="p-2 rounded-lg bg-red-50 text-red-600"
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

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-extrabold text-[#071F59]">
                {editingId ? "Edit Job Vacancy" : "Post New Overseas Job Vacancy"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hiring Company / Verified Ref *
                </label>
                <input
                  type="text"
                  required
                  value={form.employer}
                  onChange={(e) => setForm({ ...form, employer: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Country</label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                >
                  <option>United Kingdom</option>
                  <option>Germany</option>
                  <option>Canada</option>
                  <option>UAE</option>
                  <option>Qatar</option>
                  <option>Poland</option>
                  <option>Saudi Arabia</option>
                  <option>Ireland</option>
                  <option>Romania</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Location City</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sector</label>
                <select
                  value={form.sector}
                  onChange={(e) => setForm({ ...form, sector: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs"
                >
                  {sectors.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Job Type</label>
                <select
                  value={form.jobType || "Full-Time"}
                  onChange={(e) => setForm({ ...form, jobType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                >
                  <option>Full-Time</option>
                  <option>Contract</option>
                  <option>Shift / Project</option>
                  <option>Seasonal</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Salary (Local)</label>
                <input
                  type="text"
                  value={form.salaryLocal}
                  onChange={(e) => setForm({ ...form, salaryLocal: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Salary (USD Eq.)</label>
                <input
                  type="text"
                  value={form.salaryUSD}
                  onChange={(e) => setForm({ ...form, salaryUSD: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Skill Level</label>
                <select
                  value={form.skillLevel || "Skilled"}
                  onChange={(e) => setForm({ ...form, skillLevel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                >
                  <option>Skilled</option>
                  <option>Semi-Skilled</option>
                  <option>Trade Certified</option>
                  <option>Professional</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Experience Level</label>
                <input
                  type="text"
                  value={form.experienceLevel || ""}
                  onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
                  placeholder="e.g., 3–5 yrs"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Visa Sponsorship</label>
                <input
                  type="text"
                  value={form.visaSponsorship || ""}
                  onChange={(e) => setForm({ ...form, visaSponsorship: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Contract Length &amp; Status</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={form.contractLength || ""}
                    onChange={(e) => setForm({ ...form, contractLength: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                  <select
                    value={form.status || "Active"}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                  >
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Key Responsibilities (One per line)
                </label>
                <textarea
                  rows={2}
                  value={form.responsibilitiesText || ""}
                  onChange={(e) => setForm({ ...form, responsibilitiesText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Required Certifications / Eligibility (One per line)
                </label>
                <textarea
                  rows={2}
                  value={form.certificationsText || ""}
                  onChange={(e) => setForm({ ...form, certificationsText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap gap-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.accommodationProvided}
                    onChange={(e) => setForm({ ...form, accommodationProvided: e.target.checked })}
                  />
                  Accommodation Provided
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.flightAllowance}
                    onChange={(e) => setForm({ ...form, flightAllowance: e.target.checked })}
                  />
                  Flight Allowance
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.medicalInsurance}
                    onChange={(e) => setForm({ ...form, medicalInsurance: e.target.checked })}
                  />
                  Medical Insurance
                </label>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#1E40AF] text-white text-sm font-bold"
                >
                  Publish Job Vacancy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;
