#!/usr/bin/env node
/* start.mjs: writes the first file, so that work does not start at zero.
 *
 *   node start.mjs page.html --ground "#c9d8cf" --ink "#16241d" --accent "#b3261e" --font "Sofia Sans" --weight 700
 *        [--signs "late:#b3261e,done:#2c5b49"]   your own palette: all other roles are worked out, contrast included
 *   node start.mjs page.html --look instrument --parts statement,seam,track,figure     one of the finished looks
 *        [--hue 36] [--grey 130] [--shade mist|paper|tint|stone|night]   (shades belong to instrument)
 *   both: [--parts a,b] [--font "Manrope"] [--text-font "Inter Tight"] [--corners sharp|small|soft|round]
 *        [--lang en] [--title "Harbour desk"] [--force]
 *   node start.mjs --list          the looks, the parts, the typefaces
 *   node start.mjs --help
 *
 * The page gets the reset, one look, the chosen parts and the little script they need.
 * The markup of every chosen part is printed, so you do not have to open kit.css.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { contrast, parse, toHex, world } from './color.mjs';

const asset = (name) => readFileSync(fileURLToPath(new URL(`../assets/${name}`, import.meta.url)), 'utf8');

// Family, axes as Google Fonts wants them (+ between single weights), c = Cyrillic, g = Greek
export const FONTS = `
Inter Tight|wght@100..900|cg; Manrope|wght@200..800|cg; TikTok Sans|opsz,wght@12..36,300..900|cg; Geist|wght@100..900|c; Onest|wght@100..900|c
Golos Text|wght@400..900|c; Sofia Sans|wght@1..1000|cg; Sofia Sans Condensed|wght@1..1000|cg; Sofia Sans Extra Condensed|wght@1..1000|cg; Commissioner|wght@100..900|cg
Jost|wght@100..900|c; Mulish|wght@200..1000|c; Geologica|wght@100..900|cg; Wix Madefor Display|wght@400..800|c; Unbounded|wght@200..900|c; Roboto Flex|opsz,wght@8..144,100..1000|cg
Roboto Condensed|wght@100..900|cg; Oswald|wght@200..700|c; Literata|opsz,wght@7..72,200..900|cg; Source Serif 4|opsz,wght@8..60,200..900|cg; Playfair|opsz,wght@5..1200,300..900|c
Cormorant|wght@300..700|c; Piazzolla|opsz,wght@8..30,100..900|cg; Roboto Serif|opsz,wght@8..144,100..900|c; Noto Serif Display|wght@100..900|cg
Source Sans 3|wght@200..900|cg; Wix Madefor Text|wght@400..800|c; Science Gothic|wdth,wght@50..200,100..900|c; Brygada 1918|wght@400..700|cg; STIX Two Text|wght@400..700|cg; Spectral|wght@300+400+500|c
Geist Mono|wght@100..900|c; IBM Plex Mono|wght@300+400+500|c; Red Hat Mono|wght@300..700|; JetBrains Mono|wght@100..800|cg; Martian Mono|wght@100..800|c; IBM Plex Sans|wght@100..700|cg
Hanken Grotesk|wght@100..900|; Figtree|wght@300..900|; Host Grotesk|wght@300..800|; Funnel Display|wght@300..800|; Instrument Sans|wght@400..700|; Schibsted Grotesk|wght@400..900|
Archivo|wdth,wght@62..125,100..900|; Mona Sans|wdth,wght@75..125,200..900|; Hubot Sans|wdth,wght@75..125,200..900|; Bricolage Grotesque|opsz,wght@12..96,200..800|; Albert Sans|wght@100..900|
Outfit|wght@100..900|; Sora|wght@100..800|; Red Hat Display|wght@300..900|; Rethink Sans|wght@400..800|; Familjen Grotesk|wght@400..700|; SUSE|wght@100..900|; Parkinsans|wght@300..800|
Zalando Sans|wght@200..900|; Zalando Sans Expanded|wght@200..900|; Zalando Sans SemiExpanded|wght@200..900|; Stack Sans Headline|wght@200..700|; Stack Sans Notch|wght@200..700|; Special Gothic|wdth,wght@75..125,400..700|
Special Gothic Expanded One||; Special Gothic Condensed One||; Big Shoulders|opsz,wght@10..72,100..900|; Boldonse||; Anybody|wdth,wght@50..150,100..900|; Google Sans Flex|opsz,wght@6..144,1..1000|
Atkinson Hyperlegible Next|wght@200..800|; Public Sans|wght@100..900|; Newsreader|opsz,wght@6..72,200..800|; Fraunces|opsz,wght@9..144,100..900|; Instrument Serif||; Bodoni Moda|opsz,wght@6..96,400..900|; Montagu Slab|opsz,wght@16..144,100..700|; Young Serif||; Gloock||
Zilla Slab|wght@300+400+500+600+700|; Rokkitt|wght@100..900|; Bitter|wght@100..900|c; Roboto Slab|wght@100..900|cg; Aleo|wght@100..900|; Alfa Slab One||; Barlow Condensed|wght@300+400+500+600+700+800|; Saira Condensed|wght@300+400+500+600+700+800|
Fira Sans Condensed|wght@300+400+500+600+700+800|cg; Antonio|wght@100..700|; League Gothic||; Nunito|wght@200..1000|c; Fredoka|wdth,wght@75..125,300..700|; Baloo 2|wght@400..800|; Comfortaa|wght@300..700|cg; M PLUS Rounded 1c|wght@300+400+500+700+800+900|cg; Quicksand|wght@300..700|
Alegreya|wght@400..900|cg; Alegreya Sans|wght@300+400+500+700+800+900|cg; Vollkorn|wght@400..900|cg; Lora|wght@400..700|c; Petrona|wght@100..900|; DM Serif Display||; Prata||c; Yeseva One||c; Old Standard TT|wght@400+700|c
Syne|wght@400..800|g; Space Mono|wght@400+700|; Courier Prime|wght@400+700|; Overpass|wght@100..900|c; Ubuntu Sans|wdth,wght@75..100,100..800|cg; PT Sans Narrow|wght@400+700|c; Fira Sans|wght@300+400+500+600+700+800|cg; Rubik|wght@300..900|c; Epilogue|wght@100..900|
`.split(/[;\n]/).map((s) => s.trim()).filter(Boolean).map((s) => { const [name, axes, sets] = s.split('|'); return { name, axes: axes.replace(/\+/g, ';'), cyrillic: sets.includes('c'), greek: sets.includes('g') }; });

const CORNERS = { sharp: ['0px', '0px', '0px'], small: ['14px', '8px', '8px'], soft: ['28px', '12px', '99px'], round: ['40px', '22px', '99px'] };

// Everything a look decides except its colours, kept neutral on purpose
const PLAIN = `
  color-scheme: light;
  --display: "Hanken Grotesk"; --text: var(--display);
  --w-display: 500; --w-figure: 500; --w-text: 400; --w-strong: 600; --track: -0.025em; --lead: 1.05;
  --size-display: clamp(2.5rem, 1rem + 4.6vw, 5.25rem);
  --r-tile: 14px; --r-part: 8px; --r-control: 8px; --seam: 8px; --pad: 24px;
`;

// The bench of Instrument in five lights. Roles that are not named stay as they are in looks.css; tests/looks.test.mjs proves every pair.
export const SHADES = {
  mist: {},
  paper: { ground: '0.955 0.004', tile: '0.985 0.002', raised: '1 0', well: '0.94 0.004', line: '0.915 0.005' },
  tint: { ground: '0.905 0.022', tile: '0.957 0.012', raised: '0.988 0.005', well: '0.925 0.018', line: '0.875 0.024', ink: '0.2 0.02', invert: '0.22 0.035', soft: '0.465 0.03', quiet: '0.555 0.03', edge: '0.585 0.02', 'accent-ink': '0.465 0.15', wrong: '0.465 0.17' },
  stone: { ground: '0.845 0.006', tile: '0.915 0.004', raised: '0.965 0.003', well: '0.87 0.006', line: '0.815 0.007', soft: '0.415 0.01', quiet: '0.5 0.01', edge: '0.53 0.009', 'accent-ink': '0.42 0.14', wrong: '0.42 0.16' },
  night: { ground: '0.17 0.007', tile: '0.215 0.008', raised: '0.27 0.009', well: '0.145 0.006', line: '0.3 0.009', edge: '0.58 0.01', faint: '0.42 0.01', ink: '0.955 0.004', soft: '0.735 0.012', quiet: '0.615 0.012', invert: '0.965 0.004', 'on-invert': '0.17 0.006', 'accent-ink': '0.78 0.15', wrong: '0.76 0.15' },
};
export const shade = (body, name) => {
  let out = name === 'night' ? body.replace('color-scheme: light', 'color-scheme: dark') : body;
  for (const [role, value] of Object.entries(SHADES[name])) out = out.replace(new RegExp(`(--${role}: oklch\\()[\\d.]+ [\\d.]+`), `$1${value}`);
  return out;
};

/* The bench in one shade and one accent as plain colours, for the mood board */
export const bench = ({ shade: name = 'mist', hue = 36, grey = 130 } = {}) => {
  const css = readFileSync(fileURLToPath(new URL('../assets/looks.css', import.meta.url)), 'utf8'), from = css.indexOf('[data-look="instrument"] {');
  const body = shade(css.slice(from, css.indexOf('\n}', from)), name).replace(/var\(--h\)/g, hue).replace(/var\(--n\)/g, grey);
  return Object.fromEntries([...body.matchAll(/--([\w-]+): (oklch\([^)]+\))/g)].map(([, role, value]) => [role, toHex(parse(value))]));
};

