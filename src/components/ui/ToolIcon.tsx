"use client";

import * as icons from "lucide-react";
import * as si from "simple-icons";
/** Minimal shape — shared by toolkit entries and social links. */
export interface IconSpec {
  name: string;
  /** Simple Icons slug, when the brand mark exists. */
  slug?: string;
  /** Lucide icon name used when there's no brand mark. */
  fallback?: string;
}

/** Simple Icons exports each mark as `si<PascalSlug>`. */
function brandPath(slug?: string): string | null {
  if (!slug) return null;
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`;
  const icon = (si as unknown as Record<string, { path?: string }>)[key];
  return icon?.path ?? null;
}

function FallbackGlyph({ name, size }: { name?: string; size: number }) {
  const Lucide = name
    ? (icons as unknown as Record<string, icons.LucideIcon | undefined>)[name]
    : undefined;
  const Icon = Lucide ?? icons.Wrench;
  return <Icon size={size} strokeWidth={1.8} />;
}

/**
 * Renders a tool's official brand mark when Simple Icons carries it, and a
 * function icon otherwise. Both sit in the same tile with the brand colour, so
 * the grid still reads as one set.
 */
export function ToolIcon({ tool, size = 26 }: { tool: IconSpec; size?: number }) {
  const path = brandPath(tool.slug);

  if (path) {
    return (
      <svg
        role="img"
        aria-label={tool.name}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
      >
        <path d={path} />
      </svg>
    );
  }

  return <FallbackGlyph name={tool.fallback} size={size} />;
}
