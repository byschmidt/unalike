#!/usr/bin/env node
/* cards.mjs: deals the starting points from outside your head and remembers earlier works.
 *
 *   node cards.mjs deal --cliches "wheat ears | brown paper | chalk board | script type"
 *   node cards.mjs check --ground "#0b5d3b" --font "Rokkitt" --layout "plan across the screen"
 *   node cards.mjs remember --name "Pool" --idea "lane ropes" --ground "#0b5d3b" --font "Rokkitt" --layout "plan across the screen"
 *   node cards.mjs works | forget
 *
 * deal      three cards for three ideas (where to look, whose eyes, where the weight sits, a colour for the ground,
 *           what the ground is made of, a voice with two typefaces) and two things that are forbidden in this project: one cliche of the trade,
 *           one habit of this skill. --script cyrillic or greek, --seed repeats a deal.
 * check     compares ground, typeface and layout with the last ten works.
 * remember  writes one line into ~/.ux-ui-cx-ai/works.json. It stays on this computer.
 *           UX_WORKS=path puts the file elsewhere, UX_WORKS=off keeps nothing.
 */
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, toHex, toOklch, toRgb } from './color.mjs';
import { FONTS } from './start.mjs';

const SOURCES = [
  'a state people see in the material', 'a form their things have', 'a custom of this very place', 'a mark somebody makes by hand',
  'the moment somebody arrives', 'the scale this trade thinks in', 'the movement of the work itself', 'the way a thing travels from hand to hand',
  'what guests never get to see', 'what is worn, left over or repaired', 'the tool that is always in the hand', 'a sentence people there really say',
];
const EYES = [
  'somebody here for the first time', 'somebody who has done it for thirty years', 'a child who had to come along', 'somebody in a hurry with one free hand',
  'the neighbour who never came in', 'the one who opens up in the morning', 'somebody it went wrong for last time', 'the one who cleans up in the evening',
];
const PLACES = [
  'it fills the whole first screen, words sit in it', 'it runs from edge to edge and cuts the screen', 'it grows from one corner', 'it stands upright through the whole page',
  'it is repeated many times, small, each one different', 'it holds the words, like a sign or a label', 'it is the control people use', 'it is cut off, only a part of it is seen, far too large',
];
// Grounds, surfaces and voices are dealt evenly, because taste is not. A colour comes as a value: the word "blue" gives the same
// light blue every time. Each card takes another depth. l, c, h: lightness, chroma, hue in OKLCH. Yellow and orange are missing, see ALWAYS.
export const GROUNDS = {
  light: [['white or a hair away from it', [0.97, 1], [0, 0.008], [0, 360]], ['a pale cold tint', [0.9, 0.95], [0.015, 0.045], [150, 330]], ['a pale warm tint', [0.9, 0.95], [0.015, 0.04], [-20, 60]]],
  middle: [['a green', [0.6, 0.82], [0.06, 0.15], [125, 170]], ['a water or petrol tone', [0.58, 0.8], [0.05, 0.11], [175, 225]], ['a blue', [0.55, 0.76], [0.07, 0.15], [235, 275]], ['a violet or plum', [0.58, 0.8], [0.06, 0.14], [285, 325]],
    ['a pink or red', [0.58, 0.82], [0.07, 0.16], [-15, 28]], ['clay or stone', [0.6, 0.8], [0.02, 0.06], [30, 80]], ['a grey with a lean', [0.62, 0.84], [0.01, 0.025], [0, 360]]],
  dark: [['black or nearly', [0.12, 0.2], [0, 0.02], [0, 360]], ['a deep cold colour', [0.24, 0.4], [0.05, 0.13], [150, 300]], ['a deep warm colour', [0.26, 0.42], [0.05, 0.13], [-40, 50]]],
};
export const SURFACES = [
  'flat colour', 'a photograph or a rendered picture, very large', 'empty, and colour only in the things that lie on it', 'light falls on it from one side, things throw real shadows',
  'a material seen close: paper, metal, cloth, water, wood', 'a line drawing that runs over the whole width', 'two or three fields that meet, each with its own job', 'a slow change of tone that means something: heat, depth, time of day',
];
export const VOICES = {
  'slab serif': 'Zilla Slab, Rokkitt, Bitter, Roboto Slab, Aleo, Alfa Slab One, Montagu Slab',
  'sharp, high contrast serif': 'Playfair, Bodoni Moda, Noto Serif Display, DM Serif Display, Prata, Yeseva One, Old Standard TT, Cormorant, Gloock',
  'book serif': 'Alegreya, Vollkorn, Lora, Petrona, Literata, Source Serif 4, Newsreader, Piazzolla, Brygada 1918, Spectral, Young Serif',
  'narrow and tall': 'Barlow Condensed, Saira Condensed, Fira Sans Condensed, Antonio, League Gothic, Sofia Sans Extra Condensed, Oswald, Roboto Condensed, PT Sans Narrow, Big Shoulders',
  'round and soft': 'Nunito, Fredoka, Baloo 2, Comfortaa, M PLUS Rounded 1c, Quicksand',
  'typewriter or code': 'Space Mono, Courier Prime, IBM Plex Mono, Martian Mono, Geist Mono, JetBrains Mono',
  'wide': 'Unbounded, Science Gothic, Zalando Sans Expanded, Anybody, Syne, Special Gothic Expanded One, Roboto Flex',
  'plain and human': 'Alegreya Sans, Fira Sans, Ubuntu Sans, Overpass, Commissioner, Source Sans 3, Atkinson Hyperlegible Next, IBM Plex Sans',
  'grotesque with a will': 'Bricolage Grotesque, Familjen Grotesk, Schibsted Grotesk, Archivo, Hubot Sans, Epilogue, Rubik, Golos Text, Onest',
  'geometric': 'Jost, Outfit, Red Hat Display, Funnel Display, Geologica, Manrope, Sora, Stack Sans Notch',
};

