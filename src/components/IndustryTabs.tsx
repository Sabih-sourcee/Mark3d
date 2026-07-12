import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { industries } from "../data";

const fadeVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeInOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3, ease: "easeInOut" } },
};

export default function IndustryTabs() {
  const [activeSlug, setActiveSlug] = useState("aerospace");
  const slugs = Object.keys(industries);
  const activeData = industries[activeSlug];

  return (
    <section className="py-24 bg-[#0c0f0f]" id="industries">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">
            INDUSTRY APPLICATIONS
          </h2>
          <div className="relative">
            <div className="flex flex-wrap gap-2 md:gap-4 overflow-x-auto no-scrollbar pb-4 border-b border-[#5a4136]/20 tab-mask-fade">
              {slugs.map((slug) => (
                <button
                  key={slug}
                  className={`px-6 py-3 font-label-mono text-label-mono whitespace-nowrap transition-all focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] cursor-pointer ${
                    activeSlug === slug
                      ? "text-[#ffb693] border-b-2 border-[#ffb693]"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                  onClick={() => setActiveSlug(slug)}
                >
                  {slug.replace("-", " & ")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlug}
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="font-headline-lg text-headline-lg mb-6 text-on-surface">
                  {activeData.title}
                </h3>
                <p className="text-body-lg text-on-surface-variant mb-8">
                  {activeData.description}
                </p>
                <ul className="space-y-4">
                  {activeData.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 font-label-mono text-label-mono text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[#ffb693]">
                        check_circle
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative aspect-video bg-[#121414] overflow-hidden border border-[#5a4136]/20">
                <div
                  aria-label={activeData.imageAlt}
                  role="img"
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                  style={{ backgroundImage: `url('${activeData.image}')` }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
