import { motion, useReducedMotion } from "framer-motion";
import type { SiteProfile } from "@/types/boards";

interface HeroFolderProps {
  profile: SiteProfile;
}

export function HeroFolder({ profile }: HeroFolderProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroSrc = profile.heroImageUrl || "/images/hero-folder-hand.png";

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Transparent enhanced folder + hand floating directly over the live CSS dark grid */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[780px] mx-auto px-0 pt-20 sm:pt-24 pb-16 sm:pb-10 flex items-center justify-center"
      >
        <div
          className="relative w-full"
          style={{
            // Gentle right-edge fade only on wide viewports so the forearm dissolves softly into shadow
            WebkitMaskImage:
              "linear-gradient(to left, transparent 0%, black 7%, black 100%)",
            maskImage:
              "linear-gradient(to left, transparent 0%, black 7%, black 100%)",
          }}
        >
          <img
            src={heroSrc}
            alt={`${profile.name} — ${profile.roles} Portfolio`}
            className="block w-full h-auto select-none drop-shadow-[0_36px_65px_rgba(0,0,0,0.85)]"
            draggable={false}
          />
        </div>
      </motion.div>

      {/* Bottom caption bar (Mayur Sawant branding only — Admin hidden from public view) */}
      <div className="absolute z-20 inset-x-0 bottom-5 px-6 sm:px-10 flex items-center justify-between text-[11px] sm:text-xs tracking-[0.12em] uppercase w-full">
        <span className="text-ink-soft">
          <strong className="text-white font-semibold">{profile.brandTag}</strong>
          <span className="mx-2 text-ink-dim">|</span>
          <span className="text-ink-dim">{profile.name}</span>
        </span>
        <span className="text-ink-dim tabular-nums">{profile.year}</span>
      </div>
    </section>
  );
}
