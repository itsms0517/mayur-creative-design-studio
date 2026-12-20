import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Instagram, Menu, X } from "lucide-react";
import type { PortfolioBoard, SiteProfile } from "@/types/boards";

interface DeckNavProps {
  boards: PortfolioBoard[];
  profile: SiteProfile;
}

interface NavItem {
  id: string;
  label: string;
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.23 8.22 13.28 9.22 12.82 9.95V8.5H9.45C9.5 9.48 9.45 19.5 9.45 19.5H12.82V13.36C12.82 13.02 12.85 12.69 12.95 12.45C13.22 11.78 13.84 11.09 14.88 11.09C16.24 11.09 17.06 12.12 17.06 13.64V19.5H20.44V13.02Z" />
    </svg>
  );
}

function BehanceIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.6 11.2C10.5 10.7 11 9.8 11 8.8C11 6.8 9.5 6 7.3 6H2V18H7.6C10.1 18 11.7 16.8 11.7 14.4C11.7 12.8 10.9 11.6 9.6 11.2ZM4.7 8.1H7C8 8.1 8.5 8.5 8.5 9.3C8.5 10.1 7.9 10.5 7 10.5H4.7V8.1ZM7.3 15.9H4.7V12.4H7.4C8.5 12.4 9.1 12.9 9.1 14.1C9.1 15.3 8.4 15.9 7.3 15.9ZM15.5 7.2H20.3V8.7H15.5V7.2ZM18 9.5C15.1 9.5 13.3 11.4 13.3 14.1C13.3 16.9 15.1 18.6 18 18.6C20.2 18.6 21.8 17.5 22.4 15.6H20C19.7 16.3 19 16.7 18.1 16.7C16.7 16.7 15.9 15.9 15.8 14.6H22.5C22.7 11.6 20.9 9.5 18 9.5ZM15.8 13C16 11.9 16.8 11.2 17.9 11.2C19.1 11.2 19.8 11.9 19.9 13H15.8Z" />
    </svg>
  );
}

