"use client";

import { motion } from "framer-motion";
import { APPS } from "@/lib/apps";
import { useT } from "@/lib/i18n/LocaleProvider";
import { useOS } from "@/lib/store/useOS";

/**
 * Reads like a laptop battery, but charges as the visitor explores: it fills
 * one segment per app opened. Gives the menu bar a reason to exist beyond decoration.
 */
export function ExploredBattery() {
  const visited = useOS((s) => s.visited);
  const t = useT();

  const pct = Math.round((visited.length / APPS.length) * 100);
  const full = pct >= 100;

  return (
    <span
      className="group relative flex items-center gap-1.5 rounded-md px-2 py-1"
      title={t({ en: "Portfolio explored", ar: "نسبة الاستكشاف" })}
    >
      {/* Battery body */}
      <span className="relative flex items-center">
        <span
          className="relative block h-[13px] w-[26px] rounded-[4px] border"
          style={{ borderColor: "var(--os-text-faint)" }}
        >
          <motion.span
            animate={{ width: `${Math.max(pct, 4)}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
            className="absolute inset-y-[2px] start-[2px] rounded-[2px]"
            style={{
              background: full
                ? "linear-gradient(90deg, var(--os-accent), var(--os-accent-2))"
                : "var(--os-text)",
              boxShadow: full ? "0 0 8px var(--os-accent)" : "none",
              maxWidth: "calc(100% - 4px)",
            }}
          />
        </span>
        {/* Terminal nub */}
        <span
          className="ms-[1.5px] h-[5px] w-[1.5px] rounded-e-sm"
          style={{ background: "var(--os-text-faint)" }}
        />
      </span>

      <span className="text-[11px] font-medium tabular-nums">{pct}%</span>

      {/* Tooltip */}
      <span className="glass-strong pointer-events-none absolute end-0 bottom-[calc(100%_+_8px)] w-max max-w-[220px] rounded-lg px-2.5 py-1.5 text-[11px] leading-snug opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
        {t({
          en: `Explored ${visited.length} of ${APPS.length} apps`,
          ar: `تم استكشاف ${visited.length} من ${APPS.length} تطبيقات`,
        })}
      </span>
    </span>
  );
}
