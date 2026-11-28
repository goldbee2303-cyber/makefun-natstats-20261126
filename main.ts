// Entry program for the make.fun "Make the best national statistics site" bounty.
// The site lives in app/ beside this file as plain static files (HTML, CSS and
// JavaScript modules, no build step, nothing loaded over the network). This program
// hands the site in: it copies app/ and screenshots/ into the output directory the
// grader sets, then writes /output/dossier.json — the summary the judge reads
// (the screenshots, the first load's files and bytes, and the site's source) —
// using the vendored make.fun library. vendor/makefun-frontend.ts is the kit's
// copy, unchanged: the scorer rebuilds the dossier with its own copy and requires
// the two to match byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(outDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), shotsDir, { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others refuse
// an entry the scorer would refuse (more than 4 screenshots or one over 256 KiB;
// more than 993 files and directories in app/ or 16 MiB of app files).
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log("site handed in: app/, screenshots/ and dossier.json written to", outDir);
