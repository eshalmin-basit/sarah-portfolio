"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Target,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { FolderIcon } from "@/components/ui/FolderIcon";
import { AppShell, Card, ConfidentialDoc, SectionTitle, T } from "@/components/ui/primitives";
import { organizations, type L } from "@/lib/content";
import { events, eventsForOrg } from "@/lib/events";
import { useIsCoarsePointer } from "@/lib/hooks";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";
import { useWindowNav } from "@/lib/window-context";

/**
 * Three levels, like Projects:
 *   organisations → one organisation → one of its events
 * Events are folders inside the organisation because that's what they are —
 * work produced in a role, not standalone projects.
 */
export function ExperienceApp({ orgId, eventId }: { orgId?: string; eventId?: string }) {
  if (eventId) return <EventDetail id={eventId} />;
  const org = orgId ? organizations.find((o) => o.id === orgId) : undefined;
  return org ? <OrgDetail id={org.id} /> : <OrgList />;
}

/* ── Event detail ──────────────────────────────────────────── */

function EventDetail({ id }: { id: string }) {
  const t = useT();
  const ev = events.find((e) => e.id === id);

  if (!ev) {
    return (
      <AppShell>
        <p className="text-[13.5px] text-[var(--os-text-dim)]">
          {t({ en: "Event not found.", ar: "لم يتم العثور على الفعالية." })}
        </p>
      </AppShell>
    );
  }

  return (
    <div>
      <div
        className="relative flex h-36 items-end p-5 @xl:h-44 @xl:p-7"
        style={{ background: `linear-gradient(140deg, ${ev.hue[0]}, ${ev.hue[1]})` }}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 18px)",
          }}
        />
        <div className="relative text-white">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-85">
            <T v={ev.date} />
          </div>
          <h2 className="mt-1 text-xl font-semibold tracking-tight drop-shadow-sm @xl:text-2xl">
            <T v={ev.name} />
          </h2>
          <p className="mt-1 text-[13px] opacity-90">
            <T v={ev.summary} />
          </p>
        </div>
      </div>

      <AppShell>
        <p className="mb-6 max-w-3xl text-[13.5px] leading-relaxed text-[var(--os-text-dim)]">
          <T v={ev.detail} />
        </p>

        {ev.posts.length > 0 && (
          <div className="mb-7 flex flex-wrap gap-2.5">
            {ev.posts.map((href, i) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-1.5 rounded-full !border-[var(--glass-border-strong)] px-3.5 py-2 text-[12.5px] font-medium transition-transform hover:scale-[1.03]"
              >
                <ExternalLink size={14} />
                {ev.posts.length > 1
                  ? `${t({ en: "Coverage", ar: "التغطية" })} ${i + 1}`
                  : t({ en: "Coverage", ar: "التغطية" })}
              </a>
            ))}
          </div>
        )}

        {/* Photos are omitted entirely when none were supplied. */}
        {ev.photos.length > 0 && (
          <section>
            <SectionTitle hint={`${ev.photos.length}`}>
              {t({ en: "Photos", ar: "الصور" })}
            </SectionTitle>
            <div className="grid gap-3 @xl:grid-cols-3">
              {ev.photos.map((src, i) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={src}
                  src={src}
                  alt={`${t(ev.name)} — ${i + 1}`}
                  loading="lazy"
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

/* ── Organisation list ─────────────────────────────────────── */

function OrgList() {
  const { navigate } = useWindowNav();
  const t = useT();

  return (
    <AppShell>
      <SectionTitle hint={`${organizations.length}`}>
        {t({ en: "Organizations", ar: "الجهات" })}
      </SectionTitle>

      <div className="grid gap-3.5 @xl:grid-cols-2">
        {organizations.map((o, i) => (
          <Card
            key={o.id}
            interactive
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            whileHover={{ y: -4 }}
            onClick={() => navigate({ org: o.id })}
            className="group relative overflow-hidden p-5"
          >
            {/* Corner wash in the org's colour */}
            <div
              className="pointer-events-none absolute -end-10 -top-10 h-28 w-28 rounded-full opacity-30 blur-2xl transition-opacity duration-300 group-hover:opacity-55"
              style={{ background: `linear-gradient(140deg, ${o.hue[0]}, ${o.hue[1]})` }}
            />

            <div className="relative">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: `linear-gradient(140deg, ${o.hue[0]}, ${o.hue[1]})` }}
                />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--os-text-faint)]">
                  <T v={o.kind} />
                </span>
              </div>

              <h4 className="text-[16px] font-semibold leading-tight">
                <T v={o.name} />
              </h4>

              <div className="mt-1 flex items-center gap-1.5 text-[12px] text-[var(--os-text-faint)]">
                <CalendarDays size={12} />
                <T v={o.period} />
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-[var(--os-text-dim)]">
                <T v={o.summary} />
              </p>

              <div className="mt-3.5 flex items-center gap-1.5 text-[12px] font-medium accent-text">
                {t({ en: "Open", ar: "فتح" })}
                <ArrowUpRight size={13} className="rtl:-scale-x-100" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

/* ── Organisation detail ───────────────────────────────────── */

function OrgDetail({ id }: { id: string }) {
  const { d } = useLocale();
  const t = useT();
  const { navigate } = useWindowNav();
  const org = organizations.find((o) => o.id === id)!;
  const [active, setActive] = useState(org.tabs[0].id);
  const tab = org.tabs.find((x) => x.id === active) ?? org.tabs[0];
  const orgEvents = eventsForOrg(org.id);

  return (
    <div>
      {/* Header */}
      <div
        className="relative px-5 pb-4 pt-6 @xl:px-7"
        style={{ background: `linear-gradient(140deg, ${org.hue[0]}26, ${org.hue[1]}12)` }}
      >
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--os-text-faint)]">
          <T v={org.kind} /> · <T v={org.period} />
        </span>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight @xl:text-2xl">
          <T v={org.name} />
        </h2>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[var(--os-text-dim)]">
          <T v={org.summary} />
        </p>
      </div>

      {/* Tab bar */}
      <div className="no-scrollbar sticky top-0 z-10 flex gap-1 overflow-x-auto border-b border-[var(--glass-border)] bg-[var(--glass-fill)] px-3 backdrop-blur-xl @xl:px-5">
        {org.tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setActive(x.id)}
            className={`relative shrink-0 px-3 py-2.5 text-[12.5px] font-medium transition-colors ${
              active === x.id ? "text-[var(--os-text)]" : "text-[var(--os-text-faint)] hover:text-[var(--os-text-dim)]"
            }`}
          >
            <T v={x.label} />
            {active === x.id && (
              <motion.span
                layoutId={`tab-${org.id}`}
                className="absolute inset-x-2 -bottom-px h-[2px] rounded-full"
                style={{ background: `linear-gradient(90deg, ${org.hue[0]}, ${org.hue[1]})` }}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Events this organisation ran — folders, opened like anything else in
          the OS. Only rendered for organisations that actually have any. */}
      {orgEvents.length > 0 && (
        <div className="border-b border-[var(--glass-border)] px-5 py-5 @xl:px-7">
          <SectionTitle hint={`${orgEvents.length}`}>
            {t({ en: "Events & Activities", ar: "الفعاليات والأنشطة" })}
          </SectionTitle>
          <div className="grid grid-cols-2 gap-2 @xl:grid-cols-3 @4xl:grid-cols-4">
            {orgEvents.map((ev, i) => (
              <EventFolder
                key={ev.id}
                index={i}
                hue={ev.hue}
                label={t(ev.name)}
                sublabel={t(ev.date)}
                onOpen={() => navigate({ org: org.id, event: ev.id })}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tab body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
        >
          <AppShell>
            <div className="grid gap-6 @2xl:grid-cols-2">
              <BulletBlock
                icon={Target}
                title={t({ en: "Responsibilities", ar: "المسؤوليات" })}
                items={tab.responsibilities}
                hue={org.hue}
              />
              <BulletBlock
                icon={CheckCircle2}
                title={t({ en: "Achievements", ar: "الإنجازات" })}
                items={tab.achievements}
                hue={org.hue}
              />
            </div>

            {tab.outcomes.length > 0 && (
              <div className="mt-6">
                <BulletBlock
                  icon={TrendingUp}
                  title={t({ en: "Impact & Outcomes", ar: "الأثر والنتائج" })}
                  items={tab.outcomes}
                  hue={org.hue}
                />
              </div>
            )}

            {/* Photos — omitted entirely until real ones exist. */}
            {tab.photos.length > 0 && (
              <section className="mt-7">
                <SectionTitle>{t({ en: "Photos", ar: "الصور" })}</SectionTitle>
                <div className="grid gap-3 @xl:grid-cols-3">
                  {tab.photos.map((src, i) => (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      key={i}
                      src={src}
                      alt={`${t(org.name)} — ${i + 1}`}
                      className="w-full rounded-[var(--r-card)] border border-[var(--glass-border)] object-cover"
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Documents */}
            {tab.documents.length > 0 && (
              <section className="mt-7">
                <SectionTitle>{t({ en: "Documents", ar: "المستندات" })}</SectionTitle>
                <div className="grid gap-3 @xl:grid-cols-2">
                  {tab.documents.map((doc, i) =>
                    doc.confidential ? (
                      <ConfidentialDoc key={i} title={doc.title} note={doc.note} />
                    ) : (
                      <Card key={i} className="p-4">
                        <h4 className="text-[14px] font-semibold">
                          <T v={doc.title} />
                        </h4>
                        <p className="mt-1 text-[12.5px] text-[var(--os-text-dim)]">
                          <T v={doc.note} />
                        </p>
                        {doc.href && (
                          <a
                            href={doc.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block text-[12px] font-medium accent-text"
                          >
                            {d.common.preview}
                          </a>
                        )}
                      </Card>
                    ),
                  )}
                </div>
              </section>
            )}
          </AppShell>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Folder tile for an event, matching the Projects and Certificates idiom. */
function EventFolder({
  index,
  hue,
  label,
  sublabel,
  onOpen,
}: {
  index: number;
  hue: [string, string];
  label: string;
  sublabel: string;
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
      className={`group flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-colors ${
        selected
          ? "border-[var(--os-accent)]/50 bg-white/12"
          : "border-transparent hover:border-[var(--glass-border)] hover:bg-white/[0.07]"
      }`}
    >
      <FolderIcon size={58} hue={hue} open={hovered} />
      <span className="w-full min-w-0">
        <span className="line-clamp-2 block text-[12px] font-medium leading-tight">{label}</span>
        <span className="mt-0.5 block truncate text-[11px] text-[var(--os-text-faint)]">
          {sublabel}
        </span>
      </span>
    </motion.button>
  );
}

function BulletBlock({
  icon: Icon,
  title,
  items,
  hue,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  items: L[];
  hue: [string, string];
}) {
  if (items.length === 0) return null;

  return (
    <section>
      <SectionTitle>
        <span className="inline-flex items-center gap-1.5">
          <Icon size={12} /> {title}
        </span>
      </SectionTitle>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--os-text-dim)]"
          >
            <span
              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: `linear-gradient(140deg, ${hue[0]}, ${hue[1]})` }}
            />
            <T v={item} />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
