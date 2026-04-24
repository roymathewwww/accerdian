"use client";

const partners = [
  { name: "Reliance", id: "reliance" },
  { name: "HCL", id: "hcl" },
  { name: "IBM", id: "ibm" },
  { name: "CRIF", id: "crif" },
  { name: "ADP", id: "adp" },
  { name: "Bayer", id: "bayer" },
];

export default function Partners() {
  // Duplicate the list for seamless infinite scroll
  const doubled = [...partners, ...partners];

  return (
    <section className="py-20 md:py-28 border-t border-charcoal/[0.06]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 mb-12">
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
          Our Proven Partnerships
        </h2>
        <p className="mt-3 text-charcoal/50 max-w-md">
          Successful collaborations with the industry&apos;s best.
        </p>
      </div>

      {/* Infinite marquee — pure CSS, no JS library needed */}
      <div className="relative overflow-hidden">
        {/* Edge fades */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-alabaster to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-alabaster to-transparent z-10 pointer-events-none" />

        <div
          className="flex items-center gap-20 w-max"
          style={{ animation: "marquee 25s linear infinite" }}
        >
          {doubled.map((p, i) => (
            <div
              key={`${p.id}-${i}`}
              className="flex-shrink-0 text-3xl sm:text-4xl font-serif text-charcoal/15 hover:text-charcoal/40 transition-colors duration-300 select-none cursor-default tracking-tight"
            >
              {p.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
