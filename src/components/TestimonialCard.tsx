/**
 * TestimonialCard Component — Individual testimonial display
 * AI-assisted: Card layout and avatar pattern scaffolded with AI.
 * Manually refined: Quote mark styling, hover states, and avatar design.
 */

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  feedback: string;
  avatar: string;
  index: number;
}

export default function TestimonialCard({
  name,
  role,
  company,
  feedback,
  avatar,
  index,
}: TestimonialCardProps) {
  return (
    <div
      className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-7 sm:p-8 border border-charcoal/[0.05] hover:border-glaucous/15 transition-all duration-500 hover:shadow-xl hover:shadow-glaucous/[0.05] flex flex-col"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* Quote mark */}
      <div className="text-5xl leading-none text-glaucous/15 font-serif mb-4 select-none">
        &ldquo;
      </div>

      {/* Feedback */}
      <p className="text-sm sm:text-base leading-relaxed text-charcoal/65 flex-1 italic">
        {feedback}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3.5 mt-6 pt-6 border-t border-charcoal/[0.06]">
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full bg-glaucous/10 flex items-center justify-center text-sm font-bold text-glaucous shrink-0 group-hover:bg-glaucous/15 transition-colors duration-300">
          {avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-charcoal">{name}</p>
          <p className="text-xs text-charcoal/40 mt-0.5">
            {role}, {company}
          </p>
        </div>
      </div>

      {/* Star rating */}
      <div className="absolute top-7 right-7 flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-3 h-3 text-amber-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
