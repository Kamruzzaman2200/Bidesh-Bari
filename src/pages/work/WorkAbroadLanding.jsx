import { Link } from "react-router-dom";
import {
  Briefcase,
  Search,
  ShieldCheck,
  Building2,
  FileCheck2,
  ArrowRight,
  Globe2,
  CheckCircle2,
  DollarSign,
} from "lucide-react";
import PageMeta from "../../components/PageMeta";
import JobCircularsCarousel from "../../components/JobCircularsCarousel";
import { RevealSection, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

const SALARY_BENCHMARKS = [
  { country: "🇩🇪 Germany", track: "EU Blue Card (IT / Eng)", benchmark: "€45,300 – €82,000 / yr", perks: "PR in 21–27 Mo + Family Work Rights" },
  { country: "🇬🇧 United Kingdom", track: "Health & Care / Skilled", benchmark: "£29,000 – £52,000 / yr", perks: "Zero IHS for Care + 5 Yr ILR Track" },
  { country: "🇨🇦 Canada", track: "LMIA Skilled Trades / PNP", benchmark: "CAD $55,000 – $88,000 / yr", perks: "Express Entry CRS +50/200 Boost" },
  { country: "🇦🇪 UAE / Saudi", track: "MEP / Hospitality / Logistics", benchmark: "$20,000 – $48,000 / yr", perks: "100% Tax-Free + Housing & Flight" },
  { country: "🇵🇱 Poland (EU)", track: "Logistics / Mfg. Quota", benchmark: "$24,000 – $36,000 / yr", perks: "Schengen Mobility + Housing Option" },
];

const WorkAbroadLanding = () => {
  const { jobs, sectors, workVisaTracks, jobCirculars } = useConsultancy();
  const activeJobsCount = jobs.filter((j) => j.status === "Active").length;
  const activeCircularsCount = jobCirculars.filter((c) => c.status === "Active").length;

  return (
    <div className="bg-[#F7F9FC]">
      <PageMeta
        title="Work Abroad — Verified Employer Sponsorship & Work Permits"
        description="Legal overseas job placements, verified employer quotas, international CV formatting, and work visa facilitation across UK, EU, Canada, and Middle East."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
        ]}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#05153D] via-[#071F59] to-[#1E40AF] text-white py-16 sm:py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-widest text-[#93C5FD] mb-5">
              <Briefcase className="w-4 h-4" />
              Overseas Talent &amp; Work Visa Division
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Verified Foreign Contracts &amp;{" "}
              <span className="font-serif italic font-normal text-[#E5B45B]">
                Legal Employer Sponsorship
              </span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 mb-8 leading-relaxed">
              Every vacancy is audited directly against registered employer work quotas under
              Government Recruitment License RL-2489. Connect directly with hiring sponsors across
              Europe, UK, Canada, and the Gulf.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work-abroad/circulars"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9922A] hover:bg-[#A37218] text-white font-bold text-sm shadow-lg transition-colors"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>{activeCircularsCount} Live Job Circulars</span>
              </Link>
              <Link
                to="/work-abroad/jobs"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Browse {activeJobsCount} Live Vacancies</span>
              </Link>
              <Link
                to="/work-abroad/assessment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#071F59] hover:bg-slate-100 font-bold text-sm transition-colors"
              >
                <span>Submit CV for Screening</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Open Quota & Trust Pillars */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 mb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: "100% Quota-Verified Contracts",
              desc: "Employers hold verified CoS, LMIA, EU Blue Card, or MOHRE sponsorship quotas.",
            },
            {
              icon: FileCheck2,
              title: "ATS & Lebenslauf Formatting",
              desc: "We align your CV to Europass, Canadian NOC, or German Tabellarischer standards.",
            },
            {
              icon: Globe2,
              title: "End-to-End Visa & Relocation",
              desc: "Degree attestation, police clearance, medical exam, embassy interview & arrival.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-editorial border border-slate-200 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-extrabold text-[#071F59] text-base mb-1">{item.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Recruitment Circulars Carousel */}
      <div className="mb-14">
        <JobCircularsCarousel showFeaturedOnly={false} />
      </div>

      {/* High-Demand Sectors Preview */}
      <RevealSection className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E40AF] mb-2">
              Active Employer Quotas
            </p>
            <h2 className="text-3xl font-extrabold text-[#071F59]">In-Demand Global Sectors</h2>
          </div>
          <Link to="/work-abroad/sectors" className="text-sm font-bold text-[#1E40AF] hover:underline">
            Explore All 5 Sectors →
          </Link>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sec) => (
            <StaggerItem key={sec.id}>
              <Link
                to={`/work-abroad/jobs?sector=${encodeURIComponent(sec.name)}`}
                className="block bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card bbc-card-hover h-full flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-[11px] font-bold">
                      {sec.badge}
                    </span>
                    <span className="text-xs font-extrabold text-[#071F59]">
                      {sec.openingsCount} Quota Slots
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071F59] mb-2">{sec.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{sec.summary}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                  <span className="text-[#C9922A]">{sec.salaryRange}</span>
                  <span className="text-[#1E40AF]">View Jobs →</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </RevealSection>

      {/* Salary Benchmarks & Work Visa Guides */}
      <RevealSection className="py-16 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Salary Scale Benchmarks */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <DollarSign className="w-6 h-6 text-[#C9922A]" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
                2027 International Salary Scale &amp; Residency Benchmarks
              </h2>
            </div>
            <div className="overflow-x-auto bg-[#F7F9FC] rounded-2xl border border-slate-200 p-4 sm:p-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                    <th className="pb-3 pr-4">Destination</th>
                    <th className="pb-3 pr-4">Permit Track</th>
                    <th className="pb-3 pr-4">Gross Compensation Scale</th>
                    <th className="pb-3">Long-Term Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {SALARY_BENCHMARKS.map((row) => (
                    <tr key={row.country}>
                      <td className="py-3.5 pr-4 font-bold text-[#071F59]">{row.country}</td>
                      <td className="py-3.5 pr-4 text-slate-700 font-medium">{row.track}</td>
                      <td className="py-3.5 pr-4 font-extrabold text-[#1E40AF]">{row.benchmark}</td>
                      <td className="py-3.5 text-xs text-slate-600 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0D7A6F] shrink-0" />
                        {row.perks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Permit Programs Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071F59] flex items-center gap-2">
                <Building2 className="w-6 h-6 text-[#1E40AF]" />
                Work Visa &amp; Permit Tracks
              </h2>
              <Link to="/work-abroad/process" className="text-sm font-bold text-[#1E40AF] hover:underline">
                View 5-Phase Recruitment Roadmap →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {workVisaTracks.map((track) => (
                <Link
                  key={track.slug}
                  to={`/work-abroad/visas/${track.slug}`}
                  className="p-6 rounded-2xl bg-[#F7F9FC] border border-slate-200/90 hover:border-[#1E40AF] bbc-card-hover flex flex-col justify-between space-y-4"
                >
                  <div>
                    <span className="text-2xl block mb-2">{track.flag}</span>
                    <h3 className="font-extrabold text-[#071F59] mb-2 leading-snug">
                      {track.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3">{track.summary}</p>
                  </div>
                  <div className="text-xs font-bold text-[#1E40AF] pt-2 border-t border-slate-200/70">
                    Processing: {track.processingTime} →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
};

export default WorkAbroadLanding;
