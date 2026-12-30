import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contrast, nearest, parse, ramp, roles, toHex, toOklch, toRgb } from '../plugin/skills/unalike/scripts/color.mjs';

test('contrast matches the WCAG reference values', () => {
  assert.equal(contrast(parse('#000'), parse('#fff')).toFixed(2), '21.00');
  assert.equal(contrast(parse('#767676'), parse('#fff')).toFixed(2), '4.54');
  assert.equal(contrast(parse('#777777'), parse('#fff')).toFixed(2), '4.48');
});

test('reads the usual colour notations', () => {
  assert.equal(toHex(parse('rgb(255 0 0)')), '#ff0000');
  assert.equal(toHex(parse('hsl(120, 100%, 25%)')), '#008000');
  assert.equal(toHex(parse('#abc')), '#aabbcc');
  assert.equal(toHex(parse('white')), '#ffffff');
  assert.throws(() => parse('brownish'), /Cannot read/);
});

test('OKLCH round trip keeps the colour', () => {
  for (const c of ['#3b82f6', '#0f766e', '#d9480f', '#111111', '#fafafa']) assert.equal(toHex(toRgb(toOklch(parse(c)))), c);
});

test('nearest passing colour really passes and keeps the hue', () => {
  const from = parse('#f59e0b');
  const to = nearest(from, [parse('#fff')], 4.5);
  assert.ok(contrast(to, parse('#fff')) >= 4.5);
  assert.ok(Math.abs(toOklch(from).h - toOklch(to).h) < 6);
});

test('a ramp goes from light to dark', () => {
  const steps = ramp(parse('#0f766e')).map((s) => s.onWhite);
  assert.deepEqual(steps, [...steps].sort((a, b) => a - b));
});

test('role tokens pass their pairs for every hue, in both themes', () => {
  for (let h = 0; h < 360; h += 20) for (const l of [0.3, 0.6, 0.85]) for (const c of [0.03, 0.12, 0.25]) assert.deepEqual(roles(toRgb({ l, c, h })).failures, [], `hue ${h}, lightness ${l}, chroma ${c}`);
});
