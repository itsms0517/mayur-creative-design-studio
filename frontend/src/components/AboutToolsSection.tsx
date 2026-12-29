import { ArrowDownRight } from "lucide-react";

const TOOLS = [
  { name: "CorelDRAW", short: "Cd", pct: 86 },
  { name: "Photoshop", short: "Ps", pct: 92 },
  { name: "Adobe Illustrator", short: "Ai", pct: 94 },
  { name: "CapCut", short: "Cc", pct: 80 },
  { name: "Figma", short: "Fg", pct: 88 },
  { name: "Canva", short: "Cv", pct: 95 },
  { name: "Adobe Express", short: "Ae", pct: 80 },
  { name: "Filmora", short: "Fm", pct: 90 },
];

export function AboutToolsSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-6 sm:px-10 overflow-hidden scroll-mt-16"
    >
      <div className="mx-auto max-w-deck">
        {/* About Me */}
        <div className="flex items-center gap-4 sm:gap-5">
          <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-tight text-ink">
            About Me
          </h2>
          <ArrowDownRight
            className="h-8 w-8 sm:h-11 sm:w-11 text-arrow mt-2 shrink-0"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </div>

        <div className="mt-8 sm:mt-10 max-w-2xl space-y-6 text-base sm:text-lg leading-relaxed text-ink-soft">
          <p>
            A creative brand designer specializing in strategic visual solutions
            that help businesses stand out, build trust, and connect with their
            target audience.
          </p>
          <p>
            I create high-quality brand identities, social media content,
            marketing materials, flyers, and landing pages that blend creativity
            with strategy. Every design is crafted with precision and purpose to
            elevate your brand and support your business goals.
          </p>
        </div>

        {/* Design Tools */}
        <div className="mt-20 sm:mt-24 flex items-center gap-4 sm:gap-5">
          <h3 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-ink">
            Design Tools
          </h3>
          <ArrowDownRight
            className="h-7 w-7 sm:h-9 sm:w-9 text-arrow mt-1.5 shrink-0"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-3xl">
          {TOOLS.map((tool) => {
            const radius = 38;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (tool.pct / 100) * circumference;

            return (
              <div key={tool.name} className="flex flex-col items-center gap-3">
                <div className="relative h-20 w-20 sm:h-24 sm:w-24 flex items-center justify-center">
                  <svg
                    viewBox="0 0 92 92"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="46"
                      cy="46"
                      r={radius}
                      fill="#0B0B0D"
                      stroke="#7D181B"
                      strokeWidth="5"
                    />
                    <circle
                      cx="46"
                      cy="46"
                      r={radius}
                      fill="none"
                      stroke="#D99A26"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                    />
                  </svg>
                  <span className="absolute font-display text-lg sm:text-2xl font-bold text-white tracking-tight">
                    {tool.short}
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-ink-soft text-center">
                  {tool.name}
                </span>
              </div>
            );
          })}
        </div>

        <p className="mt-12 max-w-2xl text-sm sm:text-base text-ink-soft leading-relaxed">
          Also explore AI tools and integrate them across design direction,
          concept development, and creative exploration.
        </p>
      </div>

      <div className="corner-arc" aria-hidden="true" />
    </section>
  );
}
