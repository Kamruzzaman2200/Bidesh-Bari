import { useEffect, useState } from "react";
import { ConsultancyContext } from "./consultancyContextObject";
import {
  BLOG_POSTS,
  BRANCHES,
  COUNSELORS,
  COURSES,
  DESTINATIONS,
  FAQS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BOOKINGS,
  INITIAL_LEADS,
  INITIAL_STAFF_ROLES,
  JOBS,
  LEAD_STAGES,
  PARTNER_LOGOS,
  SCHOLARSHIPS,
  SECTORS,
  SUCCESS_STORIES,
  WORK_VISA_TRACKS,
} from "../data/consultancyData";
import { INITIAL_JOB_CIRCULARS, INITIAL_SITE_SECTIONS } from "../data/jobCircularsData";
import { AGENCY_CONTACT, trackEvent } from "../utils/analytics";

const isCustomAssetUrl = (url) =>
  typeof url === "string" && (url.startsWith("data:") || url.startsWith("http://") || url.startsWith("https://"));

const hydrateCirculars = (saved) => {
  if (!Array.isArray(saved)) return INITIAL_JOB_CIRCULARS;
  const defaultsMap = new Map(INITIAL_JOB_CIRCULARS.map((c) => [c.id, c]));
  return saved.map((item) => {
    const def = defaultsMap.get(item.id);
    if (!def) return item;
    return {
      ...def,
      ...item,
      circularImage: isCustomAssetUrl(item.circularImage) ? item.circularImage : def.circularImage,
      officialNoticeImage: isCustomAssetUrl(item.officialNoticeImage)
        ? item.officialNoticeImage
        : def.officialNoticeImage,
    };
  });
};

const hydrateSiteSections = (saved) => ({
  hero: { ...INITIAL_SITE_SECTIONS.hero, ...(saved?.hero || {}) },
  jobCirculars: { ...INITIAL_SITE_SECTIONS.jobCirculars, ...(saved?.jobCirculars || {}) },
  dualService: { ...INITIAL_SITE_SECTIONS.dualService, ...(saved?.dualService || {}) },
  quickLead: { ...INITIAL_SITE_SECTIONS.quickLead, ...(saved?.quickLead || {}) },
});

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

const STAGE_TO_MILESTONE = {
  "New Lead": 0,
  Contacted: 0,
  "Assessment Complete": 1,
  "Contract Signed": 1,
  "Application Filed": 3,
  "Visa Decision Received": 4,
};

