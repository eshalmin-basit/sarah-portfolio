"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AppShell, Card, SectionTitle, T } from "@/components/ui/primitives";
import { stats } from "@/lib/content";
import { useT } from "@/lib/i18n/LocaleProvider";

export function ImpactApp() {
  const t = useT();

  return (
    <AppShell>
      <SectionTitle
        hint={t({ en: "Cumulative to date", ar: "تراكمي حتى اليوم" })}
      >
        {t({ en: "Impact Dashboard", ar: "لوحة الأثر" })}
      </SectionTitle>

      <div className="grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={s.id} stat={s} index={i} />
        ))}
      </div>

      <p className="mt-6 text-center text-[11.5px] text-[var(--os-text-faint)]">
        {t({
          en: "Figures are self-reported and reflect work across academic, volunteer and organisational roles.",
          ar: "الأرقام معلنة ذاتيًا وتعكس العمل عبر الأدوار الأكاديمية والتطوعية والتنظيمية.",
        })}
      </p>
    </AppShell>
  );
}

function StatCard({ stat, index }: { stat: (typeof stats)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useCountUp(stat.value, inView, 1400 + index * 60);

  return (
    <Card
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden p-5"
    >
      {/* Colour wash */}
      <div
        className="pointer-events-none absolute -end-8 -top-8 h-24 w-24 rounded-full opacity-35 blur-2xl"
        style={{ background: `linear-gradient(140deg, ${stat.hue[0]}, ${stat.hue[1]})` }}
      />

      <div className="relative">
        <div className="flex items-baseline gap-0.5 tabular-nums">
          {stat.prefix && (
            <span className="text-xl font-semibold opacity-70">{stat.prefix}</span>
          )}
          <span
            className="text-[2.1rem] font-semibold leading-none tracking-tight"
            style={{
              background: `linear-gradient(140deg, ${stat.hue[0]}, ${stat.hue[1]})`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {value.toLocaleString("en-US")}
          </span>
          {stat.suffix && (
            <span className="text-xl font-semibold opacity-70">{stat.suffix}</span>
          )}
        </div>

        <div className="mt-2 text-[12.5px] font-medium text-[var(--os-text-dim)]">
          <T v={stat.label} />
        </div>

        {/* Micro bar for a dashboard feel */}
        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: inView ? "100%" : 0 }}
            transition={{ duration: 1.1, delay: index * 0.05, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${stat.hue[0]}, ${stat.hue[1]})` }}
          />
        </div>
      </div>
    </Card>
  );
}

/** Eases a counter from 0 to `target` once `active` flips true. */
function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutExpo — fast start, gentle landing
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setValue(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);

  return value;
}
