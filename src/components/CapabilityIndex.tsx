import { motion } from "motion/react";
import { capabilities } from "../data";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1], // precise ease-out curve
    },
  }),
};

export default function CapabilityIndex() {
  return (
    <section className="py-24 bg-[#0a0a0a]" id="capabilities">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="flex justify-between items-end mb-16 border-b border-[#5a4136]/30 pb-8">
          <h2 className="font-headline-lg text-headline-lg text-on-surface animate-fade">
            CAPABILITY INDEX
          </h2>
          <span className="font-label-mono text-label-mono text-on-surface-variant opacity-50">
            INDEX_001
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.number}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={cardVariants}
              className="p-8 border border-[#5a4136]/20 hover:border-[#ff6b00]/50 transition-all duration-400 group bg-[#121414]"
            >
              <span className="font-numerical-accent text-headline-md text-[#ffb693] mb-4 block">
                {cap.number}
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                {cap.title}
              </h3>
              <p className="text-on-surface-variant font-body-md">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
