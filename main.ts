// Invent a Word We Need — entrypoint. Node 22, standard library only.
//
// The coined word and its one-line definition live below as a constant.
// This program checks the whole entry fits the bounty's 1-140 character
// window and writes it to <output>/entry.txt, where <output> comes from
// MAKEFUN_OUTPUT_DIR and defaults to /output.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// pocketghost (n.) — the phantom buzz of a phone that never vibrated,
// felt in a pocket that holds nothing.
const ENTRY =
  'pocketghost (n.) — the phantom buzz of a phone that never vibrated, felt in a pocket that holds nothing.';

const MAX_CHARS = 140;

const here = dirname(fileURLToPath(import.meta.url));
void here;

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 window`);
}
if (ENTRY.trim().length === 0) {
  throw new Error('entry is only whitespace');
}
if (!ENTRY.includes('—')) {
  throw new Error('entry must carry its definition after an em dash');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

console.log(`wrote ${chars} characters to ${target}`);
