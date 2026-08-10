"use client";

import { create } from "zustand";
import { APP_MAP, type AppId } from "@/lib/apps";
import type { WallpaperId } from "@/lib/wallpapers";

export type Phase = "boot" | "lang" | "desktop";
export type Theme = "dark" | "light";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** One entry in a window's navigation history — a "folder" the window is showing. */
export interface WinView {
  appId: AppId;
  params?: Record<string, string>;
}

export interface WinInstance extends Rect {
  /** One window per app, so the id is just the app id. */
  id: string;
  appId: AppId;
  /** Explorer-style history: drilling into an item pushes, back pops. */
  history: WinView[];
  cursor: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  /** Geometry to restore to when un-maximizing. */
  restore?: Rect;
}

interface OSState {
  phase: Phase;
  theme: Theme;
  windows: WinInstance[];
  zTop: number;
  /** Bumped on restart so mounted trees reset cleanly. */
  sessionKey: number;
  /** Apps the visitor has opened — drives the "explored" battery in the tray. */
  visited: AppId[];

  wallpaper: WallpaperId;
  /** Object URL for a visitor-uploaded background. Session-only, never stored. */
  customWallpaper: string | null;

  setPhase: (p: Phase) => void;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  setWallpaper: (w: WallpaperId) => void;
  /** Pass a File to use it as the background; pass null to clear it. */
  setCustomWallpaper: (file: File | null) => void;

  openApp: (appId: AppId, params?: Record<string, string>) => void;
  /** Drill into a sub-view inside an existing window. */
  navigateTo: (winId: string, view: WinView) => void;
  goBack: (winId: string) => void;
  goForward: (winId: string) => void;
  /** Jump to an absolute point in history — used by the breadcrumb. */
  goToIndex: (winId: string, index: number) => void;

  closeWindow: (id: string) => void;
  closeAll: () => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  setGeometry: (id: string, rect: Partial<Rect>) => void;
  restart: () => void;
}

/* Windows-style chrome: nothing at the top, one taskbar pinned to the bottom. */
const TOP_INSET = 12;
const TASKBAR_RESERVE = 66;
const MARGIN = 16;

function viewport() {
  if (typeof window === "undefined") return { vw: 1440, vh: 900 };
  return { vw: window.innerWidth, vh: window.innerHeight };
}

/** Size the window to fit, then cascade it so stacked windows stay grabbable. */
function placeWindow(appId: AppId, openCount: number): Rect {
  const { vw, vh } = viewport();
  const pref = APP_MAP[appId].size;

  const maxW = vw - MARGIN * 2;
  const maxH = vh - TOP_INSET - TASKBAR_RESERVE - MARGIN;
  const w = Math.max(320, Math.min(pref.w, maxW));
  const h = Math.max(280, Math.min(pref.h, maxH));

  const step = 28;
  const cascade = openCount % 6;
  const baseX = (vw - w) / 2;
  const baseY = TOP_INSET + Math.max(MARGIN, (vh - TOP_INSET - TASKBAR_RESERVE - h) / 2);

  const x = Math.round(Math.min(Math.max(MARGIN, baseX + cascade * step), vw - w - MARGIN));
  const y = Math.round(
    Math.min(Math.max(TOP_INSET, baseY + cascade * step), vh - TASKBAR_RESERVE - h),
  );

  return { x, y, w, h };
}

/** Applies `fn` to a single window, leaving the rest untouched. */
function updateWindow(
  s: OSState,
  id: string,
  fn: (w: WinInstance) => WinInstance,
): Partial<OSState> {
  return {
    windows: s.windows.map((w) => (w.id === id ? fn(w) : w)),
  };
}

