import { ArrowDownRight } from "lucide-react";

const REASONS = [
  {
    title: "Experience",
    body: "1.4+ Years of Graphic Design Experience delivering creative solutions across branding, print, digital, and marketing design.",
  },
  {
    title: "Strategic Design Thinking",
    body: "I don't just create beautiful designs — I create designs that solve problems and achieve business goals.",
  },
  {
    title: "Attention to Detail",
    body: "Every project is crafted with precision, ensuring consistency, quality, and professionalism.",
  },
];

export function WhyMeSection() {
  return (
    <section
      id="why-me"
      className="relative py-24 sm:py-32 px-6 sm:px-10 overflow-hidden scroll-mt-16"
    >
      <div className="mx-auto max-w-deck">
        <div className="flex items-center gap-4 sm:gap-5">
          <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-tight text-ink">
            Why Me
          </h2>
          <ArrowDownRight
            className="h-8 w-8 sm:h-11 sm:w-11 text-arrow mt-2 shrink-0"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </div>

        <div className="mt-12 sm:mt-16 space-y-12 max-w-2xl">
          {REASONS.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-amber-warm">
                {item.title}
              </h3>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="corner-arc" aria-hidden="true" />
    </section>
  );
}
