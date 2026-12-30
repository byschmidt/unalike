import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { contrast, parse, world } from '../plugin/skills/unalike/scripts/color.mjs';
import { deal } from '../plugin/skills/unalike/scripts/cards.mjs';
import { board, brief, check, clean, page } from '../plugin/skills/unalike/scripts/mood.mjs';

const script = fileURLToPath(new URL('../plugin/skills/unalike/scripts/mood.mjs', import.meta.url));
const example = () => JSON.parse(execFileSync(process.execPath, [script, '--example'], { encoding: 'utf8' }));
const folder = mkdtempSync(join(tmpdir(), 'mood-'));
for (const n of [1, 2, 3]) writeFileSync(join(folder, `idea-${n}.html`), `<title>${n}</title><style>body{background:var(--ground);font-family:var(--display)}</style><h1>Idea ${n}</h1><script>alert(1)</script>`);

test('any ground gets roles that can be read', () => {
  for (const ground of ['#121110', '#9e1b2f', '#f3ecd9', '#c59a4a', '#dde6ea', '#ffffff', '#000000', '#00bfff', '#2b4a3f', '#ffd400']) {
    const { roles } = world({ ground: parse(ground), accent: parse('#b4551d') });
    for (const [a, b, need] of [['ink', 'ground', 7], ['ink', 'tile', 7], ['soft', 'ground', 4.5], ['soft', 'tile', 4.5], ['on-accent', 'accent', 4.5], ['accent-ink', 'ground', 4.5], ['wrong', 'ground', 4.5], ['edge', 'ground', 3]]) {
      const got = contrast(roles[a], roles[b]);
      assert.ok(got >= need, `${ground}: ${a} on ${b} is ${got.toFixed(2)}, ${need} needed`);
    }
  }
});

test('the example board is accepted, a board without real choice is not', () => {
  assert.deepEqual(check(example(), folder), []);
  assert.match(check(example(), tmpdir()).join('\n'), /idea-1\.html is missing/);
  const twins = example(); twins.ideas[1].palette = 0;
  assert.match(check(twins).join(), /differ in ground/);
  assert.deepEqual(check({ ...example(), ideas: false }), []);
  const alike = example(); alike.palettes = alike.palettes.map((p, i) => ({ ...p, ground: ['#ffffff', '#fefefe', '#fdfdfd', '#fcfcfc', '#fbfbfb'][i % 5] }));
  const faults = check(alike).join('\n');
  for (const words of ['no palette has a dark ground', 'strong colour', 'look the same']) assert.match(faults, new RegExp(words));
  const few = example(); few.fonts = few.fonts.slice(0, 2); delete few.palettes[0].why; few.headline = ''; few.ideas = false;
  assert.equal(check(few).length, 3);
});

test('the page carries the words of the project and nothing can break out of them', () => {
  const mood = example(); mood.headline = '</script><script>alert(1)</script> $& $1';
  const html = page(mood, { folder });
  assert.equal(html.match(/<script>/g).length, 1);
  assert.equal(html.match(/alert\(1\)/g).length, 1, 'only the headline carries it, the scripts of the sketches are gone');
  assert.ok(html.includes('Idea 3'));
  assert.ok(html.includes('$& $1') && !html.includes('<!-- fonts -->') && !html.includes('M = "mood"'));
});

test('answers let only known choices through and become a command', () => {
  const mood = example();
  const a = clean(mood, { palette: 1, font: 0, rhythm: 'poster', form: 'sharp', motion: 'wild', pictures: 99, character: { loud: 5, rich: 9 }, never: '  no\n\nblue ', extra: 1 });
  assert.deepEqual(a, { palette: 1, font: 0, rhythm: 'poster', form: 'sharp', character: { loud: 5 }, never: 'no blue' });
  const text = brief(mood, a);
  assert.ok(text.includes(`--ground "${mood.palettes[1].ground}"`) && text.includes('--corners sharp') && /movement\s+open/.test(text));
  assert.deepEqual(clean(mood, { palette: 'own', own: { ground: '#fff"; rm', accent: '#123456' } }), {});
  assert.ok(!brief(mood, {}).includes('start.mjs'));
  assert.ok(brief(mood, { idea: 1 }).includes(`--ground "${mood.palettes[1].ground}" --accent "${mood.palettes[1].accent}" --font "${mood.fonts[1].font}"`));
});

test('the server answers only its own page', { timeout: 20000 }, async () => {
  const file = join(folder, 'mood.json');
  writeFileSync(file, JSON.stringify(example()));
  const run = spawn(process.execPath, [script, file, '--no-open', '--minutes', '1']);
  try {
    const url = await new Promise((ok, no) => { run.on('exit', (c) => no(new Error(`stopped with ${c}`))); let s = ''; run.stdout.on('data', (d) => { s += d; const m = s.match(/http:\S+/); if (m) ok(m[0]); }); });
    const origin = new URL(url).origin;
    assert.equal((await fetch(url)).status, 200);
    assert.equal((await fetch(`${origin}/`)).status, 404);
    assert.equal((await fetch(`${url}done`, { method: 'POST', body: '{}', headers: { origin: 'http://example.com' } })).status, 403);
    const closed = new Promise((ok) => { run.on('exit', ok); });
    assert.equal((await fetch(`${url}done`, { method: 'POST', body: '{"rhythm":"calm"}', headers: { origin } })).status, 200);
    assert.equal(await closed, 0);
    assert.deepEqual(JSON.parse(readFileSync(join(folder, 'mood.answers.json'), 'utf8')), { rhythm: 'calm' });
  } finally { run.kill(); }
});

test('three cards become a board in the house look, and the answer keeps that look', () => {
  for (const avoid of [[], ['pink'], ['pink', 'purple', 'orange']]) for (let i = 0; i < 40; i++) {
    const d = deal({ kind: 'app', script: i % 2 ? 'cyrillic' : undefined, seed: `b${i}`, avoid }), mood = board(d.ideas, d.others, { faces: d.faces });
    assert.ok(check(mood).length > 5, 'an empty board is not ready');
    for (const x of [mood, ...mood.ideas]) x.name = 'n';
    mood.headline = 'h'; mood.button = 'b'; mood.ideas.forEach((x) => { x.says = 's'; }); mood.palettes.forEach((p) => { p.name = 'n'; p.why = 'w'; }); mood.fonts.forEach((f) => { f.says = 's'; });
    assert.deepEqual(check(mood, folder), []);
    const text = brief(mood, { idea: 1, palette: 0 });
    assert.ok(text.includes(`--look instrument --shade ${d.ideas[0].shade} --hue ${d.ideas[0].hue}`) && text.includes(`--font "${d.ideas[1].font}"`) && !text.includes('--ground'));
  }
});
