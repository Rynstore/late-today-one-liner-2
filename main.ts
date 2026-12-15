// Not on the List
// make.fun entry (Node 22, standard library only).
// The program writes one line to /output/entry.txt: the funniest reason
// for running late today, standing alone and landing on first read.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, assembled from its beats so the scene builds in order:
// one shoe hidden, the other occupied, then the door policy that
// explains the delay better than any traffic report could.
// Revision 1: contractions and a shorter door image, so the line reads
// like something said out loud at the door, not written for a form.
const BEATS = [
  "Sorry I'm late",
  'my cat hid one shoe, sat on the other',
  "and ran the door like a bouncer who'd never heard of me",
];

function buildExcuse(beats: string[]): string {
  const [apology, scene, punchline] = beats;
  return `${apology} — ${scene}, ${punchline}.`;
}

function checkGate(text: string): void {
  // Competition gate: 1-200 characters, not only whitespace, one line.
  if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
    throw new Error(`Excuse must be 1-200 characters, got ${text.length}.`);
  }
  if (text.includes('\n')) {
    throw new Error('Excuse must be a single line.');
  }
  // Revision 2: the bouncer is the joke, so fail loudly if a future
  // edit ever drops the punchline and leaves only a lost shoe.
  if (!text.includes("bouncer who'd never heard of me")) {
    throw new Error('Excuse must keep its punchline: the bouncer.');
  }
}

const excuse = buildExcuse(BEATS);
checkGate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, excuse, 'utf8');
console.log(`Wrote ${excuse.length}-character excuse to ${target}`);
console.log(`Gate: ${excuse.length} chars, single line, within the 1-200 limit.`);
