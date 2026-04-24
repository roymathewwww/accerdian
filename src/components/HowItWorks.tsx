"use client";

import { steps } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function HowItWorks() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="how-it-works" className="py-20 md:py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="paper-panel rounded-2xl p-6 md:p-8 mb-10 border-glaucous/30">
          <p className="text-[11px] uppercase tracking-[0.22em] text-glaucous mb-2">Workflow</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.7rem] text-charcoal leading-[1.05]">
            How it works
          </h2>
          <p className="mt-2 text-charcoal/70 max-w-lg text-base">
            Four steps from first conversation to measurable outcomes.
          </p>
        </div>

        <div className="relative">
          <div className="hidden xl:block absolute left-[8%] right-[8%] top-1/2 h-px bg-gradient-to-r from-glaucous/30 via-glaucous/15 to-glaucous/30" />

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`relative rounded-2xl p-6 sm:p-7 transition-all duration-700 border border-glaucous/28 bg-[linear-gradient(180deg,#f6f9ff,#eef4ff)] ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-glaucous/55" />
              <div className="h-1 w-full rounded-full bg-gradient-to-r from-glaucous/70 to-glaucous/10 mb-4" />

              <span className="text-[2.35rem] font-serif text-glaucous/25 leading-none block mb-3">
                {step.step}
              </span>
              <h3 className="text-[1.6rem] font-semibold text-charcoal mb-2.5 leading-tight">
                {step.title}
              </h3>
              <p className="text-base text-charcoal/75 leading-relaxed">
                {step.description}
              </p>

              {index < steps.length - 1 && (
                <span className="hidden xl:block absolute -right-3 top-1/2 -translate-y-1/2 text-glaucous/45 text-2xl">→</span>
              )}
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
