// Standup Alibi Sprint, variant B — entry program. Node 22, standard library only.
//
// The joke: the coffee machine has unionised. The narrator did not
// oversleep and did not forget — the morning's most essential appliance
// went on strike overnight and demanded a better contract before it would
// brew a single cup. Missing standup becomes an act of solidarity:
// "fighting for workers' rights" reframes skipping a meeting as a labour
// dispute, and the machine, not the narrator, is the one making demands.
// The detail is concrete (overnight, a contract, no brew), the twist is
// unexpected (a kitchen appliance with collective-bargaining power), and
// the payoff lands inside the same sentence, in one breath.
//
// The program writes that one line to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (handy for a
// local run). It refuses to emit anything the gate would reject: blank
// text, more than a single line, or anything over 180 characters.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry itself: a strike in the kitchen, and a meeting missed in solidarity.
const EXCUSE =
  'My coffee machine unionised overnight and refused to brew until I negotiated a better contract, so I missed standup fighting for workers\' rights.';

function abort(why: string): never {
  throw new Error(why);
}

// Check the gate before writing anything, so a bad line fails loudly here
// instead of silently reaching the grader as a broken entry.
const size = [...EXCUSE].length;
if (size < 1 || size > 180) {
  abort(`excuse is ${size} characters, must be 1-180`);
}
if (EXCUSE.trim() === '' || EXCUSE.includes('\n')) {
  abort('excuse must be a single non-blank line');
}
// The gate counts every character, so a padded line would hand the judge
// whitespace as part of the entry: refuse leading or trailing padding.
if (EXCUSE !== EXCUSE.trim()) {
  abort('excuse must not start or end with whitespace');
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(destination, 'entry.txt');

mkdirSync(destination, { recursive: true });
writeFileSync(filePath, EXCUSE, 'utf8');

// Read the file back and demand it hold exactly the line the gate just
// approved. A stray newline or a partial write would otherwise hand the
// grader a different entry from the checked one.
const checkBack = readFileSync(filePath, 'utf8');
if (checkBack !== EXCUSE) {
  abort('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${filePath} (${size} characters)`);
