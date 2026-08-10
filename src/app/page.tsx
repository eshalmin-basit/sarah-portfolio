"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { BootScreen } from "@/components/boot/BootScreen";
import { LanguageSelect } from "@/components/boot/LanguageSelect";
import { Desktop } from "@/components/desktop/Desktop";
import { Wallpaper } from "@/components/desktop/Wallpaper";
import { useOS } from "@/lib/store/useOS";
import { WALLPAPERS, type WallpaperId } from "@/lib/wallpapers";

export default function Home() {
  const phase = useOS((s) => s.phase);
  const sessionKey = useOS((s) => s.sessionKey);

  /* The inline script in layout.tsx already applied the saved theme to <html>;
     mirror it into the store so the UI toggles start in the right position.
     The wallpaper can be restored here without a flash because the boot screen
     covers the desktop for the first couple of seconds anyway. */
  useEffect(() => {
    const savedTheme = document.documentElement.dataset.theme;
    if (savedTheme === "light" || savedTheme === "dark") {
      useOS.setState({ theme: savedTheme });
    }

    const savedWallpaper = window.localStorage.getItem("sarah-os:wallpaper");
    if (savedWallpaper && WALLPAPERS.some((w) => w.id === savedWallpaper)) {
      useOS.setState({ wallpaper: savedWallpaper as WallpaperId });
    }
  }, []);

  /* One child, not three conditional slots: AnimatePresence only tracks a
     single child, and handing it an array is unsupported. */
  const screen =
    phase === "boot" ? (
      <BootScreen key={`boot-${sessionKey}`} />
    ) : phase === "lang" ? (
      <LanguageSelect key="lang" />
    ) : (
      <Desktop key={`desktop-${sessionKey}`} />
    );

  return (
    <main className="relative h-dvh w-screen overflow-hidden">
      <Wallpaper />
      {/* Deliberately NOT mode="wait" here. Phase changes are the critical path
          for a first-time visitor, and "wait" blocks the next screen until the
          previous one finishes exiting — which never happens while the tab is
          backgrounded and rAF is frozen. Every screen is `fixed inset-0`, so a
          crossfade looks the same and can't strand anyone on the boot screen. */}
      <AnimatePresence>{screen}</AnimatePresence>
    </main>
  );
}
