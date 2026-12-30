import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { COLOURS, compare, deal, DOORS, HABITS, KINDS, LOOKS, PLACED } from '../plugin/skills/unalike/scripts/cards.mjs';
import { FONTS, SHADES } from '../plugin/skills/unalike/scripts/start.mjs';
import { ends, map } from '../plugin/skills/unalike/scripts/ends.mjs';

const at = (name) => fileURLToPath(new URL(`../plugin/skills/unalike/scripts/${name}`, import.meta.url));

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
  const works = [{ name: 'a', habits: ['riddle'] }, { name: 'b', habits: ['riddle', 'coloured wall'] }];
  for (const seed of ['1', '2', '3']) assert.ok(deal({ works, seed }).banned.includes(HABITS.riddle));
});

test('works that look alike are found, different ones are left alone', () => {
  const works = [{ name: 'Pool', ground: '#0b5d3b', font: 'Rokkitt', layout: 'plan across the screen' }];
  assert.deepEqual(compare({ ground: '#0c5f3d', font: 'rokkitt', layout: 'one word, very large' }, works), [{ name: 'Pool', same: ['ground', 'typeface'] }]);
  assert.deepEqual(compare({ ground: '#f4d03f', font: 'Onest', layout: 'one word, very large' }, works), []);
});

test('the list of works stays where it is told to stay', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'works-')), 'works.json'), env = { ...process.env, UX_WORKS: file };
  const run = (...a) => spawnSync(process.execPath, [at('cards.mjs'), ...a], { env, encoding: 'utf8' });
  assert.equal(run('remember', '--name', 'Pool', '--idea', 'lane ropes', '--ground', '#0b5d3b', '--font', 'Rokkitt', '--habits', 'riddle').status, 0);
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

test('the three cards wear three looks in two tones or more, and any of them can win', () => {
  const dress = new Set();
  for (const kind of KINDS) for (let i = 0; i < 200; i++) {
    const d = deal({ seed: `s${i}`, kind, style: 'any' }); dress.add(d.dress);
    for (const k of ['look', 'font']) assert.equal(new Set(d.ideas.map((x) => x[k])).size, 3);
    assert.ok(new Set(d.ideas.map((x) => LOOKS[x.look].tone)).size >= 2);
    for (const c of d.ideas) { assert.ok(LOOKS[c.look].for.includes(kind)); assert.ok(c.first); if (kind !== 'page') assert.ok(!DOORS.includes(c.first)); }
  }
  assert.equal(dress.size, 3);
});

test('what the last works wore is not dealt again', () => {
  const works = [{ name: 'a', look: 'hue', font: 'Onest' }, { name: 'b', look: 'light', font: 'Geist' }];
  for (let i = 0; i < 200; i++) for (const c of deal({ seed: `s${i}`, works, style: 'any' }).ideas) { assert.ok(!['hue', 'light'].includes(c.look)); assert.ok(!['Onest', 'Geist'].includes(c.font)); }
});

test('the look of the last work does not win again, not even for a tool with its three looks', () => {
  for (const kind of KINDS) for (const look of Object.keys(LOOKS).filter((l) => LOOKS[l].for.includes(kind))) for (let i = 0; i < 100; i++) {
    const d = deal({ seed: `s${i}`, kind, style: 'any', works: [{ name: 'a', look }] }); assert.notEqual(d.ideas[d.dress - 1].look, look);
  }
});

test('the finish itself is never forbidden', () => {
  const words = Object.entries(HABITS).flat().join(' ');
  for (const good of ['tile', 'thin number', 'two-tone', 'ruler', 'phones', 'gradient']) assert.ok(!words.includes(good), good);
});

