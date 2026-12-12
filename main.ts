// Lantern Keeper — hand-in program (Node 22, standard library only).
//
// The game itself is the static site in game/ (one index.html, no build step,
// no network). This program copies game/ and screenshots/ from beside this
// file into the output directory and writes dossier.json there with the
// vendored make.fun library, so the judge reads exactly what was handed in.
//
// In the grader the output directory is /output; locally, point
// MAKEFUN_OUTPUT_DIR at a folder to rehearse the hand-in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The competition's caps: at most 4 screenshots of 256 KiB each, a game tree
// of at most 993 entries and 48 MiB, paths under game/ at most 1000 bytes,
// and 160 KiB of source text in the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  if (existsSync(join(here, "screenshots"))) {
    cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
  }
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
}

try {
  handIn();
  console.log("Lantern Keeper handed in: game/, screenshots/ and dossier.json written to " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: no dossier.json written: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
