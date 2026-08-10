"use client";

import { AnimatePresence } from "framer-motion";
import { renderApp } from "@/components/apps/registry";
import { Window } from "@/components/window/Window";
import { useOS } from "@/lib/store/useOS";

export function WindowLayer() {
  const windows = useOS((s) => s.windows);

  return (
    <div className="pointer-events-none absolute inset-0">
      {/* Keys live on <Window> itself so AnimatePresence can run its exit animation. */}
      <AnimatePresence>
        {windows.map((win) => (
          <Window key={win.id} win={win}>
            {renderApp(win.history[win.cursor])}
          </Window>
        ))}
      </AnimatePresence>
    </div>
  );
}
