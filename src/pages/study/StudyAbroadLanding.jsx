import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Search,
  Award,
  Clock,
  ArrowRight,
  BookOpen,
  FileCheck2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { RevealSection, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

function useCountdown(targetIso) {
  const [left, setLeft] = useState({ days: 0, hours: 0, mins: 0 });
  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      setLeft({ days, hours, mins });
    };
    calc();
    const id = setInterval(calc, 60000);
    return () => clearInterval(id);
  }, [targetIso]);
  return left;
}

const StudyAbroadLanding = () => {
  const { destinations, courses, scholarships } = useConsultancy();
  const studyDestinations = destinations.filter((d) => d.hasStudy);
  const fallTimer = useCountdown("2027-05-15T23:59:59Z");
  const springTimer = useCountdown("2027-09-30T23:59:59Z");

  return (
    <div className="bg-[#F7F9FC]">
      <PageMeta
        title="Study Abroad — Global University Admissions & Scholarships"
        description="Dedicated Study Abroad division at Bidesh Bari Consultancy: Country guides, course finder, scholarships, admissions roadmap, and free student assessment."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Study Abroad", path: "/study-abroad" },
        ]}
      />

      {/* Study Hero */}
      <section className="relative bg-gradient-to-br from-[#071F59] via-[#0A2567] to-[#0D7A6F] text-white py-16 sm:py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-widest text-[#34D399] mb-5">
              <GraduationCap className="w-4 h-4" />
              Study Abroad Academic Division
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Admit to World-Ranked Universities With{" "}
              <span className="font-serif italic font-normal text-[#E5B45B]">
                Confidence &amp; Scholarships
              </span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 mb-8 leading-relaxed">
              From shortlisting QS-ranked degrees and drafting genuine SOPs to passing embassy
              credibility interviews—our Study Abroad Counselors guide every milestone cleanly.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/study-abroad/assessment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white font-bold text-sm shadow-lg transition-colors"
              >
                <span>Start Free Student Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/study-abroad/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#071F59] hover:bg-slate-100 font-bold text-sm transition-colors"
              >
                <Search className="w-4 h-4 text-[#0D7A6F]" />
                <span>Browse {courses.length}+ Courses</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intake Deadlines Countdown Banner */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 mb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-[#0D7A6F]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0D7A6F]">
                <Clock className="w-3.5 h-3.5" /> Upcoming Fall 2027 Intake Deadline
              </span>
              <h2 className="text-lg font-extrabold text-[#071F59] mt-1">
                Priority Scholarship &amp; CAS Window
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">UK, Canada, USA &amp; Germany Winter Term</p>
            </div>
            <div className="flex gap-2.5 text-center shrink-0">
              {[
                { val: fallTimer.days, lbl: "Days" },
                { val: fallTimer.hours, lbl: "Hrs" },
                { val: fallTimer.mins, lbl: "Min" },
              ].map((t) => (
                <div key={t.lbl} className="w-14 py-2 rounded-xl bg-[#ECF8F6] border border-[#0D7A6F]/20">
                  <span className="block text-lg font-extrabold text-[#0D7A6F]">{t.val}</span>
                  <span className="block text-[10px] font-bold uppercase text-slate-500">{t.lbl}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C9922A]">
                <Sparkles className="w-3.5 h-3.5" /> Spring 2028 / Jan Intake Prep
              </span>
              <h2 className="text-lg font-extrabold text-[#071F59] mt-1">
                Early Offer &amp; Tuition Waiver Lock
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Australia Sem 1, UK Jan &amp; Canada Winter</p>
            </div>
            <div className="flex gap-2.5 text-center shrink-0">
              {[
                { val: springTimer.days, lbl: "Days" },
                { val: springTimer.hours, lbl: "Hrs" },
                { val: springTimer.mins, lbl: "Min" },
              ].map((t) => (
                <div key={t.lbl} className="w-14 py-2 rounded-xl bg-[#FBF5E8] border border-[#C9922A]/20">
                  <span className="block text-lg font-extrabold text-[#A37218]">{t.val}</span>
                  <span className="block text-[10px] font-bold uppercase text-slate-500">{t.lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fast-Track Student Tools */}
      <RevealSection className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              to: "/study-abroad/courses",
              icon: Search,
              title: "Course & University Finder",
              desc: `Filter ${courses.length} live programs by tuition slider, discipline, degree & intake.`,
              cta: "Explore Courses",
            },
            {
              to: "/study-abroad/scholarships",
              icon: Award,
              title: "Scholarship Directory",
              desc: `${scholarships.length}+ verified full-ride government fellowships & merit tuition waivers.`,
              cta: "Find Funding",
            },
            {
              to: "/study-abroad/admissions",
              icon: FileCheck2,
              title: "Admissions & Visa Roadmap",
              desc: "Step-by-step IELTS/PTE thresholds, 28-day bank rules & biometrics timeline.",
              cta: "View Roadmap",
            },
            {
              to: "/study-abroad/resources",
              icon: BookOpen,
              title: "Test Prep & PDF Blueprints",
              desc: "Download Visa Checklist, SOP Drafting Blueprint & Financial Affidavit PDFs.",
              cta: "Download Packs",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-card bbc-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#ECF8F6] text-[#0D7A6F] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071F59] mb-2">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{card.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D7A6F]">
                  {card.cta} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </RevealSection>

      {/* Study Country Guides Grid */}
      <RevealSection className="py-16 bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D7A6F] mb-2">
                Country Breakdown Guides
              </p>
              <h2 className="text-3xl font-extrabold text-[#071F59]">
                Compare Top Study Destinations
              </h2>
            </div>
            <Link
              to="/study-abroad/assessment"
              className="text-sm font-bold text-[#0D7A6F] hover:underline inline-flex items-center gap-1"
            >
              Not sure where to apply? Take Free Assessment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studyDestinations.map((d) => (
              <StaggerItem key={d.slug}>
                <Link
                  to={`/study-abroad/destinations/${d.slug}`}
                  className="group block bg-[#F7F9FC] rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bbc-card-hover"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={d.heroImage}
                      alt={d.name}
                      className="w-full h-full object-cover bbc-img-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 text-white font-extrabold text-xl">
                      {d.flag} {d.name}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                        <span className="text-slate-400 block">Avg Tuition</span>
                        <span className="font-bold text-[#071F59]">{d.avgTuition}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                        <span className="text-slate-400 block">Post-Study Work</span>
                        <span className="font-bold text-[#0D7A6F]">{d.pswvDuration}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">{d.overview}</p>
                    <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#071F59]">
                      <span className="flex items-center gap-1 text-[#0D7A6F]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {d.topUniversities.length} Featured Univs
                      </span>
                      <span className="text-[#C9922A] group-hover:translate-x-1 transition-transform">
                        Read Full Guide →
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>
    </div>
  );
};

export default StudyAbroadLanding;
