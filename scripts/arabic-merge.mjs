import { readFileSync, writeFileSync } from "node:fs";

/**
 * Writes reviewed Arabic from arabic-review.csv back into the source files.
 *
 *   node scripts/arabic-merge.mjs            # dry run, shows what would change
 *   node scripts/arabic-merge.mjs --write    # apply
 *
 * Matching is by ENGLISH text, not row position, so reordering or deleting rows
 * in the spreadsheet can't corrupt the merge. Anything that no longer matches is
 * reported rather than silently skipped.
 */

const WRITE = process.argv.includes("--write");

/* Minimal RFC-4180 parser — handles quoted fields and embedded newlines. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (c !== "\r") field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const csv = readFileSync("arabic-review.csv", "utf8").replace(/^﻿/, "");
const [header, ...dataRows] = parseCsv(csv);
const col = Object.fromEntries(header.map((h, i) => [h.trim(), i]));

for (const key of ["file", "english", "arabic"]) {
  if (col[key] === undefined) {
    console.error(`Missing "${key}" column. Found: ${header.join(", ")}`);
    process.exit(1);
  }
}

const byFile = new Map();
for (const r of dataRows) {
  if (!r[col.file]) continue;
  if (!byFile.has(r[col.file])) byFile.set(r[col.file], []);
  byFile.get(r[col.file]).push({ english: r[col.english], arabic: r[col.arabic] });
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let changed = 0;
let missed = 0;

for (const [file, entries] of byFile) {
  let text = readFileSync(file, "utf8");

  for (const { english, arabic } of entries) {
    if (!arabic) continue;

    /* Find the ar string that sits alongside this exact english string. */
    const pair = new RegExp(
      `(en:\\s*"${esc(english)}"\\s*,?\\s*ar:\\s*")((?:[^"\\\\]|\\\\.)*)(")`,
    );
    const dict = new RegExp(`("${esc(arabic)}")`);

    if (pair.test(text)) {
      text = text.replace(pair, (_, a, current, c) => {
        if (current !== arabic) changed++;
        return a + arabic + c;
      });
    } else if (!dict.test(text)) {
      missed++;
      console.warn(`  ? no match in ${file}: "${english.slice(0, 55)}"`);
    }
  }

  if (WRITE) writeFileSync(file, text);
}

console.log(
  `${WRITE ? "Applied" : "Would apply"} ${changed} Arabic change(s).` +
    (missed ? ` ${missed} row(s) had no match — check the English column wasn't edited.` : ""),
);
if (!WRITE) console.log("Re-run with --write to apply.");
