export default function Testimonial() {
  return (
    <section className="py-32 bg-[#0c0f0f]">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <span
          className="material-symbols-outlined text-[48px] text-[#ff6b00]/20 mb-8"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          format_quote
        </span>
        <p className="font-headline-lg text-headline-lg text-on-surface mb-12 italic leading-relaxed">
          "Mark3D's commitment to industrial precision changed our approach to prototyping. We're
          now printing final production tools that outperform our traditionally machined counterparts."
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-px bg-[#5a4136]/30"></div>
          <div className="text-left">
            <p className="font-label-mono text-label-mono text-on-surface uppercase tracking-wider font-semibold">
              DR. MARCUS VANCE
            </p>
            <p className="text-sm font-label-mono text-on-surface-variant uppercase tracking-wider">
              CHIEF ENGINEER, AEROSPACE DYNAMICS
            </p>
          </div>
          <div className="w-12 h-px bg-[#5a4136]/30"></div>
        </div>
      </div>
    </section>
  );
}
