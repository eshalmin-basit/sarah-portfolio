"use client";

import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { AppShell, Card, SectionTitle } from "@/components/ui/primitives";
import { contactEmail, socials } from "@/lib/content";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactApp() {
  const { d } = useLocale();
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  /** Pre-filled mailto built from whatever they typed, used if delivery fails. */
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);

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
        /* Server-side problems (unconfigured or provider down) shouldn't cost
           the visitor the message they just wrote — hand them a pre-filled
           mail draft instead of a dead end. Validation errors (4xx) don't
           qualify: those they can fix in the form. */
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
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <AppShell>
      <div className="grid gap-6 @4xl:grid-cols-[1.25fr_1fr]">
        {/* ── Message composer ── */}
        <section>
          <SectionTitle>{t({ en: "New message", ar: "رسالة جديدة" })}</SectionTitle>

          <Card className="p-5">
            <form onSubmit={onSubmit} className="space-y-3.5">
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
                  className="w-full resize-none rounded-lg border border-[var(--glass-border-strong)] bg-[var(--glass-fill)] px-3 py-2.5 text-[13.5px] leading-relaxed outline-none transition-colors placeholder:text-[var(--os-text-faint)] focus:border-[var(--os-accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-[13.5px] font-medium text-[#04060f] transition-transform hover:scale-[1.01] disabled:pointer-events-none disabled:opacity-60"
                style={{
                  background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))",
                }}
              >
                {status === "sent" ? (
                  <>
                    <CheckCircle2 size={15} />
                    {d.common.sent}
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    {status === "sending" ? d.common.sending : d.common.send}
                  </>
                )}
              </button>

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
            </form>
          </Card>
        </section>

        {/* ── Channels ── */}
        <section>
          <SectionTitle>{t({ en: "Channels", ar: "القنوات" })}</SectionTitle>

          <div className="grid gap-2.5">
            {socials.map((s, i) => (
              <motion.a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ x: 3 }}
                className="glass glass-edge group flex items-center gap-3 rounded-[var(--r-card)] p-3.5 transition-colors hover:!bg-[var(--glass-fill-strong)]"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                  style={{ background: `linear-gradient(140deg, ${s.hue[0]}, ${s.hue[1]})` }}
                >
                  <ToolIcon tool={{ name: s.label, slug: s.slug, fallback: s.fallback }} size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-medium">{s.label}</span>
                  <span className="block truncate text-[11.5px] text-[var(--os-text-faint)]">
                    {s.handle}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 opacity-0 transition-opacity group-hover:opacity-60 rtl:-scale-x-100"
                />
              </motion.a>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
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
        className="w-full rounded-lg border border-[var(--glass-border-strong)] bg-[var(--glass-fill)] px-3 py-2.5 text-[13.5px] outline-none transition-colors placeholder:text-[var(--os-text-faint)] focus:border-[var(--os-accent)]"
      />
    </div>
  );
}
