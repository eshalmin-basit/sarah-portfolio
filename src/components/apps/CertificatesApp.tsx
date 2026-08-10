"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Download, X } from "lucide-react";
import { useState } from "react";
import { CertificateFileIcon, FolderIcon } from "@/components/ui/FolderIcon";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { AppShell, SectionTitle, T } from "@/components/ui/primitives";
import {
  CERTIFICATE_CATEGORIES,
  certificates,
  type CertificateCategory,
} from "@/lib/content";
import { useIsCoarsePointer } from "@/lib/hooks";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";
import { useWindowNav } from "@/lib/window-context";

/**
 * Same Explorer model as Projects: category folders at the root, then the
 * certificates themselves. The leaves are drawn as *documents* rather than
 * folders — in Explorer, folders contain files, and a certificate is a file.
 */
export function CertificatesApp({ category }: { category?: string }) {
  return category ? (
    <CategoryFolder category={category as CertificateCategory} />
  ) : (
    <CategoryRoot />
  );
}

/* ── Level 1: category folders ─────────────────────────────── */

function CategoryRoot() {
  const { navigate } = useWindowNav();
  const t = useT();

  return (
    <AppShell>
      <header className="mb-5">
        <h2 className="text-2xl font-semibold tracking-tight">
          {t({ en: "Certificates", ar: "الشهادات" })}
        </h2>
        <p className="mt-1.5 text-[13px] text-[var(--os-text-dim)]">
          {t({
            en: `${certificates.length} credentials across training, coursework, volunteering and participation.`,
            ar: `${certificates.length} شهادة تشمل التدريب والدورات والتطوع والمشاركات.`,
          })}
        </p>
      </header>

      <SectionTitle hint={`${CERTIFICATE_CATEGORIES.length} ${t({ en: "folders", ar: "مجلدات" })}`}>
        {t({ en: "Library", ar: "المكتبة" })}
      </SectionTitle>

      <div className="grid gap-3 @xl:grid-cols-2">
        {CERTIFICATE_CATEGORIES.map((cat, i) => {
          const items = certificates.filter((c) => c.category === cat.id);
          return (
            <Tile
              key={cat.id}
              index={i}
              wide
              icon={<FolderIcon size={64} hue={FOLDER_HUES[cat.id]} />}
              hoverIcon={<FolderIcon size={64} hue={FOLDER_HUES[cat.id]} open />}
              label={t(cat.label)}
              sublabel={`${items.length} ${t(countLabel(items.length))}`}
              onOpen={() => navigate({ cat: cat.id })}
            />
          );
        })}
      </div>
    </AppShell>
  );
}

/**
 * Arabic counted nouns don't work like English: 1 takes the singular, 3–10 take
 * the plural, and 11+ revert to the singular. Getting "1 certificates" or
 * "4 شهادة" on screen is the kind of small wrongness that undermines the rest.
 */
function countLabel(n: number) {
  return {
    en: n === 1 ? "certificate" : "certificates",
    ar: n === 1 ? "شهادة" : n <= 10 ? "شهادات" : "شهادة",
  };
}

const FOLDER_HUES: Record<CertificateCategory, [string, string]> = {
  excellence: ["#fde68a", "#d97706"],
  training: ["#ffd97a", "#e8a020"],
  courses: ["#8fd0ff", "#3b82f6"],
  volunteering: ["#7bead9", "#0d9488"],
  participation: ["#d9b0ff", "#9333ea"],
};

/* ── Level 2: the certificates in that folder ──────────────── */