export const useOS = create<OSState>((set, get) => ({
  phase: "boot",
  theme: "dark",
  windows: [],
  zTop: 10,
  sessionKey: 0,
  visited: [],
  wallpaper: "aurora",
  customWallpaper: null,

  setPhase: (phase) => set({ phase }),

  setWallpaper: (wallpaper) => {
    /* An uploaded image can't be restored from localStorage — the object URL
       dies with the page — so that choice is intentionally not persisted. */
    if (wallpaper !== "upload") {
      window.localStorage.setItem("sarah-os:wallpaper", wallpaper);
    }
    set({ wallpaper });
  },

  setCustomWallpaper: (file) => {
    const previous = get().customWallpaper;
    if (previous) URL.revokeObjectURL(previous);

    if (!file) {
      // Fall back to whatever generated wallpaper was last persisted.
      const saved = window.localStorage.getItem("sarah-os:wallpaper");
      set({
        customWallpaper: null,
        wallpaper: (saved as WallpaperId) ?? "aurora",
      });
      return;
    }

    /* createObjectURL keeps the file in this tab's memory — it is never
       uploaded anywhere, and the URL is invalid the moment the tab closes. */
    set({ customWallpaper: URL.createObjectURL(file), wallpaper: "upload" });
  },

  setTheme: (theme) => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sarah-os:theme", theme);
    set({ theme });
  },

  toggleTheme: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),

  openApp: (appId, params) => {
    const { windows, zTop, visited } = get();
    const existing = windows.find((w) => w.id === appId);

    if (!visited.includes(appId)) set({ visited: [...visited, appId] });

    /* Single-window mode: opening an app replaces whatever was on screen.
       A portfolio isn't a workstation — juggling overlapping windows costs the
       visitor more than it gives them. */
    if (existing) {
      const next = { ...existing, minimized: false, z: zTop + 1 };
      set({
        zTop: zTop + 1,
        windows: [
          params
            ? (() => {
                const history = [...next.history.slice(0, next.cursor + 1), { appId, params }];
                return { ...next, history, cursor: history.length - 1 };
              })()
            : next,
        ],
      });
      return;
    }

    const rect = placeWindow(appId, 0);
    set({
      zTop: zTop + 1,
      windows: [
        {
          id: appId,
          appId,
          history: [{ appId, params }],
          cursor: 0,
          ...rect,
          z: zTop + 1,
          minimized: false,
          maximized: false,
        },
      ],
    });
  },

  navigateTo: (winId, view) =>
    set((s) =>
      updateWindow(s, winId, (w) => {
        // Drop any forward history, the same way a browser or Explorer does.
        const history = [...w.history.slice(0, w.cursor + 1), view];
        return { ...w, history, cursor: history.length - 1 };
      }),
    ),

  goBack: (winId) =>
    set((s) => updateWindow(s, winId, (w) => ({ ...w, cursor: Math.max(0, w.cursor - 1) }))),

  goForward: (winId) =>
    set((s) =>
      updateWindow(s, winId, (w) => ({
        ...w,
        cursor: Math.min(w.history.length - 1, w.cursor + 1),
      })),
    ),

  goToIndex: (winId, index) =>
    set((s) =>
      updateWindow(s, winId, (w) => ({
        ...w,
        cursor: Math.min(Math.max(0, index), w.history.length - 1),
      })),
    ),

  closeWindow: (id) => set((s) => ({ windows: s.windows.filter((w) => w.id !== id) })),

  closeAll: () => set({ windows: [] }),

  focusWindow: (id) =>
    set((s) => {
      const target = s.windows.find((w) => w.id === id);
      if (!target || (target.z === s.zTop && !target.minimized)) return s;
      return {
        zTop: s.zTop + 1,
        windows: s.windows.map((w) =>
          w.id === id ? { ...w, z: s.zTop + 1, minimized: false } : w,
        ),
      };
    }),

  minimizeWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
    })),

  toggleMaximize: (id) =>
    set((s) => {
      const { vw, vh } = viewport();
      return {
        zTop: s.zTop + 1,
        windows: s.windows.map((w) => {
          if (w.id !== id) return w;
          if (w.maximized && w.restore) {
            return { ...w, ...w.restore, maximized: false, restore: undefined, z: s.zTop + 1 };
          }
          return {
            ...w,
            restore: { x: w.x, y: w.y, w: w.w, h: w.h },
            x: MARGIN,
            y: TOP_INSET,
            w: vw - MARGIN * 2,
            h: vh - TOP_INSET - TASKBAR_RESERVE,
            maximized: true,
            z: s.zTop + 1,
          };
        }),
      };
    }),

  setGeometry: (id, rect) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, ...rect } : w)),
    })),

  /* Wallpaper and theme survive a restart — they're preferences, not session state. */
  restart: () =>
    set((s) => ({
      phase: "boot",
      windows: [],
      zTop: 10,
      visited: [],
      sessionKey: s.sessionKey + 1,
    })),
}));

/* Dev-only handle so the OS state can be inspected and driven from the console. */
if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).__os = useOS;
}

/** Free space above the desktop, in px. */
export const DESKTOP_TOP = TOP_INSET;
/** Height reserved at the bottom for the taskbar, in px. */
export const TASKBAR_SPACE = TASKBAR_RESERVE;
