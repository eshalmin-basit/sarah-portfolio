"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderOpen, Paperclip, Play } from "lucide-react";
import { useState } from "react";
import { FolderIcon } from "@/components/ui/FolderIcon";
import {
  AppShell,
  Chip,
  GithubMark,
  ImagePlaceholder,
  SectionTitle,
  T,
} from "@/components/ui/primitives";
import { PROJECT_CATEGORIES, projects, type ProjectCategory } from "@/lib/content";
import { useIsCoarsePointer } from "@/lib/hooks";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";
import { useWindowNav } from "@/lib/window-context";

/**
 * Three levels, like drilling into folders in File Explorer:
 *   root → category folder → project detail
 * Navigation runs through the window's own history, so back/forward and the
 * breadcrumb work without any extra state.
 */
export function ProjectsApp({ category, projectId }: { category?: string; projectId?: string }) {
  if (projectId) return <ProjectDetail id={projectId} />;
  if (category) return <CategoryFolder category={category as ProjectCategory} />;
  return <CategoryRoot />;
}

/* ── Level 1: the two category folders ─────────────────────── */

function CategoryRoot() {
  const { navigate } = useWindowNav();
  const t = useT();

  return (
    <AppShell>
      <SectionTitle hint={`${PROJECT_CATEGORIES.length} ${t({ en: "folders", ar: "مجلدات" })}`}>
        {t({ en: "Projects", ar: "المشاريع" })}
      </SectionTitle>

      <div className="grid gap-3 @xl:grid-cols-2">
        {PROJECT_CATEGORIES.map((cat, i) => {
          const count = projects.filter((p) => p.category === cat.id).length;
          return (
            <FolderTile
              key={cat.id}
              index={i}
              hue={cat.hue}
              label={t(cat.name)}
              sublabel={`${count} ${t({ en: "items", ar: "عنصرًا" })} · ${t(cat.description)}`}
              wide
              onOpen={() => navigate({ cat: cat.id })}
            />
          );
        })}
      </div>
    </AppShell>
  );
}

/* ── Level 2: projects inside a category, as folders ───────── */

function CategoryFolder({ category }: { category: ProjectCategory }) {
  const { navigate } = useWindowNav();
  const t = useT();
  const meta = PROJECT_CATEGORIES.find((c) => c.id === category) ?? PROJECT_CATEGORIES[0];
  const items = projects.filter((p) => p.category === category);

  return (
    <AppShell>
      <SectionTitle hint={`${items.length} ${t({ en: "items", ar: "عنصرًا" })}`}>
        {t(meta.name)}
      </SectionTitle>

      <div className="grid grid-cols-2 gap-2 @xl:grid-cols-3 @4xl:grid-cols-4">
        {items.map((p, i) => (
          <FolderTile
            key={p.id}
            index={i}
            hue={p.cover}
            label={t(p.name)}
            sublabel={t(p.course)}
            hasFiles={Boolean(p.files)}
            onOpen={() => navigate({ cat: category, id: p.id })}
          />
        ))}
      </div>
    </AppShell>
  );
}

/* ── Shared folder tile ────────────────────────────────────── */

