import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

const EMPTY_COURSE = {
  university: "",
  globalRank: "QS #150",
  programName: "",
  degreeLevel: "Postgraduate",
  discipline: "IT",
  country: "United Kingdom",
  campus: "",
  annualTuitionUSD: 25000,
  tuitionDisplay: "$25,000 / yr",
  duration: "12 Months",
  intakeMonths: ["September"],
  deadline: "2027-06-30",
  ieltsMin: "6.5",
  scholarshipAvailable: "Merit Waiver Eligible",
  requirements: "Bachelor's Degree CGPA 3.0+",
};

const AdminCourses = () => {
  const { courses, activeAdminRole, addCourse, updateCourse, deleteCourse } = useConsultancy();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_COURSE);

  if (!["Super Admin", "Study Counselor"].includes(activeAdminRole)) {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin", "Study Counselor"]}
      />
    );
  }

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_COURSE);
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditingId(course.id);
    setForm(course);
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      annualTuitionUSD: Number(form.annualTuitionUSD) || 0,
      intakeMonths: Array.isArray(form.intakeMonths)
        ? form.intakeMonths
        : String(form.intakeMonths)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
    };
    if (editingId) {
      updateCourse(editingId, payload);
      toast.success("Course updated");
    } else {
      addCourse(payload);
      toast.success("University program published");
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F59]">
            University &amp; Course Manager
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {courses.length} active programs synced to the Study Abroad Course Finder
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-[#0D7A6F] hover:bg-[#095E55] text-white text-xs font-bold inline-flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" /> Add Program
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
              <th className="pb-3 pr-4">Code</th>
              <th className="pb-3 pr-4">University &amp; Program</th>
              <th className="pb-3 pr-4">Country / Level</th>
              <th className="pb-3 pr-4">Tuition &amp; Deadline</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono text-xs font-bold text-slate-500">{c.id}</td>
                <td className="py-3.5 pr-4">
                  <p className="font-bold text-[#071F59]">{c.programName}</p>
                  <p className="text-xs text-slate-500">
                    {c.university} ({c.globalRank})
                  </p>
                </td>
                <td className="py-3.5 pr-4 text-xs">
                  <span className="font-bold text-[#0D7A6F] block">{c.country}</span>
                  <span className="text-slate-500">
                    {c.degreeLevel} • {c.discipline}
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-xs">
                  <span className="font-bold text-[#071F59] block">{c.tuitionDisplay}</span>
                  <span className="text-slate-500">Due: {c.deadline}</span>
                </td>
                <td className="py-3.5">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#071F59]"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteCourse(c.id);
                        toast.success("Program deleted");
                      }}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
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
                {editingId ? "Edit University Program" : "Add New University Program"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">University *</label>
                <input
                  type="text"
                  required
                  value={form.university}
                  onChange={(e) => setForm({ ...form, university: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Program Name *</label>
                <input
                  type="text"
                  required
                  value={form.programName}
                  onChange={(e) => setForm({ ...form, programName: e.target.value })}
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
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>Germany</option>
                  <option>United States</option>
                  <option>Ireland</option>
                  <option>New Zealand</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Degree Level</label>
                <select
                  value={form.degreeLevel}
                  onChange={(e) => setForm({ ...form, degreeLevel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                >
                  <option>Undergraduate</option>
                  <option>Postgraduate</option>
                  <option>Doctorate</option>
                  <option>Diploma</option>
                  <option>Foundation</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Discipline</label>
                <select
                  value={form.discipline}
                  onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                >
                  <option>IT</option>
                  <option>Engineering</option>
                  <option>Business</option>
                  <option>Health</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Campus City</label>
                <input
                  type="text"
                  value={form.campus}
                  onChange={(e) => setForm({ ...form, campus: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tuition Display String
                </label>
                <input
                  type="text"
                  value={form.tuitionDisplay}
                  onChange={(e) => setForm({ ...form, tuitionDisplay: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Annual Tuition (USD Numeric)
                </label>
                <input
                  type="number"
                  value={form.annualTuitionUSD}
                  onChange={(e) => setForm({ ...form, annualTuitionUSD: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Application Deadline
                </label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Global Rank</label>
                <input
                  type="text"
                  value={form.globalRank}
                  onChange={(e) => setForm({ ...form, globalRank: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admission Requirements
                </label>
                <textarea
                  rows={2}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0D7A6F] text-white text-sm font-bold"
                >
                  Save Program to Directory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCourses;
