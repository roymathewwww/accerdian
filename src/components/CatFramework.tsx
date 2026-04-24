"use client";

import { useInView } from "@/lib/useInView";

const pillars = [
  {
    title: "Concept",
    description: "Build strong fundamentals and confidence with guided subject understanding.",
  },
  {
    title: "Application",
    description: "Translate theory into practical, real-world execution through projects.",
  },
  {
    title: "Tools",
    description: "Master frameworks and workflows used by high-performing teams.",
  },
];

export default function CatFramework() {
  const { ref, isInView } = useInView({ threshold: 0.12 });

  return (
    <section className="py-16 md:py-20 bg-[linear-gradient(180deg,#eef4ff,#f2f7ff)]" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-9">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            The <span className="text-glaucous">CAT Framework</span>
          </h2>
          <p className="mt-3 text-lg text-charcoal/80">
            Our Proven Approach to <span className="text-glaucous">Learning Excellence</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className={`relative rounded-full border-[6px] border-glaucous/85 h-[235px] px-8 flex items-center justify-center text-center bg-alabaster/80 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="absolute h-6 w-6 rounded-full bg-glaucous right-6 top-8" />
              <div>
                <h3 className="text-4xl font-semibold text-charcoal">{pillar.title}</h3>
                <p className="mt-2 text-base text-charcoal/80 max-w-[260px]">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
