import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Briefcase, ChevronDown } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { useConsultancy } from "../hooks/useConsultancy";

const Faqs = () => {
  const { faqs } = useConsultancy();
  const [tab, setTab] = useState("study");
  const [openIndex, setOpenIndex] = useState(0);

  const items = tab === "study" ? faqs.study : faqs.work;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...faqs.study, ...faqs.work].map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Frequently Asked Questions (Study vs Work)"
        description="Strictly separated Study Abroad and Work Abroad FAQs covering university tuition installments, CAS/LOA rules, employer sponsorship, and work visa regulations."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "FAQs", path: "/faqs" },
        ]}
        jsonLd={faqSchema}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Compliance &amp; Policy Clarity
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Split Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-white/75">
            Dedicated Study Abroad and Work Abroad tabs ensure university tuition rules are never
            conflated with foreign employment sponsorship regulations.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl -mt-6">
        {/* Top-Level Segmented Tabs */}
        <div className="bg-white rounded-2xl p-2 shadow-editorial border border-slate-200 grid grid-cols-2 gap-2 mb-8">
          <button
            type="button"
            onClick={() => {
              setTab("study");
              setOpenIndex(0);
            }}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors ${
              tab === "study" ? "bg-[#0D7A6F] text-white shadow" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Study Abroad Questions</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("work");
              setOpenIndex(0);
            }}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors ${
              tab === "work" ? "bg-[#1E40AF] text-white shadow" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Work Abroad Questions</span>
          </button>
        </div>

        {/* Cross-fade + CSS grid-template-rows Accordion */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="font-bold text-sm sm:text-base text-[#071F59]">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C9922A] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div className="bbc-accordion-body" data-open={isOpen ? "true" : "false"}>
                    <div className="bbc-accordion-inner">
                      <div className="px-6 pb-5 pt-2 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Faqs;
