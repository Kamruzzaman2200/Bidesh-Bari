# Bidesh Bari Consultancy

Enterprise-grade **Study Abroad & Work Abroad Consultation Agency** web platform built with React 19, Vite 8, Tailwind CSS, daisyUI, Framer Motion, Recharts, and Firebase Authentication.

The platform strictly separates the **Study Abroad** (prospective international students & parents) and **Work Abroad** (skilled workers & direct overseas employer placements) journeys across routing, navigation mega-menus, directories, multi-step assessments, and role-based Admin CRM queues.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 |
| Build Tool | Vite 8 |
| Routing | React Router DOM 7 (`createBrowserRouter`) |
| Styling | Tailwind CSS 3 + daisyUI 4 |
| Motion & Icons | Framer Motion, Lucide React |
| Forms & Notifications | React Hook Form, React Hot Toast, SweetAlert2 |
| Charts & Analytics | Recharts, GTM `dataLayer` helper, Firebase Analytics |
| Auth & Hosting | Firebase 12 Auth (`bideshbari-e393a`), Vercel SPA (`vercel.json`) |
| Linting | ESLint 10 |

---

## Key Features

### Dual-Path Public Experience
- **Bifurcated Navigation (`src/components/Navbar.jsx`)**: Top utility bar (`tel:`, `mailto:`, office hours, context-aware WhatsApp launcher, `EN`/`BN` locale switch), separate **Study Abroad** and **Work Abroad** desktop mega-menus, and segmented mobile drawer tabs.
- **Dual-Path Homepage (`src/pages/Home.jsx`)**:
  - Dual-CTA Hero (`Explore Study Abroad`, `Explore Work Abroad`, `Book Free Consultation`)
  - Floating **Quick Search & Eligibility Widget** syncing URL query params to `/study-abroad/courses` or `/work-abroad/jobs`
  - Viewport-triggered `AnimatedCounter` impact metrics
  - Dual-Service Showcase, 8-country Featured Destinations Carousel, Academic vs. Employment **How It Works** toggle
  - Filterable Success Stories with PII-redacted Visa Grant Letter & Video preview modal (`StoryPreviewModal.jsx`), Partner Marquee, and Study/Work-segregated Quick Consultation Form.

### Dedicated Vertical 1: Study Abroad (`/study-abroad/*`)
- **Hub (`/study-abroad`)**: Live intake countdown timers and quick student tools.
- **Country Study Guides (`/study-abroad/destinations/:country`)**: UK, Canada, Australia, Germany, USA, Ireland, and New Zealand guides with interactive Student Visa checklists.
- **University & Course Finder (`/study-abroad/courses`)**: Faceted filtering by country, degree level, discipline, intake month, tuition slider, and keyword search + pre-filled Course Inquiry modal.
- **Admissions Roadmap (`/study-abroad/admissions`)**, **Scholarships Directory (`/study-abroad/scholarships`)**, **Test Prep & PDF Resource Downloads (`/study-abroad/resources`)**, and **5-Step Free Student Assessment (`/study-abroad/assessment`)** with 5MB document upload validation.

### Dedicated Vertical 2: Work Abroad (`/work-abroad/*`)
- **Hub (`/work-abroad`)**: Quota highlights, high-demand sectors, and international salary benchmarks.
- **Live Overseas Job Board (`/work-abroad/jobs` & `/work-abroad/jobs/:id`)**: Filterable vacancies with local + USD salary equivalents, accommodation/flight/medical badges, Schema.org `JobPosting` microdata, and an **Apply Now** slide-over drawer.
- **Work Visa Tracks (`/work-abroad/visas/:country`)**: UK Skilled & Health Worker, EU Blue Card, Canada LMIA/PNP, and UAE/Saudi Employment Visas.
- **In-Demand Sectors (`/work-abroad/sectors`)**, **Recruitment Process (`/work-abroad/process`)**, and **5-Step Skilled Worker Assessment & Mandatory CV Drop (`/work-abroad/assessment`)**.

