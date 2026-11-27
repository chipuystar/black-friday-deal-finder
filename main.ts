// Black Friday Deal Finder — hand-in program (Node 22, standard library only).
// The site itself lives in app/ as plain static files: index.html, its styles,
// its scripts and its deal data. Nothing is built, fetched or generated here.
// This program only gathers what is already in the repository and writes it
// out for grading: it copies app/ and screenshots/ into the output folder
// and writes dossier.json with the vendored make.fun library, so the dossier
// is byte for byte the one that library writes from those same files.
// Run locally with MAKEFUN_OUTPUT_DIR=out node main.ts ; the grader runs it
// with /output as the destination instead.
// Revision: the hand-in is deterministic — the same repository files always
// produce the same output bytes, so the grader's two runs agree with each
// other. Nothing here reads the network, the environment or the clock.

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
  cpSync(join(here, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
