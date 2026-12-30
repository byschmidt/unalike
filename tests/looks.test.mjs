import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { contrast, toRgb } from '../plugin/skills/unalike/scripts/color.mjs';
import { shade, SHADES } from '../plugin/skills/unalike/scripts/start.mjs';

const css = readFileSync(new URL('../plugin/skills/unalike/assets/looks.css', import.meta.url), 'utf8');
const PAIRS = [['ink', 'ground', 7], ['ink', 'tile', 7], ['ink', 'raised', 7], ['ink', 'well', 7], ['soft', 'ground', 4.5], ['soft', 'tile', 4.5], ['soft', 'raised', 4.5], ['soft', 'well', 4.5],
  ['quiet', 'ground', 3], ['quiet', 'tile', 3], ['on-accent', 'accent', 4.5], ['accent-ink', 'ground', 4.5], ['accent-ink', 'tile', 4.5], ['accent-ink', 'raised', 4.5],
  ['wrong', 'ground', 4.5], ['wrong', 'tile', 4.5], ['wrong', 'raised', 4.5], ['on-invert', 'invert', 7], ['edge', 'ground', 3], ['edge', 'tile', 3], ['edge', 'raised', 3]];

test('every look keeps its contrast whatever hue somebody chooses', () => {
  const blocks = [...css.matchAll(/\[data-look="(\w+)"\] \{([^}]+)\}/g)];
  assert.equal(blocks.length, 8);
  const bench = blocks.find((b) => b[1] === 'instrument')[2];
  for (const s of Object.keys(SHADES)) blocks.push([null, `instrument ${s}`, shade(bench, s)]);
  for (const [, name, body] of blocks) {
    const raw = Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
    for (let h = 0; h < 360; h += 15) {
      for (const n of raw.n.startsWith('var') ? [h] : [0, 120, 240]) {
        const colour = (key) => {
          const [l, c, hue] = raw[key].match(/^oklch\((.*)\)$/)[1].split(/\s+/);
          return toRgb({ l: +l, c: +c, h: hue === 'var(--h)' ? h : hue === 'var(--n)' ? n : +hue });
        };
        for (const [a, b, need] of PAIRS) {
          const ratio = contrast(colour(a), colour(b));
          assert.ok(ratio >= need, `${name}, hue ${h}: ${a} on ${b} is ${ratio.toFixed(2)}, needs ${need}`);
        }
      }
    }
  }
});
