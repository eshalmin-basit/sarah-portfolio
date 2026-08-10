"use client";

import { useId } from "react";

/**
 * Sarah OS mark — a squircle "aperture" with an S-curve cut through it.
 * Strokes use the live accent gradient so it re-themes automatically.
 */
export function Logo({
  size = 64,
  className = "",
  strokeWidth = 2.6,
}: {
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const gid = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--os-accent)" />
          <stop offset="52%" stopColor="var(--os-accent-2)" />
          <stop offset="100%" stopColor="var(--os-accent-3)" />
        </linearGradient>
      </defs>

      {/* Outer chassis */}
      <rect
        x="3.4"
        y="3.4"
        width="57.2"
        height="57.2"
        rx="18"
        stroke={`url(#${gid})`}
        strokeWidth={strokeWidth}
        opacity="0.85"
      />

      {/* Inner bezel */}
      <rect
        x="12"
        y="12"
        width="40"
        height="40"
        rx="12"
        stroke={`url(#${gid})`}
        strokeWidth={strokeWidth * 0.5}
        opacity="0.28"
      />

      {/* The S */}
      <path
        d="M41.5 23.8c-2.6-3.2-6.6-4.6-10.6-3.8-4.2 0.9-6.3 5-4.4 8.3 1.6 2.8 5.3 3.5 9.1 4.2 4.4 0.8 8.3 2 9.7 5.5 1.7 4.2-1.4 8.9-6.4 10.1-4.4 1.1-9.1-0.4-12.4-3.9"
        stroke={`url(#${gid})`}
        strokeWidth={strokeWidth * 1.55}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Wordmark used in the menu bar and boot screen. */
export function Wordmark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logo size={size} />
      <span className="font-semibold tracking-tight">
        Sarah<span className="accent-text"> OS</span>
      </span>
    </span>
  );
}
