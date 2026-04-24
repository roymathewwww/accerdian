"use client";

import { useInView } from "@/lib/useInView";

interface EdgePoint {
  id: number;
  title: string;
  description: string;
  position: "top" | "bottom";
  icon: React.ReactNode;
}

const edgePoints: EdgePoint[] = [
  {
    id: 1,
    title: "Tailored Solutions",
    description: "Programs customized to your organization goals and challenges.",
    position: "top",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6m-5 3h4m-5-6a6 6 0 10-4-5.66c0 2.22 1.22 4.15 3 5.18V15a1 1 0 001 1h6a1 1 0 001-1v-.48A5.98 5.98 0 0018 9a6 6 0 00-9 5.34" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Expert Guidance",
    description: "Learn from industry leaders with real-world success.",
    position: "bottom",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10M7 12h5m-5 5h10" />
        <circle cx="16.5" cy="12" r="4.5" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Innovative Framework",
    description: "Proprietary methods for impactful, application-driven results.",
    position: "top",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v4m0 8v4m8-8h-4M8 12H4" />
        <circle cx="12" cy="12" r="5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5l-7 7M8.5 8.5l7 7" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Advanced Technology",
    description: "State-of-the-art LMS for seamless learning experiences.",
    position: "bottom",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10l2.1 2.1m0-14.2L17 7m-10 10L4.9 19.1" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Diverse Offerings",
    description: "Courses across industries, skill levels, and emerging fields.",
    position: "top",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7h-7m7 0v7M7 7h4m-4 0v4m10 6h-4m4 0v-4" />
      </svg>
    ),
  },
  {
    id: 6,
    title: "Proven Impact",
    description: "Trusted by leading organizations for measurable ROI.",
    position: "bottom",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2" />
      </svg>
    ),
  },
  {
    id: 7,
    title: "Flexible Delivery",
    description: "Online and offline options tailored to your needs.",
    position: "top",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9-4 9 4-9 4-9-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10l9 4 9-4V7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11v10" />
      </svg>
    ),
  },
];

export default function AccredianEdge() {
  const { ref, isInView } = useInView({ threshold: 0.12 });

  return (
    <section className="py-18 md:py-22" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            The <span className="text-glaucous">Accredian Edge</span>
          </h2>
          <p className="mt-3 text-lg text-charcoal/75">
            Key Aspects of <span className="text-glaucous">Our Strategic Training</span>
          </p>
        </div>

        <div className="hidden lg:block overflow-x-auto pb-2">
          <div className="min-w-[1080px]">
            <div className="relative grid grid-cols-7 gap-3 items-start">
              <div className="pointer-events-none absolute left-[8.5%] right-[8.5%] top-[50%] flex justify-between text-charcoal/20 text-5xl font-light">
                {Array.from({ length: 6 }).map((_, index) => (
                  <span key={index}>›</span>
                ))}
              </div>

              {edgePoints.map((point, index) => (
                <div
                  key={point.id}
                  className={`relative flex flex-col items-center transition-all duration-700 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  } ${point.position === "top" ? "pt-0" : "pt-28"}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {point.position === "top" && (
                    <>
                      <div className="min-h-24 text-left w-full px-2">
                        <h3 className="text-[1.55rem] font-semibold text-charcoal leading-tight">{point.title}</h3>
                        <p className="mt-1.5 text-[0.95rem] text-charcoal/80 leading-snug">{point.description}</p>
                      </div>
                      <div className="h-14 w-px bg-glaucous relative">
                        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-glaucous" />
                      </div>
                    </>
                  )}

                  <div className="relative z-10 h-24 w-24 rounded-full border-2 border-glaucous bg-alabaster shadow-[0_8px_22px_rgba(27,36,48,0.2)] grid place-items-center">
                    <div className="h-[4.5rem] w-[4.5rem] rounded-full bg-glaucous text-alabaster grid place-items-center border border-white/30">
                      {point.icon}
                    </div>
                  </div>

                  {point.position === "bottom" && (
                    <>
                      <div className="h-14 w-px bg-glaucous relative">
                        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-glaucous" />
                      </div>
                      <div className="min-h-24 text-left w-full px-2">
                        <h3 className="text-[1.55rem] font-semibold text-charcoal leading-tight">{point.title}</h3>
                        <p className="mt-1.5 text-[0.95rem] text-charcoal/80 leading-snug">{point.description}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden grid sm:grid-cols-2 gap-5">
          {edgePoints.map((point, index) => (
            <div
              key={point.id}
              className={`paper-panel rounded-3xl p-6 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="h-14 w-14 rounded-full bg-glaucous text-alabaster grid place-items-center mb-4">
                {point.icon}
              </div>
              <h3 className="text-xl font-semibold text-charcoal">{point.title}</h3>
              <p className="mt-2 text-charcoal/75 leading-snug">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
