"use client";

import { useInView } from "@/lib/useInView";

const steps = [
  {
    id: 1,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and identify high-impact development priorities.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 18V9m5 9V6m5 12v-4m5 4V4" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap aligned to business goals and role expectations.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v10H4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 20l4-4 4 4" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Flexible Program Delivery",
    description: "Deliver adaptable cohorts and learning formats to maximize completion rates.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 10l5 2.5-5 2.5V10z" />
      </svg>
    ),
  },
];

export default function ResultsSteps() {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section className="py-16 md:py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-9">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
            How We <span className="text-glaucous">Deliver Results</span> That Matter?
          </h2>
          <p className="mt-3 text-lg text-charcoal/80">
            A Structured Three-Step Approach to <span className="text-glaucous">Skill Development</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <article
              key={step.id}
              className={`relative rounded-2xl border border-glaucous/30 bg-[linear-gradient(180deg,#edf4ff,#e8f1ff)] p-6 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <span className="absolute left-3 top-3 h-7 w-7 rounded-full border border-glaucous/45 text-charcoal text-sm font-semibold grid place-items-center bg-white/75">
                {step.id}
              </span>
              <div className="mx-auto mt-3 h-20 w-20 rounded-full bg-glaucous text-alabaster grid place-items-center shadow-[0_8px_20px_rgba(47,107,255,0.32)]">
                {step.icon}
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-charcoal text-center">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-charcoal/80 text-center">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
