import { ArrowDownRight, Instagram, Mail, Phone } from "lucide-react";
import type { SiteProfile } from "@/types/boards";

interface ContactDeckSectionProps {
  profile: SiteProfile;
}

export function ContactDeckSection({ profile }: ContactDeckSectionProps) {
  const rows = [
    {
      label: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail className="h-4 w-4 text-black" />,
    },
    {
      label: profile.whatsapp,
      href: `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, "")}`,
      icon: <Phone className="h-4 w-4 text-black" />,
    },
    {
      label: profile.instagram,
      href: `https://instagram.com/${profile.instagram.replace(/^@/, "")}`,
      icon: <Instagram className="h-4 w-4 text-black" />,
    },
    {
      label: profile.behance,
      href: `https://${profile.behance.replace(/^https?:\/\//, "")}`,
      icon: (
        <span className="font-display text-xs font-extrabold text-black leading-none">
          Bē
        </span>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 px-6 sm:px-10 overflow-hidden scroll-mt-16"
    >
      <div className="mx-auto max-w-deck relative z-10">
        <h2 className="font-display text-5xl sm:text-7xl font-medium tracking-tight leading-[1.02] text-ink">
          Let&apos;s Build
          <br />
          Something.
        </h2>

        <div className="mt-8 max-w-xl space-y-4 text-base sm:text-lg leading-relaxed text-ink-soft">
          <p>
            Need a creative designer to bring your vision to life? I&apos;d love
            to hear from you. Whether it&apos;s branding, social media design,
            or print materials, I&apos;m ready to help create solutions that
            make an impact.
          </p>
          <p>
            Feel free to get in touch to discuss your project, request a quote,
            or simply say hello.
          </p>
        </div>

        <ArrowDownRight
          className="mt-8 h-9 w-9 text-ink-soft"
          strokeWidth={2.2}
          aria-hidden="true"
        />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-12 gap-10 items-end">
          {/* Contact rows */}
          <div className="sm:col-span-7 space-y-4">
            {rows.map((row) => (
              <a
                key={row.label}
                href={row.href}
                target={row.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  row.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="group flex items-center gap-4 text-base sm:text-lg text-ink hover:text-white transition-colors"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-white shrink-0 transition-transform group-hover:scale-105">
                  {row.icon}
                </span>
                <span className="underline-offset-4 group-hover:underline">
                  {row.label}
                </span>
              </a>
            ))}
          </div>

          {/* Right Portrait Box (uploadable in /admin) */}
          <div className="sm:col-span-5 flex sm:justify-end">
            <div className="relative w-44 sm:w-52 aspect-[4/5] border border-white/80 bg-[#141416] p-1 shadow-board">
              {profile.portraitUrl ? (
                <img
                  src={profile.portraitUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover grayscale"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#18181A] px-4 text-center">
                  <span className="font-display text-3xl font-bold text-white/80">
                    MS
                  </span>
                  <span className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ink-dim">
                    {profile.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean public footer bar */}
        <div className="mt-20 pt-6 border-t border-canvas-border flex flex-wrap items-center justify-between gap-3 text-xs text-ink-dim">
          <span>© {profile.year} {profile.name}</span>
          <span>{profile.roles}</span>
        </div>
      </div>

      {/* Subtle decorative sweeping white curve matching reference */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-56 opacity-45"
        viewBox="0 0 1200 260"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-20 210 C120 120 210 240 160 155 C120 90 250 100 320 210 C420 260 660 225 900 125 C1030 70 1120 55 1230 35"
          stroke="#E8E8E6"
          strokeWidth="1.5"
        />
      </svg>
    </section>
  );
}