// One card from each group, or three sans serifs lie side by side and nothing has been dealt.
export const GROUPS = [['slab serif', 'sharp, high contrast serif', 'book serif'], ['narrow and tall', 'round and soft', 'typewriter or code', 'wide'], ['plain and human', 'grotesque with a will', 'geometric']];

export const HABITS = {
  'things on a shelf': 'a row of drawn things standing on a dark line at the foot of the first screen',
  'headline top left': 'a heavy headline of two short sentences at the top left, everything else below it',
  'picture in an ordinary page': 'one good picture or sign, set into rows, cards and buttons that could belong to anybody',
  'two-tone headline': 'a headline whose first half is pale and second half dark',
  'pale tiles': 'a pale grey ground with nearly white tiles a few pixels apart',
  'giant number': 'one very large, very thin number as the hero',
  'glowing card': 'a gradient card with a dark button in it',
  'pink on grey': 'a pink, coral or orange accent on neutral grey',
  'ruler and hatching': 'ticks, hatched bars, a floating bar of pills',
  'black buttons': 'near-black buttons on every screen',
  'phones in a row': 'phones side by side under one sentence',
  'plain lower half': 'a strong first screen, then headings, thin lines and white space',
};

// Seen in every second trial work. Only a client's own brand or a wish said aloud lifts it, not a good reason found afterwards.
export const ALWAYS = ['a yellow, ochre or orange ground with heavy black sans serif on it'];

const pick = (list, seed) => list.map((x) => [createHash('sha256').update(`${seed}|${x}`).digest('hex'), x]).sort(([a], [b]) => (a < b ? -1 : 1)).map(([, x]) => x);

export const deal = ({ cliches = [], works = [], seed, script }) => {
  const sources = pick(SOURCES, `${seed}s`), eyes = pick(EYES, `${seed}e`), places = pick(PLACES, `${seed}p`);
  const speaks = (name) => !script || FONTS.find((f) => f.name === name)?.[script];
  const chance = (k) => createHash('sha256').update(`${seed}|${k}`).digest().readUInt32BE() / 2 ** 32;
  const grounds = pick(Object.keys(GROUNDS), `${seed}t`).map((tone) => {
    const [name, ...range] = GROUNDS[tone][Math.floor(chance(`g${tone}`) * GROUNDS[tone].length)], [l, c, h] = range.map(([from, to], i) => from + chance(tone + i) * (to - from));
    return { ground: name, hex: toHex(toRgb({ l, c, h: (h + 360) % 360 })) };
  }), surfaces = pick(SURFACES, `${seed}u`);
  const voices = pick(GROUPS.map((group) => {
    const [v, faces] = pick(group, `${seed}v`).map((v) => [v, pick(VOICES[v].split(', ').filter(speaks), `${seed}f`).slice(0, 2)]).find(([, f]) => f.length);
    return { voice: v, faces };
  }), `${seed}o`);
  const often = Object.keys(HABITS).map((h) => [h, works.slice(-10).filter((w) => w.habits?.includes(h)).length]).sort((a, b) => b[1] - a[1]);
  const habit = often[0][1] > 0 ? often[0][0] : pick(Object.keys(HABITS), `${seed}h`)[0];
  return { ideas: [0, 1, 2].map((i) => ({ source: sources[i], eyes: eyes[i], place: places[i], ...grounds[i], surface: surfaces[i], ...voices[i] })), dress: pick(['1', '2', '3'], `${seed}d`)[0], banned: [...pick(cliches, `${seed}c`).slice(0, 1), HABITS[habit], ...ALWAYS] };
};

