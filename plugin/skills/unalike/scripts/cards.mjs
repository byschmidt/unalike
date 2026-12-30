#!/usr/bin/env node
/* cards.mjs: deals the starting points from outside your head and remembers earlier works.
 *
 *   node cards.mjs deal --for page --cliches "wheat ears | brown paper | chalk board | script type"
 *   node cards.mjs check --ground "#0b5d3b" --font "Rokkitt" --layout "plan across the screen"
 *   node cards.mjs remember --name "Pool" --idea "lane ropes" --look hue --ground "#0b5d3b" --font "Onest" --layout "plan across the screen"
 *   node cards.mjs works | forget
 *
 * deal      three cards for three ideas: where to look, whose eyes, where the weight sits, and a finished look with its accent, typeface,
 *           corners and first screen. Also what is forbidden in this project: one cliche of the trade, one weak habit of this skill.
 *           --for tool | app | page, --script cyrillic or greek, --seed repeats a deal.
 *           --avoid "pink, purple" leaves out the accents this trade has worn out: orange, pink, purple, green, teal, blue, three at most.
 *           --mood mood.json --lang en writes a mood board from the three cards, for mood.mjs.
 *           All three wear the house look, Instrument, each laid out, coloured and set differently. --style any deals from all eight looks.
 * check     compares ground, typeface and layout with the last ten works.
 * remember  writes one line into ~/.unalike/works.json. It stays on this computer.
 *           UX_WORKS=path puts the file elsewhere, UX_WORKS=off keeps nothing.
 */
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, toOklch } from './color.mjs';
import { board } from './mood.mjs';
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
// The house look is one: Instrument. What differs from work to work is where things lie, the shade of the bench, accent, typeface and corners.
export const PLACED = {
  tool: ['News, then the bench', 'One instrument', 'List and answer', 'The scale upright', 'The long band', 'Middle and wings'],
  app: ['Four along the way', 'One in front', 'Three and a column', 'Staggered', 'Over the instrument'],
  page: ['The offer that runs', 'The plan over everything', 'The sentence in the tile', 'The band and the price', 'Bench of answers'],
};
// A look is a finish that has been worked out: light, type, spacing. Chance chooses which one, and inside it accent, typeface, corners and
// composition. It never makes up a ground or a voice from nothing: that gives different pages, and cheap ones.
// for: tool (open all day), app (in the hand), page (a front door). hues: OKLCH degrees, from and to; no yellow in the loud ones, see ALWAYS.
export const LOOKS = {
  instrument: { tone: 'light', for: ['tool', 'app', 'page'], needs: 'something to measure', hues: [[12, 45], [335, 360], [300, 328], [128, 152], [168, 192], [228, 262]], corners: ['small', 'soft', 'round'],
    faces: 'Inter Tight, Host Grotesk, Geist, SUSE, Hanken Grotesk, TikTok Sans, Sofia Sans, Onest, Figtree, Albert Sans, Manrope, Outfit, Red Hat Display, Funnel Display, Jost, Commissioner', first: Object.values(PLACED).flat() },
  light: { tone: 'light', for: ['app', 'page'], needs: 'a reason for the light to change', hues: [[5, 45], [130, 175], [200, 250], [285, 355]], corners: ['soft', 'round'],
    faces: 'Figtree, Outfit, Parkinsans, Albert Sans, Hanken Grotesk, Mulish, Onest, Manrope, Commissioner', first: ['Somebody listens', 'The day as light', 'The page of a product', 'The light between', 'Light in one tile'] },
  paper: { tone: 'light', for: ['page'], needs: 'the thing itself as a photograph or a good render', hues: [[12, 45], [130, 165], [235, 275], [335, 360]], corners: ['sharp', 'small'],
    faces: 'Hanken Grotesk, Schibsted Grotesk, Instrument Sans, Golos Text, Commissioner, Inter Tight, Instrument Serif, Source Serif 4', first: ['One object', 'The shelf', 'The sheet', 'The detail', 'Laid out'] },
  window: { tone: 'picture', for: ['page'], needs: 'one strong, real photograph', hues: [[12, 45], [130, 165], [200, 255], [335, 360]], corners: ['small', 'soft', 'round'],
    faces: 'Manrope, Instrument Sans, Albert Sans, Red Hat Display, Jost, Commissioner, Newsreader', first: ['The room', 'Room and desk', 'The view below the line', 'Two pictures, one seam', 'The strip'] },
  hue: { tone: 'colour', for: ['tool', 'app', 'page'], needs: 'the nerve to leave every other colour out', hues: [[10, 38], [135, 170], [225, 268], [290, 350]], corners: ['small', 'soft', 'round'],
    faces: 'Bricolage Grotesque, Familjen Grotesk, Funnel Display, Rethink Sans, Onest, Geologica, Golos Text', first: ['The flag', 'The steps', 'The bright room', 'The split', 'The band'] },
  voice: { tone: 'colour', for: ['page'], needs: 'a sentence or a name worth the size', hues: [[10, 38], [135, 170], [225, 268], [335, 360]], corners: ['sharp'],
    faces: 'Archivo, Special Gothic, Mona Sans, Hubot Sans, Anybody, Roboto Flex, Inter Tight, Sofia Sans Extra Condensed', first: ['The name over everything', 'One sentence', 'The index', 'The word that turns', 'The picture in the sentence'] },
  scope: { tone: 'dark', for: ['tool', 'app'], needs: 'live data, a map or a field of lines', hues: [[20, 60], [120, 160], [185, 220], [335, 360]], corners: ['sharp', 'small', 'soft'],
    faces: 'Geist, Funnel Display, Hubot Sans, Mona Sans, Zalando Sans, Sofia Sans, Roboto Flex, Golos Text', first: ['The field', 'The terminal', 'Front door of a technical product', 'The dial', 'The stack'] },
  stage: { tone: 'dark', for: ['page'], needs: 'one strong object or a light', hues: [[25, 60], [150, 185], [225, 265], [335, 360]], corners: ['soft', 'round'],
    faces: 'Hanken Grotesk, Zalando Sans SemiExpanded, Albert Sans, Host Grotesk, Inter Tight, Jost, Manrope, Geologica', first: ['The horizon', 'The object', 'The number', 'The edge', 'The row'] },
};
export const KINDS = ['tool', 'app', 'page'];
// First screens for a front door. A tool and an app need several parts at work, not one thing with air around it.
export const DOORS = ['Somebody listens', 'The page of a product', 'The bright room', 'The flag', 'Front door of a technical product'];

