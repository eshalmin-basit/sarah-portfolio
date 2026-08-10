"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Languages, Moon, Power, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { AppTile } from "@/components/desktop/AppTile";
import { ExploredBattery } from "@/components/desktop/ExploredBattery";
import { TaskbarTooltip, useTaskbarTip } from "@/components/desktop/TaskbarTooltip";
import { WallpaperPicker } from "@/components/desktop/WallpaperPicker";
import { APP_MAP, type AppId } from "@/lib/apps";
import { VISIBLE_APPS, VISIBLE_DOCK_APPS } from "@/lib/apps-visible";
import { useClock } from "@/lib/hooks";
import { LOCALES } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useOS } from "@/lib/store/useOS";

export function Taskbar() {
  const { d, locale, setLocale } = useLocale();
  const { theme, toggleTheme } = useOS();
  const now = useClock();
  const [startOpen, setStartOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { tip, show, hide } = useTaskbarTip();

  /* Dismiss the Start menu on outside click or Escape. */
  useEffect(() => {
    if (!startOpen) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setStartOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setStartOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [startOpen]);

  const intl = locale === "ar" ? "ar-SA-u-nu-latn" : "en-US";
  const time = now?.toLocaleTimeString(intl, { hour: "2-digit", minute: "2-digit" }) ?? "--:--";
  const date =
    now?.toLocaleDateString(intl, { day: "2-digit", month: "2-digit", year: "numeric" }) ?? "";

  return (
    <div ref={rootRef}>
      <AnimatePresence>{startOpen && <StartMenu onClose={() => setStartOpen(false)} />}</AnimatePresence>

      {/* Rendered here, outside the scrolling app row, so it can't be clipped. */}
      <AnimatePresence>{tip && !startOpen && <TaskbarTooltip {...tip} />}</AnimatePresence>

      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong fixed inset-x-0 bottom-0 z-[900] flex items-center justify-between gap-2 px-2 sm:px-3"
        style={{ height: "var(--taskbar-h)", borderInline: "none", borderBottom: "none" }}
      >
        {/* ── Start ── */}
        <button
          type="button"
          onClick={() => {
            hide();
            setStartOpen((o) => !o);
          }}
          onMouseEnter={(e) => show(d.os.name, e.currentTarget)}
          onMouseLeave={hide}
          aria-label={d.os.name}
          aria-expanded={startOpen}
          className={`flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 transition-colors ${
            startOpen ? "bg-white/15" : "hover:bg-white/10"
          }`}
        >
          <Logo size={20} strokeWidth={3.2} />
          <span className="hidden text-[12.5px] font-semibold tracking-tight sm:inline">
            Sarah<span className="accent-text"> OS</span>
          </span>
        </button>

        {/* ── Pinned + running apps (centred, Windows 11 style) ── */}
        <div className="no-scrollbar flex flex-1 items-center justify-center gap-1 overflow-x-auto">
          {VISIBLE_DOCK_APPS.map((id) => (
            <TaskbarApp key={id} id={id} onTipShow={show} onTipHide={hide} />
          ))}
        </div>

        {/* ── System tray ── */}
        <div className="flex shrink-0 items-center gap-0.5">
          <ExploredBattery />

          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            onMouseEnter={(e) => show(d.menu.language, e.currentTarget)}
            onMouseLeave={hide}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/10"
          >
            <Languages size={14} className="opacity-75" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">{locale}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            onMouseEnter={(e) => show(d.menu.theme, e.currentTarget)}
            onMouseLeave={hide}
            className="rounded-lg p-2 transition-colors hover:bg-white/10"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {/* Clock — time over date, exactly like the Windows tray */}
          <div className="rounded-lg px-2 py-1 text-end leading-tight tabular-nums">
            <div className="text-[12px] font-medium">{time}</div>
            <div className="text-[10.5px] text-[var(--os-text-dim)]">{date}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Taskbar app button ────────────────────────────────────── */

function TaskbarApp({
  id,
  onTipShow,
  onTipHide,
}: {
  id: AppId;
  onTipShow: (label: string, el: HTMLElement | null) => void;
  onTipHide: () => void;
}) {
  const { d } = useLocale();
  const { openApp, focusWindow, minimizeWindow, windows } = useOS();
  const meta = APP_MAP[id];

  const instance = windows.find((w) => w.appId === id);
  const running = Boolean(instance);
  const active = Boolean(instance && !instance.minimized);

  const handleClick = () => {
    onTipHide();
    if (!instance) return openApp(id);
    if (instance.minimized) return focusWindow(instance.id);

    /* Clicking the frontmost app tucks it away — standard taskbar behaviour. */
    const isFront = windows.every((w) => w.minimized || w.z <= instance.z);
    if (isFront) minimizeWindow(instance.id);
    else focusWindow(instance.id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={(e) => onTipShow(d.apps[id], e.currentTarget)}
      onMouseLeave={onTipHide}
      aria-label={d.apps[id]}
      className={`group relative grid h-11 w-11 shrink-0 place-items-center rounded-lg transition-colors ${
        active ? "bg-white/14" : "hover:bg-white/10"
      }`}
    >
      <motion.span whileHover={{ y: -1.5 }} whileTap={{ scale: 0.92 }}>
        <AppTile appId={id} size={30} />
      </motion.span>

      {/* Running underline — grows when the window is focused */}
      <span
        className={`absolute bottom-[3px] h-[2.5px] rounded-full transition-all duration-250 ${
          running ? "opacity-90" : "w-0 opacity-0"
        } ${active ? "w-4" : "w-1.5"}`}
        style={{ background: "var(--os-accent)" }}
      />
    </button>
  );
}

/* ── Start menu ────────────────────────────────────────────── */

function StartMenu({ onClose }: { onClose: () => void }) {
  const { d, locale, setLocale } = useLocale();
  const { openApp, closeAll, restart, windows, theme, toggleTheme } = useOS();

  return (
    <motion.div
      role="menu"
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="glass-strong glass-edge os-scroll fixed bottom-[calc(var(--taskbar-h)_+_8px)] start-2 z-[901] max-h-[calc(100dvh_-_var(--taskbar-h)_-_1.5rem)] w-[min(420px,calc(100vw_-_1rem))] origin-bottom overflow-y-auto rounded-2xl p-3.5 sm:start-3"
      style={{ boxShadow: "var(--glass-shadow)" }}
    >
      <div className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--os-text-faint)]">
        {d.desktop.welcome}
      </div>

      {/* All apps — 5 across keeps the nine apps to two rows, so the panel
          stays short instead of towering over the desktop. */}
      <div className="grid grid-cols-5 gap-0.5">
        {VISIBLE_APPS.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => {
              openApp(app.id);
              onClose();
            }}
            className="flex flex-col items-center gap-1 rounded-lg px-0.5 py-2 transition-colors hover:bg-white/10"
          >
            <AppTile appId={app.id} size={32} />
            <span className="w-full truncate px-0.5 text-center text-[10px] font-medium">
              {d.apps[app.id]}
            </span>
          </button>
        ))}
      </div>

      <div className="my-2.5 h-px bg-[var(--glass-border)]" />

      <div className="mb-3">
        <WallpaperPicker />
      </div>

      {/* Quick settings */}
      <div className="flex flex-wrap items-center gap-1.5">
        <QuickAction
          icon={theme === "dark" ? Sun : Moon}
          onClick={() => {
            toggleTheme();
            onClose();
          }}
        >
          {theme === "dark" ? d.menu.light : d.menu.dark}
        </QuickAction>

        {LOCALES.filter((l) => l.code !== locale).map((l) => (
          <QuickAction
            key={l.code}
            badge={l.badge}
            onClick={() => {
              setLocale(l.code);
              onClose();
            }}
          >
            {l.native}
          </QuickAction>
        ))}

        {windows.length > 0 && (
          <QuickAction
            icon={X}
            onClick={() => {
              closeAll();
              onClose();
            }}
          >
            {d.menu.closeAll}
          </QuickAction>
        )}

        <QuickAction
          icon={Power}
          onClick={() => {
            onClose();
            restart();
          }}
        >
          {d.menu.restart}
        </QuickAction>
      </div>
    </motion.div>
  );
}

function QuickAction({
  children,
  icon: Icon,
  badge,
  onClick,
}: {
  children: React.ReactNode;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  badge?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-lg border border-[var(--glass-border)] px-2.5 py-1.5 text-[12px] transition-colors hover:bg-white/10"
    >
      {Icon ? (
        <Icon size={13} className="opacity-70" />
      ) : (
        <span className="text-[12px] font-semibold opacity-70">{badge}</span>
      )}
      {children}
    </button>
  );
}
