import { useEffect, useMemo, useState } from "react";
import {
  GraduationCap,
  Briefcase,
  LayoutGrid,
  List,
  Download,
  MessageCircle,
  X,
  FileText,
  Calendar,
  Eye,
  ExternalLink,
  UploadCloud,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { useConsultancy } from "../../hooks/useConsultancy";
import { LEAD_STAGES, TRACKING_MILESTONES } from "../../data/consultancyData";
import { exportLeadsSpreadsheet } from "../../utils/downloads";
import { validateUploadFile } from "../../utils/analytics";
import {
  createAttachmentBlobUrl,
  downloadAttachmentRecord,
  getAttachmentFile,
  saveAttachmentFile,
} from "../../utils/cvStorage";
import RoleRestrictedNotice from "../../components/RoleRestrictedNotice";

function AttachmentCard({ leadId, attachment, onReplaceAttachment, onPreview }) {
  const [storedRecord, setStoredRecord] = useState(undefined);

  useEffect(() => {
    let cancelled = false;
    getAttachmentFile(attachment?.storageKey).then((rec) => {
      if (!cancelled) setStoredRecord(rec || null);
    });
    return () => {
      cancelled = true;
    };
  }, [leadId, attachment?.storageKey]);

  const handleManualUpload = async (file) => {
    const res = validateUploadFile(file);
    if (!res.valid) {
      toast.error(res.error);
      return;
    }
    try {
      const saved = await saveAttachmentFile(res.metadata.storageKey, file);
      const nextMeta = { ...res.metadata, storedInVault: true };
      onReplaceAttachment(nextMeta);
      setStoredRecord(saved);
      toast.success(`Saved ${res.metadata.originalName} — ready to preview & download.`);
    } catch {
      toast.error("Could not store CV file.");
    }
  };

  const handleOpenNewTab = () => {
    const url = createAttachmentBlobUrl(storedRecord);
    if (!url) {
      toast.error("Unable to open CV in a new tab.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isLoading = storedRecord === undefined;
  const hasFile = Boolean(storedRecord?.dataUrl);

  return (
    <div className="col-span-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-bold text-emerald-900 min-w-0">
          <FileText className="w-4 h-4 shrink-0 text-emerald-700" />
          <span className="truncate">
            Attachment: {attachment.originalName} ({attachment.sizeKB} KB)
          </span>
        </div>
        {attachment.mimeType ? (
          <span className="px-2 py-0.5 rounded bg-white text-[10px] font-bold uppercase text-emerald-700 border border-emerald-200">
            {attachment.originalName?.split(".").pop() || "FILE"}
          </span>
        ) : null}
      </div>

      {isLoading ? (
        <p className="text-[11px] text-emerald-700 font-medium">Checking browser CV vault...</p>
      ) : hasFile ? (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onPreview(storedRecord)}
            className="px-3 py-1.5 rounded-lg bg-[#071F59] hover:bg-[#1E40AF] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> View CV
          </button>
          <button
            type="button"
            onClick={handleOpenNewTab}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-emerald-300 text-[#071F59] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Open Tab
          </button>
          <button
            type="button"
            onClick={() => downloadAttachmentRecord(storedRecord, attachment.originalName)}
            className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download
          </button>
          <label className="ml-auto px-2.5 py-1.5 rounded-lg bg-white/80 border border-emerald-200 text-[11px] font-bold text-slate-600 hover:text-[#071F59] inline-flex items-center gap-1 cursor-pointer">
            <UploadCloud className="w-3.5 h-3.5" /> Replace
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleManualUpload(e.target.files[0]);
              }}
            />
          </label>
        </div>
      ) : (
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-2">
          <p className="flex items-start gap-1.5 font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              File content was not stored in browser storage for this older entry (submitted before CV
              vault persistence, or uploaded from another device/browser).
            </span>
          </p>
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#071F59] text-white text-[11px] font-bold cursor-pointer">
            <UploadCloud className="w-3.5 h-3.5" /> Attach Candidate CV Now
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleManualUpload(e.target.files[0]);
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}

function CvPreviewModal({ record, onClose }) {
  const blobUrl = useMemo(() => (record ? createAttachmentBlobUrl(record) : null), [record]);

  useEffect(() => {
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [blobUrl]);

  if (!record) return null;

  const lowerName = (record.originalName || "").toLowerCase();
  const isPdf = record.mimeType?.includes("pdf") || lowerName.endsWith(".pdf");
  const isImage =
    record.mimeType?.startsWith("image/") ||
    lowerName.endsWith(".jpg") ||
    lowerName.endsWith(".jpeg") ||
    lowerName.endsWith(".png");

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[92vh]"
      >
        <div className="px-5 py-3.5 bg-[#071F59] text-white flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold truncate">{record.originalName}</h3>
            <p className="text-[11px] text-blue-200">{record.sizeKB} KB</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => downloadAttachmentRecord(record, record.originalName)}
              className="px-3 py-1.5 rounded-lg bg-[#C9922A] hover:bg-[#b58122] text-[#071F59] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 bg-slate-100 flex-1 overflow-auto flex items-center justify-center">
          {isPdf && blobUrl ? (
            <iframe
              src={blobUrl}
              title={record.originalName}
              className="w-full h-[72vh] rounded-xl border border-slate-200 bg-white"
            />
          ) : isImage && blobUrl ? (
            <img
              src={blobUrl}
              alt={record.originalName}
              className="max-w-full max-h-[72vh] rounded-xl shadow object-contain"
            />
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center max-w-md space-y-3">
              <FileText className="w-12 h-12 text-[#071F59] mx-auto" />
              <h4 className="font-extrabold text-[#071F59]">
                Inline Preview Unavailable for Word Documents
              </h4>
              <p className="text-xs text-slate-600">
                Browsers do not render <span className="font-mono">.doc/.docx</span> files natively
                inside the page. Click Download below to open it directly.
              </p>
              <button
                type="button"
                onClick={() => downloadAttachmentRecord(record, record.originalName)}
                className="px-5 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Download {record.originalName}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const AdminLeads = () => {
  const {
    studyLeads,
    workLeads,
    activeAdminRole,
    updateLeadStage,
    updateLeadMilestone,
    addLeadNote,
    updateLeadFollowUp,
    updateLeadAttachment,
  } = useConsultancy();

  const isStudyLocked = activeAdminRole === "Study Counselor";
  const isWorkLocked = activeAdminRole === "Work Recruiter";

  const [inboxTabSelection, setInboxTab] = useState(isWorkLocked ? "work" : "study");
  const inboxTab = isStudyLocked ? "study" : isWorkLocked ? "work" : inboxTabSelection;
  const [viewMode, setViewMode] = useState("kanban"); // 'kanban' | 'table'
  const [countryFilter, setCountryFilter] = useState("All");
  const [stageFilter, setStageFilter] = useState("All");
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [noteInput, setNoteInput] = useState("");
  const [previewDoc, setPreviewDoc] = useState(null);

  const activeList = inboxTab === "study" ? studyLeads : workLeads;
  const selectedLead = activeList.find((l) => l.id === selectedLeadId) || null;

  const countries = useMemo(
    () => ["All", ...new Set(activeList.map((l) => l.targetCountry))],
    [activeList]
  );

  const filteredLeads = useMemo(() => {
    return activeList.filter((l) => {
      if (countryFilter !== "All" && l.targetCountry !== countryFilter) return false;
      if (stageFilter !== "All" && l.stage !== stageFilter) return false;
      return true;
    });
  }, [activeList, countryFilter, stageFilter]);

  if (activeAdminRole === "Content Editor") {
    return (
      <RoleRestrictedNotice
        activeRole={activeAdminRole}
        requiredRoles={["Super Admin", "Study Counselor", "Work Recruiter"]}
      />
    );
  }

  const handleExport = (format) => {
    exportLeadsSpreadsheet(filteredLeads, format, inboxTab);
    toast.success(`Exported ${filteredLeads.length} ${inboxTab} leads (${format.toUpperCase()})`);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!selectedLead || !noteInput.trim()) return;
    addLeadNote(selectedLead.id, noteInput);
    setNoteInput("");
    toast.success("Counselor note saved");
  };

  return (
    <div className="space-y-6">
      {/* Header + Segregated Tabs */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#071F59]">
              Lead Management Dashboard (Mini-CRM)
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Strictly separated Study Abroad and Work Abroad client pipelines
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleExport("csv")}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#071F59] hover:bg-slate-50 inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Export .CSV
            </button>
            <button
              type="button"
              onClick={() => handleExport("xlsx")}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#071F59] hover:bg-slate-50 inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Export .XLSX (Sheet)
            </button>

            <div className="inline-flex p-1 rounded-xl bg-slate-100 ml-2">
              <button
                type="button"
                onClick={() => setViewMode("kanban")}
                className={`p-2 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                  viewMode === "kanban" ? "bg-white text-[#071F59] shadow" : "text-slate-500"
                }`}
              >
                <LayoutGrid className="w-4 h-4" /> Kanban
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`p-2 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                  viewMode === "table" ? "bg-white text-[#071F59] shadow" : "text-slate-500"
                }`}
              >
                <List className="w-4 h-4" /> Inbox Table
              </button>
            </div>
          </div>
        </div>

        {/* Separated Top-Level Inbox Tabs + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <div className="flex gap-2">
            {!isWorkLocked && (
              <button
                type="button"
                onClick={() => {
                  setInboxTab("study");
                  setCountryFilter("All");
                  setStageFilter("All");
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 transition-colors ${
                  inboxTab === "study"
                    ? "bg-[#0D7A6F] text-white shadow"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Study Leads ({studyLeads.length})
              </button>
            )}
            {!isStudyLocked && (
              <button
                type="button"
                onClick={() => {
                  setInboxTab("work");
                  setCountryFilter("All");
                  setStageFilter("All");
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 transition-colors ${
                  inboxTab === "work"
                    ? "bg-[#1E40AF] text-white shadow"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Work Leads ({workLeads.length})
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-[#071F59]"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Target Countries" : c}
                </option>
              ))}
            </select>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-[#071F59]"
            >
              <option value="All">All Pipeline Stages</option>
              {LEAD_STAGES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Kanban Pipeline View */}
      {viewMode === "kanban" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {LEAD_STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.stage === stage);
            return (
              <div
                key={stage}
                className="min-w-[280px] w-[280px] bg-slate-100/90 rounded-2xl p-3.5 border border-slate-200/80 flex flex-col gap-3 shrink-0"
              >
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071F59]">
                    {stage}
                  </h3>
                  <span className="w-6 h-6 rounded-full bg-white text-[11px] font-bold text-[#071F59] flex items-center justify-center shadow-sm">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-sm hover:border-[#071F59] cursor-pointer space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-slate-400">
                          {lead.referenceId}
                        </span>
                        <span className="text-[10px] font-bold text-[#C9922A]">
                          {lead.targetCountry}
                        </span>
                      </div>
                      <p className="font-extrabold text-sm text-[#071F59]">{lead.fullName}</p>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{lead.source}</p>
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                        <span>{lead.assignedCounselor}</span>
                        <span className="font-bold text-[#071F59]">Inspect →</span>
                      </div>
                    </div>
                  ))}
                  {stageLeads.length === 0 && (
                    <p className="text-[11px] text-slate-400 text-center py-6">No files in stage</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Inbox Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto p-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="pb-3 pr-4">Ref ID</th>
                <th className="pb-3 pr-4">Client</th>
                <th className="pb-3 pr-4">Country</th>
                <th className="pb-3 pr-4">Source</th>
                <th className="pb-3 pr-4">Stage</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#071F59]">
                    {lead.referenceId}
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-bold text-[#071F59]">{lead.fullName}</p>
                    <p className="text-xs text-slate-500">{lead.phone}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-700">
                    {lead.targetCountry}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-500">{lead.source}</td>
                  <td className="py-3.5 pr-4">
                    <select
                      value={lead.stage}
                      onChange={(e) => updateLeadStage(lead.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-[#071F59]"
                    >
                      {LEAD_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#071F59] text-white text-xs font-bold"
                    >
                      Open Record
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Comprehensive Lead Record Drawer */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setSelectedLeadId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white h-full overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <span className="font-mono text-xs font-bold text-[#C9922A]">
                  {selectedLead.referenceId} • {selectedLead.source}
                </span>
                <h2 className="text-2xl font-extrabold text-[#071F59] mt-0.5">
                  {selectedLead.fullName}
                </h2>
                <p className="text-xs text-slate-500">
                  {selectedLead.email} • {selectedLead.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeadId(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Stage + Tracker Milestone + Follow-up Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F9FC] p-4 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Pipeline Stage
                </label>
                <select
                  value={selectedLead.stage}
                  onChange={(e) => updateLeadStage(selectedLead.id, e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#071F59]"
                >
                  {LEAD_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Client Tracker Milestone
                </label>
                <select
                  value={selectedLead.milestoneIndex ?? 0}
                  onChange={(e) => updateLeadMilestone(selectedLead.id, Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#071F59]"
                >
                  {TRACKING_MILESTONES.map((m, i) => (
                    <option key={m} value={i}>
                      {i + 1}. {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Next Follow-up
                </label>
                <input
                  type="date"
                  value={selectedLead.followUpDate || ""}
                  onChange={(e) => updateLeadFollowUp(selectedLead.id, e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#071F59]"
                />
              </div>

              <div className="flex items-end">
                <a
                  href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Hello ${selectedLead.fullName}, following up from Bidesh Bari Consultancy regarding Ref ${selectedLead.referenceId}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-[#128C7E] hover:bg-[#0D7569] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  Launch WhatsApp Web
                </a>
              </div>
            </div>

            {/* Submitted Academic / Professional Data */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Submitted Client Profile Data
              </h3>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {Object.entries(selectedLead.details || {}).map(([k, v]) => {
                  if (k === "attachment" && v) {
                    return (
                      <AttachmentCard
                        key={k}
                        leadId={selectedLead.id}
                        attachment={v}
                        onReplaceAttachment={(nextMeta) => updateLeadAttachment(selectedLead.id, nextMeta)}
                        onPreview={(record) => setPreviewDoc(record)}
                      />
                    );
                  }
                  if (!v || typeof v === "object") return null;
                  return (
                    <div key={k} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <span className="text-[10px] uppercase text-slate-400 block">{k}</span>
                      <span className="font-semibold text-[#071F59]">{String(v)}</span>
                    </div>
                  );
                })}
                {!selectedLead.details?.attachment && (
                  <div className="col-span-2 p-3 rounded-xl bg-slate-50 border border-dashed border-slate-300 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">No CV / Document attached yet.</span>
                    <label className="px-3 py-1.5 rounded-lg bg-[#071F59] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer">
                      <UploadCloud className="w-3.5 h-3.5" /> Upload CV
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const res = validateUploadFile(file);
                          if (!res.valid) {
                            toast.error(res.error);
                            return;
                          }
                          try {
                            await saveAttachmentFile(res.metadata.storageKey, file);
                            updateLeadAttachment(selectedLead.id, {
                              ...res.metadata,
                              storedInVault: true,
                            });
                            toast.success(`Attached ${res.metadata.originalName}`);
                          } catch {
                            toast.error("Failed to attach CV.");
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Internal Activity Notes */}
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Internal Counselor Activity Notes
              </h3>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Log call update, CAS status, or employer feedback..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#071F59]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#071F59] text-white text-xs font-bold"
                >
                  Save Note
                </button>
              </form>

              <div className="space-y-2">
                {(selectedLead.notes || []).map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                      <span>{n.author}</span>
                      <span>{n.date}</span>
                    </div>
                    <p className="text-slate-700">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <CvPreviewModal record={previewDoc} onClose={() => setPreviewDoc(null)} />
    </div>
  );
};

export default AdminLeads;
