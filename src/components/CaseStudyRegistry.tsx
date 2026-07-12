import { caseStudies } from "../data";

export default function CaseStudyRegistry() {
  return (
    <section className="py-24 bg-[#0c0f0f]" id="registry">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            CASE STUDY REGISTRY
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#5a4136]/20 border border-[#5a4136]/20">
          {caseStudies.map((study) => (
            <div
              key={study.episode}
              className="bg-[#0a0a0a] p-10 hover:bg-[#1e2020] transition-colors duration-300 group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="font-label-mono text-label-mono text-[#ffb693]">
                  [{study.episode}]
                </span>
                <span className="font-label-mono text-label-mono text-on-surface-variant opacity-70">
                  {study.date}
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4 group-hover:text-[#ffb693] transition-colors duration-300">
                {study.title}
              </h3>
              <p className="text-on-surface-variant font-body-md mb-8">
                {study.description}
              </p>
              <button
                aria-label={`Download report for ${study.title}`}
                className="flex items-center gap-2 font-label-mono text-label-mono text-on-surface group-hover:translate-x-2 transition-transform focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] cursor-pointer"
              >
                DOWNLOAD REPORT
                <span className="material-symbols-outlined text-[18px]">download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