function CategoryFolder({ category }: { category: CertificateCategory }) {
  const { d } = useLocale();
  const t = useT();
  const [preview, setPreview] = useState<string | null>(null);

  const meta =
    CERTIFICATE_CATEGORIES.find((c) => c.id === category) ?? CERTIFICATE_CATEGORIES[0];
  const items = certificates.filter((c) => c.category === category);
  const active = preview ? certificates.find((c) => c.id === preview) : null;

  return (
    <AppShell>
      <SectionTitle hint={`${items.length} ${t({ en: "items", ar: "عنصرًا" })}`}>
        <T v={meta.label} />
      </SectionTitle>

      <div className="grid grid-cols-2 gap-2 @xl:grid-cols-3 @4xl:grid-cols-4">
        {items.map((c, i) => (
          <Tile
            key={c.id}
            index={i}
            icon={<CertificateFileIcon size={62} hue={c.hue} />}
            label={t(c.title)}
            sublabel={t(c.date)}
            badge={
              c.verify ? (
                <BadgeCheck size={11} className="text-black/70" strokeWidth={2.6} />
              ) : undefined
            }
            badgeColor={c.hue[0]}
            onOpen={() => (c.file ? setPreview(c.id) : c.verify && window.open(c.verify, "_blank"))}
          />
        ))}
      </div>

      {/* Inline preview */}
      <AnimatePresence>
        {active?.file && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong glass-edge os-scroll relative max-h-full w-full max-w-3xl overflow-y-auto rounded-[var(--r-window)]"
              style={{ boxShadow: "var(--glass-shadow)" }}
            >
              <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-[var(--glass-border)] bg-[var(--glass-fill)] px-4 py-2.5 backdrop-blur-xl">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium">
                    <T v={active.title} />
                  </span>
                  <span className="block truncate text-[11px] text-[var(--os-text-faint)]">
                    <T v={active.issuer} /> · <T v={active.date} />
                  </span>
                </span>

                {active.verify && (
                  <a
                    href={active.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-[var(--glass-border-strong)] px-2.5 py-1.5 text-[11.5px] font-medium transition-colors hover:bg-[var(--glass-fill-strong)] @xl:inline-flex"
                  >
                    <BadgeCheck size={12} />
                    {t({ en: "Verify", ar: "تحقّق" })}
                  </a>
                )}
                <a
                  href={active.file}
                  download
                  className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-[var(--glass-border-strong)] px-2.5 py-1.5 text-[11.5px] font-medium transition-colors hover:bg-[var(--glass-fill-strong)] @xl:inline-flex"
                >
                  <Download size={12} />
                  {d.common.download}
                </a>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label={d.common.close}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/12"
                >
                  <X size={15} />
                </button>
              </div>

              <PdfViewer file={active.file} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

/* ── Shared Explorer tile ──────────────────────────────────── */

function Tile({
  index,
  icon,
  hoverIcon,
  label,
  sublabel,
  wide,
  badge,
  badgeColor,
  onOpen,
}: {
  index: number;
  icon: React.ReactNode;
  hoverIcon?: React.ReactNode;
  label: string;
  sublabel: string;
  wide?: boolean;
  badge?: React.ReactNode;
  badgeColor?: string;
  onOpen: () => void;
}) {
  const coarse = useIsCoarsePointer();
  const [selected, setSelected] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => {
        setSelected(true);
        if (coarse) onOpen();
      }}
      onDoubleClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onBlur={() => setSelected(false)}
      className={`group flex items-center rounded-xl border text-start transition-colors ${
        wide ? "gap-4 p-4" : "flex-col gap-1.5 p-3 text-center"
      } ${
        selected
          ? "border-[var(--os-accent)]/50 bg-white/12"
          : "border-transparent hover:border-[var(--glass-border)] hover:bg-white/[0.07]"
      }`}
    >
      <span className="relative shrink-0">
        {hovered && hoverIcon ? hoverIcon : icon}
        {badge && (
          <span
            className="absolute -end-0.5 bottom-1 grid h-4 w-4 place-items-center rounded-full border border-black/20"
            style={{ background: badgeColor }}
          >
            {badge}
          </span>
        )}
      </span>

      <span className={wide ? "min-w-0 flex-1" : "w-full min-w-0"}>
        <span
          className={`block font-medium leading-tight ${
            wide ? "text-[15px]" : "line-clamp-2 text-[12px]"
          }`}
        >
          {label}
        </span>
        <span
          className={`mt-0.5 block text-[11px] leading-snug text-[var(--os-text-faint)] ${
            wide ? "" : "truncate"
          }`}
        >
          {sublabel}
        </span>
      </span>
    </motion.button>
  );
}
