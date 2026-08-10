"use client";

import { createContext, useContext, useMemo } from "react";
import {
  CERTIFICATE_CATEGORIES,
  organizations,
  PROJECT_CATEGORIES,
  projects,
} from "@/lib/content";
import { events } from "@/lib/events";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";
import { useOS, type WinView } from "@/lib/store/useOS";

/** Apps that behave like folders — they get a path bar with back/forward. */
export const NAVIGABLE_APPS = new Set(["projects", "experience", "certificates"]);

type WindowNav = {
  winId: string;
  view: WinView;
  /** Drill into a child view inside this same window. */
  navigate: (params: Record<string, string>) => void;
  back: () => void;
};

const WindowContext = createContext<WindowNav | null>(null);

export function WindowProvider({
  winId,
  view,
  children,
}: {
  winId: string;
  view: WinView;
  children: React.ReactNode;
}) {
  const { navigateTo, goBack } = useOS();

  const value = useMemo<WindowNav>(
    () => ({
      winId,
      view,
      navigate: (params) => navigateTo(winId, { appId: view.appId, params }),
      back: () => goBack(winId),
    }),
    [winId, view, navigateTo, goBack],
  );

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
}

export function useWindowNav() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error("useWindowNav must be used inside a window");
  return ctx;
}

/**
 * Resolves a history entry to a human label for the breadcrumb.
 * Falls back to the app name when the view has no params.
 */
export function useViewLabel() {
  const { d } = useLocale();
  const t = useT();

  return (view: WinView) => {
    const { appId, params } = view;
    if (!params) return d.apps[appId];

    /* Deepest segment wins: a project inside a category folder shows the
       project name, the category level shows the folder name. */
    if (appId === "projects" && params.id) {
      const p = projects.find((x) => x.id === params.id);
      if (p) return t(p.name);
    }
    if (appId === "projects" && params.cat) {
      const c = PROJECT_CATEGORIES.find((x) => x.id === params.cat);
      if (c) return t(c.name);
    }
    if (appId === "certificates" && params.cat) {
      const c = CERTIFICATE_CATEGORIES.find((x) => x.id === params.cat);
      if (c) return t(c.label);
    }
    if (appId === "experience" && params.event) {
      const e = events.find((x) => x.id === params.event);
      if (e) return t(e.name);
    }
    if (appId === "experience" && params.org) {
      const o = organizations.find((x) => x.id === params.org);
      if (o) return t(o.name);
    }
    return d.apps[appId];
  };
}