function FolderTile({
  index,
  hue,
  label,
  sublabel,
  wide,
  hasFiles,
  onOpen,
}: {
  index: number;
  hue: [string, string];
  label: string;
  sublabel: string;
  wide?: boolean;
  /** Shows a paperclip so it's obvious the project has downloadable files. */
  hasFiles?: boolean;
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
      transition={{ delay: index * 0.045, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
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
      <span className="relative">
        <FolderIcon size={wide ? 64 : 62} hue={hue} open={hovered} />
        {hasFiles && (
          <span
            className="absolute -end-0.5 bottom-1 grid h-4 w-4 place-items-center rounded-full border border-black/20"
            style={{ background: hue[0] }}
            title="Project files available"
          >
            <Paperclip size={9} className="text-black/70" strokeWidth={2.6} />
          </span>
        )}
      </span>

      <span className={wide ? "min-w-0 flex-1" : "w-full min-w-0"}>
        <span
          className={`block font-medium leading-tight ${
            wide ? "text-[15px]" : "truncate text-[12.5px]"
          }`}
        >
          {label}
        </span>
        <span
          className={`mt-0.5 block text-[11.5px] leading-snug text-[var(--os-text-faint)] ${
            wide ? "" : "truncate"
          }`}
        >
          {sublabel}
        </span>
      </span>
    </motion.button>
  );
}

/* ── Level 3: the project itself ───────────────────────────── */

function ProjectDetail({ id }: { id: string }) {
  const { d } = useLocale();
  const t = useT();
  const p = projects.find((x) => x.id === id);

  if (!p) {
    return (
      <AppShell>
        <p className="text-[13.5px] text-[var(--os-text-dim)]">
          {t({ en: "Project not found.", ar: "لم يتم العثور على المشروع." })}
        </p>
      </AppShell>
    );
  }

  const blocks = [
    { label: d.common.overview, value: p.overview },
    { label: d.common.problem, value: p.problem },
    { label: d.common.solution, value: p.solution },
    { label: d.common.role, value: p.role },
  ];

  return (
    <div>
      {/* Hero */}
      <div
        className="relative flex h-40 items-end p-5 @xl:h-48 @xl:p-7"
        style={{ background: `linear-gradient(140deg, ${p.cover[0]}, ${p.cover[1]})` }}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 18px)",
          }}
        />
        <div className="relative text-white">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-80">
            {t(p.course)}
            {p.year && ` · ${p.year}`}
          </div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight drop-shadow-sm @xl:text-3xl">
            <T v={p.name} />
          </h2>
          <p className="mt-1 text-[13.5px] opacity-90">
            <T v={p.tagline} />
          </p>
        </div>
      </div>

      <AppShell>
        {/* Links */}
        {(p.github || p.demo || p.video || p.files || p.posts?.length) && (
          <div className="mb-6 flex flex-wrap gap-2.5">
            {p.files && (
              <LinkButton
                href={p.files}
                icon={FolderOpen}
                label={t({ en: "Project Files", ar: "ملفات المشروع" })}
                primary
              />
            )}
            {p.demo && <LinkButton href={p.demo} icon={ArrowUpRight} label={d.common.demo} />}
            {p.github && <LinkButton href={p.github} icon={GithubMark} label={d.common.github} />}
            {p.video && <LinkButton href={p.video} icon={Play} label="Demo video" />}
            {p.posts?.map((href, i) => (
              <LinkButton
                key={href}
                href={href}
                icon={ExternalLink}
                label={
                  p.posts!.length > 1
                    ? `${t({ en: "Coverage", ar: "التغطية" })} ${i + 1}`
                    : t({ en: "Coverage", ar: "التغطية" })
                }
              />
            ))}
          </div>
        )}

        {/* Narrative */}
        <div className="mb-7 grid gap-5 @xl:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.label}>
              <SectionTitle>{b.label}</SectionTitle>
              <p className="text-[13.5px] leading-relaxed text-[var(--os-text-dim)]">
                <T v={b.value} />
              </p>
            </div>
          ))}
        </div>

        {/* Tech */}
        <section className="mb-7">
          <SectionTitle>{d.common.tech}</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <Chip key={tech} hue={p.cover}>
                {tech}
              </Chip>
            ))}
          </div>
        </section>

        {/* Screenshots — the whole section is omitted when there are none.
            An empty placeholder grid reads as an unfinished site, which is
            worse than simply not mentioning screenshots at all. */}
        {p.screenshots.length > 0 && (
          <section>
            <SectionTitle>{d.common.screenshots}</SectionTitle>
            <div className="grid gap-3 @xl:grid-cols-2">
              {p.screenshots.map((src, i) => (
                <motion.img
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.08 }}
                  src={src}
                  alt={`${t(p.name)} — ${i + 1}`}
                  className="w-full rounded-[var(--r-card)] border border-[var(--glass-border)] object-cover"
                />
              ))}
            </div>
          </section>
        )}
      </AppShell>
    </div>
  );
}

function LinkButton({
  href,
  icon: Icon,
  label,
  primary,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-transform hover:scale-[1.03] ${
        primary ? "text-[#04060f]" : "glass !border-[var(--glass-border-strong)]"
      }`}
      style={
        primary
          ? { background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))" }
          : undefined
      }
    >
      <Icon size={14} />
      {label}
    </a>
  );
}
