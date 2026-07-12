import { motion } from "motion/react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Elegant mechanical easeOutExpo curve
      },
    },
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img
          alt="High-precision industrial 3D printing nozzle in action"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1qlgImF91kdyonmHuZohTV4HQ41Y_22cmsYqHzfVvJOXeHBkJXjS1ctEC6VP0JsjJNwfkK-uuE6DWN7_k7TJkXdbknHV5U__lGm45TxP1bXEbrz2f9ZJp_x5OqvTMXImNmdJrgBAMBBDMtmWQJuLqraco_os0Adw6v2m2OjmGNBeXY6L6NgiDWATlJO3HL8VTBpCBeNNFIDNHUUpdveX7S8SVjNAcGI26kJ9V0X0s1LJ1sC2TcV49"
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 max-w-[1280px] mx-auto px-5 md:px-16 text-center md:text-left w-full"
      >
        <motion.span
          variants={itemVariants}
          className="inline-block font-label-mono text-label-mono text-[#ffb693] mb-4 tracking-[0.2em]"
        >
          ( INDUSTRIAL 3D PRINTING )
        </motion.span>
        <motion.h1
          variants={itemVariants}
          className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-[#e2e2e2] mb-8 max-w-4xl leading-tight"
        >
          ENGINEERED SOLUTIONS.
          <br />
          PRINTED ON-SITE.
        </motion.h1>
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center gap-6 md:gap-8"
        >
          <a
            href="#contact"
            className="w-full md:w-auto bg-[#ff6b00] text-[#351000] font-label-mono text-label-mono px-10 py-4 flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
          >
            GET A QUOTE
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
          <a
            className="group flex items-center gap-2 text-on-surface font-label-mono text-label-mono hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#printers"
          >
            VIEW PRODUCTS
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
              trending_flat
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* Bounce Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <span className="material-symbols-outlined text-[#ffb693] opacity-50">expand_more</span>
      </div>
    </section>
  );
}
