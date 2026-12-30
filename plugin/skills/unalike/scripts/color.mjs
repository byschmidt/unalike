#!/usr/bin/env node
/* color.mjs: contrast checks and palettes that already pass them.
 *
 *   node color.mjs check "#767676" "#ffffff"          ratio, verdict, nearest colour that passes
 *   node color.mjs ramp "#0f766e"                     eleven steps of one hue, with contrast
 *   node color.mjs roles "#0f766e" --neutral 95       a brand colour as a full set for both themes, every pair checked
 *
 * Colours: hex, rgb(), hsl() or oklch(). --neutral is the hue of the greys in degrees
 * (default: the accent's own hue); --tint 0..0.03 is how much of it they carry (default 0.008).
 * No dependencies. The maths is WCAG 2 contrast and the OKLCH colour space.
 */
import { realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

/* sRGB 0..1 <-> OKLCH */
export const toOklch = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map(toLinear);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const q = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(a, q), h: (Math.atan2(q, a) * 180 / Math.PI + 360) % 360 };
};
const rawRgb = ({ l, c, h }) => {
  const a = c * Math.cos(h * Math.PI / 180);
  const q = c * Math.sin(h * Math.PI / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * q) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * q) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * q) ** 3;
  return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S];
};
const fits = (rgb) => rgb.every((v) => v >= -0.0005 && v <= 1.0005);
/* Keeps lightness and hue, gives up chroma until the colour exists on an sRGB screen */
export const toRgb = (k) => {
  let c = k.c;
  if (!fits(rawRgb(k))) {
    let lo = 0;
    let hi = c;
    for (let i = 0; i < 24; i += 1) { c = (lo + hi) / 2; if (fits(rawRgb({ ...k, c }))) lo = c; else hi = c; }
    c = lo;
  }
  return rawRgb({ ...k, c }).map((v) => toGamma(clamp(v)));
};
export const toHex = (rgb) => '#' + rgb.map((v) => Math.round(clamp(v) * 255).toString(16).padStart(2, '0')).join('');

export const parse = (input) => {
  const s = { white: '#ffffff', black: '#000000' }[String(input).trim().toLowerCase()] || String(input).trim().toLowerCase();
  let m = s.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (m) { const x = m[1].length < 5 ? [...m[1]].map((d) => d + d).join('') : m[1]; return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16) / 255); }
  const parts = (t) => t.split(/[\s,/]+/).filter(Boolean);
  m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) return parts(m[1]).slice(0, 3).map((v) => clamp(v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v) / 255));
  m = s.match(/^hsla?\(([^)]+)\)$/);
  if (m) {
    const [h, sat, lig] = parts(m[1]).map(parseFloat);
    const f = (n) => { const k = (n + h / 30) % 12; const a = sat / 100 * Math.min(lig / 100, 1 - lig / 100); return lig / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
    return [f(0), f(8), f(4)];
  }
  m = s.match(/^oklch\(([^)]+)\)$/);
  if (m) { const [l, c, h] = parts(m[1]); return toRgb({ l: l.endsWith('%') ? parseFloat(l) / 100 : parseFloat(l), c: c.endsWith('%') ? parseFloat(c) / 100 * 0.4 : parseFloat(c), h: parseFloat(h) || 0 }); }
  throw new Error(`Cannot read the colour "${input}". Use hex, rgb(), hsl() or oklch().`);
};

