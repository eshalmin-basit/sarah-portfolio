"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { T } from "@/components/ui/primitives";
import { profile } from "@/lib/content";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useOS } from "@/lib/store/useOS";

/* Eleven lines now instead of six, so each one is quicker — the whole sequence
   lands around 3s, which is about as long as anyone will wait to get in. */
const STEP_MS = 250;
/* Long enough to read "Ready to explore." before the button takes over. */
const HOLD_MS = 900;

export function BootScreen() {
  const { d } = useLocale();
  const setPhase = useOS((s) => s.setPhase);
  const lines = d.boot.lines;

  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const skip = useCallback(() => setPhase("lang"), [setPhase]);

  /* Reveal one init line at a time. */
  useEffect(() => {
    if (step >= lines.length) {
      setDone(true);
      const t = setTimeout(skip, HOLD_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [step, lines.length, skip]);

  /* Let impatient visitors bail out — a real OS lets you skip the splash. */
  useEffect(() => {
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, [skip]);

  const pct = Math.round((step / lines.length) * 100);

  return (
    <motion.div
      onClick={skip}
      /* `filter` needs an explicit start value — animating from the computed
         `none` to a blur is undefined behaviour. */
      initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.06, filter: "blur(12px)" }}
      transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center px-6"
    >
      {/* Ambient glow behind the mark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, var(--aur-1) 0%, var(--aur-3) 45%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative flex w-full max-w-md flex-col items-center">
        {/* Mark + orbiting ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8 grid place-items-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            className="absolute h-[7.5rem] w-[7.5rem] rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, var(--os-accent) 320deg, var(--os-accent-2) 360deg)",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)",
              opacity: done ? 0 : 0.9,
              transition: "opacity 400ms ease",
            }}
          />
          <Logo size={78} />
        </motion.div>

        {/* The boot screen leads with who this is; "Sarah OS" stays as the
            shell's own name in the taskbar and Start menu. */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-balance text-center text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-4xl"
        >
          <T v={profile.name} />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-2.5 max-w-sm text-balance text-center text-[12.5px] leading-relaxed text-[var(--os-text-faint)]"
        >
          {d.os.tagline}
        </motion.p>

        {/* Progress */}
        <div className="mt-10 w-full">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--os-accent), var(--os-accent-2), var(--os-accent-3))",
                boxShadow: "0 0 14px var(--os-accent)",
              }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-[family-name:var(--font-mono-code)] text-[10.5px] uppercase tracking-[0.16em] text-[var(--os-text-faint)]">
            <span>{d.boot.initializing}</span>
            <span>{pct}%</span>
          </div>
        </div>

        {/* Init log. Height is reserved up front so the layout doesn't jump as
            lines appear, and it inherits the page direction — forcing LTR here
            would break the Arabic sequence. */}
        <div className="mt-7 w-full space-y-1" style={{ minHeight: lines.length * 20 }}>
          {lines.slice(0, step).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 font-[family-name:var(--font-mono-code)] text-[11.5px] text-[var(--os-text-dim)] rtl:flex-row-reverse rtl:text-right"
            >
              <Check size={12} className="shrink-0 text-[var(--os-accent)]" strokeWidth={3} />
              <span className="min-w-0 flex-1 truncate">{line}</span>
            </motion.div>
          ))}
        </div>

        {/* The call to action only appears once the sequence finishes, so it
            reads as an invitation rather than a prompt to skip past something. */}
        <div className="mt-6 h-11">
          {done && (
            <motion.button
              type="button"
              onClick={skip}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#04060f]"
              style={{
                background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))",
                boxShadow: "0 10px 34px -10px var(--os-accent)",
              }}
            >
              {d.boot.press}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
