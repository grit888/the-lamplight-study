// The Lamplight Study — hand-in program for the make.fun escape room bounty.
// Runs on Node 22 with the standard library only. It copies game/ and
// screenshots/ into the output directory and writes dossier.json there,
// built by the kit library in vendor/makefun-game.ts (unchanged).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output, so a local
// check looks like:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The dossier text cap the bounty publishes: 160 KiB of source outline.
const DOSSIER_TEXT_MAX_BYTES = 163_840;

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyTree("game");
  copyTree("screenshots");
  const dossier = buildDossier(repoRoot, {
    text_max_bytes: DOSSIER_TEXT_MAX_BYTES,
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(
    `dossier.json written (${dossier.length} bytes) to ${outputDir}`,
  );
}

main();