### Conversion, Tracking, Trust & Compliance
- **Consultation Booking (`/book-consultation`)**: Study vs. Work counselor pools, Virtual vs. In-Person branch selection, 30-minute real-time slots, unique virtual meeting link generation, and downloadable RFC-5545 `.ics` calendar invites.
- **Application Status Tracker (`/track-status`)**: Reference ID + Email/Phone verification displaying a 5-milestone visa timeline and assigned case officer card (includes sample files `BBC-STU-2026-1042` and `BBC-WRK-2026-2089`).
- **Trust & Governance**: `/success-stories`, `/blog` (4 categories + social sharing), `/faqs` (Study vs. Work split accordion + `FAQPage` JSON-LD), `/about`, `/contact` (4 interactive branches with Google Maps), `/legal`, persistent WhatsApp & Callback touchpoints, and GDPR Cookie Consent controls.

### Role-Based Admin CRM & CMS (`/admin/*`)
Protected by Firebase Authentication (`src/components/AdminRoute.jsx`) with role scoping across **Super Admin**, **Study Counselor**, **Work Recruiter**, and **Content Editor**:
- `/admin` — Role-scoped KPIs & Recharts analytics (`AdminDashboard.jsx`)
- `/admin/leads` — Separated **Study Leads** / **Work Leads** Kanban pipeline & table inbox, notes, milestone syncing, WhatsApp launcher, and `.csv`/`.xlsx` bulk export (`AdminLeads.jsx`)
- `/admin/courses` — University & Course CRUD manager (`AdminCourses.jsx`)
- `/admin/jobs` — Overseas Job Vacancy CRUD manager (`AdminJobs.jsx`)
- `/admin/bookings` — Consultation reschedule, cancel & counselor reassignment (`AdminBookings.jsx`)
- `/admin/content` — Destination Guides, Blog Posts, Success Stories, Split FAQs & Partner Logos CMS (`AdminContent.jsx`)
- `/admin/analytics` — Funnel charts, RBAC staff role provisioning, and system audit logs (`AdminAnalytics.jsx`)

---

## Getting Started

### Prerequisites
- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root with your Firebase web app credentials:

```env
VITE_APIKEY=your_firebase_api_key
VITE_AUTHDOMAIN=your_project.firebaseapp.com
VITE_PROJECTID=your_project_id
VITE_STORAGEBUCKET=your_project.firebasestorage.app
VITE_MESSAGINGSENDERID=your_messaging_sender_id
VITE_APPID=your_app_id
VITE_MEASUREMENTID=your_measurement_id
```

In Firebase Console (**Authentication → Sign-in method**), enable **Email/Password** and **Google** providers.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server (`http://localhost:5173`) |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## Project Structure

```text
├── public/
│   ├── favicon.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── logo 2.png              # Brand monogram logo
│   ├── AuthProvider/               # Firebase Auth context & provider
│   ├── components/                 # Navbar, Footer, MotionPrimitives, CookieConsent, FloatingTouchpoints, PageMeta
│   ├── contexts/                   # ConsultancyContext state & localStorage persistence
│   ├── data/
│   │   └── consultancyData.js      # Destinations, courses, jobs, scholarships, blogs, FAQs & initial CRM seed data
│   ├── firebase-config/
│   │   └── firebase.js             # Firebase app & Analytics initialization
│   ├── hooks/                      # useAuth, useConsultancy
│   ├── layouts/                    # Mainlayout & RBAC AdminLayout
│   ├── pages/
│   │   ├── admin/                  # AdminDashboard, AdminLeads, AdminCourses, AdminJobs, AdminBookings, AdminContent, AdminAnalytics
│   │   ├── study/                  # StudyAbroadLanding, StudyDestinationGuide, CourseFinder, AdmissionsRoadmap, ScholarshipsDirectory, StudyResources, StudentAssessment
│   │   ├── work/                   # WorkAbroadLanding, JobBoard, JobDetail, WorkVisaPrograms, InDemandSectors, RecruitmentProcess, WorkerAssessment
│   │   └── ...                     # Home, BookConsultation, TrackStatus, SuccessStories, Blog, Faqs, About, Contact, Legal, Login, Register, NotFound
│   ├── routes/
│   │   └── routes.jsx              # All 37 public & admin routes
│   └── utils/                      # GTM dataLayer analytics, upload validator, .ics / PDF / CSV exporters
├── index.html
├── tailwind.config.js
├── vercel.json                     # SPA fallback rewrites for Vercel
└── vite.config.js
```

---

## Deployment (Vercel)

`vercel.json` is pre-configured with SPA rewrites so all nested routes (`/study-abroad/*`, `/work-abroad/*`, `/admin/*`) resolve cleanly:

```bash
npm run build
vercel login
vercel --prod
```
