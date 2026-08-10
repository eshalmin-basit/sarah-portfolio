"use client";

import { useId } from "react";
import type { AppId } from "@/lib/apps";

/**
 * Windows-style app icons.
 *
 * The previous tiles were rounded squircles with a white line icon inside —
 * that's the iOS/Android home-screen idiom, and it made a desktop OS look like
 * a phone. Windows icons are *objects*: a folder, a briefcase, an envelope,
 * each with its own silhouette and no uniform container.
 *
 * Shared language, so nine hand-drawn icons still read as one family:
 *   · 96×96 grid, object centred with ~8px breathing room
 *   · one diagonal gradient per object, light from the top-left
 *   · a white top highlight at ~22% for the "glass" edge
 *   · flat shapes, no strokes — they stay legible down to 20px in the taskbar
 */

type GlyphProps = { size?: number; className?: string };

const HIGHLIGHT = "rgba(255,255,255,0.28)";

function useGradient(from: string, to: string) {
  const id = useId().replace(/:/g, "");
  const def = (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={from} />
      <stop offset="100%" stopColor={to} />
    </linearGradient>
  );
  return [id, def] as const;
}

function Svg({ size, className, children }: GlyphProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* ── About: an ID badge ─────────────────────────────────────── */
function AboutGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#7cb8ff", "#4a7fe0");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <rect x="16" y="10" width="64" height="76" rx="9" fill={`url(#${g})`} />
      <rect x="16" y="10" width="64" height="10" rx="9" fill={HIGHLIGHT} />
      <rect x="38" y="6" width="20" height="9" rx="4.5" fill="#e8f0ff" />
      <circle cx="48" cy="43" r="13" fill="#ffffff" />
      <path d="M28 76c0-11.5 9-19 20-19s20 7.5 20 19v3H28v-3Z" fill="#ffffff" opacity="0.94" />
    </Svg>
  );
}

/* ── Projects: a folder, matching the in-app folder icons ───── */
function ProjectsGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#ffd97a", "#e8a020");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <path
        d="M8 24a8 8 0 0 1 8-8h22a8 8 0 0 1 5.2 1.9l6.4 5.5A8 8 0 0 0 55 25h25a8 8 0 0 1 8 8v39a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V24Z"
        fill={`url(#${g})`}
      />
      <rect x="26" y="26" width="44" height="30" rx="4" fill="#ffffff" opacity="0.92" />
      <path d="M8 42a8 8 0 0 1 8-8h64a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V42Z" fill={`url(#${g})`} />
      <path d="M16 34h64a8 8 0 0 1 7.4 5H8.6A8 8 0 0 1 16 34Z" fill={HIGHLIGHT} />
    </Svg>
  );
}

/* ── Experience: a briefcase ────────────────────────────────── */
function ExperienceGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#ffb457", "#e2701a");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <path
        d="M36 20a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v6h-7v-5.5a1.5 1.5 0 0 0-1.5-1.5h-7A1.5 1.5 0 0 0 43 20.5V26h-7v-6Z"
        fill="#8a4a12"
      />
      <rect x="8" y="26" width="80" height="56" rx="9" fill={`url(#${g})`} />
      <rect x="8" y="26" width="80" height="9" rx="9" fill={HIGHLIGHT} />
      <rect x="8" y="48" width="80" height="9" fill="#00000022" />
      <rect x="40" y="45" width="16" height="15" rx="3.5" fill="#ffffff" opacity="0.95" />
    </Svg>
  );
}

/* ── Impact: a bar chart on a card ──────────────────────────── */
function ImpactGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#ff9ecf", "#b45cf0");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <rect x="10" y="12" width="76" height="72" rx="10" fill={`url(#${g})`} />
      <rect x="10" y="12" width="76" height="10" rx="10" fill={HIGHLIGHT} />
      <rect x="24" y="52" width="12" height="20" rx="3" fill="#ffffff" opacity="0.95" />
      <rect x="42" y="38" width="12" height="34" rx="3" fill="#ffffff" opacity="0.95" />
      <rect x="60" y="28" width="12" height="44" rx="3" fill="#ffffff" opacity="0.95" />
    </Svg>
  );
}

