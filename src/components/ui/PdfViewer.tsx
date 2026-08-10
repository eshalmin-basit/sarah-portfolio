"use client";

import dynamic from "next/dynamic";
import { RefreshCw } from "lucide-react";

/**
 * pdf.js reaches for browser-only globals (DOMMatrix, canvas) the moment it's
 * evaluated, which crashes the prerender. Loading it with `ssr: false` keeps it
 * out of the server bundle entirely.
 *
 * The trade-off: this becomes a separate chunk fetched *at click time* rather
 * than part of the initial bundle. If a deployment lands while someone has the
 * page open, that chunk no longer exists and the fetch 404s — which is exactly
 * what "certificates give me a 404" turned out to be. Catching the rejection
 * turns a dead end into a one-click recovery.
 */
function StaleBuildNotice() {
  return (
    <div className="p-6 text-center">
      <div className="mx-auto max-w-xs">
        <div
          className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl"
          style={{ background: "linear-gradient(140deg, var(--os-accent), var(--os-accent-2))" }}
        >
          <RefreshCw size={20} className="text-white" />
        </div>
        <h4 className="text-[14.5px] font-semibold">This page is out of date</h4>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--os-text-dim)]">
          A newer version of the site was published while this tab was open.
          Reload to view the document.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[12.5px] font-medium text-[#04060f]"
          style={{ background: "linear-gradient(100deg, var(--os-accent), var(--os-accent-2))" }}
        >
          <RefreshCw size={13} />
          Reload
        </button>
      </div>
    </div>
  );
}

export const PdfViewer = dynamic(
  () =>
    import("./PdfCanvas")
      .then((m) => m.PdfCanvas)
      .catch(() => StaleBuildNotice),
  {
    ssr: false,
    loading: () => (
      <div className="m-3 h-[440px] animate-pulse rounded-[var(--r-card)] bg-[var(--glass-fill)]" />
    ),
  },
);