export const compare = (work, works) => {
  const lab = (hex) => { const { l, c, h } = toOklch(parse(hex)); return [l, c * Math.cos(h * Math.PI / 180), c * Math.sin(h * Math.PI / 180)]; };
  const words = (s) => new Set((s || '').toLowerCase().match(/\p{L}{4,}/gu) || []);
  return works.slice(-10).flatMap((w) => {
    const same = [];
    if (work.ground && w.ground) { const a = lab(work.ground), b = lab(w.ground); if (Math.hypot(...a.map((v, i) => v - b[i])) < 0.05) same.push('ground'); }
    if (work.font && w.font?.toLowerCase() === work.font.toLowerCase()) same.push('typeface');
    const a = words(work.layout), b = words(w.layout), shared = [...a].filter((x) => b.has(x)).length;
    if (shared && shared / Math.min(a.size, b.size) >= 0.6) same.push('layout');
    return same.length ? [{ name: w.name, same }] : [];
  });
};

const FILE = process.env.UX_WORKS || join(homedir(), '.ux-ui-cx-ai', 'works.json');
const read = () => { try { return FILE !== 'off' && existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : []; } catch { console.error(`${FILE} cannot be read, going on without it.`); return []; } };

const main = () => {
  const [mode, ...argv] = process.argv.slice(2), opt = {};
  for (let i = 0; i < argv.length; i += 2) opt[argv[i].replace(/^--/, '')] = argv[i + 1];
  if (opt.script && !['cyrillic', 'greek'].includes(opt.script)) { console.error('--script knows cyrillic and greek'); process.exitCode = 2; return; }
  const works = read(), list = (s) => (s || '').split('|').map((x) => x.trim()).filter(Boolean);
  try { if (opt.ground) parse(opt.ground); } catch (e) { console.error(e.message); process.exitCode = 2; return; }
  if (mode === 'deal') {
    const seed = opt.seed || randomBytes(3).toString('hex'), d = deal({ cliches: list(opt.cliches), works, seed, script: opt.script });
    d.ideas.forEach((c, i) => console.log(`Idea ${i + 1}\n  look at   ${c.source}\n  through   ${c.eyes}\n  weight    ${c.place}\n  ground    ${c.hex}, ${c.ground}\n  surface   ${c.surface}\n  type      ${c.voice}: ${c.faces.join(' or ')}`));
    console.log(`\nNobody there to choose? Then the winning idea wears ground, surface and type of card ${d.dress}, whichever idea it is.`);
    console.log(`\nForbidden in this project\n${d.banned.map((b) => `  ${b}`).join('\n')}`);
    if (!opt.cliches) console.log('\nNo cliches of the trade were given. Name five with --cliches "a | b | c" and one of them is forbidden too.');
    if (works.length) console.log(`\nLast works, stay away from them\n${works.slice(-3).map((w) => `  ${w.name}: ${[w.idea, w.ground, w.font, w.layout].filter(Boolean).join('; ')}`).join('\n')}`);
    console.log(`\nseed ${seed}`);
  } else if (mode === 'check') {
    const near = compare(opt, works), hard = near.filter((n) => n.same.length > 1);
    near.forEach((n) => console.log(`${n.same.length > 1 ? 'TOO CLOSE' : 'note     '} same ${n.same.join(' and ')} as "${n.name}"`));
    console.log(hard.length ? 'Change the layout first, then the ground, then the typeface.' : `Different enough from the last ${Math.min(works.length, 10)} works.`);
    process.exitCode = hard.length ? 1 : 0;
  } else if (mode === 'remember') {
    if (!opt.name || !opt.idea) { console.error('remember needs --name and --idea'); process.exitCode = 2; return; }
    if (FILE === 'off') { console.log('UX_WORKS is off, nothing is kept.'); return; }
    const habits = list(opt.habits), unknown = habits.filter((h) => !HABITS[h]);
    if (unknown.length) { console.error(`Unknown habit: ${unknown.join(', ')}. Known: ${Object.keys(HABITS).join(' | ')}`); process.exitCode = 2; return; }
    const work = { name: opt.name, idea: opt.idea, ground: opt.ground, font: opt.font, layout: opt.layout, habits };
    mkdirSync(dirname(FILE), { recursive: true });
    writeFileSync(FILE, `${JSON.stringify([...works.filter((w) => w.name !== opt.name), work].slice(-50), null, 1)}\n`);
    console.log(`Remembered in ${FILE}, on this computer only.`);
  } else if (mode === 'works') {
    console.log(works.length ? works.map((w) => `${w.name}: ${[w.idea, w.ground, w.font, w.layout, w.habits?.join(', ')].filter(Boolean).join('; ')}`).join('\n') : 'No works yet.');
  } else if (mode === 'forget') {
    if (FILE !== 'off' && existsSync(FILE)) writeFileSync(FILE, '[]\n');
    console.log('The list is empty.');
  } else { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = mode === '--help' ? 0 : 2; }
};

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) main();
