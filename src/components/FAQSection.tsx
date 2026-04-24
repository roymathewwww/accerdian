"use client";

import { useState } from "react";
import { useInView } from "@/lib/useInView";

const faqs = [
  {
    question: "Why should I choose Accredian over other learning platforms?",
    answer:
      "Accredian combines mentor-led delivery, role-focused paths, and measurable outcomes, so your team gets practical impact instead of just course completion.",
  },
  {
    question: "Can programs be customized for my company goals?",
    answer:
      "Yes. Every program can be tailored by role, skill level, business priority, and timeline so the learning map aligns with your quarterly objectives.",
  },
  {
    question: "Do you support both online and blended formats?",
    answer:
      "Absolutely. We offer online live cohorts, hybrid formats, and on-site enablement based on team size, geography, and desired outcomes.",
  },
  {
    question: "How quickly can we launch for our teams?",
    answer:
      "Most teams launch within 2 to 4 weeks with onboarding, baseline assessments, and a tracked success plan.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-16 md:py-20" ref={ref}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Frequently Asked <span className="text-glaucous">Questions</span>
          </h2>
          <p className="mt-3 text-base text-charcoal/70">Everything you need to decide with confidence.</p>
        </div>

        <div className={`space-y-3 transition-all duration-700 ${isInView ? "opacity-100" : "opacity-0"}`}>
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div key={faq.question} className="paper-panel rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between"
                >
                  <span className="text-base font-semibold text-charcoal">{faq.question}</span>
                  <span className="text-glaucous text-xl">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className="px-5 pb-4 text-sm text-charcoal/75 leading-relaxed">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
