/**
 * SocialProof Component — Stats and trust indicators
 * AI-assisted: Component layout and stat rendering scaffolded with AI.
 * Manually refined: Divider styling, responsive behavior, and animation staggering.
 */

"use client";

import { stats } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function SocialProof() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section className="relative py-16 md:py-20" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-glaucous/30" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center relative transition-all duration-700 ease-out paper-panel rounded-2xl px-4 py-6 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <p className="text-4xl md:text-5xl font-serif font-semibold text-charcoal tracking-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold text-charcoal/55 tracking-[0.16em] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 pt-12 border-t border-glaucous/20 transition-all duration-700 delay-500 ${
            isInView ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-center text-xs font-medium text-charcoal/45 uppercase tracking-[0.2em] mb-8">
            Trusted by leading organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {[
              "TechCorp",
              "InnovateX",
              "CloudScale",
              "DataFlow",
              "NexGen",
            ].map((name) => (
              <div
                key={name}
                className="text-lg font-semibold text-glaucous/45 tracking-wider hover:text-charcoal/70 transition-colors duration-300 select-none"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
