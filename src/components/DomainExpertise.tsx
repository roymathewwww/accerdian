"use client";

import { useInView } from "@/lib/useInView";

interface DomainItem {
  id: number;
  title: string;
  tag: string;
  icon: React.ReactNode;
}

const domainItems: DomainItem[] = [
  {
    id: 1,
    title: "Product & Innovation Hub",
    tag: "PRODUCT",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6m-5 3h4m-5-6a6 6 0 10-4-5.66c0 2.22 1.22 4.15 3 5.18V15a1 1 0 001 1h6a1 1 0 001-1v-.48A5.98 5.98 0 0018 9a6 6 0 00-9 5.34" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Gen-AI Mastery",
    tag: "AI",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 3.5A3.5 3.5 0 006 7v1M14.5 3.5A3.5 3.5 0 0118 7v1M9.5 20.5A3.5 3.5 0 016 17v-1M14.5 20.5A3.5 3.5 0 0018 17v-1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8M12 8v8" />
        <rect x="4" y="4" width="16" height="16" rx="8" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Leadership Elevation",
    tag: "LEADERSHIP",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="9" cy="7" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 20v-2a5 5 0 015-5h2a5 5 0 015 5v2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.5 5.5a2.5 2.5 0 010 5M20 20v-1.4a4 4 0 00-2-3.46" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Tech & Data Insights",
    tag: "DATA",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 17V11M12 17V7M18 17V4" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Operations Excellence",
    tag: "OPS",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1 1 0 00.2 1.1l.1.1a1.9 1.9 0 01-2.7 2.7l-.1-.1a1 1 0 00-1.1-.2 1 1 0 00-.6.9V20a2 2 0 01-4 0v-.1a1 1 0 00-.6-.9 1 1 0 00-1.1.2l-.1.1a1.9 1.9 0 01-2.7-2.7l.1-.1a1 1 0 00.2-1.1 1 1 0 00-.9-.6H4a2 2 0 010-4h.1a1 1 0 00.9-.6 1 1 0 00-.2-1.1l-.1-.1a1.9 1.9 0 012.7-2.7l.1.1a1 1 0 001.1.2h.1a1 1 0 00.6-.9V4a2 2 0 014 0v.1a1 1 0 00.6.9h.1a1 1 0 001.1-.2l.1-.1a1.9 1.9 0 012.7 2.7l-.1.1a1 1 0 00-.2 1.1v.1a1 1 0 00.9.6H20a2 2 0 010 4h-.1a1 1 0 00-.9.6z" />
      </svg>
    ),
  },
  {
    id: 6,
    title: "Digital Enterprise",
    tag: "DIGITAL",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
      </svg>
    ),
  },
  {
    id: 7,
    title: "Fintech Innovation Lab",
    tag: "FINTECH",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 12h.01M17 12h.01" />
      </svg>
    ),
  },
];

export default function DomainExpertise() {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section className="py-18 md:py-22" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Our <span className="text-glaucous">Domain Expertise</span>
          </h2>
          <p className="mt-3 text-lg text-charcoal/80">
            <span className="text-glaucous">Specialized Programs</span> Designed to Fuel Innovation
          </p>
        </div>

        <div className="mt-9 grid md:grid-cols-3 gap-4">
          {domainItems.map((item, index) => (
            <div
              key={item.id}
              className={`relative paper-panel rounded-2xl px-5 py-6 sm:px-6 sm:py-6 text-center transition-all duration-700 hover:-translate-y-1 ${
                item.id === 7 ? "md:col-start-2" : ""
              } ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"}`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <span className="absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-glaucous/55" />
              <span className="absolute top-3.5 right-6 h-1.5 w-1.5 rounded-full bg-glaucous/28" />

              <div className="mx-auto relative h-14 w-14 rounded-full border border-glaucous/30 bg-[linear-gradient(145deg,rgba(47,107,255,0.18),rgba(47,107,255,0.05))] grid place-items-center">
                <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-glaucous/75" />
                <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-glaucous/45" />
                <div className="h-10 w-10 rounded-lg bg-alabaster text-glaucous border border-glaucous/25 grid place-items-center shadow-[0_6px_14px_rgba(47,107,255,0.2)]">
                  {item.icon}
                </div>
              </div>

              <span className="mt-3 inline-flex rounded-full border border-glaucous/30 bg-glaucous/10 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-charcoal/75">
                {item.tag}
              </span>

              <h3 className="mt-3 text-xl sm:text-[1.4rem] leading-tight font-semibold text-charcoal">
                {item.title}
              </h3>

              <div className="mt-4 h-px w-full bg-gradient-to-r from-glaucous/40 via-glaucous/15 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
