"use client";

import { useId } from "react";

/**
 * A certificate "file" — the leaf node inside a folder.
 *
 * Deliberately a document, not another folder: in Explorer folders contain
 * files, and a certificate is a file. Same drawing language as FolderIcon so
 * the two read as one set.
 */
export function CertificateFileIcon({
  size = 64,
  hue = ["#fcd34d", "#f0921f"],
  className = "",
}: {
  size?: number;
  hue?: [string, string];
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const seal = `seal-${id}`;
  const page = `page-${id}`;

  return (
    <svg
      width={size}
      height={size * 0.82}
      viewBox="0 0 96 78"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={seal} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={hue[0]} />
          <stop offset="100%" stopColor={hue[1]} />
        </linearGradient>
        <linearGradient id={page} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dde3ec" />
        </linearGradient>
      </defs>

      {/* Page with a folded corner */}
      <path
        d="M26 6a5 5 0 0 1 5-5h26l16 16v50a5 5 0 0 1-5 5H31a5 5 0 0 1-5-5V6Z"
        fill={`url(#${page})`}
      />
      <path d="M57 1l16 16H62a5 5 0 0 1-5-5V1Z" fill="#9fadbe" />

      {/* Text lines */}
      <rect x="34" y="26" width="30" height="3.4" rx="1.7" fill="#c3ccd8" />
      <rect x="34" y="34" width="22" height="3.4" rx="1.7" fill="#c3ccd8" />

      {/* Award seal + ribbon */}
      <circle cx="49" cy="53" r="11" fill={`url(#${seal})`} />
      <circle cx="49" cy="53" r="5.5" fill="#ffffff" opacity="0.5" />
      <path d="M43 62l-4 13 10-5 10 5-4-13-6 3-6-3Z" fill={hue[1]} />
    </svg>
  );
}

/**
 * Windows-11-*style* folder — drawn here rather than imported, for two reasons:
 * Microsoft's actual folder artwork is a copyrighted asset, and we need the hue
 * to change per category anyway.
 *
 * Structure matches the real thing: a back panel with a tab, a document peeking
 * out, then a lighter front panel angled over the top.
 */
export function FolderIcon({
  size = 72,
  hue = ["#f7c14b", "#e8a020"],
  /** Shows the page poking above the front panel. */
  withPage = true,
  open = false,
  className = "",
}: {
  size?: number;
  hue?: [string, string];
  withPage?: boolean;
  open?: boolean;
  className?: string;
}) {
  const id = useId();
  const back = `back-${id}`;
  const front = `front-${id}`;
  const paper = `paper-${id}`;

  return (
    <svg
      width={size}
      height={size * 0.82}
      viewBox="0 0 96 78"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={back} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={hue[0]} />
          <stop offset="100%" stopColor={hue[1]} />
        </linearGradient>
        <linearGradient id={front} x1="0.1" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={hue[0]} stopOpacity="0.98" />
          <stop offset="100%" stopColor={hue[1]} />
        </linearGradient>
        <linearGradient id={paper} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* Back panel + tab */}
      <path
        d="M4 16a7 7 0 0 1 7-7h23.6a7 7 0 0 1 4.55 1.68l6.3 5.4A7 7 0 0 0 50 17.7H85a7 7 0 0 1 7 7V64a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7V16Z"
        fill={`url(#${back})`}
      />

      {/* Document inside */}
      {withPage && (
        <g>
          <rect x="27" y="17" width="42" height="34" rx="3.5" fill={`url(#${paper})`} />
          <rect x="33" y="25" width="26" height="2.6" rx="1.3" fill="#cbd5e1" />
          <rect x="33" y="31" width="30" height="2.6" rx="1.3" fill="#cbd5e1" />
          <rect x="33" y="37" width="20" height="2.6" rx="1.3" fill="#cbd5e1" />
        </g>
      )}

      {/* Front panel — skewed when "open" so hover reads as the folder lifting */}
      <path
        d={
          open
            ? "M10 33h82.5a4 4 0 0 1 3.9 4.9l-6.2 27A7 7 0 0 1 83.4 71H11a7 7 0 0 1-7-7V40a7 7 0 0 1 6-6.95Z"
            : "M4 33a7 7 0 0 1 7-7h74a7 7 0 0 1 7 7v31a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7V33Z"
        }
        fill={`url(#${front})`}
      />

      {/* Top highlight on the front panel */}
      <path
        d={open ? "M11 33h81.5l-.9 4H10.2Z" : "M11 26h74a7 7 0 0 1 7 7v3H4v-3a7 7 0 0 1 7-7Z"}
        fill="#ffffff"
        opacity="0.22"
      />
    </svg>
  );
}
