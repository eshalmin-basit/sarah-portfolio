"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Send,
  Clock,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { AppShell, SectionTitle } from "@/components/ui/primitives";
import { contactEmail, socials } from "@/lib/content";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Contact is the one screen a recruiter is guaranteed to reach, so it earns
 * more than a form in a box. It's staged as a transmission console: a live
 * signal beacon, a composer, and channels you can copy in one click.
 *
 * The flourishes all do a job — the beacon signals "this is live", the local
 * clock tells you whether you're messaging someone at 3am, and copy-to-clipboard
 * removes the most annoying step of getting in touch.
 */
export function ContactApp() {
  const { d } = useLocale();
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [chars, setChars] = useState(0);

  /* Jeddah local time — tells a sender whether they're writing at 3am her time. */
  const [localTime, setLocalTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () =>
      setLocalTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Riyadh",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  async function copy(value: string, id: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1800);
    } catch {
      /* Clipboard can be blocked; the link itself still works. */
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    setFallbackHref(null);

    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form)) as Record<string, string>;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        /* Server-side problems shouldn't cost the visitor the message they
           just wrote — hand them a pre-filled draft instead of a dead end. */
        if (res.status >= 500) {
          const body = `${payload.message ?? ""}\n\n— ${payload.name ?? ""} (${payload.email ?? ""})`;
          setFallbackHref(
            `mailto:${contactEmail}?subject=${encodeURIComponent(payload.subject ?? "")}&body=${encodeURIComponent(body)}`,
          );
        }
        throw new Error(data.error ?? "Request failed");
      }

      setStatus("sent");
      form.reset();
      setChars(0);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <AppShell>
      {/* ── Beacon ── */}
      <div className="relative mb-8 overflow-hidden rounded-[var(--r-card)] border border-[var(--glass-border)] px-6 py-8 text-center">
        <SignalRings />
        <div className="relative">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl"
            style={{
              background: "linear-gradient(140deg, var(--os-accent), var(--os-accent-2))",
              boxShadow: "0 0 28px -6px var(--os-accent)",
            }}
          >
            <Send size={22} className="text-white" />
          </motion.div>

          <h2 className="text-2xl font-semibold tracking-tight">
            {t({ en: "Let's Connect", ar: "لنتواصل" })}
          </h2>
          <p className="mx-auto mt-1.5 max-w-lg text-[13px] leading-relaxed text-[var(--os-text-dim)]">
            {t({
              en: "Open to collaboration, professional opportunities, and meaningful projects — always interested in connecting with people who are building, creating, and making an impact.",
              ar: "منفتحة على التعاون والفرص المهنية والمشاريع ذات المعنى — ويسعدني دائمًا التواصل مع من يبنون ويبتكرون ويصنعون أثرًا.",
            })}
          </p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
                style={{ background: "var(--os-accent)" }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ background: "var(--os-accent)" }}
              />
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[var(--os-text-dim)]">
              <Clock size={11} />
              {t({ en: "Jeddah", ar: "جدة" })} · {localTime ?? "--:--"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 @4xl:grid-cols-[1.15fr_1fr]">
        {/* ── Composer ── */}
        <section>
          <SectionTitle hint={chars > 0 ? `${chars}` : undefined}>
            {t({ en: "New message", ar: "رسالة جديدة" })}
          </SectionTitle>

          <div className="glass glass-edge relative overflow-hidden rounded-[var(--r-card)] p-5">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <DeliveredReceipt key="sent" onReset={() => setStatus("idle")} />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={onSubmit}
                  className="space-y-3.5"
                >
                  <div className="grid gap-3.5 @xl:grid-cols-2">
                    <Input name="name" label={d.common.name} required />
                    <Input name="email" label={d.common.email} type="email" required />
                  </div>
                  <Input name="subject" label={d.common.subject} required />

                  <div>
                    <Label>{d.common.message}</Label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      maxLength={2000}
                      onChange={(e) => setChars(e.target.value.length)}
                      className="w-full resize-none rounded-lg border border-[var(--glass-border-strong)] bg-[var(--glass-fill)] px-3 py-2.5 text-[13.5px] leading-relaxed outline-none transition-all placeholder:text-[var(--os-text-faint)] focus:border-[var(--os-accent)] focus:shadow-[0_0_0_3px_var(--os-accent-soft)]"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={{ scale: 1.012 }}
                    whileTap={{ scale: 0.985 }}
                    className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg px-4 py-3 text-[13.5px] font-medium text-[#04060f] disabled:pointer-events-none disabled:opacity-70"
                    style={{
                      background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))",
                    }}
                  >
                    {/* Sheen sweep on hover */}
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <motion.span
                      animate={status === "sending" ? { x: [0, 4, 0] } : { x: 0 }}
                      transition={{ repeat: status === "sending" ? Infinity : 0, duration: 0.9 }}
                      className="relative flex items-center gap-2"
                    >
                      <Send size={15} />
                      {status === "sending" ? d.common.sending : d.common.send}
                    </motion.span>
                  </motion.button>

                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2"
                    >
                      <p className="flex items-start gap-2 text-[12px] leading-relaxed text-red-400">
                        <AlertCircle size={14} className="mt-px shrink-0" />
                        {error}
                      </p>
                      {fallbackHref && (
                        <a
                          href={fallbackHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--glass-border-strong)] px-3 py-1.5 text-[12px] font-medium transition-colors hover:bg-[var(--glass-fill-strong)]"
                        >
                          <Send size={12} />
                          {t({ en: "Open in your mail app", ar: "افتح في تطبيق البريد" })}
                        </a>
                      )}
                    </motion.div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ── Channels ── */}
        <section>
          <SectionTitle>{t({ en: "Channels", ar: "القنوات" })}</SectionTitle>

          <div className="grid gap-2.5">
            {socials.map((s, i) => {
              const copyable = s.id === "email" || s.id === "phone";
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ x: 3 }}
                  className="glass glass-edge group relative flex items-center gap-3 overflow-hidden rounded-[var(--r-card)] p-3.5 transition-colors hover:!bg-[var(--glass-fill-strong)]"
                >
                  {/* Brand-coloured wash that blooms on hover */}
                  <span
                    className="pointer-events-none absolute -start-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-60"
                    style={{ background: `linear-gradient(140deg, ${s.hue[0]}, ${s.hue[1]})` }}
                  />

                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="relative flex min-w-0 flex-1 items-center gap-3"
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white transition-transform duration-200 group-hover:scale-110"
                      style={{ background: `linear-gradient(140deg, ${s.hue[0]}, ${s.hue[1]})` }}
                    >
                      <ToolIcon
                        tool={{ name: s.label, slug: s.slug, fallback: s.fallback }}
                        size={17}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-medium">{s.label}</span>
                      <span className="block truncate text-[11.5px] text-[var(--os-text-faint)]">
                        {s.handle}
                      </span>
                    </span>
                  </a>

                  {copyable ? (
                    <button
                      type="button"
                      onClick={() => copy(s.handle, s.id)}
                      aria-label={`Copy ${s.label}`}
                      className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--glass-border)] transition-colors hover:bg-white/10"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied === s.id ? (
                          <motion.span
                            key="ok"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                          >
                            <Check size={13} style={{ color: s.hue[0] }} strokeWidth={3} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                          >
                            <Copy size={13} className="opacity-70" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  ) : (
                    <ArrowUpRight
                      size={15}
                      className="relative shrink-0 opacity-0 transition-opacity group-hover:opacity-60 rtl:-scale-x-100"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

/* ── Pieces ─────────────────────────────────────────────────── */

/** Concentric rings pulsing outward — the page reads as "live" at a glance. */
function SignalRings() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border"
          style={{ borderColor: "var(--os-accent)" }}
          initial={{ width: 60, height: 60, opacity: 0.5 }}
          animate={{ width: 420, height: 420, opacity: 0 }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

/** Replaces the form on success — a receipt reads as more final than a toast. */
function DeliveredReceipt({ onReset }: { onReset: () => void }) {
  const t = useT();
  const stamp = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="py-6 text-center"
    >
      {/* Paper plane takes off */}
      <motion.div
        initial={{ x: -30, y: 20, rotate: -20, opacity: 0 }}
        animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
        className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full"
        style={{
          background: "linear-gradient(140deg, var(--os-accent), var(--os-accent-2))",
          boxShadow: "0 0 30px -6px var(--os-accent)",
        }}
      >
        <Send size={22} className="text-white" />
      </motion.div>

      <h4 className="text-[15px] font-semibold">
        {t({ en: "Message delivered", ar: "تم تسليم الرسالة" })}
      </h4>
      <p className="mx-auto mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-[var(--os-text-dim)]">
        {t({
          en: "It's in Sarah's inbox. She'll usually reply within a day.",
          ar: "وصلت إلى بريد سارة. عادةً ما ترد خلال يوم.",
        })}
      </p>
      <p className="mt-2 font-[family-name:var(--font-mono-code)] text-[10.5px] uppercase tracking-[0.16em] text-[var(--os-text-faint)]">
        {t({ en: "sent", ar: "أُرسلت" })} · {stamp}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-4 rounded-lg border border-[var(--glass-border-strong)] px-3.5 py-2 text-[12.5px] font-medium transition-colors hover:bg-[var(--glass-fill-strong)]"
      >
        {t({ en: "Send another", ar: "إرسال رسالة أخرى" })}
      </button>
    </motion.div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--os-text-faint)]">
      {children}
    </div>
  );
}

function Input({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-[var(--glass-border-strong)] bg-[var(--glass-fill)] px-3 py-2.5 text-[13.5px] outline-none transition-all placeholder:text-[var(--os-text-faint)] focus:border-[var(--os-accent)] focus:shadow-[0_0_0_3px_var(--os-accent-soft)]"
      />
    </div>
  );
}
