"use client";

import { motion } from "framer-motion";
import { ImageIcon, Lock } from "lucide-react";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";
import type { L } from "@/lib/content";

/** Standard padded shell every app screen sits inside. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return <div className="p-5 @xl:p-7">{children}</div>;
}

export function SectionTitle({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--os-text-faint)]">
        {children}
      </h3>
      {hint && <span className="text-[11px] text-[var(--os-text-faint)]">{hint}</span>}
    </div>
  );
}

export function Card({
  children,
  className = "",
  interactive = false,
  ...rest
}: React.ComponentProps<typeof motion.div> & { interactive?: boolean }) {
  return (
    <motion.div
      {...rest}
      className={`glass glass-edge rounded-[var(--r-card)] ${
        interactive
          ? "cursor-pointer transition-colors duration-200 hover:!border-[var(--glass-border-strong)] hover:!bg-[var(--glass-fill-strong)]"
          : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Chip({ children, hue }: { children: React.ReactNode; hue?: [string, string] }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11.5px] font-medium leading-none"
      style={
        hue
          ? {
              borderColor: `${hue[0]}55`,
              background: `linear-gradient(120deg, ${hue[0]}22, ${hue[1]}22)`,
              color: hue[0],
            }
          : {
              borderColor: "var(--glass-border-strong)",
              background: "var(--glass-fill)",
              color: "var(--os-text-dim)",
            }
      }
    >
      {children}
    </span>
  );
}

/** Bilingual text helper — `<T v={someField} />`. */
export function T({ v }: { v: L | string }) {
  const t = useT();
  return <>{t(v)}</>;
}

/**
 * Stands in for an image that hasn't been supplied yet. Deterministic gradient
 * so the layout looks intentional rather than broken while content is pending.
 */
export function ImagePlaceholder({
  hue = ["#60a5fa", "#a78bfa"],
  label,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  hue?: [string, string];
  label?: React.ReactNode;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-[var(--r-card)] ${ratio} ${className}`}
      style={{ background: `linear-gradient(140deg, ${hue[0]}2e, ${hue[1]}2e)` }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 10px, transparent 10px 20px)",
        }}
      />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <ImageIcon size={20} className="opacity-45" />
        {label && (
          <span className="text-[11.5px] leading-snug text-[var(--os-text-faint)]">{label}</span>
        )}
      </div>
    </div>
  );
}

/**
 * Confidential material: shows the *shape* of a document — redacted lines,
 * a lock, and the reason it can't be displayed — without leaking content.
 */
export function ConfidentialDoc({
  title,
  note,
  role,
  purpose,
}: {
  title: L | string;
  note?: L | string;
  role?: L | string;
  purpose?: L | string;
}) {
  const { d } = useLocale();

  return (
    <Card className="overflow-hidden">
      {/* Redacted "page" */}
      <div className="relative h-32 overflow-hidden border-b border-[var(--glass-border)] bg-[var(--glass-fill)] p-4">
        <div className="space-y-2 opacity-30 blur-[2.5px]">
          <div className="h-2.5 w-1/3 rounded-full bg-current" />
          <div className="h-1.5 w-full rounded-full bg-current" />
          <div className="h-1.5 w-[92%] rounded-full bg-current" />
          <div className="h-1.5 w-[78%] rounded-full bg-current" />
          <div className="h-1.5 w-[88%] rounded-full bg-current" />
          <div className="h-1.5 w-[60%] rounded-full bg-current" />
        </div>

        <div className="absolute inset-0 grid place-items-center">
          <span className="glass-strong flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em]">
            <Lock size={11} />
            {d.common.confidential}
          </span>
        </div>
      </div>

      <div className="space-y-2 p-4">
        <h4 className="text-[14px] font-semibold leading-snug">
          <T v={title} />
        </h4>
        {note && (
          <p className="text-[12.5px] leading-relaxed text-[var(--os-text-dim)]">
            <T v={note} />
          </p>
        )}
        {role && (
          <p className="text-[12px] text-[var(--os-text-dim)]">
            <span className="text-[var(--os-text-faint)]">{d.common.role}: </span>
            <T v={role} />
          </p>
        )}
        {purpose && (
          <p className="text-[12px] text-[var(--os-text-dim)]">
            <T v={purpose} />
          </p>
        )}
        <p className="border-t border-[var(--glass-border)] pt-2.5 text-[11px] italic leading-relaxed text-[var(--os-text-faint)]">
          {d.common.confidentialNote}
        </p>
      </div>
    </Card>
  );
}

/** lucide dropped its brand glyphs, so the GitHub mark lives here. */
export function GithubMark({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

/** Small labelled key/value row used across About and Experience. */
export function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--os-text-faint)]">
        {label}
      </div>
      <div className="text-[13.5px] leading-relaxed text-[var(--os-text-dim)]">{children}</div>
    </div>
  );
}
