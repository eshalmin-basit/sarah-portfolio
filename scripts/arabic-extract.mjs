import { readFileSync, writeFileSync } from "node:fs";

/**
 * Pulls every bilingual { en, ar } pair out of the content modules into one
 * flat CSV for a native-speaker review pass.
 *
 * The Arabic on this site was written by a non-native speaker, so rather than
 * guessing at corrections we hand the whole set to Sarah, she rewrites the
 * `arabic` column, and `arabic-merge.mjs` writes it back.
 *
 *   node scripts/arabic-extract.mjs   ->  arabic-review.csv
 */

const SOURCES = [
  "src/lib/content.ts",
  "src/lib/projects.ts",
  "src/lib/skills.ts",
  "src/lib/i18n/dictionaries.ts",
];

/* Matches `en: "…"` followed by `ar: "…"`, tolerating newlines and trailing
   commas between them. Strings in these files never contain escaped quotes. */
const PAIR = /en:\s*"((?:[^"\\]|\\.)*)"\s*,?\s*ar:\s*"((?:[^"\\]|\\.)*)"/g;

const rows = [];

for (const file of SOURCES) {
  const text = readFileSync(file, "utf8");
  let m;
  let n = 0;
  while ((m = PAIR.exec(text)) !== null) {
    rows.push({
      id: `${file.split("/").pop().replace(".ts", "")}:${++n}`,
      file,
      english: m[1],
      arabic: m[2],
    });
  }
}

/* dictionaries.ts doesn't use { en, ar } pairs — it holds two mirrored objects,
   `en` and `ar`. Their key order is identical by construction (the `ar` const is
   typed as `Dict`, so TypeScript rejects any drift), which makes zipping the
   string literals positionally safe. */
function extractDictionary() {
  const file = "src/lib/i18n/dictionaries.ts";
  const text = readFileSync(file, "utf8");

  const slice = (startMarker) => {
    const start = text.indexOf(startMarker);
    if (start === -1) return [];
    // Walk braces to find the matching close, so nested objects are included.
    let depth = 0;
    let i = text.indexOf("{", start);
    const from = i;
    for (; i < text.length; i++) {
      if (text[i] === "{") depth++;
      else if (text[i] === "}" && --depth === 0) break;
    }
    const body = text.slice(from, i);
    return [...body.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  };

  const enStrings = slice("const en = {");
  const arStrings = slice("const ar: Dict = {");

  if (enStrings.length !== arStrings.length) {
    console.warn(
      `  ! dictionaries.ts: ${enStrings.length} en vs ${arStrings.length} ar strings — skipping to avoid mis-pairing.`,
    );
    return;
  }

  enStrings.forEach((english, i) => {
    rows.push({
      id: `dictionaries:${i + 1}`,
      file,
      english,
      arabic: arStrings[i],
    });
  });
}

extractDictionary();

const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
const csv = [
  "id,file,english,arabic",
  ...rows.map((r) => [r.id, r.file, r.english, r.arabic].map(esc).join(",")),
].join("\r\n");

/* UTF-8 BOM so Excel opens the Arabic correctly instead of mojibake. */
writeFileSync("arabic-review.csv", "﻿" + csv, "utf8");

console.log(`Extracted ${rows.length} bilingual strings -> arabic-review.csv`);
for (const f of SOURCES) {
  console.log(`  ${f}: ${rows.filter((r) => r.file === f).length}`);
}