const looks = () => [...asset('looks.css').matchAll(/\/\* +(\d) +(\S[^.]*)\. ([\s\S]*?)\*\/\s*\[data-look="(\w+)"\] \{([^}]+)\}/g)]
  .map(([, , title, about, name, body]) => ({ name, title, about: about.replace(/\n \*/g, ' ').replace(/\s+/g, ' ').trim(), body }));

const parts = () => {
  const [, head, middle] = asset('kit.css').match(/^([\s\S]*?)@layer parts \{\n([\s\S]*)$/);
  const [kit, movement] = middle.split(/\n\}\n\n(?=\/\* ---------- ENTER)/);
  const list = kit.split(/(?=\/\* ---------- )/).filter((s) => s.startsWith('/*')).map((s) => {
    const [comment] = s.match(/^\/\*[\s\S]*?\*\//);
    const [, key, about] = comment.match(/^\/\* -+ ([A-Z]+)(?:: (.*?))? -+/);
    return { key: key.toLowerCase(), about, doc: comment.split('\n').slice(1).join('\n').replace(/\s*\*\/$/, ''), css: s.slice(comment.length).trim() };
  });
  return { tokens: head.match(/@layer tokens \{[\s\S]*?\n\}\n/)[0], list, movement };
};

const NEEDS = { figure: ['count'], roll: ['roll'], note: ['say'], curve: ['curve'] };   // part: functions of kit.js
const script = (keys) => {
  const wanted = new Set(['still', 'enter', 'morph', ...keys.flatMap((k) => NEEDS[k] || [])]);
  return asset('kit.js').split(/\n\n+/).filter((s) => wanted.has(s.match(/^const (\w+)/m)?.[1])).map((s) => s.replace(/^\/\* kit\.js:[\s\S]*?\*\/\n/, '').trim()).join('\n\n');
};

export const fontLink = (...names) => {
  const query = [...new Set(names)].map((n) => { const f = FONTS.find((x) => x.name.toLowerCase() === n.toLowerCase()); return `family=${(f?.name || n).replace(/ /g, '+')}${f ? (f.axes ? `:${f.axes}` : '') : ':wght@300..700'}`; });
  return `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${query.join('&')}&display=swap">`;
};

const main = () => {
  const argv = process.argv.slice(2), opt = {}, files = [];
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) files.push(argv[i]);
    else if (['--list', '--help', '--force'].includes(argv[i])) opt[argv[i].slice(2)] = true;
    else opt[argv[i].slice(2)] = argv[++i];
  }
  const usage = readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim();
  const worlds = looks(), kit = parts();
  if (opt.list) {
    console.log('LOOKS (recipes in references/looks/)');
    for (const l of worlds) console.log(`  ${l.name.padEnd(11)} ${l.about}`);
    console.log('\nPARTS');
    for (const p of kit.list) console.log(`  ${p.key.padEnd(11)} ${p.about || ''}`);
    console.log('\nTYPEFACES (c Cyrillic, g Greek; voices in references/typefaces.md)');
    console.log('  ' + FONTS.map((f) => `${f.name}${f.cyrillic || f.greek ? ` (${f.cyrillic ? 'c' : ''}${f.greek ? 'g' : ''})` : ''}`).join(', '));
    return;
  }
  if (opt.help || !files.length || !(opt.look || opt.ground)) { console.log(usage); process.exitCode = opt.help ? 0 : 2; return; }

  const stop = (text) => { console.error(text); process.exitCode = 2; };
  const own = Boolean(opt.ground), notes = [];
  if (own && opt.look) return stop('Take --ground for a palette of your own, or --look for a finished one. Not both.');
  if (own && !opt.font) return stop('A palette of your own needs --font too: the face is half of the character. Names: --list');
  const look = own ? { name: 'own', title: 'A palette of its own', body: PLAIN } : worlds.find((l) => l.name === opt.look);
  if (!look) return stop(`No look "${opt.look}". There are: ${worlds.map((l) => l.name).join(', ')}`);
  if (existsSync(files[0]) && !opt.force) return stop(`${files[0]} exists. Choose another name, or add --force to write over it.`);
  const keys = (opt.parts || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const unknown = keys.filter((k) => !kit.list.some((p) => p.key === k));
  if (unknown.length) return stop(`No part "${unknown.join(', ')}". There are: ${kit.list.map((p) => p.key).join(', ')}`);
  if (opt.corners && !CORNERS[opt.corners]) return stop(`--corners is one of ${Object.keys(CORNERS).join(', ')}`);

  if (opt.shade && (look.name !== 'instrument' || !SHADES[opt.shade])) return stop(`--shade belongs to --look instrument and is one of ${Object.keys(SHADES).join(', ')}`);

  let body = opt.shade ? shade(look.body, opt.shade) : look.body;
  const set = (name, value) => { body = body.replace(new RegExp(`(--${name}:)[^;]+;`), `$1 ${value};`); };
  if (own) {
    const read = (name) => (opt[name] ? parse(opt[name]) : undefined);
    const palette = world({ ground: read('ground'), ink: read('ink'), accent: read('accent') }), lines = [];
    for (const [name, rgb] of Object.entries(palette.roles)) lines.push(`--${name}: ${toHex(rgb)};`);
    for (const pair of (opt.signs || '').split(',').map((s) => s.trim()).filter(Boolean)) {
      const [name, value] = pair.split(':').map((s) => s.trim());
      if (!/^[a-z][\w-]*$/.test(name) || !value || name in palette.roles) return stop(`--signs takes pairs like "late:#b3261e" with names that are not roles already. This one does not work: ${pair}`);
      lines.push(`--${name}: ${toHex(parse(value))}; --on-${name}: ${toHex(palette.on(parse(value)))};`);
    }
    if (contrast(palette.roles.ink, palette.roles.ground) < 7) notes.push(`text on the ground reaches only ${contrast(palette.roles.ink, palette.roles.ground).toFixed(1)}:1. Move the ground lighter or darker.`);
    body = body.replace('color-scheme: light;', `color-scheme: ${palette.dark ? 'dark' : 'light'};\n  ${lines.join('\n  ')}`);
  }
  if (opt.weight) { set('w-display', opt.weight); set('w-figure', opt.weight); }
  if (opt.hue) set('h', opt.hue);
  if (opt.grey) set('n', opt.grey);
  const display = opt.font || body.match(/--display: "([^"]+)"/)[1], text = opt['text-font'] || display;
  set('display', `"${display}", "Helvetica Neue", Arial, sans-serif`);
  if (text !== display) set('text', `"${text}", "Helvetica Neue", Arial, sans-serif`);
  if (opt.corners) ['r-tile', 'r-part', 'r-control'].forEach((n, i) => set(n, CORNERS[opt.corners][i]));

  const lang = opt.lang || 'en';
  for (const name of new Set([display, text])) {
    const f = FONTS.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!f) notes.push(`"${name}" is not in the list of checked families: look at the page to see that it loads.`);
    else if (/^(ru|uk|be|bg|sr|mk|kk|ky|mn|tg)/.test(lang) && !f.cyrillic) notes.push(`"${f.name}" has no Cyrillic. Choose one marked c in --list.`);
    else if (/^el/.test(lang) && !f.greek) notes.push(`"${f.name}" has no Greek. Choose one marked g in --list.`);
  }
  const chosen = kit.list.filter((p) => keys.includes(p.key));
  const base = asset('base.css').replace(/^\/\*[\s\S]*?\*\/\n@layer [^;]+;\n/, '').trim();
  const page = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${opt.title || 'Untitled'}</title>
