import {
  Award,
  BarChart3,
  Briefcase,
  FileText,
  FolderGit2,
  Images,
  Mail,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type AppId =
  | "about"
  | "projects"
  | "experience"
  | "impact"
  | "skills"
  | "gallery"
  | "certificates"
  | "resume"
  | "contact";

export interface AppMeta {
  id: AppId;
  icon: LucideIcon;
  /** Gradient stops for the icon tile — each app gets its own identity. */
  hue: [string, string];
  /** Preferred window size in px; clamped to the viewport on open. */
  size: { w: number; h: number };
  /**
   * Translucent wash painted behind the window content so each app carries its
   * own atmosphere instead of every window looking identical. Two radial fields
   * in the app's own colours — kept low-alpha so text contrast is unaffected.
   */
  tint: { from: string; to: string };
  /**
   * OPAQUE surface theme. Windows used to be translucent glass, which meant the
   * same wallpaper showed through every one of them and they all read as the
   * same purple rectangle. Each app now paints its own solid surface.
   *
   * These override the global CSS variables on the window subtree, so every
   * existing component re-themes without being touched.
   */
  surface: Surface;
}

export interface Surface {
  /** Window content background — may be a gradient. */
  bg: string;
  /** Title bar background. */
  chrome: string;
  /** Card / panel fill. */
  panel: string;
  panelStrong: string;
  border: string;
  borderStrong: string;
  text: string;
  textDim: string;
  textFaint: string;
  accent: string;
  accent2: string;
  /** Set when the surface is light, so nested overlays can adapt. */
  light?: boolean;
}

export const APPS: AppMeta[] = [
  {
    /* Settings-panel blue — calm, informational. */
    id: "about",
    icon: User,
    hue: ["#60a5fa", "#a78bfa"],
    size: { w: 880, h: 620 },
    tint: { from: "rgba(96,165,250,0.20)", to: "rgba(167,139,250,0.16)" },
    surface: {
      bg: "linear-gradient(165deg, #151c38 0%, #1b1f42 55%, #171a34 100%)",
      chrome: "#1b2247",
      panel: "rgba(255,255,255,0.055)",
      panelStrong: "rgba(255,255,255,0.09)",
      border: "rgba(148,170,255,0.16)",
      borderStrong: "rgba(148,170,255,0.3)",
      text: "#eef2ff",
      textDim: "rgba(224,231,255,0.72)",
      textFaint: "rgba(199,210,254,0.5)",
      accent: "#7dd3fc",
      accent2: "#a78bfa",
    },
  },
  {
    /* File Explorer steel — cool, neutral, utilitarian. */
    id: "projects",
    icon: FolderGit2,
    hue: ["#34d399", "#22d3ee"],
    size: { w: 1040, h: 680 },
    tint: { from: "rgba(52,211,153,0.18)", to: "rgba(34,211,238,0.15)" },
    surface: {
      bg: "linear-gradient(170deg, #16202c 0%, #1a2735 60%, #141d28 100%)",
      chrome: "#1d2a39",
      panel: "rgba(255,255,255,0.05)",
      panelStrong: "rgba(255,255,255,0.085)",
      border: "rgba(148,190,220,0.15)",
      borderStrong: "rgba(148,190,220,0.28)",
      text: "#e8f2fa",
      textDim: "rgba(214,232,244,0.72)",
      textFaint: "rgba(186,212,230,0.5)",
      accent: "#38bdf8",
      accent2: "#2dd4bf",
    },
  },
  {
    /* Terminal black — Experience reads like a console session. */
    id: "experience",
    icon: Briefcase,
    hue: ["#fbbf24", "#f97316"],
    size: { w: 1040, h: 700 },
    tint: { from: "rgba(251,191,36,0.17)", to: "rgba(249,115,22,0.14)" },
    surface: {
      bg: "linear-gradient(180deg, #0c1015 0%, #10151c 100%)",
      chrome: "#151b24",
      panel: "rgba(255,255,255,0.045)",
      panelStrong: "rgba(255,255,255,0.08)",
      border: "rgba(251,191,36,0.16)",
      borderStrong: "rgba(251,191,36,0.32)",
      text: "#f4f1e8",
      textDim: "rgba(240,232,214,0.7)",
      textFaint: "rgba(226,216,192,0.46)",
      accent: "#fbbf24",
      accent2: "#f97316",
    },
  },
  {
    /* Task-Manager plum — dense, data-heavy. */
    id: "impact",
    icon: BarChart3,
    hue: ["#f472b6", "#a78bfa"],
    size: { w: 980, h: 640 },
    tint: { from: "rgba(244,114,182,0.18)", to: "rgba(167,139,250,0.16)" },
    surface: {
      bg: "linear-gradient(160deg, #1d1230 0%, #2a1740 55%, #1a1029 100%)",
      chrome: "#281642",
      panel: "rgba(255,255,255,0.06)",
      panelStrong: "rgba(255,255,255,0.1)",
      border: "rgba(232,160,255,0.17)",
      borderStrong: "rgba(232,160,255,0.32)",
      text: "#fdf2ff",
      textDim: "rgba(245,220,255,0.72)",
      textFaint: "rgba(230,200,245,0.5)",
      accent: "#f472b6",
      accent2: "#c084fc",
    },
  },
  {
    /* Deep teal — the app-library feel of the toolkit grid. */
    id: "skills",
    icon: Wrench,
    hue: ["#38bdf8", "#818cf8"],
    size: { w: 940, h: 640 },
    tint: { from: "rgba(56,189,248,0.18)", to: "rgba(129,140,248,0.16)" },
    surface: {
      bg: "linear-gradient(165deg, #08222b 0%, #0d2f3a 55%, #07202a 100%)",
      chrome: "#0d3040",
      panel: "rgba(255,255,255,0.055)",
      panelStrong: "rgba(255,255,255,0.09)",
      border: "rgba(125,230,240,0.16)",
      borderStrong: "rgba(125,230,240,0.3)",
      text: "#e8fbff",
      textDim: "rgba(206,240,248,0.72)",
      textFaint: "rgba(180,224,236,0.5)",
      accent: "#2dd4bf",
      accent2: "#38bdf8",
    },
  },
  {
    /* Photos app — near-black so the images carry the colour. */
    id: "gallery",
    icon: Images,
    hue: ["#c084fc", "#f0abfc"],
    size: { w: 1020, h: 680 },
    tint: { from: "rgba(192,132,252,0.19)", to: "rgba(240,171,252,0.15)" },
    surface: {
      bg: "linear-gradient(180deg, #111013 0%, #17151b 100%)",
      chrome: "#1c1922",
      panel: "rgba(255,255,255,0.05)",
      panelStrong: "rgba(255,255,255,0.09)",
      border: "rgba(232,200,255,0.14)",
      borderStrong: "rgba(232,200,255,0.28)",
      text: "#f6f2fa",
      textDim: "rgba(236,226,246,0.7)",
      textFaint: "rgba(214,200,230,0.46)",
      accent: "#c084fc",
      accent2: "#f0abfc",
    },
  },
  {
    /* Warm parchment-dark — credentials, seals, gold. */
    id: "certificates",
    icon: Award,
    hue: ["#fcd34d", "#fb923c"],
    size: { w: 960, h: 640 },
    tint: { from: "rgba(252,211,77,0.18)", to: "rgba(251,146,60,0.14)" },
    surface: {
      bg: "linear-gradient(165deg, #241a0e 0%, #2f2415 55%, #1e160b 100%)",
      chrome: "#2e2313",
      panel: "rgba(255,246,224,0.06)",
      panelStrong: "rgba(255,246,224,0.1)",
      border: "rgba(252,211,77,0.18)",
      borderStrong: "rgba(252,211,77,0.34)",
      text: "#fdf6e6",
      textDim: "rgba(246,232,205,0.72)",
      textFaint: "rgba(232,214,178,0.5)",
      accent: "#fcd34d",
      accent2: "#fb923c",
    },
  },
  {
    /* The one LIGHT surface — a document reader, so the pages belong. */
    id: "resume",
    icon: FileText,
    hue: ["#94a3b8", "#cbd5e1"],
    size: { w: 880, h: 740 },
    tint: { from: "rgba(148,163,184,0.18)", to: "rgba(203,213,225,0.12)" },
    surface: {
      bg: "linear-gradient(180deg, #eceff4 0%, #e3e7ee 100%)",
      chrome: "#dfe4ec",
      panel: "rgba(255,255,255,0.75)",
      panelStrong: "rgba(255,255,255,0.95)",
      border: "rgba(15,23,42,0.1)",
      borderStrong: "rgba(15,23,42,0.2)",
      text: "#111827",
      textDim: "rgba(17,24,39,0.72)",
      textFaint: "rgba(17,24,39,0.48)",
      accent: "#2563eb",
      accent2: "#0ea5e9",
      light: true,
    },
  },
  {
    /* Mail-client sea green. */
    id: "contact",
    icon: Mail,
    hue: ["#2dd4bf", "#38bdf8"],
    size: { w: 900, h: 620 },
    tint: { from: "rgba(45,212,191,0.18)", to: "rgba(56,189,248,0.15)" },
    surface: {
      bg: "linear-gradient(165deg, #0b2230 0%, #10303f 55%, #0a1e2a 100%)",
      chrome: "#103141",
      panel: "rgba(255,255,255,0.055)",
      panelStrong: "rgba(255,255,255,0.09)",
      border: "rgba(125,225,225,0.16)",
      borderStrong: "rgba(125,225,225,0.3)",
      text: "#e9fbfb",
      textDim: "rgba(206,242,242,0.72)",
      textFaint: "rgba(180,224,226,0.5)",
      accent: "#2dd4bf",
      accent2: "#38bdf8",
    },
  },
];

export const APP_MAP: Record<AppId, AppMeta> = Object.fromEntries(
  APPS.map((a) => [a.id, a]),
) as Record<AppId, AppMeta>;

/** Apps pinned to the dock, in order. */
export const DOCK_APPS: AppId[] = [
  "about",
  "projects",
  "experience",
  "impact",
  "skills",
  "gallery",
  "certificates",
  "resume",
  "contact",
];
