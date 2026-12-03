// Entry for make.fun's "Sell Sunscreen to a Vampire" bounty
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae), Node 22, stdlib only.
//
// The task: a single line, at most 199 characters, that sells sunscreen
// to a vampire. The judge plays lines two at a time and puts first any
// line that actually sells sunscreen to a vampire, then weighs how funny,
// how convincing and how original it is.
//
// The line below sells before it jokes. "Why fear the sun when you can
// own it?" reframes the vampire's oldest enemy as a possession, and the
// payoff — the only vampire on the beach who doesn't burst into flames —
// names the product's benefit in the vampire's own terms: survival plus
// status. It is a pitch, not a description of a pitch, and it names both
// the buyer and the sun, so it cannot be mistaken for a generic sunscreen
// ad.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 199 characters, not only whitespace,
// one line) and against the brief's own subject: the line must name the
// vampire and the sun. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the pitch.
const PITCH =
  "Why fear the sun when you can own it? One dab and you're the only vampire at the beach who doesn't burst into flames.";

const MAX_CHARS = 199;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems: string[] = [];
if (PITCH.trim().length === 0) problems.push('empty: the pitch is only whitespace');
if (PITCH.length > MAX_CHARS) {
  problems.push(`too long: the pitch is ${PITCH.length} chars (max ${MAX_CHARS})`);
}
if (PITCH.includes('\n')) problems.push('not one line: the pitch contains a newline');
if (!PITCH.toLowerCase().includes('vampire')) {
  problems.push('off subject: the pitch never names the vampire');
}
if (!PITCH.toLowerCase().includes('sun')) {
  problems.push('off subject: the pitch never names the sun');
}
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), PITCH + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${PITCH.length} chars)`);