export const ConsultancyProvider = ({ children }) => {
  const [leads, setLeads] = useState(() => readLS("bbc_leads_v1", INITIAL_LEADS));
  const [courses, setCourses] = useState(() => readLS("bbc_courses_v1", COURSES));
  const [jobs, setJobs] = useState(() => readLS("bbc_jobs_v1", JOBS));
  const [scholarships] = useState(SCHOLARSHIPS);
  const [destinations, setDestinations] = useState(() => readLS("bbc_destinations_v1", DESTINATIONS));
  const [bookings, setBookings] = useState(() => readLS("bbc_bookings_v1", INITIAL_BOOKINGS));
  const [blogs, setBlogs] = useState(() => readLS("bbc_blogs_v1", BLOG_POSTS));
  const [stories, setStories] = useState(() => readLS("bbc_stories_v1", SUCCESS_STORIES));
  const [faqs, setFaqs] = useState(() => readLS("bbc_faqs_v1", FAQS));
  const [partnerLogos, setPartnerLogos] = useState(() => readLS("bbc_partners_v1", PARTNER_LOGOS));
  const [jobCirculars, setJobCirculars] = useState(() =>
    hydrateCirculars(readLS("bbc_circulars_v1", INITIAL_JOB_CIRCULARS))
  );
  const [siteSections, setSiteSections] = useState(() =>
    hydrateSiteSections(readLS("bbc_site_sections_v1", INITIAL_SITE_SECTIONS))
  );
  const [staffRoles, setStaffRoles] = useState(() => readLS("bbc_staff_v1", INITIAL_STAFF_ROLES));
  const [auditLogs, setAuditLogs] = useState(() => readLS("bbc_audit_v1", INITIAL_AUDIT_LOGS));
  const [activeAdminRole, setActiveAdminRole] = useState(() => readLS("bbc_active_role_v1", "Super Admin"));
  const [locale, setLocale] = useState(() => readLS("bbc_locale_v1", "EN"));
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => { localStorage.setItem("bbc_leads_v1", JSON.stringify(leads)); }, [leads]);
  useEffect(() => { localStorage.setItem("bbc_courses_v1", JSON.stringify(courses)); }, [courses]);
  useEffect(() => { localStorage.setItem("bbc_jobs_v1", JSON.stringify(jobs)); }, [jobs]);
  useEffect(() => { localStorage.setItem("bbc_destinations_v1", JSON.stringify(destinations)); }, [destinations]);
  useEffect(() => { localStorage.setItem("bbc_bookings_v1", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem("bbc_blogs_v1", JSON.stringify(blogs)); }, [blogs]);
  useEffect(() => { localStorage.setItem("bbc_stories_v1", JSON.stringify(stories)); }, [stories]);
  useEffect(() => { localStorage.setItem("bbc_faqs_v1", JSON.stringify(faqs)); }, [faqs]);
  useEffect(() => { localStorage.setItem("bbc_partners_v1", JSON.stringify(partnerLogos)); }, [partnerLogos]);
  useEffect(() => { localStorage.setItem("bbc_circulars_v1", JSON.stringify(jobCirculars)); }, [jobCirculars]);
  useEffect(() => { localStorage.setItem("bbc_site_sections_v1", JSON.stringify(siteSections)); }, [siteSections]);
  useEffect(() => { localStorage.setItem("bbc_staff_v1", JSON.stringify(staffRoles)); }, [staffRoles]);
  useEffect(() => { localStorage.setItem("bbc_audit_v1", JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem("bbc_active_role_v1", JSON.stringify(activeAdminRole)); }, [activeAdminRole]);
  useEffect(() => { localStorage.setItem("bbc_locale_v1", JSON.stringify(locale)); }, [locale]);

  const appendAudit = (action, target) => {
    const entry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: activeAdminRole,
      action,
      target,
    };
    setAuditLogs((prev) => [entry, ...prev].slice(0, 60));
  };

  // Strictly Segregated Lead Getters
  const studyLeads = leads.filter((l) => l.vertical === "study");
  const workLeads = leads.filter((l) => l.vertical === "work");

  // Submit Lead (Quick Lead, Student Assessment, Worker Assessment, Course Inquiry, Job Apply, Callback)
  const submitLead = ({ vertical, fullName, email, phone, targetCountry, source, details = {} }) => {
    const isStudy = vertical === "study";
    const prefix = isStudy ? "BBC-STU" : "BBC-WRK";
    const randomNum = Math.floor(1200 + Math.random() * 8700);
    const referenceId = `${prefix}-${new Date().getFullYear()}-${randomNum}`;
    const pool = COUNSELORS.filter((c) => c.vertical === (isStudy ? "study" : "work"));
    const counselor = pool[randomNum % pool.length] || COUNSELORS[0];

    const newLead = {
      id: `lead-${Date.now()}`,
      referenceId,
      vertical: isStudy ? "study" : "work",
      fullName,
      email: email || AGENCY_CONTACT.email,
      phone,
      targetCountry: targetCountry || (isStudy ? "United Kingdom" : "Germany"),
      stage: source.includes("Assessment") ? "Assessment Complete" : "New Lead",
      milestoneIndex: source.includes("Assessment") ? 1 : 0,
      source,
      assignedCounselor: counselor.name,
      assignedPhone: AGENCY_CONTACT.phone,
      assignedEmail: AGENCY_CONTACT.email,
      followUpDate: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
      details,
      notes: [],
    };

    setLeads((prev) => [newLead, ...prev]);

    trackEvent(source.includes("Assessment") ? "submit_assessment" : "generate_lead", {
      vertical: newLead.vertical,
      source,
      targetCountry: newLead.targetCountry,
      referenceId,
    });

    return newLead;
  };

  const updateLeadStage = (leadId, stage) => {
    if (!LEAD_STAGES.includes(stage)) return;
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? { ...l, stage, milestoneIndex: STAGE_TO_MILESTONE[stage] ?? l.milestoneIndex }
          : l
      )
    );
    appendAudit(`Updated Lead Stage -> ${stage}`, leadId);
  };

  const updateLeadMilestone = (leadId, milestoneIndex) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, milestoneIndex } : l))
    );
    appendAudit(`Updated Tracking Milestone #${milestoneIndex + 1}`, leadId);
  };

  const addLeadNote = (leadId, noteText) => {
    if (!noteText.trim()) return;
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              notes: [
                {
                  id: `note-${Date.now()}`,
                  date: new Date().toISOString().slice(0, 10),
                  author: activeAdminRole,
                  text: noteText.trim(),
                },
                ...(l.notes || []),
              ],
            }
          : l
      )
    );
    appendAudit("Added Counselor Note", leadId);
  };

  const updateLeadFollowUp = (leadId, followUpDate) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, followUpDate } : l))
    );
  };

  const updateLeadAttachment = (leadId, attachment) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              details: {
                ...(l.details && typeof l.details === "object" ? l.details : {}),
                attachment,
              },
            }
          : l
      )
    );
    appendAudit("Updated Candidate CV Attachment", leadId);
  };

  // Status Tracker Lookup
  const findApplicationStatus = (referenceId, contactInput) => {
    const cleanRef = (referenceId || "").trim().toUpperCase();
    const cleanContact = (contactInput || "").trim().toLowerCase();
    return leads.find(
      (l) =>
        l.referenceId.toUpperCase() === cleanRef &&
        (l.email.toLowerCase() === cleanContact ||
          l.phone.replace(/\s|-/g, "").includes(cleanContact.replace(/\s|-/g, "")))
    );
  };

  // Consultation Bookings
  const createBooking = (bookingInput) => {
    const refId = `BBC-CON-${Math.floor(1000 + Math.random() * 8999)}`;
    const branchObj = BRANCHES.find((b) => b.id === bookingInput.branchId);
    const counselorObj = COUNSELORS.find((c) => c.id === bookingInput.counselorId);

    const newBooking = {
      id: `bk-${Date.now()}`,
      referenceId: refId,
      vertical: bookingInput.vertical,
      modality: bookingInput.modality,
      branchId: bookingInput.branchId || "dhaka-hq",
      branchName:
        bookingInput.modality === "Virtual"
          ? "Virtual Video Suite (Zoom / Google Meet)"
          : branchObj?.city || "Dhaka (Head Office)",
      date: bookingInput.date,
      timeSlot: bookingInput.timeSlot,
      counselorId: bookingInput.counselorId,
      counselorName: counselorObj?.name || "Senior Advisory Counselor",
      clientName: bookingInput.clientName,
      clientEmail: bookingInput.clientEmail,
      clientPhone: bookingInput.clientPhone,
      objectives: bookingInput.objectives,
      meetingUrl:
        bookingInput.modality === "Virtual"
          ? `https://meet.bideshbariconsultancy.com/${bookingInput.vertical}-${refId.toLowerCase()}`
          : "",
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);

    trackEvent("book_consultation", {
      vertical: newBooking.vertical,
      modality: newBooking.modality,
      referenceId: refId,
    });

    return newBooking;
  };

  const updateBooking = (bookingId, patch) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, ...patch } : b)));
    appendAudit("Updated Consultation Booking", bookingId);
  };

  // Courses CRUD
  const addCourse = (courseData) => {
    const newCourse = {
      ...courseData,
      id: courseData.id || `CRS-${Date.now().toString().slice(-4)}`,
    };
    setCourses((prev) => [newCourse, ...prev]);
    appendAudit("Added University Program", newCourse.programName);
  };
  const updateCourse = (id, patch) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    appendAudit("Updated University Program", id);
  };
  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    appendAudit("Deleted University Program", id);
  };

  // Jobs CRUD
  const addJob = (jobData) => {
    const newJob = {
      ...jobData,
      id: jobData.id || `JOB-${Date.now().toString().slice(-4)}`,
      postedDate: new Date().toISOString().slice(0, 10),
    };
    setJobs((prev) => [newJob, ...prev]);
    appendAudit("Published Job Vacancy", newJob.title);
  };
  const updateJob = (id, patch) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...patch } : j)));
    appendAudit("Updated Job Vacancy", id);
  };
  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    appendAudit("Deleted Job Vacancy", id);
  };

  // Job Circulars CRUD (Visual Flyers & Official Recruitment Circulars)
  const addCircular = (circularData) => {
    const newCircular = {
      ...circularData,
      id: circularData.id || `CIR-${Date.now().toString().slice(-4)}`,
      status: circularData.status || "Active",
    };
    setJobCirculars((prev) => [newCircular, ...prev]);
    appendAudit("Published Job Circular", `${newCircular.title} (${newCircular.country})`);
    return newCircular;
  };
  const updateCircular = (id, patch) => {
    setJobCirculars((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    appendAudit("Updated Job Circular", id);
  };
  const deleteCircular = (id) => {
    setJobCirculars((prev) => prev.filter((c) => c.id !== id));
    appendAudit("Deleted Job Circular", id);
  };
  const resetCirculars = () => {
    setJobCirculars(INITIAL_JOB_CIRCULARS);
    appendAudit("Reset Job Circulars", "Restored default recruitment circulars");
  };

  // Site & Homepage Sections Editor
  const updateSiteSection = (sectionKey, patch) => {
    setSiteSections((prev) => ({
      ...prev,
      [sectionKey]: { ...(prev[sectionKey] || {}), ...patch },
    }));
    appendAudit("Updated Site Section", sectionKey);
  };
  const resetSiteSections = () => {
    setSiteSections(INITIAL_SITE_SECTIONS);
    appendAudit("Reset Site Sections", "Restored default section copy");
  };

  // Destination Guides Editor
  const updateDestination = (slug, patch) => {
    setDestinations((prev) => prev.map((d) => (d.slug === slug ? { ...d, ...patch } : d)));
    appendAudit("Updated Destination Guide", slug);
  };

  // Blogs CRUD
  const addBlog = (blogData) => {
    const newPost = {
      ...blogData,
      id: `BLG-${Date.now().toString().slice(-4)}`,
      slug: blogData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    setBlogs((prev) => [newPost, ...prev]);
    appendAudit("Published Blog Article", newPost.title);
  };
  const deleteBlog = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    appendAudit("Deleted Blog Article", id);
  };

  // Success Stories CRUD
  const addStory = (storyData) => {
    const item = { ...storyData, id: `SS-${Date.now().toString().slice(-4)}` };
    setStories((prev) => [item, ...prev]);
    appendAudit("Added Success Story", item.clientName);
  };
  const deleteStory = (id) => {
    setStories((prev) => prev.filter((s) => s.id !== id));
    appendAudit("Removed Success Story", id);
  };

  // FAQs CRUD
  const addFaq = (vertical, faqItem) => {
    setFaqs((prev) => ({
      ...prev,
      [vertical]: [faqItem, ...prev[vertical]],
    }));
    appendAudit(`Added ${vertical} FAQ`, faqItem.q.slice(0, 40));
  };
  const deleteFaq = (vertical, index) => {
    setFaqs((prev) => ({
      ...prev,
      [vertical]: prev[vertical].filter((_, idx) => idx !== index),
    }));
    appendAudit(`Deleted ${vertical} FAQ`, `Index ${index}`);
  };

  // Partner Logos CRUD
  const addPartnerLogo = (partner) => {
    setPartnerLogos((prev) => [...prev, partner]);
    appendAudit("Added Partner Institution/Employer", partner.name);
  };
  const deletePartnerLogo = (name) => {
    setPartnerLogos((prev) => prev.filter((p) => p.name !== name));
    appendAudit("Removed Partner Logo", name);
  };

  // Staff RBAC Provisioning
  const addStaffRole = (member) => {
    setStaffRoles((prev) => [...prev, { ...member, id: `stf-${Date.now()}`, status: "Active" }]);
    appendAudit("Provisioned Staff Role", `${member.email} (${member.role})`);
  };
  const updateStaffRole = (id, role) => {
    setStaffRoles((prev) => prev.map((s) => (s.id === id ? { ...s, role } : s)));
    appendAudit("Changed Staff Role", `${id} -> ${role}`);
  };

  return (
    <ConsultancyContext.Provider
      value={{
        // Lists
        leads,
        studyLeads,
        workLeads,
        courses,
        jobs,
        scholarships,
        destinations,
        workVisaTracks: WORK_VISA_TRACKS,
        sectors: SECTORS,
        bookings,
        blogs,
        stories,
        faqs,
        partnerLogos,
        jobCirculars,
        siteSections,
        branches: BRANCHES,
        counselors: COUNSELORS,
        staffRoles,
        auditLogs,
        // Auth / RBAC & Locale
        activeAdminRole,
        setActiveAdminRole,
        locale,
        setLocale,
        cookieModalOpen,
        setCookieModalOpen,
        // Actions
        submitLead,
        updateLeadStage,
        updateLeadMilestone,
        addLeadNote,
        updateLeadFollowUp,
        updateLeadAttachment,
        findApplicationStatus,
        createBooking,
        updateBooking,
        addCourse,
        updateCourse,
        deleteCourse,
        addJob,
        updateJob,
        deleteJob,
        addCircular,
        updateCircular,
        deleteCircular,
        resetCirculars,
        updateSiteSection,
        resetSiteSections,
        updateDestination,
        addBlog,
        deleteBlog,
        addStory,
        deleteStory,
        addFaq,
        deleteFaq,
        addPartnerLogo,
        deletePartnerLogo,
        addStaffRole,
        updateStaffRole,
      }}
    >
      {children}
    </ConsultancyContext.Provider>
  );
};

export default ConsultancyProvider;