test('looks, typefaces and first screens exist, and none is dealt much more often than another', () => {
  const recipe = (l) => readFileSync(fileURLToPath(new URL(`../plugin/skills/unalike/references/looks/${l}.md`, import.meta.url)), 'utf8');
  for (const [name, L] of Object.entries(LOOKS)) {
    for (const f of L.faces.split(', ')) assert.ok(FONTS.some((x) => x.name === f), `${f} is not in FONTS`);
    assert.equal(L.first.length, name === 'instrument' ? 16 : 5);
    for (const f of L.first) assert.ok(recipe(name).includes(`**${f}.**`), `${name} has no first screen "${f}"`);
  }
  const worn = {}, faces = {};
  for (let i = 0; i < 2000; i++) { const d = deal({ seed: `s${i}`, style: 'any' }), c = d.ideas[d.dress - 1]; worn[c.look] = (worn[c.look] || 0) + 1; faces[c.font] = (faces[c.font] || 0) + 1; assert.ok(LOOKS[c.look].hues.some(([a, b]) => c.hue >= a % 360 - 1 && c.hue <= b || c.hue === 0), `${c.look} ${c.hue}`); }
  assert.ok(Math.max(...Object.values(worn)) < 2000 / Object.keys(worn).length * 1.4, JSON.stringify(worn));
  assert.ok(Math.max(...Object.values(faces)) < 2000 * 0.1, JSON.stringify(faces));
  const cold = Array.from({ length: 2000 }, (_, i) => deal({ seed: `c${i}`, style: 'any' })).filter((d) => { const { hue } = d.ideas[d.dress - 1]; return hue > 165 && hue < 280; }).length;
  assert.ok(cold < 2000 * 0.4, `${cold} of 2000 are teal or blue`);
  for (const script of ['cyrillic', 'greek']) for (const kind of KINDS) for (let i = 0; i < 50; i++) for (const c of deal({ seed: `s${i}`, script, kind }).ideas) assert.ok(FONTS.find((x) => x.name === c.font)[script], `${c.font}: ${script}`);
});

test('the house look comes back in another arrangement, shade, colour and typeface', () => {
  const seen = { first: {}, shade: {}, font: {}, family: {} }, count = (k, v) => { seen[k][v] = (seen[k][v] || 0) + 1; };
  for (const kind of KINDS) for (let i = 0; i < 600; i++) {
    const { ideas, dress } = deal({ seed: `h${i}`, kind });
    for (const k of ['first', 'shade', 'font', 'hue']) assert.equal(new Set(ideas.map((c) => c[k])).size, 3, k);
    for (const c of ideas) { assert.equal(c.look, 'instrument'); assert.ok(PLACED[kind].includes(c.first)); assert.ok(SHADES[c.shade]); assert.ok(FONTS.find((f) => f.name === c.font).axes.match(/\b(300|200|100|1)(\.\.|\+|$)/), c.font); }
    const c = ideas[dress - 1]; count('first', c.first); count('shade', c.shade); count('font', c.font); count('family', LOOKS.instrument.hues.findIndex(([a, b]) => c.hue >= a % 360 && c.hue <= b));
  }
  assert.equal(Object.keys(seen.first).length, 16);
  assert.ok(seen.shade.night < 1800 * 0.17 && seen.shade.night > 1800 * 0.06, JSON.stringify(seen.shade));
  assert.ok(Math.max(...Object.values(seen.family)) < 1800 * 0.24, JSON.stringify(seen.family));
  assert.ok(Math.max(...Object.values(seen.font)) < 1800 * 0.12, JSON.stringify(seen.font));
});

test('the last arrangement and typeface stay away for the next work', () => {
  for (let i = 0; i < 200; i++) for (const c of deal({ seed: `w${i}`, kind: 'app', works: [{ name: 'a', look: 'instrument', font: 'Geist', layout: 'Four along the way, map second' }] }).ideas) { assert.notEqual(c.first, 'Four along the way'); assert.notEqual(c.font, 'Geist'); }
});

test('forgotten places are named: small windows, empty lists, settings', () => {
  const flow = { kind: 'app', places: [{ name: 'home', kind: 'screen', start: true, holds: 'list' }, { name: 'stop?', kind: 'dialog' }, { name: 'pay', kind: 'window', from: ['shop'], holds: 'form', cases: ['wrong', 'sending', 'done'] }], without: { 'sign in': 'not needed' } };
  const found = map(flow).join('\n');
  for (const words of ['home: holds a list and has no case "empty"', 'stop?: nothing opens it', 'pay: kind is one of', '"shop", which is not', 'no place covers "settings"', 'no place covers "before something is lost"']) assert.ok(found.includes(words), words);
  assert.ok(!found.includes('sign in'));
});

test('worn out colours of a trade are not dealt', () => {
  for (const avoid of [['pink'], ['pink', 'purple', 'blue']]) for (let i = 0; i < 120; i++) for (const style of [undefined, 'any']) {
    const d = deal({ kind: 'page', style, seed: `v${i}`, avoid });
    for (const x of d.ideas) for (const k of avoid) assert.ok(x.hue <= COLOURS[k][0] || x.hue >= COLOURS[k][1], `${x.look} ${x.hue} is ${k}`);
  }
});
