"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { DesktopIcons } from "@/components/desktop/DesktopIcons";
import { Taskbar } from "@/components/desktop/Taskbar";
import { WindowLayer } from "@/components/window/WindowLayer";
import { useIsCoarsePointer } from "@/lib/hooks";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { DESKTOP_TOP, TASKBAR_SPACE, useOS } from "@/lib/store/useOS";

export function Desktop() {
  const { windows, setGeometry } = useOS();

  /* Keep windows inside the viewport when it shrinks (rotation, resize, devtools). */
  useEffect(() => {
    const onResize = () => {
      const { innerWidth: vw, innerHeight: vh } = window;
      for (const w of useOS.getState().windows) {
        const width = Math.min(w.w, vw - 24);
        const height = Math.min(w.h, vh - DESKTOP_TOP - TASKBAR_SPACE);
        setGeometry(w.id, {
          w: width,
          h: height,
          x: Math.min(Math.max(w.x, 12), Math.max(12, vw - width - 12)),
          y: Math.min(
            Math.max(w.y, DESKTOP_TOP),
            Math.max(DESKTOP_TOP, vh - height - TASKBAR_SPACE),
          ),
        });
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [setGeometry]);

  /* Cmd/Ctrl+W closes the frontmost window, like a real desktop. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "w") {
        const front = useOS
          .getState()
          .windows.filter((w) => !w.minimized)
          .sort((a, b) => b.z - a.z)[0];
        if (front) {
          e.preventDefault();
          useOS.getState().closeWindow(front.id);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0"
    >
      <DesktopIcons />
      <WindowLayer />
      <Taskbar />

      {/* Idle hint — disappears once the visitor opens something */}
      {windows.length === 0 && <IdleHint />}
    </motion.div>
  );
}

function IdleHint() {
  const { d } = useLocale();
  const coarse = useIsCoarsePointer();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--taskbar-h)_+_1.25rem)] flex justify-center px-6"
    >
      <span className="glass rounded-full px-3.5 py-1.5 text-[11.5px] text-[var(--os-text-dim)]">
        {coarse ? d.desktop.tapHint : d.desktop.doubleClickHint}
      </span>
    </motion.div>
  );
}