${fontLink(display, text)}
<style>
@layer reset, tokens, look, base, layout, parts, page;

/* ${look.title}: colour, type and corners.${own ? ' All roles come from the ground; change it with start.mjs, not by hand' : ` Every text pair passes at every hue.
   --h is the hue and --n the hue of the greys: do not use these two names for anything else`} */
@layer look {
  :root {${body.replace(/\n {2}/g, '\n    ')}  }
}

${kit.tokens.trim()}

${base}

@layer parts {
${chosen.map((p) => `  /* ${p.key} */\n${p.css.replace(/^(?=.)/gm, '  ')}`).join('\n\n')}
}

${kit.movement.replace(/^\/\*[\s\S]*?\*\/\n/, '').trim()}

/* This page: composition, and everything only this subject has */
@layer page {
}
</style>
</head>
<body>
<main class="page">
</main>
<script>
${script(keys)}

enter();
</script>
</body>
</html>
`;
  writeFileSync(files[0], page);
  console.log(`${files[0]}: look "${look.name}", ${display}${text !== display ? ` with ${text}` : ''}, ${own ? `ground ${opt.ground}. The composition is yours: no recipe belongs to it.` : `hue ${body.match(/--h: ([^;]+)/)[1]}. Open references/looks/${look.name}.md for its composition.`}`);
  for (const n of notes) console.log(`CHECK  ${n}`);
  if (chosen.length) console.log('\nMarkup of the parts');
  for (const p of chosen) console.log(`\n${p.key}${p.about ? `: ${p.about}` : ''}\n${p.doc}`);
  console.log(`\nMovement: data-enter="grow | rise | wipe | climb | open | lamp | draw", --i for the place in the queue. Write your own rules in "@layer page".`);
};

if (process.argv[1] && fileURLToPath(import.meta.url) === (await import('node:fs')).realpathSync(process.argv[1])) main();
