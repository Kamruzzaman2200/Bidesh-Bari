// Client-side genuine document download utilities (.ics calendar invites, PDF resource packs, CSV/Excel exports)
import { AGENCY_CONTACT } from "./analytics";

/**
 * Trigger a browser download for a Blob.
 */
function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generate and download an RFC-5545 compliant .ics calendar invite for booked consultations.
 */
export function downloadConsultationICS(booking) {
  const startDate = new Date(`${booking.date}T${convertTo24Hour(booking.timeSlot)}:00`);
  const endDate = new Date(startDate.getTime() + 30 * 60 * 1000);

  const fmt = (d) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");

  const locationText =
    booking.modality === "Virtual"
      ? `Virtual Video Meeting: ${booking.meetingUrl}`
      : `Bidesh Bari Consultancy — ${booking.branchName}`;

  const descriptionText = [
    `Advisory Track: ${booking.vertical === "study" ? "Study Abroad Consultation" : "Work Abroad Consultation"}`,
    `Assigned Counselor: ${booking.counselorName}`,
    `Booking Reference: ${booking.referenceId}`,
    booking.modality === "Virtual" ? `Join URL: ${booking.meetingUrl}` : `Branch: ${booking.branchName}`,
    booking.objectives ? `Client Notes: ${booking.objectives}` : "",
  ]
    .filter(Boolean)
    .join("\\n");

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Bidesh Bari Consultancy//Consultation Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${booking.referenceId}@bideshbariconsultancy.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(startDate)}`,
    `DTEND:${fmt(endDate)}`,
    `SUMMARY:Bidesh Bari ${booking.vertical === "study" ? "Study Abroad" : "Work Abroad"} Consultation (${booking.referenceId})`,
    `DESCRIPTION:${descriptionText}`,
    `LOCATION:${locationText}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  triggerDownload(blob, `Bidesh-Bari-Consultation-${booking.referenceId}.ics`);
}

function convertTo24Hour(timeStr) {
  // e.g. "10:30 AM" or "02:00 PM"
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

/**
 * Minimal pure-JS PDF 1.4 builder so downloadable resource packs are valid PDF files.
 */
function buildSimplePDFBlob(title, subtitle, lines) {
  const escapePDF = (str) =>
    String(str)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)")
      .replace(/[^\x20-\x7E]/g, "-");

  const streamOps = [
    "BT",
    "/F1 18 Tf",
    "50 760 Td",
    `(${escapePDF(title)}) Tj`,
    "/F1 11 Tf",
    "0 -22 Td",
    `(${escapePDF(subtitle)}) Tj`,
    "0 -18 Td",
    "(________________________________________________________________________) Tj",
    "/F1 10 Tf",
  ];

  let currentY = 700;
  lines.forEach((line) => {
    if (currentY < 60) return;
    streamOps.push(`0 -16 Td`);
    streamOps.push(`(${escapePDF(line)}) Tj`);
    currentY -= 16;
  });

  streamOps.push("ET");
  const contentStream = streamOps.join("\n");

  const objects = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n"
  );
  objects.push(
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`
  );
  objects.push(
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export const RESOURCE_DOCUMENTS = {
  "student-visa-checklist": {
    filename: "Bidesh-Bari-Student-Visa-Document-Checklist.pdf",
    title: "BIDESH BARI CONSULTANCY - STUDENT VISA CHECKLIST",
    subtitle: "Comprehensive Pre-Submission Audit Guide (UK, Canada, Australia, Germany, USA)",
    lines: [
      "1. IDENTITY & TRAVEL DOCUMENTS",
      "   [ ] Valid Passport (minimum 18 months validity beyond intended arrival)",
      "   [ ] Previous Passports & Prior Visa Refusal Letters (if applicable)",
      "   [ ] Passport-sized Biometric Photographs (35mm x 45mm white background)",
      "",
      "2. ACADEMIC CREDENTIALS & OFFERS",
      "   [ ] Unconditional Offer Letter / CAS (UK) / LOA & PAL (Canada) / CoE (AU) / I-20 (USA)",
      "   [ ] SSC, HSC / A-Level & Bachelor Degree Certificates + Official Transcripts",
      "   [ ] Certified English Language Scorecard (IELTS Academic / PTE / TOEFL iBT)",
      "   [ ] Medium of Instruction (MOI) or WES/APS Verification Certificate (Germany)",
      "",
      "3. FINANCIAL SOLVENCY & SPONSORSHIP",
      "   [ ] Liquid Bank Statement (Last 6 months, minimum 28-day maturity rule for UK)",
      "   [ ] Bank Solvency Certificate & Fixed Deposit Encashment Confirmation",
      "   [ ] Blocked Account Confirmation (Sperrkonto EUR 11,904 for Germany)",
      "   [ ] Notarized Affidavit of Financial Support + Sponsor Tax Return (TIN/e-TIN)",
      "",
      "4. COMPLIANCE & MEDICAL",
      "   [ ] Approved Panel Physician Medical / TB Clearance Certificate (IOM / Designated Clinic)",
      "   [ ] Statement of Purpose (SOP) / Genuine Student (GS) Essay",
      "   [ ] Visa Fee Payment & Immigration Health Surcharge (IHS / OSHC) Receipts",
      "",
      `Verified Advisory Desk: ${AGENCY_CONTACT.email} | ${AGENCY_CONTACT.phone}`,
    ],
  },
  "sop-blueprint": {
    filename: "Bidesh-Bari-SOP-Drafting-Blueprint.pdf",
    title: "BIDESH BARI CONSULTANCY - SOP DRAFTING BLUEPRINT",
    subtitle: "Admissions & Visa Officer Approved Structure (Genuine Student Compliance)",
    lines: [
      "SECTION 1: ACADEMIC HOOK & INTELLECTUAL MOTIVATION (120-150 Words)",
      " - Identify the pivotal academic project, internship, or challenge that shaped your focus.",
      " - Avoid generic childhood clichés; anchor directly in your target discipline.",
      "",
      "SECTION 2: ACADEMIC & PROFESSIONAL PROGRESSION (200 Words)",
      " - Summarize degree milestones, key coursework, GPA highlights, and research outputs.",
      " - Explain any study gaps transparently with verifiable work or skill certificates.",
      "",
      "SECTION 3: WHY THIS COURSE & THIS UNIVERSITY? (200 Words)",
      " - Reference 2-3 specific core/elective modules, labs, or faculty research groups.",
      " - Contrast why foreign specialized curriculum outperforms domestic alternatives.",
      "",
      "SECTION 4: WHY THIS DESTINATION COUNTRY? (120 Words)",
      " - Cite industry ecosystem, accreditation standards, and multicultural academic quality.",
      "",
      "SECTION 5: POST-GRADUATION CAREER ROI & HOME TIES (150 Words)",
      " - Detail concrete target job roles, target industries, and long-term career roadmap.",
      " - Emphasize measurable professional return on tuition investment.",
      "",
      "Advisory Review Included Free with Student Assessment at bideshbariconsultancy.com",
    ],
  },
  "financial-affidavit": {
    filename: "Bidesh-Bari-Financial-Affidavit-Template.pdf",
    title: "BIDESH BARI CONSULTANCY - FINANCIAL AFFIDAVIT TEMPLATE",
    subtitle: "Notarized Sponsor Declaration Template for Embassy & University Filing",
    lines: [
      "AFFIDAVIT OF FINANCIAL SPONSORSHIP",
      "",
      "I, [SPONSOR FULL LEGAL NAME], holder of National ID / Passport No: [ID NUMBER],",
      "residing at [FULL PERMANENT ADDRESS], do hereby solemnly affirm and declare:",
      "",
      "1. That [APPLICANT FULL NAME], bearing Passport No: [APPLICANT PASSPORT], is my",
      "   [RELATIONSHIP: Son / Daughter / Spouse] and is applying for admission/visa to",
      "   [UNIVERSITY NAME] in [DESTINATION COUNTRY] for the [INTAKE MONTH/YEAR] intake.",
      "",
      "2. That I unconditionally undertake to bear all tuition fees, living expenses,",
      "   health insurance, and travel costs estimated at [AMOUNT & CURRENCY] per year.",
      "",
      "3. That my verifiable annual income sources are [BUSINESS / SALARY / RENTAL] and",
      "   the liquid funds totaling [BANK BALANCE] held in Account No: [ACCOUNT NUMBER]",
      "   at [BANK NAME & BRANCH] are freely transferable for educational support.",
      "",
      "4. Verified Supporting Exhibits Attached: 6-Month Bank Statement, Solvency Letter,",
      "   Tax Assessment Certificates, Trade License / Employment Letter.",
      "",
      "Deponent Signature: _____________________   Date: _______________",
      "Notary Public Seal & Attestation Required Prior to Embassy Filing.",
    ],
  },
};

export function downloadResourceDocument(docKey) {
  const doc = RESOURCE_DOCUMENTS[docKey];
  if (!doc) return;
  const blob = buildSimplePDFBlob(doc.title, doc.subtitle, doc.lines);
  triggerDownload(blob, doc.filename);
}

/**
 * Bulk export filtered CRM leads to .csv or Excel-friendly .xls/.csv
 */
export function exportLeadsSpreadsheet(leads, format = "csv", verticalLabel = "all") {
  const headers = [
    "Reference ID",
    "Vertical",
    "Full Name",
    "Email",
    "Phone",
    "Target Country",
    "Stage",
    "Source",
    "Assigned Officer",
    "Created Date",
    "Summary / Program or Role",
  ];

  const escapeCell = (val) => {
    const str = String(val ?? "").replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = leads.map((lead) => [
    lead.referenceId,
    lead.vertical === "study" ? "Study Abroad" : "Work Abroad",
    lead.fullName,
    lead.email,
    lead.phone,
    lead.targetCountry,
    lead.stage,
    lead.source,
    lead.assignedCounselor || "Unassigned",
    new Date(lead.createdAt).toLocaleDateString("en-CA"),
    lead.vertical === "study"
      ? `${lead.details?.targetDegree || ""} - ${lead.details?.courseTitle || lead.details?.discipline || "General Study"}`
      : `${lead.details?.jobTitle || lead.details?.sector || "Skilled Placement"} (${lead.details?.experience || "N/A"})`,
  ]);

  const csvBody =
    "\uFEFF" +
    [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join("\r\n");

  const ext = format === "xlsx" ? "csv" : "csv";
  const mime = "text/csv;charset=utf-8;";
  const blob = new Blob([csvBody], { type: mime });
  const dateStamp = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `bidesh-bari-${verticalLabel}-leads-${dateStamp}.${ext}`);
}
