"use client";

import Image from "next/image";
import { useInView } from "@/lib/useInView";

const audiences = [
  {
    title: "Tech Professionals",
    description: "Enhance expertise, embrace emerging tech, and lead innovation with confidence.",
  },
  {
    title: "Non-Tech Professionals",
    description: "Build digital fluency and collaborate effectively in modern tech-enabled teams.",
  },
  {
    title: "Emerging Professionals",
    description: "Accelerate career growth with market-ready skills and guided mentorship.",
  },
  {
    title: "Senior Professionals",
    description: "Sharpen strategic decision-making and leadership capabilities at scale.",
  },
];

export default function AudienceSegments() {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section className="py-16 md:py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className={`rounded-2xl bg-glaucous text-alabaster p-7 md:p-9 transition-all duration-700 ${isInView ? "opacity-100" : "opacity-0"}`}>
          <div className="grid lg:grid-cols-[1.1fr_1.7fr] gap-7 items-center">
            <div>
              <p className="text-xl text-alabaster/95">Who Should Join?</p>
              <h3 className="mt-2 font-serif text-5xl leading-[1.05]">Strategic Skill Enhancement</h3>
              <div className="mt-4 max-w-[280px] rounded-xl overflow-hidden border border-white/25">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200"
                  alt="Professionals learning together"
                  width={1200}
                  height={900}
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {audiences.map((item, index) => (
                <article
                  key={item.title}
                  className={`rounded-xl border border-white/25 bg-white/10 p-4 transition-all duration-700 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <h4 className="text-3xl font-semibold">{item.title}</h4>
                  <p className="mt-2 text-base text-alabaster/90">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
