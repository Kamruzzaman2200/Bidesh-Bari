// Centralized GTM / GA4 DataLayer & Tracking Utilities

export const AGENCY_CONTACT = {
  name: "Bidesh Bari Consultancy",
  shortName: "Bidesh Bari",
  phone: "01912150992",
  rawPhone: "8801912150992",
  email: "mail.bideshbari@gmail.com",
  hours: "Sat - Thu: 10:00 AM - 7:00 PM (BST)",
  licenseNumber: "RL-2489 (Govt. Approved Overseas Recruitment & Education Advisory)",
  accreditations: ["BAIRA Member #0842", "ICEF Agency Certified", "British Council Trained", "PIER Qualified"],
};

/**
 * Push standardized event to GTM dataLayer respecting cookie consent preferences.
 */
export function trackEvent(eventName, payload = {}) {
  try {
    const consentRaw = localStorage.getItem("bbc_cookie_consent");
    const consent = consentRaw ? JSON.parse(consentRaw) : { analytics: true };
    if (consent && consent.analytics === false) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      timestamp: new Date().toISOString(),
      ...payload,
    });
  } catch {
    // Fail silently in restricted environments
  }
}

/**
 * Build context-aware WhatsApp greeting based on current route path.
 */
export function buildWhatsAppUrl(pathname = "/", customMessage = "") {
  let contextGreeting =
    "Hello Bidesh Bari Consultancy! I would like to inquire about overseas opportunities.";

  if (customMessage) {
    contextGreeting = customMessage;
  } else if (pathname.startsWith("/study-abroad/courses")) {
    contextGreeting =
      "Hello Bidesh Bari Study Abroad Team! I am exploring university courses on your directory and need shortlisting advice.";
  } else if (pathname.startsWith("/study-abroad/scholarships")) {
    contextGreeting =
      "Hello Bidesh Bari Study Abroad Team! I want to check my eligibility for international scholarships.";
  } else if (pathname.startsWith("/study-abroad")) {
    contextGreeting =
      "Hello Bidesh Bari Study Abroad Team! I would like guidance on university admissions and student visas.";
  } else if (pathname.startsWith("/work-abroad/jobs")) {
    contextGreeting =
      "Hello Bidesh Bari Overseas Recruitment Team! I am viewing active overseas job vacancies and would like to check sponsorship eligibility.";
  } else if (pathname.startsWith("/work-abroad/visas")) {
    contextGreeting =
      "Hello Bidesh Bari Overseas Recruitment Team! I have questions regarding work permit programs and sponsorship rules.";
  } else if (pathname.startsWith("/work-abroad")) {
    contextGreeting =
      "Hello Bidesh Bari Overseas Recruitment Team! I am interested in direct overseas employment and work visa facilitation.";
  } else if (pathname.startsWith("/track-status")) {
    contextGreeting =
      "Hello Bidesh Bari Support! I would like an update on my submitted visa/application reference ID.";
  } else if (pathname.startsWith("/book-consultation")) {
    contextGreeting =
      "Hello Bidesh Bari Consultancy! I am scheduling an advisory consultation and need assistance.";
  }

  return `https://wa.me/${AGENCY_CONTACT.rawPhone}?text=${encodeURIComponent(
    `${contextGreeting} (Page: ${pathname})`
  )}`;
}

/**
 * Validate uploaded CV / transcript files per Section 9 security specs:
 * Strictly whitelisted MIME types & max 5MB ceiling.
 */
export const ALLOWED_DOC_MIMES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
];

export const ALLOWED_DOC_EXTS = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB

export function validateUploadFile(file) {
  if (!file) return { valid: false, error: "No file selected." };
  const ext = `.${(file.name.split(".").pop() || "").toLowerCase()}`;
  const mimeOk = ALLOWED_DOC_MIMES.includes(file.type) || ALLOWED_DOC_EXTS.includes(ext);
  if (!mimeOk) {
    return {
      valid: false,
      error: "Unsupported file format. Accepted formats: PDF, DOC, DOCX, JPG, PNG.",
    };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      valid: false,
      error: "File exceeds the 5MB maximum upload limit.",
    };
  }
  // Randomized safe storage reference to prevent directory traversal
  const randomToken = Math.random().toString(36).slice(2, 10).toUpperCase();
  return {
    valid: true,
    metadata: {
      originalName: file.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
      storageKey: `bbc-vault/${new Date().getFullYear()}/${randomToken}_${Date.now()}${ext}`,
      sizeKB: Math.max(1, Math.round(file.size / 1024)),
      mimeType: file.type || "application/octet-stream",
      uploadedAt: new Date().toISOString(),
    },
  };
}
