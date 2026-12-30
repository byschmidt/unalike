import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compare, deal, GROUNDS, GROUPS, HABITS, SURFACES, VOICES } from '../skills/ux-ui-cx-ai/scripts/cards.mjs';
import { parse, toOklch } from '../skills/ux-ui-cx-ai/scripts/color.mjs';
import { FONTS } from '../skills/ux-ui-cx-ai/scripts/start.mjs';
import { ends } from '../skills/ux-ui-cx-ai/scripts/ends.mjs';

const at = (name) => fileURLToPath(new URL(`../skills/ux-ui-cx-ai/scripts/${name}`, import.meta.url));

test('three ideas start from three different places, and a seed repeats them', () => {
  const seen = new Set();
  for (let i = 0; i < 200; i++) {
    const d = deal({ cliches: ['a', 'b', 'c'], seed: `s${i}` });
    for (const k of ['source', 'eyes', 'place']) assert.equal(new Set(d.ideas.map((x) => x[k])).size, 3);
    assert.equal(d.banned.length, 3);
    seen.add(d.ideas[0].source);
  }
  assert.ok(seen.size >= 10);
  assert.deepEqual(deal({ seed: 'x' }), deal({ seed: 'x' }));
});

test('the habit of the last works is the one that is forbidden', () => {
  const works = [{ name: 'a', habits: ['pale tiles'] }, { name: 'b', habits: ['pale tiles', 'giant number'] }];
  for (const seed of ['1', '2', '3']) assert.ok(deal({ works, seed }).banned.includes(HABITS['pale tiles']));
});

test('works that look alike are found, different ones are left alone', () => {
  const works = [{ name: 'Pool', ground: '#0b5d3b', font: 'Rokkitt', layout: 'plan across the screen' }];
  assert.deepEqual(compare({ ground: '#0c5f3d', font: 'rokkitt', layout: 'one word, very large' }, works), [{ name: 'Pool', same: ['ground', 'typeface'] }]);
  assert.deepEqual(compare({ ground: '#f4d03f', font: 'Onest', layout: 'one word, very large' }, works), []);
});

test('the list of works stays where it is told to stay', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'works-')), 'works.json'), env = { ...process.env, UX_WORKS: file };
  const run = (...a) => spawnSync(process.execPath, [at('cards.mjs'), ...a], { env, encoding: 'utf8' });
  assert.equal(run('remember', '--name', 'Pool', '--idea', 'lane ropes', '--ground', '#0b5d3b', '--font', 'Rokkitt', '--habits', 'pale tiles').status, 0);
  assert.match(run('works').stdout, /lane ropes/);
  assert.equal(run('check', '--ground', '#0b5d3b', '--font', 'Rokkitt').status, 1);
  assert.equal(run('remember', '--name', 'x', '--idea', 'y', '--habits', 'nonsense').status, 2);
  run('forget');
  assert.match(run('works').stdout, /No works/);
});

test('loose ends of a flow are named, a complete one passes', () => {
  assert.deepEqual(ends(JSON.parse(execFileSync(process.execPath, [at('ends.mjs'), '--example'], { encoding: 'utf8' }))), []);
  const found = ends({ people: ['guest', 'cook', 'owner'], places: ['menu', 'kitchen', 'poster'], things: [{ name: 'order', starts: 'sent', states: {
    sent: { seen: { guest: 'menu' }, next: [{ to: 'cooking', by: 'cook', at: 'kitchen' }] }, cooking: { seen: { cook: 'kitchen' } }, lost: { seen: {}, end: true } } }] }).join('\n');
  for (const words of ['cook should move it from "sent" to "cooking" but never sees', '"cooking" has no way out', 'nobody can bring it to "lost"', 'nobody sees that it is "lost"', 'owner: sees nothing', 'poster: shows nothing']) assert.ok(found.includes(words), words);
});

test('the three cards bring a serif, a sans and a stranger, and the dress is not always the same card', () => {
  const dress = new Set();
  for (let i = 0; i < 100; i++) { const d = deal({ seed: `s${i}` }); dress.add(d.dress); for (const g of GROUPS) assert.equal(d.ideas.filter((c) => g.includes(c.voice)).length, 1); }
  assert.equal(dress.size, 3);
  assert.deepEqual(GROUPS.flat().sort(), Object.keys(VOICES).sort());
});

test('no typeface and no ground is dealt much more often than another', () => {
  const faces = {}, grounds = {}, surfaces = {}, colours = [];
  for (const name of Object.values(VOICES).flatMap((v) => v.split(', '))) assert.ok(FONTS.some((f) => f.name === name), `${name} is not in FONTS`);
  for (let i = 0; i < 1000; i++) for (const c of deal({ seed: `s${i}` }).ideas) { grounds[c.ground] = (grounds[c.ground] || 0) + 1; surfaces[c.surface] = (surfaces[c.surface] || 0) + 1; colours.push(toOklch(parse(c.hex))); for (const f of c.faces) faces[f] = (faces[f] || 0) + 1; }
  assert.equal(Object.keys(grounds).length, Object.values(GROUNDS).flat().length);
  assert.ok(Math.max(...Object.values(grounds)) < 1000 / 3 * 1.2);
  assert.ok(Math.max(...Object.values(surfaces)) < 3000 / SURFACES.length * 1.2);
  assert.deepEqual(colours.filter(({ l, c, h }) => l > 0.6 && c > 0.09 && h > 45 && h < 115), [], 'yellow or orange was dealt');
  assert.ok(Math.max(...Object.values(faces)) < 6000 * 0.045, 'one family is dealt too often');
  for (const script of ['cyrillic', 'greek']) for (let i = 0; i < 50; i++) for (const c of deal({ seed: `s${i}`, script }).ideas) for (const f of c.faces) assert.ok(FONTS.find((x) => x.name === f)[script], `${f}: ${script}`);
});
