"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AppTile } from "@/components/desktop/AppTile";
import { type AppId } from "@/lib/apps";
import { VISIBLE_APPS } from "@/lib/apps-visible";
import { useIsCoarsePointer } from "@/lib/hooks";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useOS } from "@/lib/store/useOS";

/** Icon cell size — must match the grid-rows track below. */
const CELL_H = 92;

export function DesktopIcons() {
  const { d } = useLocale();
  const openApp = useOS((s) => s.openApp);
  const coarse = useIsCoarsePointer();
  const [selected, setSelected] = useState<AppId | null>(null);

  return (
    <div
      className="absolute inset-x-0 top-0 bottom-[calc(var(--taskbar-h)_+_0.5rem)] p-4 sm:p-5"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setSelected(null);
      }}
    >
      {/*
        Windows-style flow: icons fill a column top-to-bottom, then wrap into a
        new column. `auto-fill` sizes the row count to whatever actually fits, so
        nothing is ever clipped, and `justify-end` anchors the block to the right.
      */}
      <div
        className="grid h-full grid-flow-col justify-end content-start gap-x-1"
        style={{ gridTemplateRows: `repeat(auto-fill, ${CELL_H}px)` }}
      >
        {VISIBLE_APPS.map((app, i) => {
          const active = selected === app.id;
          return (
            <motion.button
              key={app.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                setSelected(app.id);
                if (coarse) openApp(app.id);
              }}
              onDoubleClick={() => openApp(app.id)}
              style={{ height: CELL_H }}
              className={`group flex w-[86px] flex-col items-center justify-start gap-1.5 rounded-xl px-1 pt-2 transition-colors ${
                active ? "bg-white/12 backdrop-blur-sm" : "hover:bg-white/[0.07]"
              }`}
            >
              <motion.span whileHover={{ y: -2, scale: 1.05 }} transition={{ duration: 0.18 }}>
                <AppTile appId={app.id} size={52} />
              </motion.span>
              <span className="w-full truncate rounded px-0.5 text-center text-[11.5px] font-medium leading-tight text-[var(--os-text)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]">
                {d.apps[app.id]}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
