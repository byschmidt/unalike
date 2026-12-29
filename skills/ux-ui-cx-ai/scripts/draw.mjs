#!/usr/bin/env node
/* draw.mjs: makes the choice outside your head.
 *
 *   node draw.mjs "ground: chalk white | slate | cobalt" "type: stencil | timetable narrow | ledger serif"
 *   node draw.mjs "direction: A | B | C" --seed 5f2c
 *
 * List options that all grow from the subject and that you could defend. One is drawn
 * per axis. Why bother: a model that picks from its own shortlist nearly always takes
 * the first entry, so every project drifts to the same place. Drawing keeps them apart.
 * Print the seed with your notes and the draw can be repeated.
 */
import { createHash, randomBytes } from 'node:crypto';

const argv = process.argv.slice(2);
const at = argv.indexOf('--seed');
const seed = at >= 0 ? argv.splice(at, 2)[1] : randomBytes(2).toString('hex');
if (!argv.length || argv.includes('--help')) {
  console.log('Usage: node draw.mjs "axis: option | option | option" ["axis: ..."] [--seed abcd]');
  process.exit(argv.length ? 0 : 2);
}
argv.forEach((arg, i) => {
  const [, name, list] = arg.match(/^([^:|]+):(.*)$/s) || [null, `axis ${i + 1}`, arg];
  const options = list.split('|').map((o) => o.trim()).filter(Boolean);
  if (options.length < 2) { console.error(`"${name.trim()}" needs at least two options separated by |`); process.exitCode = 2; return; }
  const n = createHash('sha256').update(`${seed}|${i}|${name.trim()}`).digest().readUInt32BE(0);
  console.log(`${name.trim().padEnd(12)} ${options[n % options.length]}`);
});
console.log(`${'seed'.padEnd(12)} ${seed}`);
