// Sell Sunscreen to a Vampire — entry program.
//
// Writes the one line that sells sunscreen to a vampire to
// <output-dir>/entry.txt, where <output-dir> is MAKEFUN_OUTPUT_DIR
// when set, else MAKEFUN_BOT_DIR, else ./output beside this script.
//
// The gate: entry.txt must be UTF-8 text of 1 to 199 characters, not
// only white space. The line below is the whole entry: it names the
// sunscreen and the vampire, twists the vampire's real problem (the
// sunrise is a curfew) into the pitch, and promises the one thing a
// vampire would actually pay for — daylight on their own terms.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Dear vampire: one coat of sunscreen, and the sunrise stops being your curfew and starts being your golden hour.";

const MAX_CHARS = 199;

function outputDir(): string {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred && preferred.trim() !== "") {
    return preferred;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir && botDir.trim() !== "") {
    return botDir;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1 to ${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (line.trim() === "") {
    throw new Error("entry must not be only white space");
  }
  const lowered = line.toLowerCase();
  for (const word of ["sunscreen", "vampire"]) {
    if (!lowered.includes(word)) {
      throw new Error(`entry must name the ${word}`);
    }
  }
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read the file back so a silent short write is caught here, not by the gate.
  const roundTripped = readFileSync(target, "utf8");
  if (roundTripped !== LINE) {
    throw new Error(`round-trip mismatch: wrote ${[...LINE].length} chars, read back ${[...roundTripped].length}`);
  }
  console.log(`wrote ${target} (${[...LINE].length} chars)`);
}

main();
