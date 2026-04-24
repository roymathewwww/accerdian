"use client";

import Image from "next/image";
import { useInView } from "@/lib/useInView";

const segments = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, and Post Graduate pathways for structured progression.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400",
  },
  {
    title: "Industry Specific",
    description: "Built for IT, healthcare, retail, finance, education, and manufacturing domains.",
    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1400",
  },
  {
    title: "Topic Specific",
    description: "Machine learning, design, analytics, cybersecurity, cloud, and product thinking.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400",
  },
  {
    title: "Level Specific",
    description: "Curated tracks for senior leaders, mid-career professionals, and freshers.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1400",
  },
];

export default function CourseSegmentation() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-16 md:py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-9">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Tailored <span className="text-glaucous">Course Segmentation</span>
          </h2>
          <p className="mt-3 text-lg text-charcoal/80">
            Explore <span className="text-glaucous">Custom-fit Courses</span> designed to solve real professional goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {segments.map((segment, index) => (
            <article
              key={segment.title}
              className={`paper-panel rounded-xl overflow-hidden transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <Image
                src={segment.image}
                alt={segment.title}
                width={1400}
                height={900}
                className="h-36 w-full object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-3xl text-glaucous font-semibold">{segment.title}</h3>
                <p className="mt-2 text-base text-charcoal/80">{segment.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