export function DeckNav({ boards, profile }: DeckNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lockRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Dynamic nav links: core sections + every unique board category (including Others)
  const navLinks = useMemo<NavItem[]>(() => {
    const seenTitles = new Set<string>();
    const categoryLinks: NavItem[] = [];

    for (const board of boards) {
      const normalized = board.title.trim().toLowerCase();
      if (!normalized || seenTitles.has(normalized)) continue;
      seenTitles.add(normalized);
      categoryLinks.push({
        id: board.id,
        label: board.title === "Album/Music Arts" ? "Music Art" : board.title,
      });
    }

    return [
      { id: "home", label: "Home" },
      { id: "about", label: "About me" },
      { id: "why-me", label: "Why me" },
      ...categoryLinks,
      { id: "contact", label: "Contact" },
    ];
  }, [boards]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current && Date.now() < lockRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -52% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [navLinks]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    lockRef.current = Date.now() + 800;

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const instagramHref = `https://instagram.com/${profile.instagram.replace(/^@/, "")}`;
  const behanceHref = `https://${profile.behance.replace(/^https?:\/\//, "")}`;
  const linkedinHref = profile.linkedin
    ? profile.linkedin.startsWith("http")
      ? profile.linkedin
      : `https://${profile.linkedin}`
    : "https://linkedin.com";

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.nav
        aria-label="Primary orbital navigation"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={() => setHoveredId(null)}
        className={`relative w-full overflow-hidden transition-all duration-300 ${
          scrolled ? "orbital-bar-scrolled h-[62px]" : "orbital-bar-idle h-[70px]"
        }`}
      >
        {/* Intersecting sweeping celestial orbital arcs */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbArcPrimary" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="22%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.52)" />
              <stop offset="76%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <linearGradient id="orbArcSecondary" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="52%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="80%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <radialGradient id="orbHorizonGlow" cx="50%" cy="118%" r="42%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.11)" />
              <stop offset="65%" stopColor="rgba(255,255,255,0.025)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>

          {/* Subtle planetary horizon dome glow */}
          <rect x="0" y="0" width="1440" height="96" fill="url(#orbHorizonGlow)" />

          {/* Sweeping main upper orbital curve */}
          <path
            d="M -60 92 Q 660 -36 1500 94"
            stroke="url(#orbArcPrimary)"
            strokeWidth="1.15"
          />

          {/* Secondary intersecting lower orbital curve */}
          <path
            d="M 220 112 Q 680 18 1240 112"
            stroke="url(#orbArcSecondary)"
            strokeWidth="0.9"
          />

          {/* Soft animated starlight pulse along main curve */}
          {!prefersReducedMotion && (
            <motion.path
              d="M -60 92 Q 660 -36 1500 94"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.2"
              strokeDasharray="110 1550"
              animate={{ strokeDashoffset: [1660, 0] }}
              transition={{
                repeat: Infinity,
                duration: 11,
                ease: "linear",
              }}
              opacity={0.45}
            />
          )}
        </svg>

        {/* Main horizontal layout */}
        <div className="relative z-10 flex h-full w-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Left: Brand wordmark + crisp vertical divider */}
          <div className="flex items-center gap-5 shrink-0">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="font-display text-xs sm:text-[13.5px] font-medium tracking-[0.26em] uppercase text-white/95 hover:text-white transition-colors whitespace-nowrap"
            >
              {profile.brandTag}
            </a>
            <span
              className="hidden sm:inline-block h-7 w-px bg-gradient-to-b from-transparent via-white/45 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Center: Orbital navigation links with circular active ring + twin star nodes */}
          <div className="hidden xl:flex items-center justify-center gap-2 2xl:gap-4 flex-1 min-w-0">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              const isHovered = hoveredId === link.id && !isActive;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  onMouseEnter={() => setHoveredId(link.id)}
                  onFocus={() => setHoveredId(link.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-current={isActive ? "page" : undefined}
                  className="group relative flex h-[46px] min-w-[46px] items-center justify-center rounded-full px-3 text-[12px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none"
                >
                  {/* Circular orbital active state with twin glowing equatorial dots */}
                  {isActive && (
                    <motion.span
                      layoutId="orbitalActiveRing"
                      aria-hidden="true"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 340,
                              damping: 30,
                              mass: 0.85,
                            }
                      }
                      className="orbital-active-ring pointer-events-none absolute inset-0 rounded-full"
                    >
                      {/* Left starlight node */}
                      <motion.span
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 2.8,
                          ease: "easeInOut",
                        }}
                        className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[4px] w-[4px] rounded-full bg-white shadow-[0_0_8px_1.5px_rgba(255,255,255,0.9)]"
                      />
                      {/* Right starlight node */}
                      <motion.span
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 2.8,
                          ease: "easeInOut",
                          delay: 0.35,
                        }}
                        className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 h-[4px] w-[4px] rounded-full bg-white shadow-[0_0_8px_1.5px_rgba(255,255,255,0.9)]"
                      />
                    </motion.span>
                  )}

                  {/* Subtle circular hover aura on inactive links */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        layoutId="orbitalHoverHalo"
                        aria-hidden="true"
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.86 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="pointer-events-none absolute inset-0.5 rounded-full border border-white/20 bg-white/[0.045]"
                      />
                    )}
                  </AnimatePresence>

                  {/* Link label */}
                  <span
                    className={`relative z-10 transition-all duration-200 ${
                      isActive
                        ? "text-white font-semibold drop-shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                        : "text-white/65 group-hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Right: Crisp monochrome social icons + subtle Admin icon + mobile trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-4 text-white/85">
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-all duration-200 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
              >
                <Instagram className="h-[17px] w-[17px]" />
              </a>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-all duration-200 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
              >
                <LinkedInIcon className="h-[17px] w-[17px]" />
              </a>
              <a
                href={behanceHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="transition-all duration-200 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
              >
                <BehanceIcon className="h-[18px] w-[18px]" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-white transition-all hover:border-white/50 hover:bg-white/[0.08]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline scroll-progress orbital beam hugging bottom edge */}
        <motion.span
          aria-hidden="true"
          style={{
            scaleX: prefersReducedMotion ? 0 : smoothProgress,
            transformOrigin: "0% 50%",
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-white/10 via-white/75 to-white"
        />
      </motion.nav>

      {/* Tablet & Mobile slide-down Orbital Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden w-full border-b border-white/15 bg-[#070709]/95 backdrop-blur-2xl px-5 sm:px-8 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.92)]"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-all flex items-center justify-center ${
                      isActive
                        ? "orbital-active-ring text-white font-semibold"
                        : "border border-white/12 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {isActive && (
                      <>
                        <span className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                        <span className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                      </>
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-4 text-white/80">
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-white"
                >
                  <Instagram className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-white"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={behanceHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="hover:text-white"
                >
                  <BehanceIcon className="h-[19px] w-[19px]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
