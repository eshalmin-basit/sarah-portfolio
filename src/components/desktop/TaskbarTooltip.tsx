"use client";

import { motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";

export interface Tip {
  label: string;
  /** Horizontal centre of the trigger, in viewport px. */
  x: number;
  /** Top edge of the trigger, in viewport px. */
  y: number;
}

/** Windows waits a beat before showing a taskbar tooltip; instant feels twitchy. */
const HOVER_DELAY = 340;

/**
 * Tooltips are positioned `fixed` and rendered at the taskbar root rather than
 * inside each button, because the app row scrolls horizontally — an absolutely
 * positioned child would be clipped by that scroll container.
 */
export function useTaskbarTip() {
  const [tip, setTip] = useState<Tip | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const show = useCallback(
    (label: string, el: HTMLElement | null) => {
      clear();
      if (!el) return;
      timer.current = setTimeout(() => {
        const r = el.getBoundingClientRect();
        setTip({ label, x: r.left + r.width / 2, y: r.top });
      }, HOVER_DELAY);
    },
    [clear],
  );

  const hide = useCallback(() => {
    clear();
    setTip(null);
  }, [clear]);

  return { tip, show, hide };
}

export function TaskbarTooltip({ label, x, y }: Tip) {
  /* Keep the bubble on screen when the trigger sits near an edge. */
  const clampedX =
    typeof window === "undefined" ? x : Math.min(Math.max(x, 70), window.innerWidth - 70);

  return (
    /* Positioning lives on a plain wrapper: Framer writes its own `transform`
       on animated elements, which would overwrite the centring translate. */
    <div
      className="pointer-events-none fixed z-[950]"
      style={{ left: clampedX, top: y - 10, transform: "translate(-50%, -100%)" }}
    >
      <motion.div
        role="tooltip"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 4 }}
        transition={{ duration: 0.13, ease: "easeOut" }}
        className="whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-[12px] font-medium"
        style={{
          background: "var(--tip-bg)",
          borderColor: "var(--tip-border)",
          color: "var(--tip-text)",
          boxShadow: "0 8px 24px -8px rgba(0,0,0,0.55)",
        }}
      >
        {label}
      </motion.div>
    </div>
  );
}