// Only what makes a page weaker stands here. Pale tiles, a thin large figure, one lit card, a ruler, phones in a row are the finish itself:
// version 1.2.0 forbade them by turns, and its screens were worse for it. What must differ is colour, type, arrangement and the instrument.
export const HABITS = {
  'photo with a slogan': 'one large photograph with a headline on or beside it, and nothing on the first screen that works',
  'things on a shelf': 'a row of things standing on a dark line at the foot of the first screen',
  'one thing and air': 'a single object or line in an empty page, where people came for several answers',
  'riddle': 'a metaphor that has to be explained: a door for sleep, a towel for courage',
  'coloured wall': 'one strong colour over the whole page',
  'picture in an ordinary page': 'one good picture or sign, set into rows, cards and buttons that could belong to anybody',
  'plain lower half': 'a strong first screen, then headings, thin lines and white space',
};

// Seen in every second trial work. Only a client's own brand or a wish said aloud lifts it, not a good reason found afterwards.
export const ALWAYS = ['a yellow, ochre or orange ground with heavy black sans serif on it'];

const pick = (list, seed) => list.map((x) => [createHash('sha256').update(`${seed}|${x}`).digest('hex'), x]).sort(([a], [b]) => (a < b ? -1 : 1)).map(([, x]) => x);

/* The families an accent comes from. A trade has worn some of them out: --avoid leaves them in the box */
export const COLOURS = { orange: [12, 45], pink: [335, 360], purple: [300, 328], green: [128, 152], teal: [168, 192], blue: [228, 262] };
const near = (hue) => Object.keys(COLOURS).map((k) => { const mid = (COLOURS[k][0] + COLOURS[k][1]) / 2; return [Math.abs(((hue - mid + 540) % 360) - 180), k]; }).sort((a, b) => a[0] - b[0])[0][1];

