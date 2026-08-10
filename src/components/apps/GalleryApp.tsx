"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AppShell, Chip, ImagePlaceholder, T } from "@/components/ui/primitives";
import { gallery } from "@/lib/content";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";

export function GalleryApp() {
  const [index, setIndex] = useState<number | null>(null);
  const { d } = useLocale();
  const t = useT();

  const step = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => (i === null ? null : (i + dir + gallery.length) % gallery.length)),
    [],
  );

  /* Arrow-key navigation while the lightbox is open. */
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const active = index === null ? null : gallery[index];

  return (
    <>
      <AppShell>
        <div className="columns-2 gap-3 @xl:columns-3 [&>*]:mb-3">
          {gallery.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -3 }}
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-[var(--r-card)] border border-[var(--glass-border)] text-start"
            >
              {item.src ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={item.src} alt={t(item.caption)} className="w-full object-cover" />
              ) : (
                <ImagePlaceholder
                  hue={item.hue}
                  ratio={i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}
                />
              )}

              {/* Caption slides up on hover */}
              <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-transparent p-3 transition-transform duration-250 group-hover:translate-y-0">
                <p className="text-[11.5px] leading-snug text-white">
                  <T v={item.caption} />
                </p>
              </div>

              <span className="absolute start-2.5 top-2.5">
                <Chip hue={item.hue}>
                  <T v={item.tag} />
                </Chip>
              </span>
            </motion.button>
          ))}
        </div>
      </AppShell>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIndex(null)}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/72 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong glass-edge relative w-full max-w-lg overflow-hidden rounded-[var(--r-window)]"
              style={{ boxShadow: "var(--glass-shadow)" }}
            >
              {active.src ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={active.src} alt={t(active.caption)} className="w-full object-contain" />
              ) : (
                <ImagePlaceholder hue={active.hue} ratio="aspect-[4/3]" className="!rounded-none" />
              )}

              <div className="flex items-start gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <Chip hue={active.hue}>
                    <T v={active.tag} />
                  </Chip>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--os-text-dim)]">
                    <T v={active.caption} />
                  </p>
                </div>
                <span className="shrink-0 pt-1 text-[11px] tabular-nums text-[var(--os-text-faint)]">
                  {(index ?? 0) + 1} / {gallery.length}
                </span>
              </div>

              {/* Controls */}
              <button
                type="button"
                onClick={() => setIndex(null)}
                aria-label={d.common.close}
                className="glass-strong absolute end-3 top-3 grid h-8 w-8 place-items-center rounded-full transition-transform hover:scale-105"
              >
                <X size={15} />
              </button>
              <NavButton side="start" onClick={() => step(-1)} />
              <NavButton side="end" onClick={() => step(1)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavButton({ side, onClick }: { side: "start" | "end"; onClick: () => void }) {
  const Icon = side === "start" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`glass-strong absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full transition-transform hover:scale-105 ${
        side === "start" ? "start-3" : "end-3"
      }`}
    >
      <Icon size={17} className="rtl:-scale-x-100" />
    </button>
  );
}
