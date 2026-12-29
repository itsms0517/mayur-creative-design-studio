import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { BoardSlot, PortfolioBoard } from "@/types/boards";

interface ProjectBoardsSectionProps {
  boards: PortfolioBoard[];
  loading?: boolean;
}

function SlotTile({
  slot,
  onSelect,
}: {
  slot: BoardSlot;
  onSelect: (slot: BoardSlot) => void;
}) {
  const isLight = slot.theme === "light";

  return (
    <button
      type="button"
      onClick={() => onSelect(slot)}
      className={`group relative block overflow-hidden w-full h-full min-h-0 min-w-0 focus-visible:z-10 ${
        isLight ? "bg-[#F7F7F5] text-[#0D0D0E]" : "bg-[#0B0B0C] text-[#F2F2F0]"
      }`}
      aria-label={slot.caption || slot.alt || "Preview artwork"}
    >
      {slot.url ? (
        <img
          src={slot.url}
          alt={slot.alt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 select-none">
          <span
            className={`font-display text-lg sm:text-2xl font-extrabold tracking-tight ${
              isLight ? "text-[#141416]" : "text-[#F0F0EE]"
            }`}
          >
            {slot.label || "SLOT"}
          </span>
          <span
            className={`mt-1 text-[9px] uppercase tracking-[0.2em] ${
              isLight ? "text-black/35" : "text-white/25"
            }`}
          >
            1080 × 1350
          </span>
        </div>
      )}
    </button>
  );
}

export function ProjectBoardsSection({
  boards,
  loading = false,
}: ProjectBoardsSectionProps) {
  const [selectedSlot, setSelectedSlot] = useState<{
    boardTitle: string;
    slot: BoardSlot;
  } | null>(null);

  useEffect(() => {
    if (!selectedSlot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedSlot(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedSlot]);

  if (loading && boards.length === 0) {
    return (
      <section id="projects" className="py-10 sm:py-16 px-5 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-5xl space-y-16">
          {[0, 1].map((idx) => (
            <div key={idx} className="animate-pulse">
              <div className="h-10 w-56 rounded bg-white/10 mb-6" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[0, 1, 2].map((c) => (
                  <div
                    key={c}
                    className="aspect-[4/5] w-full rounded bg-white/[0.04] border border-white/10"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-10 sm:py-16 px-5 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-5xl space-y-20 sm:space-y-28">
        {boards.map((board) => {
          const isWhiteFrame = board.frameColor === "white";

          return (
            <div key={board.id} id={board.id} className="relative scroll-mt-24">
              {/* Board Title */}
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-ink mb-5 sm:mb-7">
                {board.title}
              </h2>

              {/* Uniform 1080x1350 (4:5) Framed Board Container — identical sizing across every board */}
              <div
                className={`shadow-board p-1.5 sm:p-2.5 ${
                  isWhiteFrame
                    ? "bg-white"
                    : "bg-[#050506] border border-white/80"
                }`}
              >
                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2 overflow-hidden ${
                    isWhiteFrame ? "bg-white" : "bg-[#050506]"
                  }`}
                >
                  {board.slots.map((slot) => (
                    <div
                      key={slot.id}
                      className="relative aspect-[4/5] w-full min-h-0 min-w-0 overflow-hidden"
                    >
                      <SlotTile
                        slot={slot}
                        onSelect={(s) =>
                          setSelectedSlot({ boardTitle: board.title, slot: s })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Left-bar caption below board */}
              <div className="mt-6 flex items-start gap-3">
                <span
                  className="mt-0.5 inline-block h-8 w-[3px] bg-white/85 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-ink-dim">
                    {board.metaLabel}
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-medium text-ink">
                    {board.metaValue}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Preview (4:5 portrait friendly) */}
      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setSelectedSlot(null)}
        >
          <div
            className="relative max-w-xl w-full bg-canvas-card border border-canvas-border rounded-lg p-3 sm:p-4 shadow-board"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSlot(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/80 p-2 text-white hover:bg-white hover:text-black transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[4/5] max-h-[78vh] w-full overflow-hidden bg-black flex items-center justify-center mx-auto">
              {selectedSlot.slot.url ? (
                <img
                  src={selectedSlot.slot.url}
                  alt={selectedSlot.slot.alt}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="text-center p-8">
                  <p className="font-display text-3xl font-bold text-white">
                    {selectedSlot.slot.label}
                  </p>
                  <p className="mt-2 text-sm text-ink-dim">
                    Artwork preview coming soon (1080 × 1350).
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-ink-soft px-1">
              <span>{selectedSlot.boardTitle}</span>
              <span>{selectedSlot.slot.caption || selectedSlot.slot.alt}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
