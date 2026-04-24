/**
 * SectionWrapper Component — Reusable section container
 * AI-assisted: Component structure scaffolded with AI.
 * Manually refined: Spacing system, animation integration, and className merging.
 */

"use client";

import { useInView } from "@/lib/useInView";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  innerClassName?: string;
  animate?: boolean;
}

export default function SectionWrapper({
  children,
  id,
  className = "",
  innerClassName = "",
  animate = true,
}: SectionWrapperProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section
      id={id}
      ref={ref}
      className={`py-20 md:py-28 lg:py-32 ${className}`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 ${
          animate
            ? `transition-all duration-700 ease-out ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`
            : ""
        } ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
