"use client";

import { footerLinks } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-alabaster pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="inline-block group mb-6">
              <span className="text-2xl tracking-tight text-alabaster leading-none block font-serif">
                Accredian
              </span>
            </a>
            <p className="text-alabaster/60 text-sm max-w-sm leading-relaxed mb-8">
              Enterprise training programs designed for actual outcomes. We work with the world&apos;s most ambitious companies.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'YouTube'].map((social) => (
                <a key={social} href="#" className="text-xs uppercase tracking-[0.16em] text-alabaster/50 hover:text-alabaster transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="col-span-1">
              <h3 className="font-serif text-lg text-alabaster mb-6 capitalize">
                {title}
              </h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-alabaster/55 hover:text-alabaster transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-alabaster/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-alabaster/45">
            &copy; {currentYear} Accredian. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-alabaster/45 hover:text-alabaster transition-colors">Privacy</a>
            <a href="#" className="text-sm text-alabaster/45 hover:text-alabaster transition-colors">Terms</a>
            <a href="#" className="text-sm text-alabaster/45 hover:text-alabaster transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
