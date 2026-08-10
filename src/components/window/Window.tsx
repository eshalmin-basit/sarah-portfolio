"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Minus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { APP_MAP } from "@/lib/apps";
import { useIsMobile } from "@/lib/hooks";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { DESKTOP_TOP, TASKBAR_SPACE, useOS, type WinInstance } from "@/lib/store/useOS";
import { AppBackdrop } from "@/components/window/AppBackdrop";
import { AppGlyph } from "@/components/desktop/AppGlyph";
import { NAVIGABLE_APPS, useViewLabel, WindowProvider } from "@/lib/window-context";

const MIN_W = 340;
const MIN_H = 260;

export function Window({ win, children }: { win: WinInstance; children: React.ReactNode }) {
  const { d } = useLocale();
  const isMobile = useIsMobile();
  const { focusWindow, closeWindow, minimizeWindow, toggleMaximize, setGeometry } = useOS();
  const [interacting, setInteracting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const meta = APP_MAP[win.appId];
  const surface = meta.surface;
  const view = win.history[win.cursor];

  /* Every drill-down starts at the top of the page, like a fresh folder. */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [win.cursor]);

  /* Shared pointer-drag driver for both moving and resizing. */
  const startGesture = useCallback(
    (e: React.PointerEvent, mode: "move" | "resize") => {
      if (isMobile || (mode === "move" && win.maximized)) return;
      e.preventDefault();
      focusWindow(win.id);
      setInteracting(true);
      document.body.classList.add("dragging");

      const startX = e.clientX;
      const startY = e.clientY;
      const origin = { x: win.x, y: win.y, w: win.w, h: win.h };

      const onMove = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;

        if (mode === "move") {
          setGeometry(win.id, {
            // Keep at least a title-bar's worth of window reachable on every edge.
            x: Math.min(Math.max(dx + origin.x, 40 - origin.w), window.innerWidth - 40),
            y: Math.min(
              Math.max(dy + origin.y, 0),
              window.innerHeight - TASKBAR_SPACE,
            ),
          });
        } else {
          setGeometry(win.id, {
            w: Math.max(MIN_W, Math.min(origin.w + dx, window.innerWidth - origin.x - 8)),
            h: Math.max(MIN_H, Math.min(origin.h + dy, window.innerHeight - origin.y - 8)),
          });
        }
      };

      const onUp = () => {
        setInteracting(false);
        document.body.classList.remove("dragging");
        document.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerup", onUp);
      };

      document.addEventListener("pointermove", onMove);
      document.addEventListener("pointerup", onUp);
    },
    [isMobile, win, focusWindow, setGeometry],
  );

  const lastTap = useRef(0);

  /* Mobile: a full-height sheet. Desktop: a free-floating panel. */
  const geometry = isMobile
    ? {
        left: 0,
        top: DESKTOP_TOP,
        width: "100%",
        height: `calc(100% - ${DESKTOP_TOP + TASKBAR_SPACE}px)`,
      }
    : { left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <motion.div
      role="dialog"
      aria-label={d.apps[win.appId]}
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{
        opacity: win.minimized ? 0 : 1,
        scale: win.minimized ? 0.86 : 1,
        y: win.minimized ? 90 : 0,
        pointerEvents: win.minimized ? "none" : "auto",
      }}
      exit={{ opacity: 0, scale: 0.94, y: 14 }}
      transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.7 }}
      onPointerDown={() => focusWindow(win.id)}
      className="glass-edge pointer-events-auto absolute flex flex-col overflow-hidden rounded-[var(--r-window)]"
      style={{
        ...geometry,
        zIndex: win.z,
        /* Opaque, app-specific surface. Overriding the global tokens here
           re-themes every nested component without touching one of them. */
        background: surface.bg,
        border: `1px solid ${surface.border}`,
        ["--glass-fill" as string]: surface.panel,
        ["--glass-fill-strong" as string]: surface.panelStrong,
        ["--glass-border" as string]: surface.border,
        ["--glass-border-strong" as string]: surface.borderStrong,
        ["--os-text" as string]: surface.text,
        ["--os-text-dim" as string]: surface.textDim,
        ["--os-text-faint" as string]: surface.textFaint,
        ["--os-accent" as string]: surface.accent,
        ["--os-accent-2" as string]: surface.accent2,
        color: surface.text,
        boxShadow: "var(--glass-shadow)",
        transition: interacting
          ? "none"
          : "left .28s cubic-bezier(.16,1,.3,1), top .28s cubic-bezier(.16,1,.3,1), width .28s cubic-bezier(.16,1,.3,1), height .28s cubic-bezier(.16,1,.3,1)",
      }}
    >
      {/* ---- Title bar ---- */}
      <div
        onPointerDown={(e) => startGesture(e, "move")}
        onDoubleClick={() => !isMobile && toggleMaximize(win.id)}
        onTouchEnd={() => {
          const now = Date.now();
          if (now - lastTap.current < 300) toggleMaximize(win.id);
          lastTap.current = now;
        }}
        className={`group/bar relative flex h-11 shrink-0 items-center gap-2 border-b border-[var(--glass-border)] px-3 ${
          isMobile ? "" : win.maximized ? "cursor-default" : "cursor-grab"
        }`}
        style={{ background: surface.chrome }}
      >
        {/* Traffic lights */}
        <div className="flex items-center gap-2.5" onPointerDown={(e) => e.stopPropagation()}>
          <TrafficLight
            color="#ff5f57"
            label={d.window.close}
            icon={X}
            onClick={() => closeWindow(win.id)}
          />
          <TrafficLight
            color="#febc2e"
            label={d.window.minimize}
            icon={Minus}
            onClick={() => minimizeWindow(win.id)}
          />
          <TrafficLight
            color="#28c840"
            label={win.maximized ? d.window.restore : d.window.maximize}
            icon={Maximize2}
            onClick={() => toggleMaximize(win.id)}
          />
        </div>

        {/* Centred title — absolutely positioned so it stays centred regardless of RTL */}
        <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2">
          <AppGlyph id={win.appId} size={15} />
          <span className="max-w-[55%] truncate text-[12.5px] font-medium tracking-tight">
            {d.apps[win.appId]}
          </span>
        </div>
      </div>

      {/* ---- Path bar (folder-style apps only) ---- */}
      {NAVIGABLE_APPS.has(win.appId) && <PathBar win={win} />}

      {/* ---- Content ---- */}
      <div
        ref={scrollRef}
        className="os-scroll @container relative flex-1 overflow-y-auto overflow-x-hidden overscroll-contain"
      >
        <AppBackdrop appId={win.appId} />

        <div className="relative z-[1]">
          <WindowProvider winId={win.id} view={view}>
            {/* "wait" so the outgoing folder is gone before the next one
                arrives — crossfading two different file listings on top of
                each other looks like a rendering bug. */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={win.cursor}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </WindowProvider>
        </div>
      </div>

      {/* ---- Resize grip ---- */}
      {!isMobile && !win.maximized && (
        <div
          onPointerDown={(e) => startGesture(e, "resize")}
          className="absolute bottom-0 end-0 z-10 h-4 w-4 cursor-nwse-resize rtl:cursor-nesw-resize"
          style={{ touchAction: "none" }}
        >
          <svg viewBox="0 0 16 16" className="h-full w-full opacity-30 rtl:-scale-x-100">
            <path
              d="M15 6 L6 15 M15 11 L11 15"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

/** Explorer-style back / forward / breadcrumb strip. */
function PathBar({ win }: { win: WinInstance }) {
  const { goBack, goForward, goToIndex } = useOS();
  const label = useViewLabel();

  const canBack = win.cursor > 0;
  const canForward = win.cursor < win.history.length - 1;
  const trail = win.history.slice(0, win.cursor + 1);

  return (
    <div className="flex h-9 shrink-0 items-center gap-1 border-b border-[var(--glass-border)] px-2.5">
      <NavArrow dir="back" disabled={!canBack} onClick={() => goBack(win.id)} />
      <NavArrow dir="forward" disabled={!canForward} onClick={() => goForward(win.id)} />

      <div className="no-scrollbar ms-1.5 flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto">
        {trail.map((v, i) => {
          const isLast = i === trail.length - 1;
          return (
            <span key={i} className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                disabled={isLast}
                onClick={() => goToIndex(win.id, i)}
                className={`max-w-[190px] truncate rounded-md px-1.5 py-1 text-[12px] transition-colors ${
                  isLast
                    ? "font-medium text-[var(--os-text)]"
                    : "text-[var(--os-text-dim)] hover:bg-white/10 hover:text-[var(--os-text)]"
                }`}
              >
                {label(v)}
              </button>
              {!isLast && (
                <ChevronRight
                  size={12}
                  className="shrink-0 text-[var(--os-text-faint)] rtl:-scale-x-100"
                />
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function NavArrow({
  dir,
  disabled,
  onClick,
}: {
  dir: "back" | "forward";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = dir === "back" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir}
      className="grid h-6 w-6 shrink-0 place-items-center rounded-md transition-colors hover:bg-white/10 disabled:pointer-events-none disabled:opacity-25"
    >
      <Icon size={15} className="rtl:-scale-x-100" />
    </button>
  );
}

function TrafficLight({
  color,
  label,
  icon: Icon,
  onClick,
}: {
  color: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-[15px] w-[15px] place-items-center rounded-full text-black/60 transition-transform hover:scale-110 active:scale-90"
      style={{ background: color, boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.2)" }}
    >
      <span className="opacity-0 transition-opacity duration-100 group-hover/bar:opacity-100">
        <Icon size={10} strokeWidth={3.5} />
      </span>
    </button>
  );
}
