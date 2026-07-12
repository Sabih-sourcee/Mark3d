import React, { useState, useEffect } from "react";
import { useInView } from "../hooks/useInView";
import { useCountUp } from "../hooks/useCountUp";
import { proofStats } from "../data";

interface ProofStatCardProps {
  key?: string;
  target: number;
  suffix: string;
  label: string;
  delay: number;
}

function ProofStatCard({ target, suffix, label, delay }: ProofStatCardProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (isInView && !shouldAnimate) {
      const timer = setTimeout(() => {
        setShouldAnimate(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isInView, shouldAnimate, delay]);

  const count = useCountUp(target, 2000, shouldAnimate);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 transform ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <span className="font-numerical-accent text-numerical-accent text-[#ff6b00] block mb-2">
        {count}
        {suffix}
      </span>
      <span className="font-label-mono text-label-mono text-on-surface-variant block tracking-widest">
        {label}
      </span>
    </div>
  );
}

export default function ProofBand() {
  return (
    <section className="py-24 bg-[#0a0a0a] border-y border-[#5a4136]/20 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {proofStats.map((stat, index) => (
            <ProofStatCard
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 150} // 150ms stagger
            />
          ))}
        </div>
      </div>
    </section>
  );
}
