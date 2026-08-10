"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Languages, MapPin, Quote, Sparkles, Trophy } from "lucide-react";
import { useState } from "react";
import { AppShell, Card, Chip, SectionTitle, T } from "@/components/ui/primitives";
import { profile } from "@/lib/content";
import { useT } from "@/lib/i18n/LocaleProvider";

export function AboutApp() {
  const t = useT();
  const [imgOk, setImgOk] = useState(true);

  return (
    <AppShell>
      {/* ── Header ── */}
      <div className="mb-7 flex flex-col items-center gap-5 text-center @xl:flex-row @xl:items-start @xl:text-start">
        <div className="relative shrink-0">
          <div
            className="absolute -inset-1.5 rounded-full opacity-60 blur-lg"
            style={{ background: "linear-gradient(135deg, var(--os-accent), var(--os-accent-2))" }}
          />
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-white/25 bg-[var(--glass-fill-strong)]">
            {profile.photo && imgOk ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={profile.photo}
                alt={t(profile.name)}
                onError={() => setImgOk(false)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="grid h-full w-full place-items-center text-3xl font-semibold text-white"
                style={{
                  background: "linear-gradient(140deg, var(--os-accent), var(--os-accent-2))",
                }}
              >
                {t(profile.name).charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-semibold tracking-tight @xl:text-[1.7rem]">
            <T v={profile.name} />
          </h2>
          <p className="mt-0.5 text-[13.5px] font-medium accent-text">
            <T v={profile.title} />
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-[var(--os-text-faint)]">
            <MapPin size={12} />
            <T v={profile.location} />
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--os-text-dim)]">
            <T v={profile.intro} />
          </p>
        </div>
      </div>

      {/* ── Summary ── */}
      <Card className="mb-6 space-y-3 p-5">
        {profile.summary.map((para, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.06, duration: 0.35 }}
            className="text-[13.5px] leading-relaxed text-[var(--os-text-dim)]"
          >
            <T v={para} />
          </motion.p>
        ))}
      </Card>

      {/* ── Education ── */}
      <section className="mb-6">
        <SectionTitle>
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap size={12} /> {t({ en: "Education", ar: "التعليم" })}
          </span>
        </SectionTitle>
        <div className="grid gap-2.5">
          {profile.education.map((e, i) => (
            <Card
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex flex-wrap items-center justify-between gap-2 p-4"
            >
              <div className="min-w-0">
                <div className="text-[14px] font-medium">
                  <T v={e.degree} />
                </div>
                <div className="text-[12.5px] text-[var(--os-text-dim)]">
                  <T v={e.school} />
                </div>
              </div>
              <div className="text-end">
                <div className="text-[12px] text-[var(--os-text-dim)]">
                  <T v={e.period} />
                </div>
                <div className="text-[11.5px] text-[var(--os-text-faint)]">
                  <T v={e.note} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Coursework ── */}
      <section className="mb-6">
        <SectionTitle hint={`${profile.coursework.length}`}>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={12} /> {t({ en: "Key Coursework", ar: "أبرز المقررات" })}
          </span>
        </SectionTitle>
        <div className="flex flex-wrap gap-1.5">
          {profile.coursework.map((c, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.03 + i * 0.025 }}
            >
              <Chip>
                <T v={c} />
              </Chip>
            </motion.span>
          ))}
        </div>
      </section>

      {/* ── Expertise + Interests ── */}
      <div className="mb-6 grid gap-6 @xl:grid-cols-2">
        <section>
          <SectionTitle>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={12} /> {t({ en: "Expertise", ar: "مجالات الخبرة" })}
            </span>
          </SectionTitle>
          <ul className="space-y-2">
            {profile.expertise.map((x, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
                className="flex items-start gap-2.5 text-[13.5px] text-[var(--os-text-dim)]"
              >
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: "var(--os-accent)" }}
                />
                <T v={x} />
              </motion.li>
            ))}
          </ul>
        </section>

        <section>
          <SectionTitle>{t({ en: "Interests", ar: "الاهتمامات" })}</SectionTitle>
          <div className="mb-5 flex flex-wrap gap-2">
            {profile.interests.map((x, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 + i * 0.045 }}
              >
                <Chip>
                  <T v={x} />
                </Chip>
              </motion.span>
            ))}
          </div>

          <SectionTitle>
            <span className="inline-flex items-center gap-1.5">
              <Languages size={12} /> {t({ en: "Languages", ar: "اللغات" })}
            </span>
          </SectionTitle>
          <div className="space-y-1.5">
            {profile.languages.map((l, i) => (
              <div key={i} className="flex items-baseline justify-between text-[13px]">
                <span className="text-[var(--os-text-dim)]">
                  <T v={l.name} />
                </span>
                <span className="text-[12px] text-[var(--os-text-faint)]">
                  <T v={l.level} />
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ── Awards ── */}
      <section className="mb-6">
        <SectionTitle>
          <span className="inline-flex items-center gap-1.5">
            <Trophy size={12} /> {t({ en: "Awards", ar: "الجوائز" })}
          </span>
        </SectionTitle>
        <div className="grid gap-2.5">
          {profile.awards.map((a, i) => (
            <Card key={i} className="flex flex-wrap items-center justify-between gap-2 p-4">
              <div className="min-w-0">
                <div className="text-[14px] font-medium">
                  <T v={a.title} />
                </div>
                <div className="text-[12.5px] text-[var(--os-text-dim)]">
                  <T v={a.issuer} />
                </div>
              </div>
              <div className="text-[11.5px] text-[var(--os-text-faint)]">
                <T v={a.note} />
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Philosophy ── */}
      <Card className="relative overflow-hidden p-5">
        <Quote
          size={64}
          className="pointer-events-none absolute -end-2 -top-2 opacity-[0.07] rtl:-scale-x-100"
        />
        <p className="relative text-[14.5px] italic leading-relaxed text-[var(--os-text-dim)]">
          <T v={profile.philosophy} />
        </p>
      </Card>
    </AppShell>
  );
}
