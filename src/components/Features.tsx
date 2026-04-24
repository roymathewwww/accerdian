"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";
import type { Feature } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  analytics: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  target: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  award: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
  ),
  users: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  server: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
    </svg>
  ),
  shield: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
};

export default function Features() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { ref, isInView } = useInView({ threshold: 0.1 });

  useEffect(() => {
    async function fetchFeatures() {
      try {
        const res = await fetch("/api/features");
        const json = await res.json();
        if (json.success) setFeatures(json.data);
      } catch (error) {
        console.error("Failed to fetch features:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFeatures();
  }, []);

  return (
    <section id="features" className="py-20 md:py-24 relative overflow-hidden" ref={ref}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(47,107,255,0.08),transparent)]" />
      <div className="pointer-events-none absolute left-8 top-28 h-16 w-24 rounded-xl border border-glaucous/30 bg-[linear-gradient(140deg,rgba(47,107,255,0.2),rgba(111,149,255,0.08))]" />
      <div className="pointer-events-none absolute right-10 top-44 h-20 w-28 rounded-2xl border border-white/25 bg-[linear-gradient(140deg,rgba(255,255,255,0.22),rgba(47,107,255,0.08))]" />
      <div className="pointer-events-none absolute right-24 bottom-20 h-14 w-20 rounded-lg border border-glaucous/25 bg-[linear-gradient(140deg,rgba(47,107,255,0.16),rgba(31,84,230,0.08))]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="paper-panel rounded-2xl px-6 py-6 md:px-8 md:py-7 mb-10 border-glaucous/30">
          <div className="grid lg:grid-cols-2 gap-5 items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-glaucous mb-2">Core Advantages</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.7rem] text-charcoal leading-[1.05]">
                What makes this
                <br />
                platform different
              </h2>
            </div>
            <div className="lg:pl-8 lg:border-l lg:border-glaucous/25">
              <p className="text-charcoal/75 max-w-sm leading-relaxed">
                The tools and structure your organization needs to run effective training at scale.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-glaucous/12 border border-glaucous/25 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-charcoal/80">Role-aligned</span>
                <span className="rounded-full bg-glaucous/12 border border-glaucous/25 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-charcoal/80">Mentor-led</span>
                <span className="rounded-full bg-glaucous/12 border border-glaucous/25 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-charcoal/80">Outcome-focused</span>
              </div>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal/[0.06]">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-alabaster p-8 animate-pulse">
                <div className="w-8 h-8 bg-charcoal/[0.06] mb-6" />
                <div className="w-2/3 h-4 bg-charcoal/[0.06] mb-3" />
                <div className="w-full h-3 bg-charcoal/[0.04]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`relative rounded-2xl p-6 sm:p-7 group border transition-all duration-300 hover:-translate-y-1 ${
                  index % 2 === 0
                    ? "bg-[linear-gradient(160deg,#f6f9ff,#edf3ff)] border-glaucous/30"
                    : "bg-[linear-gradient(160deg,#fffdf8,#f7f3ec)] border-charcoal/12"
                } ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-glaucous/65" />
                <span className="absolute right-7 top-4 h-1.5 w-1.5 rounded-full bg-glaucous/35" />

                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-glaucous mb-5 border border-glaucous/30 bg-white/70 shadow-[0_6px_14px_rgba(47,107,255,0.18)] group-hover:bg-glaucous group-hover:text-alabaster transition-all duration-200">
                  {iconMap[feature.icon] || <span className="text-sm">{feature.icon}</span>}
                </div>
                <h3 className="text-[1.6rem] font-semibold text-charcoal mb-2 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-base text-charcoal/75 leading-relaxed">
                  {feature.description}
                </p>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-glaucous/35 to-transparent" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
