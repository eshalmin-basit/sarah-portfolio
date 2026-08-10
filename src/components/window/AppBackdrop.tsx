"use client";

import type { AppId } from "@/lib/apps";

/**
 * Each app gets its own backdrop — a colour field plus a pattern that suits the
 * subject. Without this every window inherits the same wallpaper through the
 * glass and they all read as the same purple rectangle.
 *
 * Alphas stay low enough that body text keeps its contrast.
 */

interface Scheme {
  /** Two-stop colour field. */
  wash: string;
  /** Repeating pattern layered on top. */
  pattern?: string;
  patternOpacity?: number;
  patternSize?: string;
}

const SCHEMES: Record<AppId, Scheme> = {
  /* Portrait-ish and calm: soft dual glow, fine dot grid. */
  about: {
    wash:
      "radial-gradient(ellipse 80% 60% at 12% 0%, rgba(96,165,250,0.34), transparent 62%), radial-gradient(ellipse 70% 55% at 92% 8%, rgba(167,139,250,0.30), transparent 60%)",
    pattern: "radial-gradient(circle, rgba(255,255,255,0.5) 0.9px, transparent 1px)",
    patternOpacity: 0.09,
    patternSize: "22px 22px",
  },
  /* Blueprint grid — it's the engineering folder. */
  projects: {
    wash:
      "radial-gradient(ellipse 85% 60% at 10% 0%, rgba(52,211,153,0.30), transparent 62%), radial-gradient(ellipse 75% 55% at 95% 10%, rgba(34,211,238,0.28), transparent 60%)",
    pattern:
      "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
    patternOpacity: 0.07,
    patternSize: "38px 38px",
  },
  /* Warm diagonal ribbons — movement, organisations, events. */
  experience: {
    wash:
      "radial-gradient(ellipse 85% 60% at 8% 0%, rgba(251,191,36,0.30), transparent 60%), radial-gradient(ellipse 80% 60% at 95% 12%, rgba(249,115,22,0.26), transparent 62%)",
    pattern:
      "repeating-linear-gradient(135deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 14px)",
    patternOpacity: 0.08,
  },
  /* Concentric rings — a radar sweep for the dashboard. */
  impact: {
    wash:
      "radial-gradient(ellipse 80% 60% at 15% 0%, rgba(244,114,182,0.30), transparent 60%), radial-gradient(ellipse 75% 60% at 90% 15%, rgba(167,139,250,0.30), transparent 62%)",
    pattern:
      "repeating-radial-gradient(circle at 80% 0%, transparent 0 26px, rgba(255,255,255,0.42) 26px 27px)",
    patternOpacity: 0.08,
  },
  /* Vertical bars, echoing the proficiency meters. */
  skills: {
    wash:
      "radial-gradient(ellipse 85% 60% at 10% 0%, rgba(56,189,248,0.32), transparent 62%), radial-gradient(ellipse 70% 55% at 92% 10%, rgba(129,140,248,0.30), transparent 60%)",
    pattern: "repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 1px, transparent 1px 18px)",
    patternOpacity: 0.07,
  },
  /* Contact-sheet checkerboard for the photo grid. */
  gallery: {
    wash:
      "radial-gradient(ellipse 80% 60% at 12% 0%, rgba(192,132,252,0.32), transparent 60%), radial-gradient(ellipse 78% 58% at 92% 12%, rgba(240,171,252,0.28), transparent 62%)",
    pattern:
      "linear-gradient(45deg, rgba(255,255,255,0.4) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.4) 75%)",
    patternOpacity: 0.05,
    patternSize: "28px 28px",
  },
  /* Sunburst rays — award ceremony energy. */
  certificates: {
    wash:
      "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(252,211,77,0.32), transparent 62%), radial-gradient(ellipse 80% 60% at 90% 20%, rgba(251,146,60,0.26), transparent 60%)",
    pattern:
      "repeating-conic-gradient(from 0deg at 50% -10%, rgba(255,255,255,0.5) 0deg 1.2deg, transparent 1.2deg 9deg)",
    patternOpacity: 0.07,
  },
  /* Ruled paper — it's a document. */
  resume: {
    wash:
      "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(148,163,184,0.30), transparent 65%), radial-gradient(ellipse 70% 50% at 92% 10%, rgba(203,213,225,0.22), transparent 60%)",
    pattern: "repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 26px)",
    patternOpacity: 0.07,
  },
  /* Signal waves for the comms centre. */
  contact: {
    wash:
      "radial-gradient(ellipse 82% 60% at 10% 0%, rgba(45,212,191,0.32), transparent 62%), radial-gradient(ellipse 75% 55% at 92% 12%, rgba(56,189,248,0.28), transparent 60%)",
    pattern:
      "repeating-radial-gradient(circle at 0% 100%, transparent 0 30px, rgba(255,255,255,0.45) 30px 31px)",
    patternOpacity: 0.08,
  },
};

export function AppBackdrop({ appId }: { appId: AppId }) {
  const s = SCHEMES[appId];

  return (
    /* Sticky + zero-height so the backdrop is pinned to the scroll viewport
       rather than scrolling away with the content above it. */
    <div className="pointer-events-none sticky top-0 z-0 h-0" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-[130vh] overflow-hidden">
        <div className="absolute inset-0" style={{ background: s.wash }} />
        {s.pattern && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: s.pattern,
              backgroundSize: s.patternSize,
              opacity: s.patternOpacity ?? 0.07,
              maskImage:
                "radial-gradient(ellipse 100% 80% at 50% 0%, #000 20%, transparent 90%)",
            }}
          />
        )}
      </div>
    </div>
  );
}
