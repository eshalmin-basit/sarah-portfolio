import type { Theme } from "@/lib/store/useOS";

/**
 * "photo" is an image the site owner ships at CUSTOM_WALLPAPER_SRC.
 * "upload" is an image the *visitor* picks; it lives only in memory for the
 * session and is deliberately never persisted.
 */
export type WallpaperId = "aurora" | "mesh" | "space" | "topo" | "dawn" | "photo" | "upload";

export interface WallpaperDef {
  id: WallpaperId;
  name: { en: string; ar: string };
  /** Miniature CSS background used for the picker swatch. */
  swatch: string;
  /** True for the user-supplied photo, which may not exist yet. */
  custom?: boolean;
}

/**
 * Drop a JPG/WebP here to enable the "Your photo" wallpaper. The picker probes
 * for it and stays disabled until the file exists, so nothing breaks meanwhile.
 */
export const CUSTOM_WALLPAPER_SRC = "/images/wallpaper.jpg";

export const WALLPAPERS: WallpaperDef[] = [
  /* Swatches are bold linear blends rather than scaled-down copies of the real
     wallpaper: at 56x38 the soft radial fields read as a flat dark rectangle. */
  {
    id: "aurora",
    name: { en: "Aurora", ar: "الشفق" },
    swatch: "linear-gradient(135deg, #6366f1 0%, #38bdf8 45%, #d946ef 100%)",
  },
  {
    id: "mesh",
    name: { en: "Mesh", ar: "تدرّج" },
    swatch: "linear-gradient(135deg, #fb7185 0%, #fbbf24 42%, #a78bfa 100%)",
  },
  {
    id: "space",
    name: { en: "Deep Space", ar: "الفضاء" },
    swatch: "linear-gradient(135deg, #0b1026 0%, #4c1d95 58%, #1e3a8a 100%)",
  },
  {
    id: "topo",
    name: { en: "Contour", ar: "تضاريس" },
    swatch: "linear-gradient(135deg, #042f2e 0%, #2dd4bf 58%, #0ea5e9 100%)",
  },
  {
    id: "dawn",
    name: { en: "Dawn", ar: "الفجر" },
    swatch: "linear-gradient(135deg, #fda4af 0%, #fcd34d 45%, #93c5fd 100%)",
  },
  {
    id: "photo",
    name: { en: "Your photo", ar: "صورتك" },
    swatch: "linear-gradient(140deg, #334155, #64748b)",
    custom: true,
  },
];

/**
 * Colour stops per wallpaper, per theme. Keeping them here rather than in CSS
 * means adding a wallpaper is a single object, not a spread of custom properties.
 */
type Palette = { base: string; stops: [string, string, string, string] };

export const PALETTES: Record<
  Exclude<WallpaperId, "photo" | "upload">,
  Record<Theme, Palette>
> = {
  aurora: {
    dark: {
      base: "#04060f",
      stops: [
        "rgba(99,102,241,0.55)",
        "rgba(56,189,248,0.40)",
        "rgba(217,70,239,0.34)",
        "rgba(45,212,191,0.22)",
      ],
    },
    light: {
      base: "#eef1fa",
      stops: [
        "rgba(129,140,248,0.45)",
        "rgba(56,189,248,0.38)",
        "rgba(232,121,249,0.30)",
        "rgba(45,212,191,0.24)",
      ],
    },
  },
  mesh: {
    dark: {
      base: "#120a22",
      stops: [
        "rgba(251,113,133,0.42)",
        "rgba(251,191,36,0.30)",
        "rgba(167,139,250,0.48)",
        "rgba(56,189,248,0.24)",
      ],
    },
    light: {
      base: "#fef4f7",
      stops: [
        "rgba(251,113,133,0.38)",
        "rgba(251,191,36,0.32)",
        "rgba(167,139,250,0.34)",
        "rgba(56,189,248,0.26)",
      ],
    },
  },
  space: {
    dark: {
      base: "#03040a",
      stops: [
        "rgba(76,29,149,0.55)",
        "rgba(30,58,138,0.42)",
        "rgba(15,23,42,0.60)",
        "rgba(129,140,248,0.18)",
      ],
    },
    light: {
      base: "#e6e9f5",
      stops: [
        "rgba(124,58,237,0.28)",
        "rgba(59,130,246,0.26)",
        "rgba(148,163,184,0.30)",
        "rgba(129,140,248,0.20)",
      ],
    },
  },
  topo: {
    dark: {
      base: "#04161c",
      stops: [
        "rgba(45,212,191,0.30)",
        "rgba(14,165,233,0.26)",
        "rgba(16,185,129,0.20)",
        "rgba(59,130,246,0.18)",
      ],
    },
    light: {
      base: "#e8f5f3",
      stops: [
        "rgba(13,148,136,0.26)",
        "rgba(14,165,233,0.22)",
        "rgba(16,185,129,0.20)",
        "rgba(59,130,246,0.16)",
      ],
    },
  },
  dawn: {
    dark: {
      base: "#160d1c",
      stops: [
        "rgba(244,114,182,0.34)",
        "rgba(251,146,60,0.28)",
        "rgba(129,140,248,0.34)",
        "rgba(56,189,248,0.20)",
      ],
    },
    light: {
      base: "#fdf4f5",
      stops: [
        "rgba(253,164,175,0.55)",
        "rgba(252,211,77,0.45)",
        "rgba(147,197,253,0.50)",
        "rgba(196,181,253,0.35)",
      ],
    },
  },
};