export const deal = ({ cliches = [], works = [], seed, script, kind = 'page', style, avoid = [] }) => {
  const open = (hues) => { const left = hues.filter(([a, b]) => !avoid.some((k) => a < COLOURS[k][1] && b > COLOURS[k][0])); return left.length ? left : hues; };
  const sources = pick(SOURCES, `${seed}s`), eyes = pick(EYES, `${seed}e`), places = pick(PLACES, `${seed}p`);
  const banned = () => { const often = Object.keys(HABITS).map((h) => [h, works.slice(-10).filter((w) => w.habits?.includes(h)).length]).sort((a, b) => b[1] - a[1]); return [...pick(cliches, `${seed}c`).slice(0, 1), HABITS[often[0][1] > 0 ? often[0][0] : pick(Object.keys(HABITS), `${seed}h`)[0]], ...ALWAYS]; };
  const speaks = (name) => !script || FONTS.find((f) => f.name === name)?.[script];
  const chance = (k) => createHash('sha256').update(`${seed}|${k}`).digest().readUInt32BE() / 2 ** 32;
  if (style !== 'any') {
    const L = LOOKS.instrument, late = works.slice(-4), used = (s) => late.some((w) => (w.layout || '').toLowerCase().includes(s.toLowerCase()));
    const fresh = (list, bad) => { const good = list.filter((x) => !bad(x)); return good.length >= 3 ? good : [...good, ...list.filter(bad)]; };
    const first = fresh(pick(PLACED[kind], `${seed}c`), used), hues = pick(open(L.hues).map((r) => r.join('-')), `${seed}h`);
    const face = fresh(pick(L.faces.split(', ').filter(speaks), `${seed}f`), (f) => late.some((w) => w.font === f));
    // Night comes once in nine: it is wrong for daylight and long reading
    const shades = fresh([...new Set(Array.from({ length: 40 }, (_, i) => ['mist', 'paper', 'tint', 'stone', 'mist', 'paper', 'tint', 'stone', 'night'][Math.floor(chance(`n${i}`) * 9)]))], (s) => late.slice(-1).some((w) => (w.look || '').includes(s)));
    const dress = hues.map((_, i) => { const [from, to] = hues[i].split('-').map(Number); return { look: 'instrument', shade: shades[i % shades.length], hue: Math.round(from + chance(`h${i}`) * (to - from)) % 360, grey: pick(['20', '80', '150', '250', '300'], `${seed}g${i}`)[0], font: face[i % face.length], corners: pick(L.corners, `${seed}k${i}`)[0], first: first[i % first.length], needs: L.needs }; }).map((x) => ({ ...x, colour: near(x.hue) }));
    return { others: dress.slice(3), faces: face.slice(0, 5), ideas: dress.slice(0, 3).map((d, i) => ({ source: sources[i], eyes: eyes[i], place: places[i], ...d })), dress: '1', banned: banned() };
  }
  // Three looks in at least two tones. What the last two works wore stays in the wardrobe, as long as three others are left. A tool has only
  // three looks: there the last one may lie on the table again, but it does not win.
  const fits = pick(Object.keys(LOOKS).filter((l) => LOOKS[l].for.includes(kind) && LOOKS[l].faces.split(', ').some(speaks)), `${seed}l`);
  const worn = works.slice(-2).map((w) => w.look), rest = fits.filter((l) => !worn.includes(l)), pool = rest.length >= 3 ? rest : fits, looks = pool.slice(0, 3);
  if (new Set(looks.map((l) => LOOKS[l].tone)).size < 2) { const other = pool.slice(3).find((l) => LOOKS[l].tone !== LOOKS[looks[0]].tone); if (other) looks[2] = other; }
  const faces = [];
  const dress = looks.map((look) => {
    // First the family of the colour, then the colour in it: a wide range is not dealt more often, or every second page turns out teal.
    const L = LOOKS[look], [from, to] = pick(open(L.hues).map((r) => r.join('-')), `${seed}h${look}`)[0].split('-').map(Number);
    const face = pick(L.faces.split(', ').filter(speaks), `${seed}f${look}`), font = face.find((f) => !faces.includes(f) && !works.slice(-3).some((w) => w.font === f)) || face[0];
    faces.push(font);
    return { look, hue: Math.round(from + chance(`h${look}`) * (to - from)) % 360, font, grey: pick(['20', '80', '150', '250', '300'], `${seed}g${look}`)[0], corners: pick(L.corners, `${seed}k${look}`)[0], first: pick(look === 'instrument' ? PLACED[kind] : L.first, `${seed}c${look}`).find((f) => kind === 'page' || !DOORS.includes(f)), needs: L.needs };
  });
  return { others: [], ideas: [0, 1, 2].map((i) => ({ source: sources[i], eyes: eyes[i], place: places[i], ...dress[i], colour: near(dress[i].hue) })), dress: (() => { const order = pick(['1', '2', '3'], `${seed}d`), last = works.at(-1)?.look; return order.find((n) => looks[n - 1] !== last) || order[0]; })(), banned: banned() };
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

/* Up to 1.3.1 the skill was called ux-ui-cx-ai. A list from then is read until the first new work is written. */
const FILE = process.env.UX_WORKS || join(homedir(), '.unalike', 'works.json');
const FORMER = join(homedir(), '.ux-ui-cx-ai', 'works.json');
const SOURCE = !process.env.UX_WORKS && !existsSync(FILE) && existsSync(FORMER) ? FORMER : FILE;
const read = () => { try { return SOURCE !== 'off' && existsSync(SOURCE) ? JSON.parse(readFileSync(SOURCE, 'utf8')) : []; } catch { console.error(`${SOURCE} cannot be read, going on without it.`); return []; } };

const main = () => {
  const [mode, ...argv] = process.argv.slice(2), opt = {};
  for (let i = 0; i < argv.length; i += 2) opt[argv[i].replace(/^--/, '')] = argv[i + 1];
  if (opt.script && !['cyrillic', 'greek'].includes(opt.script)) { console.error('--script knows cyrillic and greek'); process.exitCode = 2; return; }
  if (opt.for && !KINDS.includes(opt.for)) { console.error(`--for knows ${KINDS.join(', ')}`); process.exitCode = 2; return; }
  const works = read(), list = (s) => (s || '').split('|').map((x) => x.trim()).filter(Boolean);
  try { if (opt.ground) parse(opt.ground); } catch (e) { console.error(e.message); process.exitCode = 2; return; }
  if (mode === 'deal') {
    const named = (opt.avoid || '').split(/[,|]/).map((x) => x.trim().toLowerCase()).filter(Boolean), avoid = named.filter((k) => COLOURS[k]), odd = named.filter((k) => !COLOURS[k]);
    if (avoid.length > 3) { console.error('--avoid takes three colours at most, or nothing is left to deal'); process.exitCode = 2; return; }
    if (opt.mood && opt.style === 'any') { console.error('--mood needs the house look: leave out --style any, or write the board by hand (mood.mjs --example)'); process.exitCode = 2; return; }
    if (opt.mood && existsSync(opt.mood)) { console.error(`${opt.mood} is there already`); process.exitCode = 2; return; }
    const seed = opt.seed || randomBytes(3).toString('hex'), kind = opt.for || 'page', d = deal({ cliches: list(opt.cliches), works, seed, script: opt.script, kind, style: opt.style, avoid });
    d.ideas.forEach((c, i) => console.log(`Idea ${i + 1}
  look at   ${c.source}
  through   ${c.eyes}
${kind === 'page' ? `  weight    ${c.place}\n` : ''}  colour    ${c.colour}
  look      ${c.look}, first screen "${c.first}" (references/looks/${c.look}.md). Needs ${c.needs}
  start     --look ${c.look}${c.shade ? ` --shade ${c.shade}` : ''} --hue ${c.hue} --grey ${c.grey} --font "${c.font}" --corners ${c.corners}`));
    console.log(`
Nobody there to choose? Then the winning idea wears the look of card ${d.dress}, whichever idea it is. Cannot give it what it needs? Take the next card.`);
    console.log(`\nForbidden in this project\n${d.banned.map((b) => `  ${b}`).join('\n')}`);
    if (!opt.cliches) console.log('\nNo cliches of the trade were given. Name five with --cliches "a | b | c" and one of them is forbidden too.');
    if (!opt.avoid) console.log(`\nNo worn out colours were named. Which accents does everybody in this trade wear? --avoid "pink, blue", known are ${Object.keys(COLOURS).join(', ')}.`);
    if (odd.length) console.log(`\nNot among the accents, so never dealt: ${odd.join(', ')}.`);
    if (opt.mood) { writeFileSync(opt.mood, `${JSON.stringify(board(d.ideas, d.others, { lang: opt.lang, faces: d.faces }), null, 1)}\n`); console.log(`\n${opt.mood} is a mood board from these cards. Fill in every empty text${(opt.lang || 'en').startsWith('en') ? '' : ` and turn "words" and "pictures" into the language ${opt.lang}`}, build idea-1.html to idea-3.html, then: node scripts/mood.mjs ${opt.mood}`); }
    if (works.length) console.log(`\nLast works, stay away from them\n${works.slice(-3).map((w) => `  ${w.name}: ${[w.idea, w.look, w.ground, w.font, w.layout].filter(Boolean).join('; ')}`).join('\n')}`);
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
    const work = { name: opt.name, idea: opt.idea, look: opt.look, ground: opt.ground, font: opt.font, layout: opt.layout, habits };
    mkdirSync(dirname(FILE), { recursive: true });
    writeFileSync(FILE, `${JSON.stringify([...works.filter((w) => w.name !== opt.name), work].slice(-50), null, 1)}\n`);
    console.log(`Remembered in ${FILE}, on this computer only.`);
  } else if (mode === 'works') {
    console.log(works.length ? works.map((w) => `${w.name}: ${[w.idea, w.look, w.ground, w.font, w.layout, w.habits?.join(', ')].filter(Boolean).join('; ')}`).join('\n') : 'No works yet.');
  } else if (mode === 'forget') {
    if (SOURCE !== 'off' && existsSync(SOURCE)) writeFileSync(SOURCE, '[]\n');
    console.log('The list is empty.');
  } else { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = mode === '--help' ? 0 : 2; }
};

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) main();
