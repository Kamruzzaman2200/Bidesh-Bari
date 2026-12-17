import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "../layouts/Mainlayout";
import AdminLayout from "../layouts/AdminLayout";
import AdminRoute from "../components/AdminRoute";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import BookConsultation from "../pages/BookConsultation";
import TrackStatus from "../pages/TrackStatus";
import SuccessStories from "../pages/SuccessStories";
import Blog from "../pages/Blog";
import Faqs from "../pages/Faqs";
import Legal from "../pages/Legal";
import NotFound from "../pages/NotFound";

import StudyAbroadLanding from "../pages/study/StudyAbroadLanding";
import StudyDestinationGuide from "../pages/study/StudyDestinationGuide";
import CourseFinder from "../pages/study/CourseFinder";
import AdmissionsRoadmap from "../pages/study/AdmissionsRoadmap";
import ScholarshipsDirectory from "../pages/study/ScholarshipsDirectory";
import StudyResources from "../pages/study/StudyResources";
import StudentAssessment from "../pages/study/StudentAssessment";

import WorkAbroadLanding from "../pages/work/WorkAbroadLanding";
import JobCirculars from "../pages/work/JobCirculars";
import JobBoard from "../pages/work/JobBoard";
import JobDetail from "../pages/work/JobDetail";
import WorkVisaPrograms from "../pages/work/WorkVisaPrograms";
import InDemandSectors from "../pages/work/InDemandSectors";
import RecruitmentProcess from "../pages/work/RecruitmentProcess";
import WorkerAssessment from "../pages/work/WorkerAssessment";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminLeads from "../pages/admin/AdminLeads";
import AdminCourses from "../pages/admin/AdminCourses";
import AdminJobs from "../pages/admin/AdminJobs";
import AdminCirculars from "../pages/admin/AdminCirculars";
import AdminBookings from "../pages/admin/AdminBookings";
import AdminContent from "../pages/admin/AdminContent";
import AdminAnalytics from "../pages/admin/AdminAnalytics";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      { path: "/", element: <Home /> },

      // Dedicated Section 1: Study Abroad
      { path: "/study-abroad", element: <StudyAbroadLanding /> },
      { path: "/study-abroad/destinations", element: <StudyDestinationGuide /> },
      { path: "/study-abroad/destinations/:country", element: <StudyDestinationGuide /> },
      { path: "/study-abroad/courses", element: <CourseFinder /> },
      { path: "/study-abroad/admissions", element: <AdmissionsRoadmap /> },
      { path: "/study-abroad/scholarships", element: <ScholarshipsDirectory /> },
      { path: "/study-abroad/resources", element: <StudyResources /> },
      { path: "/study-abroad/assessment", element: <StudentAssessment /> },

      // Dedicated Section 2: Work Abroad
      { path: "/work-abroad", element: <WorkAbroadLanding /> },
      { path: "/work-abroad/circulars", element: <JobCirculars /> },
      { path: "/work-abroad/jobs", element: <JobBoard /> },
      { path: "/work-abroad/jobs/:id", element: <JobDetail /> },
      { path: "/work-abroad/visas", element: <WorkVisaPrograms /> },
      { path: "/work-abroad/visas/:country", element: <WorkVisaPrograms /> },
      { path: "/work-abroad/sectors", element: <InDemandSectors /> },
      { path: "/work-abroad/process", element: <RecruitmentProcess /> },
      { path: "/work-abroad/assessment", element: <WorkerAssessment /> },

      // Shared Conversion, Trust & Auth Pages
      { path: "/book-consultation", element: <BookConsultation /> },
      { path: "/track-status", element: <TrackStatus /> },
      { path: "/success-stories", element: <SuccessStories /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:slug", element: <Blog /> },
      { path: "/faqs", element: <Faqs /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/legal", element: <Legal /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "leads", element: <AdminLeads /> },
      { path: "courses", element: <AdminCourses /> },
      { path: "jobs", element: <AdminJobs /> },
      { path: "circulars", element: <AdminCirculars /> },
      { path: "bookings", element: <AdminBookings /> },
      { path: "content", element: <AdminContent /> },
      { path: "analytics", element: <AdminAnalytics /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
