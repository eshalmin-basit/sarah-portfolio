"use client";

import { AppGlyph } from "@/components/desktop/AppGlyph";
import type { AppId } from "@/lib/apps";

/**
 * The app icon, shared by the desktop grid, the taskbar and the Start menu.
 *
 * There is deliberately no squircle container any more — a coloured rounded
 * square with a line icon in it is the phone idiom. Windows icons are objects
 * with their own outline, so the glyph sits directly on the surface with just
 * a soft drop shadow for depth.
 */
export function AppTile({
  appId,
  size = 58,
  className = "",
}: {
  appId: AppId;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      <AppGlyph
        id={appId}
        size={size}
        className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
      />
    </span>
  );
}
