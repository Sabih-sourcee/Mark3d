import { useRef } from "react";
import { printers } from "../data";

export default function PrinterCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    
    const firstItem = carousel.querySelector(".snap-start") as HTMLElement | null;
    if (firstItem) {
      const width = firstItem.offsetWidth;
      const style = window.getComputedStyle(carousel);
      const gap = parseInt(style.columnGap) || 24;
      carousel.scrollBy({
        left: direction * (width + gap),
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-24 bg-[#0a0a0a]" id="printers">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 mb-12">
        <div className="flex justify-between items-end">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            PRINTER LINEUP
          </h2>
          <div className="flex gap-4">
            <button
              aria-label="Scroll printers left"
              className="p-2 border border-[#5a4136]/30 hover:border-[#ff6b00] transition-all focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] cursor-pointer"
              onClick={() => scrollCarousel(-1)}
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              aria-label="Scroll printers right"
              className="p-2 border border-[#5a4136]/30 hover:border-[#ff6b00] transition-all focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] cursor-pointer"
              onClick={() => scrollCarousel(1)}
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto snap-x-mandatory no-scrollbar px-5 md:px-16 max-w-[1280px] mx-auto scroll-smooth"
        id="printer-carousel"
      >
        {printers.map((printer) => (
          <div
            key={printer.name}
            className="min-w-[320px] md:min-w-[400px] snap-start group relative aspect-[3/4] bg-[#1e2020] overflow-hidden focus-within:ring-2 focus-within:ring-[#ff6b00] border border-[#5a4136]/10"
          >
            <div
              aria-label={printer.imageAlt}
              role="img"
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url('${printer.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                {printer.name}
              </h3>
              <p className="font-label-mono text-label-mono text-[#ffb693] mb-4">
                {printer.tagline}
              </p>
              <div className="translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 mobile-reveal">
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-white/20">
                  {printer.specs.map((spec) => (
                    <div key={spec.label}>
                      <span className="block text-xs opacity-70 font-label-mono text-[#e2e2e2]">
                        {spec.label}
                      </span>
                      <span className="text-sm font-label-mono text-on-surface font-semibold">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
