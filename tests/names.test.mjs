/* The guides name typefaces, parts and looks. Each of them has to exist, with the abilities the guides promise. */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { FONTS } from '../skills/ux-ui-cx-ai/scripts/start.mjs';

const skill = new URL('../skills/ux-ui-cx-ai/', import.meta.url);
const read = (p) => readFileSync(new URL(p, skill), 'utf8');
const font = (name) => FONTS.find((f) => f.name === name || f.name.startsWith(`${name} `));
const css = read('assets/kit.css') + read('assets/base.css');
const parts = [...read('assets/kit.css').matchAll(/^\/\* -+ ([A-Z]+)(?::| -)/gm)].map((m) => m[1].toLowerCase());

test('typefaces in the tables exist and speak the scripts they claim', () => {
  const [, byLook, tables] = read('references/typefaces.md').match(/## By look([\s\S]*?)\n## [\s\S]*?(### Text and interface[\s\S]*)/);
  for (const row of byLook.match(/^\| [A-Z].*$/gm).slice(1)) {
    const [, latin, cyrillic] = row.split('|').slice(1).map((c) => c.trim());
    for (const name of latin.split(', ')) assert.ok(font(name), `${name} is not in FONTS`);
    for (const name of cyrillic.split(', ')) assert.ok(font(name)?.cyrillic, `${name} has no Cyrillic`);
  }
  const rows = tables.match(/^\| (?!Family|---).*$/gm).map((r) => r.split('|').slice(1, -1).map((c) => c.trim()));
  assert.ok(rows.length >= 60);
  for (const [name, , , , scripts] of rows) {
    assert.ok(font(name), `${name} is not in FONTS`);
    assert.equal(font(name).cyrillic, /Cyrillic/.test(scripts), `${name}: Cyrillic`);
    assert.equal(font(name).greek, /Greek/.test(scripts), `${name}: Greek`);
  }
});

test('recipes of the looks name families that exist', () => {
  for (const file of readdirSync(new URL('references/looks/', skill))) {
    const type = read(`references/looks/${file}`).match(/## Type\n\n([\s\S]*?)\n\n## /)[1];
    const [, latin] = type.match(/Latin: (.*?)\.(?: |$)/s) || [];
    const [, cyrillic] = type.match(/With Cyrillic: (.*?)\.(?: |$)/s) || [];
    assert.ok(latin && cyrillic, `${file}: no list of typefaces`);
    const names = (s) => s.split(/, | or | and |; /).map((n) => n.match(/^(?:or |and )?([A-Z]\w*(?: (?:[A-Z]\w*|\d+))*)/)?.[1]).filter(Boolean);
    for (const name of names(latin)) assert.ok(font(name), `${file}: ${name} is not in FONTS`);
    for (const name of names(cyrillic)) assert.ok(font(name)?.cyrillic, `${file}: ${name} has no Cyrillic`);
  }
});

test('parts and classes named in the guides exist', () => {
  assert.ok(parts.length >= 25);
  for (const file of ['patterns.md', 'layouts.md', 'data.md', 'motion.md', ...readdirSync(new URL('references/looks/', skill)).map((f) => `looks/${f}`)]) {
    const text = read(`references/${file}`);
    const lists = [...text.matchAll(/--parts ([a-z,]+)|\*\*Parts\.\*\* `([a-z,]+)`/g)].flatMap((m) => (m[1] || m[2]).split(','));
    for (const name of lists) assert.ok(parts.includes(name), `${file}: no part "${name}"`);
    const kit = [...text.matchAll(/ Kit: (.*)$/gm)].flatMap((m) => [...m[1].matchAll(/`([^`]+)`/g)].flatMap((c) => c[1].split(' ')));
    for (const name of kit) assert.ok(new RegExp(`\\.${name}\\b`).test(css) || parts.includes(name), `${file}: no class "${name}"`);
  }
});
