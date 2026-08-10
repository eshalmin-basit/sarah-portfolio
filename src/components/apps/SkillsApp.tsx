"use client";

import { motion } from "framer-motion";
import { Boxes, Sparkles, Terminal } from "lucide-react";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { AppShell, SectionTitle, T } from "@/components/ui/primitives";
import { professionalSkills, skillsIntro, technicalSkills, toolkit } from "@/lib/skills";
import { useT } from "@/lib/i18n/LocaleProvider";

/**
 * Skills reads as a "system inventory" rather than another card grid: tags for
 * capabilities, then an app-library tile grid for the toolkit. No proficiency
 * bars — Sarah gave a list, not percentages, and inventing them would be a lie
 * dressed up as data.
 */
export function SkillsApp() {
  const t = useT();

  return (
    <AppShell>
      {/* ── Intro ── */}
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-7 max-w-2xl"
      >
        <h2 className="text-2xl font-semibold tracking-tight">
          {t({ en: "Skills", ar: "المهارات" })}
        </h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--os-text-dim)]">
          <T v={skillsIntro} />
        </p>
      </motion.header>

      {/* ── Technical ── */}
      <section className="mb-7">
        <SectionTitle hint={`${technicalSkills.length}`}>
          <span className="inline-flex items-center gap-1.5">
            <Terminal size={12} /> {t({ en: "Technical Skills", ar: "المهارات التقنية" })}
          </span>
        </SectionTitle>

        <div className="grid gap-3.5 @2xl:grid-cols-2">
          {technicalSkills.map((group, gi) => (
            <TagGroup key={group.id} group={group} index={gi} />
          ))}
        </div>
      </section>

      {/* ── Creative & professional ──
          Same card treatment and same grid as the technical section: these
          carry equal weight in Sarah's profile, so they get equal billing. */}
      <section className="mb-7">
        <SectionTitle hint={`${professionalSkills.length}`}>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles size={12} />
            {t({ en: "Creative & Professional Skills", ar: "المهارات الإبداعية والمهنية" })}
          </span>
        </SectionTitle>

        <div className="grid gap-3.5 @2xl:grid-cols-2">
          {professionalSkills.map((group, gi) => (
            <TagGroup key={group.id} group={group} index={gi} />
          ))}
        </div>
      </section>

      {/* ── Toolkit ── */}
      <section>
        <SectionTitle hint={`${toolkit.length}`}>
          <span className="inline-flex items-center gap-1.5">
            <Boxes size={12} /> {t({ en: "My Toolkit", ar: "أدواتي" })}
          </span>
        </SectionTitle>

        <div className="grid grid-cols-3 gap-2 @xl:grid-cols-5 @4xl:grid-cols-7">
          {toolkit.map((tool, i) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.04 * i, duration: 0.3 }}
              whileHover={{ y: -4, scale: 1.06 }}
              className="group flex cursor-default flex-col items-center gap-1.5 rounded-xl p-2.5 transition-colors hover:bg-white/[0.07]"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-[14px] border transition-shadow duration-200"
                style={{
                  color: tool.hex,
                  borderColor: `${tool.hex}44`,
                  background: `linear-gradient(150deg, ${tool.hex}26, ${tool.hex}0d)`,
                  boxShadow: `0 0 0 0 ${tool.hex}00`,
                }}
              >
                <span
                  className="transition-[filter] duration-200 group-hover:[filter:drop-shadow(0_0_7px_currentColor)]"
                  style={{ lineHeight: 0 }}
                >
                  <ToolIcon tool={tool} size={24} />
                </span>
              </span>
              <span className="w-full truncate text-center text-[10.5px] font-medium leading-tight text-[var(--os-text-dim)]">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

/** Capability tags — a dense list reads better here than a row of meters. */
function TagGroup({
  group,
  index,
}: {
  group: (typeof technicalSkills)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="glass glass-edge relative overflow-hidden rounded-[var(--r-card)] p-4"
    >
      <div
        className="pointer-events-none absolute -end-10 -top-10 h-24 w-24 rounded-full opacity-30 blur-2xl"
        style={{ background: `linear-gradient(140deg, ${group.hue[0]}, ${group.hue[1]})` }}
      />
      <div className="relative mb-3 flex items-center gap-2.5">
        <span
          className="h-5 w-1 rounded-full"
          style={{ background: `linear-gradient(180deg, ${group.hue[0]}, ${group.hue[1]})` }}
        />
        <h4 className="text-[13.5px] font-semibold tracking-tight">
          <T v={group.label} />
        </h4>
      </div>
      <div className="relative flex flex-wrap gap-1.5">
        {group.items.map((item, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.03 + i * 0.022 }}
            className="rounded-full border px-2.5 py-1 text-[12px] font-medium leading-none"
            style={{
              borderColor: `${group.hue[0]}4d`,
              background: `linear-gradient(120deg, ${group.hue[0]}1f, ${group.hue[1]}1f)`,
              color: group.hue[0],
            }}
          >
            <T v={item} />
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
