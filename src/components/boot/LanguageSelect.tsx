"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { LOCALES, type Locale } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useOS } from "@/lib/store/useOS";

export function LanguageSelect() {
  const { locale, setLocale, d } = useLocale();
  const { setPhase, openApp } = useOS();
  const [picked, setPicked] = useState<Locale>(locale);

  /* Land on About rather than a bare desktop — it gives the visitor something
     to read immediately instead of making them hunt for a starting point. */
  const enterDesktop = () => {
    setPhase("desktop");
    openApp("about");
  };

  const choose = (l: Locale) => {
    setPicked(l);
    setLocale(l); // preview immediately — the copy below re-renders in that language
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, filter: "blur(0px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(10px)" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[120px]"
          style={{
            background: "radial-gradient(circle, var(--aur-1) 0%, var(--aur-2) 50%, transparent 72%)",
          }}
        />
      </div>

      <div className="relative w-full max-w-lg">
        <div className="mb-9 flex flex-col items-center text-center">
          <Logo size={44} className="mb-5 opacity-90" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
            {d.lang.title}
          </h2>
          <p className="mt-2 text-sm text-[var(--os-text-faint)]">{d.lang.subtitle}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {LOCALES.map((l, i) => {
            const active = picked === l.code;
            return (
              <motion.button
                key={l.code}
                type="button"
                onClick={() => choose(l.code)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.08, duration: 0.5 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                className={`glass glass-edge group relative flex items-center gap-4 rounded-[var(--r-card)] px-5 py-4 text-start transition-colors duration-200 ${
                  active ? "!border-[var(--os-accent)]/60" : "hover:!border-[var(--glass-border-strong)]"
                }`}
                style={active ? { boxShadow: "0 0 0 3px var(--os-accent-soft)" } : undefined}
                aria-pressed={active}
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[17px] font-semibold text-white"
                  style={{
                    background: active
                      ? "linear-gradient(140deg, var(--os-accent), var(--os-accent-2))"
                      : "var(--glass-fill-strong)",
                  }}
                >
                  {l.badge}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-medium">{l.native}</span>
                  <span className="block text-xs text-[var(--os-text-faint)]">{l.label}</span>
                </span>
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                    active
                      ? "border-transparent bg-[var(--os-accent)] text-[#04060f]"
                      : "border-[var(--glass-border-strong)]"
                  }`}
                >
                  {active && <Check size={12} strokeWidth={3.5} />}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          type="button"
          onClick={enterDesktop}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-[var(--r-card)] px-5 py-3.5 text-[15px] font-medium text-[#04060f] transition-shadow"
          style={{
            background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))",
            boxShadow: "0 10px 34px -10px var(--os-accent)",
          }}
        >
          {d.lang.continue}
          <ArrowRight size={17} className="rtl:rotate-180" />
        </motion.button>
      </div>
    </motion.div>
  );
}
