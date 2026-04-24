"use client";

import { useState } from "react";
import { useInView } from "@/lib/useInView";

export default function CTASection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="cta" className="py-20 md:py-24" ref={ref}>
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <div className="rounded-[2rem] px-6 py-10 sm:px-8 sm:py-12 bg-glaucous text-alabaster border border-glaucous-dark shadow-[0_18px_45px_rgba(27,36,48,0.18)]">
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-5xl text-alabaster leading-tight transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Ready to scale your team&apos;s capability?
        </h2>
        <p
          className={`mt-4 text-base text-alabaster/85 max-w-xl mx-auto transition-all duration-700 delay-100 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Join industry leaders who trust Accredian for their enterprise training needs. 
          Talk to an expert today.
        </p>

        <div
          className={`mt-8 transition-all duration-700 delay-200 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
              className="flex-1 bg-alabaster text-charcoal border border-alabaster-dark rounded-full px-5 py-3.5 placeholder:text-charcoal/45 focus:outline-none focus:border-charcoal/50 transition-all text-sm"
              disabled={status === "loading" || status === "success"}
            />
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="bg-charcoal text-alabaster rounded-full px-7 py-3.5 text-sm font-medium hover:bg-charcoal/90 transition-colors disabled:opacity-50 whitespace-nowrap min-w-[140px]"
            >
              {status === "loading" ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                  Sending
                </span>
              ) : status === "success" ? (
                "Request Sent"
              ) : (
                "Get in touch"
              )}
            </button>
          </form>
          
          {status === "success" && (
            <p className="mt-4 text-sm text-alabaster/95">Thank you. An expert will be in touch shortly.</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-alabaster">Something went wrong. Please try again.</p>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
