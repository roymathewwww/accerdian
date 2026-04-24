"use client";

import Image from "next/image";
import { useInView } from "@/lib/useInView";

const partnerTestimonials = [
  {
    id: 1,
    logo: "/partners/adp.svg",
    logoAlt: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    id: 2,
    logo: "/partners/bayer.svg",
    logoAlt: "Bayer",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
];

export default function Testimonials() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="testimonials" className="py-18 md:py-22 border-t border-glaucous/20 relative overflow-hidden" ref={ref}>
      <div className="pointer-events-none absolute left-10 top-24 h-16 w-24 rounded-xl border border-glaucous/28 bg-[linear-gradient(140deg,rgba(47,107,255,0.18),rgba(111,149,255,0.08))]" />
      <div className="pointer-events-none absolute right-12 top-20 h-20 w-28 rounded-2xl border border-white/25 bg-[linear-gradient(140deg,rgba(255,255,255,0.2),rgba(47,107,255,0.08))]" />
      <div className="pointer-events-none absolute right-28 bottom-12 h-14 w-20 rounded-lg border border-glaucous/25 bg-[linear-gradient(140deg,rgba(47,107,255,0.15),rgba(31,84,230,0.08))]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
            Testimonials from <span className="text-[#2F6BFF]">Our Partners</span>
          </h2>
          <p className="mt-3 text-lg text-charcoal/85">
            What <span className="text-[#2F6BFF]">Our Clients</span> Are Saying
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {partnerTestimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className={`rounded-2xl border border-charcoal/15 bg-alabaster p-6 sm:p-8 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Image
                src={testimonial.logo}
                alt={testimonial.logoAlt}
                width={110}
                height={56}
                className="h-9 w-auto object-contain"
              />
              <blockquote className="mt-6 text-lg sm:text-xl text-charcoal/85 leading-[1.55]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#2F6BFF]" />
          <span className="h-3 w-3 rounded-full bg-charcoal/20" />
        </div>
      </div>
    </section>
  );
}
