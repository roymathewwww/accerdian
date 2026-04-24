"use client";

import Image from "next/image";

interface Logo {
  id: string;
  alt: string;
  src: string;
  widthClass?: string;
  width: number;
  height: number;
}

interface Logos3Props {
  title?: string;
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const Logos3 = ({
  title = "Our Proven Partnerships",
  heading = "Successful Collaborations With the Industry’s Best",
  logos = [
    {
      id: "logo-1",
      alt: "Reliance Industries",
      src: "/partners/reliance.svg",
      widthClass: "w-[120px] md:w-[138px]",
      width: 260,
      height: 110,
    },
    {
      id: "logo-2",
      alt: "HCL",
      src: "/partners/hcl.svg",
      widthClass: "w-[112px] md:w-[128px]",
      width: 260,
      height: 110,
    },
    {
      id: "logo-3",
      alt: "IBM",
      src: "/partners/ibm.svg",
      widthClass: "w-[108px] md:w-[120px]",
      width: 260,
      height: 110,
    },
    {
      id: "logo-4",
      alt: "CRIF",
      src: "/partners/crif.svg",
      widthClass: "w-[116px] md:w-[132px]",
      width: 260,
      height: 110,
    },
    {
      id: "logo-5",
      alt: "ADP",
      src: "/partners/adp.svg",
      widthClass: "w-[98px] md:w-[114px]",
      width: 260,
      height: 110,
    },
    {
      id: "logo-6",
      alt: "Bayer",
      src: "/partners/bayer.svg",
      widthClass: "w-[76px] md:w-[88px]",
      width: 160,
      height: 160,
    },
  ],
}: Logos3Props) => {
  const doubled = [...logos, ...logos];

  return (
    <section className="py-20 md:py-28 bg-alabaster relative overflow-hidden grain-overlay">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 flex flex-col items-center justify-center text-center max-w-7xl">
        <p className="text-xs font-semibold text-glaucous uppercase tracking-[0.22em] mb-4">
          {title}
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-charcoal tracking-tight leading-[1.1] max-w-3xl mx-auto">
          {heading}
        </h2>
      </div>
      <div className="pt-10 md:pt-16 lg:pt-20 pb-4">
        <div className="relative mx-auto flex items-center justify-center w-full max-w-[100vw] overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-alabaster to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-alabaster to-transparent z-10 pointer-events-none" />

          <div className="flex w-max min-w-full items-center gap-8 md:gap-12 lg:gap-14 py-2" style={{ animation: "marquee 26s linear infinite" }}>
            {doubled.map((logo, index) => (
              <div key={`${logo.id}-${index}`} className="shrink-0 flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className={`${logo.widthClass ?? "w-[140px]"} h-auto object-contain opacity-85 hover:opacity-100 transition-opacity duration-200`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Logos3 };
