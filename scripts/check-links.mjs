#!/usr/bin/env node
/**
 * Verifies that every internal href/src in the exported static site resolves to
 * a real file inside out/. External URLs, mailto:, tel:, and pure fragments are
 * skipped. Exits non-zero if anything is broken, so CI fails before a broken
 * route can reach production.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { join, posix } from "node:path";

const OUT = "out";
const SKIP = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

/** Map a URL path to the files that could legitimately satisfy it. */
function candidates(urlPath) {
  const path = urlPath.split("#")[0].split("?")[0];
  const rel = path.replace(/^\/+/, "").replace(/\/+$/, "");
  if (rel === "") return ["index.html"];
  if (path.endsWith("/")) return [posix.join(rel, "index.html")];
  return [rel, `${rel}.html`, posix.join(rel, "index.html")];
}

async function exists(relPath) {
  try {
    const info = await stat(join(OUT, relPath));
    return info.isFile();
  } catch {
    return false;
  }
}

try {
  await stat(OUT);
} catch {
  console.error(`✖ ${OUT}/ not found — run \`npm run build\` first.`);
  process.exit(1);
}

const htmlFiles = (await walk(OUT)).filter((file) => file.endsWith(".html"));
const broken = [];
const checked = new Set();

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const page = posix.normalize(file.slice(OUT.length + 1));

  for (const match of html.matchAll(/\b(?:href|src)\s*=\s*"([^"]*)"/g)) {
    const url = match[1];
    if (!url || SKIP.test(url) || url.startsWith("/_next/image")) continue;

    checked.add(url);
    const targets = candidates(url);
    let ok = false;
    for (const target of targets) {
      if (await exists(target)) {
        ok = true;
        break;
      }
    }
    if (!ok) broken.push(`${page} → ${url} (looked for ${targets.join(", ")})`);
  }
}

if (broken.length > 0) {
  console.error(`✖ ${broken.length} broken internal reference(s):`);
  for (const line of broken) console.error(`  ${line}`);
  process.exit(1);
}

console.log(`✓ ${htmlFiles.length} pages, ${checked.size} unique internal references — all resolve.`);
