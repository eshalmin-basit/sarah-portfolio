"use client";

import { useId } from "react";

/**
 * Fallback avatar for when there's no photo.
 *
 * A single initial in a circle reads as a placeholder waiting to be replaced.
 * Sarah isn't adding a photo, so this needs to look like a finished, deliberate
 * choice instead: a soft-lit portrait silhouette, drawn in the same language as
 * the app icons — one diagonal gradient, light from the top-left, no strokes.
 */
export function AvatarGlyph({ size = 112, className = "" }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const bg = `bg-${id}`;
  const figure = `fig-${id}`;
  const sheen = `sheen-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      role="img"
      aria-label="Profile"
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--os-accent)" />
          <stop offset="100%" stopColor="var(--os-accent-2)" />
        </linearGradient>
        <linearGradient id={figure} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.78" />
        </linearGradient>
        {/* Light pooling in the top-left, matching the app icon set */}
        <radialGradient id={sheen} cx="0.3" cy="0.2" r="0.8">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="48" cy="48" r="48" fill={`url(#${bg})`} />
      <circle cx="48" cy="48" r="48" fill={`url(#${sheen})`} />

      {/* Head and shoulders, clipped so the silhouette sits inside the circle */}
      <g clipPath="url(#avatar-clip)">
        <clipPath id="avatar-clip">
          <circle cx="48" cy="48" r="48" />
        </clipPath>
        <circle cx="48" cy="39" r="15" fill={`url(#${figure})`} />
        <path
          d="M48 58c15.6 0 28 10.9 28 24.6V96H20V82.6C20 68.9 32.4 58 48 58Z"
          fill={`url(#${figure})`}
        />
      </g>

      {/* Inner rim, so the figure never bleeds into the window behind it */}
      <circle cx="48" cy="48" r="47" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
    </svg>
  );
}
