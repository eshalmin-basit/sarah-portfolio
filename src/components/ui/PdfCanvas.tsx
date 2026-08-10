"use client";

import { AlertCircle, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { useT } from "@/lib/i18n/LocaleProvider";

/* Worker is copied into /public by scripts/copy-pdf-worker.mjs on install/build,
   so it's served from our own origin rather than a CDN. */
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";

/**
 * Renders a PDF as real pages inside the window. Using pdf.js directly rather
 * than an <iframe> keeps the document inside our own scroll container and
 * design language — no browser PDF chrome, and it looks identical everywhere.
 */
export function PdfCanvas({ file, zoomControls = true }: { file: string; zoomControls?: boolean }) {
  const t = useT();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(0);
  const [failed, setFailed] = useState(false);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(1);

  /* Pages are rasterised at a fixed pixel width, so re-measure whenever the
     window is resized or the PDF would render blurry / cropped. */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pageWidth = Math.max(240, Math.floor((width - 24) * zoom));

  return (
    /* No internal scroller: the pages flow into the window's own scroll area,
       so there's never a scrollbar inside a scrollbar. */
    <div className="relative">
      {zoomControls && pages > 0 && (
        <div className="pointer-events-none sticky top-2 z-10 flex justify-end px-3">
          <div className="glass-strong pointer-events-auto flex items-center gap-0.5 rounded-full p-1 shadow-lg">
            <ZoomButton onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))} label="Zoom out">
              <ZoomOut size={14} />
            </ZoomButton>
            <span className="min-w-[4ch] px-1 text-center text-[11px] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <ZoomButton onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))} label="Zoom in">
              <ZoomIn size={14} />
            </ZoomButton>
          </div>
        </div>
      )}

      <div ref={containerRef} className="px-3 pb-4 pt-1">
        {failed ? (
          <div className="flex items-start gap-2 rounded-[var(--r-card)] border border-[var(--glass-border)] p-4 text-[12.5px] text-[var(--os-text-dim)]">
            <AlertCircle size={15} className="mt-px shrink-0 text-red-400" />
            <span>
              {t({
                en: `Couldn't load ${file}`,
                ar: `تعذّر تحميل ${file}`,
              })}
            </span>
          </div>
        ) : (
          <Document
            file={file}
            onLoadSuccess={({ numPages }) => setPages(numPages)}
            onLoadError={() => setFailed(true)}
            loading={
              <div className="h-[420px] animate-pulse rounded-[var(--r-card)] bg-[var(--glass-fill)]" />
            }
            error={null}
            className="flex flex-col items-center gap-3"
          >
            {width > 0 &&
              Array.from({ length: pages }, (_, i) => (
                <Page
                  key={i}
                  pageNumber={i + 1}
                  width={pageWidth}
                  renderAnnotationLayer={false}
                  renderTextLayer
                  className="overflow-hidden rounded-[var(--r-card)] shadow-lg ring-1 ring-black/10"
                />
              ))}
          </Document>
        )}
      </div>
    </div>
  );
}

function ZoomButton({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-white/12"
    >
      {children}
    </button>
  );
}
