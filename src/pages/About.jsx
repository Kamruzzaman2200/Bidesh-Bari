import { Link } from "react-router-dom";
import { ShieldCheck, Award, Users, Globe2, CheckCircle2, ArrowRight } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { RevealSection, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import logoImg from "../assets/logo 2.png";
import { AGENCY_CONTACT } from "../utils/analytics";

const LEADERSHIP = [
  {
    name: "Sohel Mahmud",
    role: "Founder & Managing Director",
    credentials: "Licensed Recruitment Principal (RL-2489) • 12+ Yrs Global Mobility",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Established Bidesh Bari Consultancy to bring transparent, zero-ambiguity ethical overseas education and legal labor recruitment under one trusted roof.",
  },
  {
    name: "Dr. Sadia Afrin",
    role: "Director of Higher Education & Scholarships",
    credentials: "ICEF Trained Counselor • British Council Certified Agent",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bio: "Leads 350+ global university partnerships, Chevening/DAAD scholarship mentoring, and UK/Canada/Australia Genuine Student compliance.",
  },
  {
    name: "Nadia Karim",
    role: "Head of International Employer Recruitment",
    credentials: "MARA & EU Mobility Compliance Specialist",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    bio: "Oversees employer quota due diligence, EU Blue Card / UK Health & Care sponsorships, and international ATS/Lebenslauf standards.",
  },
];

const About = () => {
  return (
    <div className="bg-[#F7F9FC] pb-20">
      <PageMeta
        title="About Us & Agency Governance"
        description="Learn about Bidesh Bari Consultancy's history, leadership team, government recruitment license RL-2489, and MARA/ICEF/BAIRA accreditations."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "About Us", path: "/about" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-white p-2.5 mx-auto mb-5 shadow-lg">
            <img src={logoImg} alt="Bidesh Bari Logo" className="w-full h-full object-contain" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Agency Governance &amp; Heritage
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
            About Bidesh Bari Consultancy
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
            In Bengali, <em>Bidesh Bari</em> means &ldquo;A Home Abroad.&rdquo; We bridge ambition
            with verified global classrooms and ethical foreign workplaces through strict compliance
            and transparent guidance.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-14 space-y-16">
        {/* Governance & Accreditations */}
        <RevealSection className="bg-white rounded-3xl p-7 sm:p-10 shadow-card border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D7A6F]">
              <ShieldCheck className="w-4 h-4" />
              Statutory Compliance &amp; Dual-Division Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
              Licensed, Audited &amp; Operationally Segregated
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Unlike generalist agencies that mix student admissions with unregulated labor
              brokerage, Bidesh Bari Consultancy operates under strict legal and operational
              separation: our Academic Admissions Division handles degree shortlisting and student
              visas, while our Licensed Recruitment Division audits employer quotas and formal
              work contracts.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {AGENCY_CONTACT.accreditations.map((acc) => (
                <span
                  key={acc}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-xs font-bold text-[#071F59]"
                >
                  <Award className="w-3.5 h-3.5 text-[#C9922A]" />
                  {acc}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#071F59] text-white rounded-2xl p-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E5B45B]">
              Official Registration Details
            </p>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-white/10">
                <span className="text-white/60 block">Recruitment License Number</span>
                <span className="font-mono font-bold text-sm">{AGENCY_CONTACT.licenseNumber}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/10">
                <span className="text-white/60 block">Zero-Fraud Audit Standard</span>
                <span className="font-semibold flex items-center gap-1.5 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
                  Direct Institutional &amp; Employer Fee Transparency
                </span>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Leadership Profiles */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9922A] mb-2">
              Executive Leadership
            </p>
            <h2 className="text-3xl font-extrabold text-[#071F59]">
              Meet Our Advisory Principals
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader) => (
              <StaggerItem key={leader.name}>
                <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card bbc-card-hover h-full flex flex-col space-y-4">
                  <img
                    src={leader.avatar}
                    alt={leader.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-[#071F59]">{leader.name}</h3>
                    <p className="text-xs font-bold text-[#C9922A]">{leader.role}</p>
                    <p className="text-[11px] font-semibold text-[#0D7A6F] mt-1">
                      {leader.credentials}
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{leader.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF2FB] text-[#071F59] flex items-center justify-center shrink-0">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#071F59]">Visit Our 4 Regional Branches</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Dhaka (Gulshan-2 HQ), Chattogram, Sylhet &amp; Bhola advisory desks open Sat–Thu.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/contact"
              className="px-5 py-3 rounded-xl border border-[#071F59] text-[#071F59] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Users className="w-4 h-4" /> View Branches
            </Link>
            <Link
              to="/book-consultation"
              className="px-5 py-3 rounded-xl bg-[#C9922A] text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              Book Session <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