/* WCAG compares the colours that are really painted, so hex rounding is part of the check */
const luminance = (rgb) => { const [r, g, b] = rgb.map((v) => toLinear(Math.round(v * 255) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

/* The closest lightness, same hue, that reaches `need` against every background given */
export const nearest = (rgb, backgrounds, need) => {
  const k = toOklch(rgb);
  const passes = (l) => { const c = toRgb({ ...k, l }); return backgrounds.every((b) => contrast(c, b) >= need) ? c : null; };
  for (let d = 0; d <= 1; d += 0.0025) for (const l of [k.l - d, k.l + d]) if (l >= 0 && l <= 1) { const hit = passes(l); if (hit) return hit; }
  return null;
};

const STEPS = [[50, 0.975, 0.12], [100, 0.945, 0.25], [200, 0.89, 0.45], [300, 0.82, 0.7], [400, 0.72, 0.92], [500, 0.63, 1], [600, 0.545, 1], [700, 0.46, 0.92], [800, 0.38, 0.75], [900, 0.305, 0.58], [950, 0.225, 0.42]];
export const ramp = (rgb) => {
  const { c, h } = toOklch(rgb);
  return STEPS.map(([name, l, share]) => { const out = toRgb({ l, c: c * share, h }); return { name, hex: toHex(out), onWhite: contrast(out, [1, 1, 1]), onBlack: contrast(out, [0, 0, 0]) }; });
};

/* A palette of your own: every role worked out from the ground, with the contrast each one needs */
export const world = ({ ground, ink, accent }) => {
  const g = toOklch(ground), dark = contrast(ground, [1, 1, 1]) > contrast(ground, [0.02, 0.02, 0.02]);
  const at = (l, c = g.c, h = g.h) => toRgb({ l: clamp(l), c, h });
  const mix = (a, b, t) => a.map((v, i) => v * (1 - t) + b[i] * t);
  const pull = (from, end, c) => { for (let i = 0; i <= 10; i++) { const t = at(from + (end - from) * i / 10, c * (1 - i / 10)); if (i === 10 || contrast(t, ground) >= 7) return t; } };
  const text = ink || (dark ? pull(0.97, 1, Math.min(g.c, 0.012)) : pull(0.2, 0, Math.min(g.c, 0.04)));
  // a tile is lighter than the ground; where the text would suffer from that, it is darker
  const step = (up, down, c) => { const l = at(g.l + up, c); return dark && contrast(text, l) < 7 && contrast(text, ground) >= 7 ? at(g.l - down) : l; };
  const tile = dark ? step(0.045, 0.045) : g.l > 0.955 ? at(g.l - 0.028) : at(Math.min(0.99, g.l + 0.045), g.c * 0.7);
  const raised = dark ? step(0.1, 0.08) : at(Math.min(0.995, g.l + 0.09), g.c * 0.35);
  const well = at(g.l - 0.03), all = [ground, tile, raised, well];
  const holds = (c, on, need) => on.every((b) => contrast(c, b) >= need);
  const fade = (from, on, need) => { for (let s = from; s > 0; s -= 0.02) { const c = mix(text, ground, s); if (holds(c, on, need)) return c; } return text; };
  const shift = (rgb, need) => { const k = toOklch(rgb); for (let l = k.l; l >= 0 && l <= 1; l += dark ? 0.01 : -0.01) { const c = toRgb({ ...k, l }); if (holds(c, [ground, tile, raised], need)) return c; } return text; };
  const on = (rgb) => { const k = toOklch(rgb); return [toRgb({ l: 0.18, c: Math.min(k.c, 0.045), h: k.h }), toRgb({ l: 0.99, c: 0.004, h: k.h })].sort((a, b) => contrast(b, rgb) - contrast(a, rgb))[0]; };
  const signal = accent || text;
  return { dark, on, roles: { ground, tile, raised, well, line: mix(text, ground, 0.86), edge: fade(0.7, [ground, tile, raised], 3.05), faint: mix(text, ground, 0.62), ink: text, soft: fade(0.6, all, 4.6), quiet: fade(0.7, [ground, tile], 3.05), invert: text, 'on-invert': on(text), accent: signal, 'on-accent': on(signal), 'accent-ink': shift(signal, 4.55), wrong: shift(toRgb({ l: dark ? 0.7 : 0.55, c: 0.19, h: 27 }), 4.55) } };
};

/* The same names as in assets/looks.css, so the result can be pasted below any look */
const GROUNDS = ['ground', 'tile', 'raised', 'well'];
const ABOVE = GROUNDS.slice(0, 3);
const PAIRS = [
  ['ink', GROUNDS, 7], ['soft', GROUNDS, 4.5], ['quiet', ['ground', 'tile'], 3], ['on-accent', ['accent'], 4.5], ['accent-ink', ABOVE, 4.5],
  ['on-invert', ['invert'], 7], ['edge', ABOVE, 3], ['wrong', ABOVE, 4.5], ['late', ABOVE, 4.5], ['fine', ABOVE, 4.5],
].flatMap(([a, list, need]) => list.map((b) => [a, b, need]));
export const roles = (accentRgb, { neutral, tint = 0.008 } = {}) => {
  const accent = toOklch(accentRgb);
  const nh = neutral ?? accent.h;
  const grey = (l, k = 1) => toRgb({ l, c: tint * k, h: nh });
  const build = (dark) => {
    const t = dark
      ? { ground: grey(0.155, 0.8), tile: grey(0.195, 0.9), raised: grey(0.25), well: grey(0.13, 0.7), line: grey(0.285), edge: grey(0.56), faint: grey(0.4), ink: grey(0.955, 0.5), soft: grey(0.72, 1.4), quiet: grey(0.6, 1.4), invert: grey(0.965, 0.5), 'on-invert': grey(0.17, 0.8) }
      : { ground: grey(0.925, 0.5), tile: grey(0.965, 0.4), raised: grey(0.992, 0.25), well: grey(0.94, 0.6), line: grey(0.89, 0.7), edge: grey(0.6, 1.2), faint: grey(0.78), ink: grey(0.2, 1.2), soft: grey(0.475, 1.4), quiet: grey(0.565, 1.4), invert: grey(0.2, 1.2), 'on-invert': grey(0.985, 0.3) };
    t.accent = dark && accent.l < 0.6 ? toRgb({ ...accent, l: 0.68 }) : accentRgb;
    const inks = [[1, 1, 1], toRgb({ l: 0.18, c: Math.min(accent.c, 0.045), h: accent.h })];
    t['on-accent'] = inks.sort((a, b) => contrast(b, t.accent) - contrast(a, t.accent))[0];
    if (contrast(t['on-accent'], t.accent) < 4.5) t.accent = nearest(t.accent, [t['on-accent']], 4.5);
    const above = ABOVE.map((k) => t[k]);
    t['accent-ink'] = nearest(t.accent, above, 4.5);
    [['wrong', 27, 0.19], ['late', 65, 0.13], ['fine', 150, 0.13]].forEach(([n, h, c]) => { t[n] = nearest(toRgb({ l: dark ? 0.74 : 0.5, c, h }), above, 4.5); });
    t.edge = nearest(t.edge, above, 3);
    t.soft = nearest(t.soft, GROUNDS.map((k) => t[k]), 4.5);
    return t;
  };
  const themes = { light: build(false), dark: build(true) };
  const failures = Object.entries(themes).flatMap(([theme, t]) => PAIRS.filter(([a, b, need]) => contrast(t[a], t[b]) < need).map(([a, b, need]) => `${theme}: ${a} on ${b} is ${contrast(t[a], t[b]).toFixed(2)}, needs ${need}`));
  return { themes, failures, hue: Math.round(accent.h), neutral: Math.round(nh) };
};

/* ---------- command line ---------- */
const main = (argv) => {
  const flags = {};
  const args = [];
  for (let i = 0; i < argv.length; i += 1) { if (argv[i].startsWith('--')) flags[argv[i].slice(2)] = argv[++i]; else args.push(argv[i]); }
  const [command, ...colours] = args;
  if (command === 'check' && colours.length === 2) {
    const [fg, bg] = colours.map(parse);
    const ratio = contrast(fg, bg);
    console.log(`${toHex(fg)} on ${toHex(bg)}: ${ratio.toFixed(2)}:1`);
    for (const [need, what] of [[4.5, 'text'], [3, 'large text (24px, or 18.66px bold), icons, control outlines']]) {
      const fix = ratio < need && nearest(fg, [bg], need);
      console.log(`  ${ratio >= need ? 'passes' : 'FAILS '} ${need}:1 for ${what}${fix ? `; nearest that passes: ${toHex(fix)}` : ''}`);
    }
    return ratio >= 4.5 ? 0 : 1;
  }
  if (command === 'ramp' && colours.length === 1) {
    ramp(parse(colours[0])).forEach((s) => console.log(`${String(s.name).padStart(4)}  ${s.hex}  on white ${s.onWhite.toFixed(2).padStart(5)}  on black ${s.onBlack.toFixed(2).padStart(5)}`));
    return 0;
  }
  if (command === 'roles' && colours.length === 1) {
    const neutral = flags.neutral === undefined ? undefined : Number(flags.neutral);
    const tint = flags.tint === undefined ? undefined : clamp(Number(flags.tint), 0, 0.03);
const { themes, failures, ...own } = roles(parse(colours[0]), { neutral, tint });
    console.log(`/* Paste below the look: these colours replace its own, type and corners stay.\n   To let people choose a theme, set color-scheme to light or dark on the page. */\n[data-look] {\n  color-scheme: light dark;\n  --h: ${own.hue}; --n: ${own.neutral};`);
    for (const [k, v] of Object.entries(themes.light)) console.log(`  --${k}: light-dark(${toHex(v)}, ${toHex(themes.dark[k])});`);
    console.log(`}\n${failures.length ? `/* STILL FAILING\n   ${failures.join('\n   ')} */` : `/* ${PAIRS.length} pairs checked in each theme, all pass. quiet is for text from 24px up, faint and line are never text. */`}`);
    return failures.length ? 1 : 0;
  }
  console.log('Usage:\n  node color.mjs check <text> <background>\n  node color.mjs ramp <colour>\n  node color.mjs roles <accent> [--neutral HUE] [--tint 0.008]');
  return 2;
};
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try { process.exitCode = main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 2; }
}
