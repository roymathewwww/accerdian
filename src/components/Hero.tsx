"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-[88vh] flex items-end pb-16 pt-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2850"
          alt="Team working together"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/62" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_15%,rgba(47,107,255,0.46),transparent_45%),radial-gradient(circle_at_86%_12%,rgba(238,231,220,0.16),transparent_33%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/34 to-charcoal/18" />
      </div>

      <div className="absolute -left-24 top-24 h-52 w-52 rounded-full border border-alabaster/25 bg-alabaster/10 blur-2xl animate-float-slow" />

      {/* Layered gradient cards to add depth without a single heavy patch */}
      <div className="pointer-events-none absolute right-10 bottom-16 h-28 w-32 rounded-2xl border border-glaucous-light/45 bg-[linear-gradient(140deg,rgba(47,107,255,0.35),rgba(111,149,255,0.16))] backdrop-blur-sm" />
      <div className="pointer-events-none absolute right-40 bottom-12 h-20 w-24 rounded-xl border border-white/25 bg-[linear-gradient(140deg,rgba(255,255,255,0.18),rgba(47,107,255,0.1))] backdrop-blur-sm" />
      <div className="pointer-events-none absolute right-8 top-28 h-16 w-20 rounded-xl border border-glaucous-light/35 bg-[linear-gradient(140deg,rgba(47,107,255,0.26),rgba(31,84,230,0.14))] backdrop-blur-sm" />
      <div className="pointer-events-none absolute left-8 bottom-28 h-16 w-24 rounded-xl border border-white/20 bg-[linear-gradient(140deg,rgba(255,255,255,0.15),rgba(47,107,255,0.08))] backdrop-blur-sm" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <h1
            className={`text-4xl sm:text-5xl lg:text-[4.45rem] text-white leading-[0.95] tracking-tight font-serif transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Enterprise learning,
            <br />
            engineered with precision.
          </h1>

          <p
            className={`mt-6 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl transition-all duration-700 delay-150 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Programs in Data Science, AI, and Product Management for teams that need stronger execution, not just more courses.
          </p>

          <div
            className={`mt-8 flex items-center gap-5 transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <a
              href="#cta"
              className="inline-flex items-center gap-3 px-6 py-3 text-xs font-medium text-charcoal bg-alabaster rounded-full hover:bg-white transition-colors duration-200"
            >
              Book a consultation
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
            <a
              href="#features"
              className="text-sm text-white/70 hover:text-white transition-colors duration-200 uppercase tracking-[0.16em]"
            >
              See how it works
            </a>
          </div>
        </div>

        <div
          className={`mt-14 pt-6 grid grid-cols-3 gap-3 max-w-xl transition-all duration-700 delay-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          {[
            { number: "500+", label: "Companies" },
            { number: "100K", label: "Professionals" },
            { number: "95%", label: "Completion" },
          ].map((stat) => (
            <div key={stat.label} className="paper-panel rounded-xl px-3 py-3 bg-white/10 border-white/20">
              <p className="text-xl sm:text-2xl font-serif text-white">{stat.number}</p>
              <p className="text-xs text-white/70 mt-1 uppercase tracking-[0.12em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
