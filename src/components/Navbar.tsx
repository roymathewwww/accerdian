"use client";

import { useState, useEffect } from "react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-2"
          : "py-3.5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div
          className={`flex items-center justify-between rounded-full px-3.5 sm:px-4.5 py-2 border transition-all duration-300 ${
            isScrolled
              ? "bg-alabaster/95 border-glaucous/35 shadow-[0_12px_35px_rgba(27,36,48,0.16)] backdrop-blur-lg"
              : "bg-alabaster/80 border-glaucous/20 shadow-[0_6px_24px_rgba(27,36,48,0.1)] backdrop-blur-md"
          }`}
        >
        <a href="#" className="flex items-center gap-3 group" aria-label="Accredian Home">
          <div className="w-8.5 h-8.5 rounded-full flex items-center justify-center text-charcoal font-semibold text-xs bg-white/65 border border-glaucous/25 group-hover:bg-white transition-colors">
            A
          </div>
          <div className="flex flex-col">
            <span
              className="text-[1.45rem] tracking-tight text-charcoal leading-none font-serif"
            >
              Accredian
            </span>
            <span
              className="text-glaucous/95 text-[9px] leading-tight mt-0.5 uppercase tracking-[0.18em]"
            >
              credentials that matter
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1 rounded-full px-1.5 py-1.5 bg-white/45 border border-glaucous/20">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.13em] px-3 py-1.5 rounded-full text-charcoal/75 hover:text-charcoal hover:bg-white transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#cta"
          className="hidden md:inline-flex items-center px-5 py-2 text-xs font-semibold text-alabaster bg-charcoal rounded-full hover:bg-glaucous transition-colors duration-200"
        >
          Get Started
        </a>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-white/65 border border-glaucous/25"
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
        >
          <div className="flex flex-col gap-1.5 w-5">
            <span className={`h-px bg-charcoal transition-all duration-300 ${isMobileOpen ? "rotate-45 translate-y-[3.5px]" : ""}`} />
            <span className={`h-px bg-charcoal transition-all duration-300 ${isMobileOpen ? "opacity-0" : ""}`} />
            <span className={`h-px bg-charcoal transition-all duration-300 ${isMobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-0 bg-alabaster transition-all duration-300 ${
          isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ zIndex: -1 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_12%,rgba(47,107,255,0.24),transparent_32%),radial-gradient(circle_at_90%_5%,rgba(47,107,255,0.2),transparent_30%)]" />
        <div className="relative flex flex-col items-center justify-center h-full gap-6 px-8">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className={`text-2xl text-charcoal hover:text-glaucous transition-all duration-300 font-serif ${
                isMobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: isMobileOpen ? `${index * 60 + 100}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setIsMobileOpen(false)}
            className={`mt-4 px-8 py-3 text-base text-white bg-charcoal rounded-full transition-all duration-300 ${
              isMobileOpen ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: isMobileOpen ? `${navLinks.length * 60 + 100}ms` : "0ms" }}
          >
            Get Started
          </a>
        </div>
      </div>
      </div>
    </nav>
  );
}