/* ── Skills: a toolbox ──────────────────────────────────────── */
function SkillsGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#7ce0f5", "#3d8fd8");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <path
        d="M34 22a8 8 0 0 1 8-8h12a8 8 0 0 1 8 8v6h-8v-4a2 2 0 0 0-2-2H44a2 2 0 0 0-2 2v4h-8v-6Z"
        fill="#1f5f8c"
      />
      <rect x="8" y="28" width="80" height="54" rx="9" fill={`url(#${g})`} />
      <rect x="8" y="28" width="80" height="9" rx="9" fill={HIGHLIGHT} />
      <rect x="8" y="46" width="80" height="12" fill="#ffffff" opacity="0.9" />
      <rect x="40" y="42" width="16" height="20" rx="3.5" fill="#1f5f8c" />
    </Svg>
  );
}

/* ── Gallery: a stack of photos ─────────────────────────────── */
function GalleryGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#d9a6ff", "#a855f7");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <rect x="18" y="10" width="62" height="46" rx="7" fill="#ffffff" opacity="0.42" />
      <rect x="12" y="24" width="72" height="58" rx="9" fill={`url(#${g})`} />
      <rect x="12" y="24" width="72" height="9" rx="9" fill={HIGHLIGHT} />
      <circle cx="34" cy="44" r="6.5" fill="#fff2b0" />
      <path d="M12 72l18-18 13 13 11-11 30 26v-8a9 9 0 0 1-9 9H21a9 9 0 0 1-9-9v-2Z" fill="#ffffff" opacity="0.9" />
    </Svg>
  );
}

/* ── Certificates: a sealed award document ──────────────────── */
function CertificatesGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#ffe07a", "#f0921f");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <rect x="14" y="8" width="68" height="64" rx="8" fill="#ffffff" />
      <rect x="14" y="8" width="68" height="8" rx="8" fill="#f1f5f9" />
      <rect x="26" y="24" width="44" height="4.5" rx="2.25" fill="#cbd5e1" />
      <rect x="26" y="34" width="34" height="4.5" rx="2.25" fill="#cbd5e1" />
      <circle cx="48" cy="60" r="15" fill={`url(#${g})`} />
      <path d="M40 72l-6 18 14-7 14 7-6-18-8 4-8-4Z" fill="#e2600f" />
      <circle cx="48" cy="60" r="8" fill="#ffffff" opacity="0.55" />
    </Svg>
  );
}

/* ── Resume: a document with a folded corner ────────────────── */
function ResumeGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#ffffff", "#dbe2ea");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <path d="M20 14a8 8 0 0 1 8-8h27l21 21v51a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8V14Z" fill={`url(#${g})`} />
      <path d="M55 6l21 21H60a5 5 0 0 1-5-5V6Z" fill="#9aa8b8" />
      <rect x="31" y="38" width="34" height="5" rx="2.5" fill="#94a3b8" />
      <rect x="31" y="50" width="34" height="5" rx="2.5" fill="#94a3b8" />
      <rect x="31" y="62" width="22" height="5" rx="2.5" fill="#94a3b8" />
    </Svg>
  );
}

/* ── Contact: an envelope ───────────────────────────────────── */
function ContactGlyph({ size = 56, className }: GlyphProps) {
  const [g, def] = useGradient("#6ff0dc", "#2b9fd8");
  return (
    <Svg size={size} className={className}>
      <defs>{def}</defs>
      <rect x="8" y="20" width="80" height="56" rx="9" fill={`url(#${g})`} />
      <rect x="8" y="20" width="80" height="9" rx="9" fill={HIGHLIGHT} />
      <path d="M8 30l36 26a8 8 0 0 0 8 0l36-26v6L52 62a8 8 0 0 1-8 0L8 36v-6Z" fill="#ffffff" opacity="0.95" />
    </Svg>
  );
}

const GLYPHS: Record<AppId, React.ComponentType<GlyphProps>> = {
  about: AboutGlyph,
  projects: ProjectsGlyph,
  experience: ExperienceGlyph,
  impact: ImpactGlyph,
  skills: SkillsGlyph,
  gallery: GalleryGlyph,
  certificates: CertificatesGlyph,
  resume: ResumeGlyph,
  contact: ContactGlyph,
};

export function AppGlyph({ id, size = 56, className }: { id: AppId } & GlyphProps) {
  const Glyph = GLYPHS[id];
  return <Glyph size={size} className={className} />;
}
