import { useState } from "react";
import { Play, FileBadge2, Award } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import StoryPreviewModal from "../components/StoryPreviewModal";
import { useConsultancy } from "../hooks/useConsultancy";

const SuccessStories = () => {
  const { stories } = useConsultancy();
  const [segment, setSegment] = useState("All Stories");
  const [modalState, setModalState] = useState({ story: null, mode: "visa" });

  const filtered =
    segment === "All Stories" ? stories : stories.filter((s) => s.segment === segment);

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Success Stories & Scan-Verified Visa Gallery"
        description="Browse real Bidesh Bari Consultancy student visa grants and work permit placements with PII-redacted official confirmation records."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Success Stories", path: "/success-stories" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Verified Track Record
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Success Stories &amp; Visa Gallery
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Inspect university offers, employer sponsorship visas, and PII-redacted grant letters
            from our recent Study &amp; Work Abroad cohorts.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Segment Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["All Stories", "Study Abroad Admissions", "Work Placements"].map((seg) => (
            <button
              key={seg}
              type="button"
              onClick={() => setSegment(seg)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                segment === seg
                  ? "bg-[#071F59] text-white shadow"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#071F59]"
              }`}
            >
              {seg}
            </button>
          ))}
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((story) => (
            <StaggerItem key={story.id}>
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-card bbc-card-hover h-full flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={story.avatar}
                        alt={story.clientName}
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#C9922A]/40"
                      />
                      <div>
                        <h2 className="font-extrabold text-[#071F59]">{story.clientName}</h2>
                        <p className="text-xs text-slate-500">
                          {story.flag} {story.country} • {story.approvalDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3 space-y-1">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        story.segment.includes("Study")
                          ? "bg-[#ECF8F6] text-[#0D7A6F]"
                          : "bg-[#EFF6FF] text-[#1E40AF]"
                      }`}
                    >
                      {story.visaType}
                    </span>
                    <p className="text-sm font-bold text-[#071F59] pt-1">
                      {story.institutionOrEmployer}
                    </p>
                    {story.scholarshipWon && (
                      <p className="text-xs font-bold text-[#C9922A] flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> {story.scholarshipWon}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setModalState({ story, mode: "visa" })}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071F59] hover:text-[#C9922A]"
                  >
                    <FileBadge2 className="w-4 h-4" />
                    Redacted Grant Letter
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalState({ story, mode: "video" })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F9FC] border border-slate-200 text-xs font-bold text-[#071F59]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {story.videoDuration}
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <StoryPreviewModal
        story={modalState.story}
        mode={modalState.mode}
        onClose={() => setModalState({ story: null, mode: "visa" })}
      />
    </div>
  );
};

export default SuccessStories;
