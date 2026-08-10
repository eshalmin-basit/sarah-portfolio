import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * pdf.js needs its worker served from our own origin. Copying it into /public
 * at install/build time keeps the version locked to whatever pdfjs-dist
 * resolved to, instead of hard-coding a CDN URL that can drift out of sync.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = join(root, "node_modules", "pdfjs-dist", "build");
const dest = join(root, "public", "pdf.worker.mjs");

if (!existsSync(buildDir)) {
  console.warn("[copy-pdf-worker] pdfjs-dist not installed yet — skipping.");
  process.exit(0);
}

const worker = readdirSync(buildDir).find((f) => /^pdf\.worker(\.min)?\.mjs$/.test(f));

if (!worker) {
  console.error("[copy-pdf-worker] No worker build found in pdfjs-dist/build.");
  process.exit(1);
}

mkdirSync(join(root, "public"), { recursive: true });
copyFileSync(join(buildDir, worker), dest);
console.log(`[copy-pdf-worker] ${worker} -> public/pdf.worker.mjs`);
