import { Link } from "react-router-dom";
import { Building2, ArrowRight, CheckCircle2, Globe2, DollarSign } from "lucide-react";
import PageMeta from "../../components/PageMeta";
import { StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";
import { useConsultancy } from "../../hooks/useConsultancy";

const InDemandSectors = () => {
  const { sectors } = useConsultancy();

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="In-Demand Overseas Recruitment Sectors"
        description="Explore verified international shortage recruitment sectors: Healthcare & Nursing, IT & Software Engineering, Construction & MEP Trades, Hospitality, and Logistics Driving."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Work Abroad", path: "/work-abroad" },
          { label: "In-Demand Sectors", path: "/work-abroad/sectors" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
            Shortage Occupation Spotlights
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            In-Demand Industry Sectors
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Targeted international recruitment blocks backed by verified employer labor shortages
            and priority work permit tracks.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <StaggerGrid className="space-y-6">
          {sectors.map((sec, idx) => (
            <StaggerItem key={sec.id}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card bbc-card-hover grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1E40AF] text-xs font-extrabold flex items-center justify-center">
                      0{idx + 1}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-[11px] font-bold">
                      {sec.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {sec.openingsCount} Active Quota Positions
                    </span>
                  </div>

                  <h2 className="text-2xl font-extrabold text-[#071F59] flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#1E40AF] shrink-0" />
                    <span>{sec.name}</span>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{sec.summary}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {sec.credentials.map((cred) => (
                      <span
                        key={cred}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-xs font-semibold text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0D7A6F]" />
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-[#F7F9FC] rounded-2xl p-5 border border-slate-200/80 space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-[#C9922A]" /> Typical Salary Scale
                    </span>
                    <p className="text-base font-extrabold text-[#071F59] mt-0.5">{sec.salaryRange}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1">
                      <Globe2 className="w-3.5 h-3.5 text-[#1E40AF]" /> Top Hiring Nations
                    </span>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      {sec.topNations.join(", ")}
                    </p>
                  </div>
                  <Link
                    to={`/work-abroad/jobs?sector=${encodeURIComponent(sec.name)}`}
                    className="w-full py-3 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>View {sec.shortName} Vacancies</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
};

export default InDemandSectors;
