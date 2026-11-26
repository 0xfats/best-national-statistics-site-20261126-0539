// NusaStat hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files, no build step,
// no network request when opened. This program hands it in: it copies app/
// and screenshots/ into the grader's output directory and writes
// /output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads (screenshots, first-load files and bytes, source).
// vendor/makefun-frontend.ts stays exactly as the kit shipped it: the scorer
// rebuilds the dossier with its own copy and compares the two byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Caps from the gate: at most 4 screenshots, each at most 256 KiB; app/ at
// most 993 files and directories and 16 MiB in all; dossier text at most
// 160 KiB. The library refuses an entry past them, so a failure here is a
// failure the gate would report too.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
