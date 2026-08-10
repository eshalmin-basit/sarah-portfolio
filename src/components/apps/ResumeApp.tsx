"use client";

import { motion } from "framer-motion";
import { Download, FileText, FileWarning } from "lucide-react";
import { useEffect, useState } from "react";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { Card, T } from "@/components/ui/primitives";
import { resumes } from "@/lib/content";
import { useLocale, useT } from "@/lib/i18n/LocaleProvider";

export function ResumeApp() {
  const { d } = useLocale();
  const t = useT();
  const [activeId, setActiveId] = useState(resumes[0].id);
  const [exists, setExists] = useState<boolean | null>(null);

  const active = resumes.find((r) => r.id === activeId) ?? resumes[0];

  /* Probe the file so a missing PDF shows a designed empty state
     instead of the browser's error page inside the frame. */
  useEffect(() => {
    let cancelled = false;
    setExists(null);
    fetch(active.file, { method: "HEAD" })
      .then((r) => !cancelled && setExists(r.ok))
      .catch(() => !cancelled && setExists(false));
    return () => {
      cancelled = true;
    };
  }, [active.file]);

  return (
    <div>
      {/* Toolbar — sticks to the top while the pages scroll under it */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] bg-[var(--glass-fill)] px-4 py-2.5 backdrop-blur-xl">
        {/* Two CVs exist — a technical one and a non-technical one. */}
        <div className="flex items-center gap-1">
          <FileText size={14} className="me-1 opacity-60" />
          {resumes.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveId(r.id)}
              className={`rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                r.id === activeId
                  ? "bg-white/12 text-[var(--os-text)]"
                  : "text-[var(--os-text-faint)] hover:bg-white/[0.07] hover:text-[var(--os-text-dim)]"
              }`}
            >
              <T v={r.label} />
            </button>
          ))}
        </div>

        <a
          href={exists ? active.file : undefined}
          download
          aria-disabled={!exists}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#04060f] transition-transform ${
            exists ? "hover:scale-[1.04]" : "pointer-events-none opacity-40"
          }`}
          style={{ background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))" }}
        >
          <Download size={13} />
          {d.common.download}
        </a>
      </div>

      {/* Preview */}
      <div>
        {exists === null && (
          <div className="m-4 h-[440px] animate-pulse rounded-[var(--r-card)] bg-[var(--glass-fill)]" />
        )}

        {exists === true && <PdfViewer key={active.file} file={active.file} />}

        {exists === false && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4">
            <Card className="grid min-h-[320px] place-items-center p-8 text-center">
              <div className="max-w-xs">
                <div
                  className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl"
                  style={{
                    background: "linear-gradient(140deg, var(--os-accent), var(--os-accent-2))",
                  }}
                >
                  <FileWarning size={24} className="text-white" />
                </div>
                <h4 className="text-[15px] font-semibold">
                  {t({ en: "CV not found", ar: "لم يتم العثور على السيرة الذاتية" })}
                </h4>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--os-text-dim)]">
                  {t({
                    en: `Expected the file at ${active.file}`,
                    ar: `الملف المتوقع في ${active.file}`,
                  })}
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
