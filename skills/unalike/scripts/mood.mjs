#!/usr/bin/env node
/* mood.mjs: a mood board people can answer. Opens a page in the browser with palettes, typefaces,
 * rhythm, form, pictures and movement; a sketch of the first screen follows every choice.
 *
 *   node mood.mjs mood.json                 opens the page, waits, prints the answers, writes mood.answers.json
 *   node mood.mjs mood.json --file mood.html   one page without a server: the person copies the answers into the chat
 *        [--no-open] [--minutes 30]
 *   node cards.mjs deal --for app --lang en --mood mood.json   writes the board from the three cards, you fill in the words
 *   node mood.mjs --example                 prints a mood.json for a board of your own colours
 *
 * You write mood.json for this subject, in the person's language. Nothing in it is reused from another project.
 * It is refused when the choices are too much alike: a board with four beige palettes is not a choice.
 */
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrast, parse, toHex, toOklch, world } from './color.mjs';
import { bench, FONTS, fontLink } from './start.mjs';

const EXAMPLE = {
  lang: 'en',
  name: 'Name of the project',
  headline: 'The real headline of the first screen',
  line: 'One sentence below it.',
  figure: '14:20', figureSays: 'what the number means',
  button: 'The main action',
  ideas: [
    { name: 'What it is called among you', says: 'What somebody sees from three metres away, and what it tells them', file: 'idea-1.html', palette: 0, font: 0, form: 'sharp' },
    { name: 'The second, from another source', says: '...', file: 'idea-2.html', palette: 1, font: 1, form: 'round' },
    { name: 'The third', says: '...', file: 'idea-3.html', palette: 2, font: 2, form: 'small' },
  ],
  rows: [['A real line', 'its value'], ['Another one', 'its value'], ['A third', 'its value']],
  palettes: [
    { name: 'Named after what it comes from', why: 'One sentence: what in the subject has these colours', ground: '#efe0ae', ink: '#1d1b16', accent: '#a8380f' },
    { name: 'A strong one', why: '...', ground: '#2f6f5e', accent: '#f2b705' },
    { name: 'A dark one', why: '...', ground: '#14161c', accent: '#8ecae6' },
    { name: 'Another light one', why: '...', ground: '#dfe8f2', ink: '#14213d', accent: '#d62839' },
  ],
  fonts: [
    { font: 'Bricolage Grotesque', weight: 700, says: 'friendly, a little crooked' },
    { font: 'Sofia Sans Extra Condensed', weight: 800, says: 'a timetable, loud' },
    { font: 'Newsreader', weight: 400, says: 'a voice that has time' },
    { font: 'Geist Mono', weight: 500, says: 'exact, technical' },
  ],
  pictures: [
    { name: 'Hands at work', says: 'daylight, close, nobody poses', src: 'optional path to a picture' },
    { name: 'The thing alone', says: 'cut out, large, with its shadow' },
    { name: 'Drawn', says: 'a set of drawings by one hand' },
    { name: 'No pictures', says: 'type, colour and the working part carry it', none: true },
  ],
  words: {},
};

// Every text of the page. "words" in mood.json replaces any of them, for other languages
const WORDS = {
  title: 'How should it feel?', intro: 'Pick what you like. The sketch follows. Leave out what you do not care about.',
  idea: 'The idea', palette: 'Colours', ownPalette: 'Your own', ground: 'Ground', accent: 'Accent',
  font: 'Typeface', rhythm: 'Rhythm', form: 'Form', pictures: 'Pictures', motion: 'Movement', character: 'Character',
  poster: 'Poster', posterSays: 'one thing, very large', calm: 'Calm', calmSays: 'much space, slow', dense: 'Dense', denseSays: 'a lot at a glance', magazine: 'Magazine', magazineSays: 'uneven columns, a story',
  sharp: 'Sharp', small: 'Slightly soft', soft: 'Soft', round: 'Round',
  still: 'Still', gentle: 'Gentle', lively: 'Lively',
  serious: 'Serious', playful: 'Playful', quiet: 'Quiet', loud: 'Loud', classic: 'Classic', new: 'New', plain: 'Plain', rich: 'Rich',
  like: 'Something you like', likeHint: 'Links, names, places, a film, a shop', never: 'Never', neverHint: 'What must not appear',
  you: 'You decide', done: 'Use this', surprise: 'Surprise me', copied: 'Copied. Paste it into the chat.', sent: 'Got it. You can close this page.', copyBelow: 'Copy this text into the chat:',
};

/* A board from the three cards: every accent of the house look that is not worn out in this trade, one ground for the night */
export const board = (cards, others, { lang = 'en', faces = [] } = {}) => {
  const all = [...cards, ...others], dark = all.some((c) => c.shade === 'night');
  const worn = all.map((c, i) => ({ look: 'instrument', shade: !dark && all.length > 3 && i === all.length - 1 ? 'night' : c.shade, hue: c.hue, grey: Number(c.grey), colour: c.colour }));
  if (worn.length < 4) worn.push({ ...worn[0], shade: worn[0].shade === 'night' ? 'mist' : 'night' });
  const fonts = [...new Set([...cards.map((c) => c.font), ...faces])].slice(0, 5);
  return { lang, name: '', headline: '', line: '', figure: '', figureSays: '', button: '',
    ideas: cards.map((c, i) => ({ name: '', says: '', file: `idea-${i + 1}.html`, first: c.first, palette: i, font: i, form: c.corners })),
    rows: [['', ''], ['', ''], ['', '']],
    palettes: worn.map((p) => { const { ground, ink, accent } = bench(p); return { name: '', why: '', ...p, ground, ink, accent }; }),
    fonts: fonts.map((font) => ({ font, weight: 300, says: '' })),
    pictures: EXAMPLE.pictures.map(({ src, ...p }) => p), words: lang.startsWith('en') ? {} : WORDS };
};

export const check = (mood, folder) => {
  const faults = [], P = mood.palettes || [], F = mood.fonts || [];
  if (!mood.headline || !mood.button) faults.push('headline and button are needed, in the real words of this project');
  if (mood.ideas !== false) {
    const I = mood.ideas || [];
    if (I.length < 2) faults.push('two or three ideas are needed, each as a rough first screen in a file of its own ("ideas": false leaves them out)');
    for (const x of I) if (!x.name || !x.says) faults.push('every idea needs a name and one sentence (says)');
    for (const x of I) if (!P[x.palette] || !F[x.font]) faults.push(`idea "${x.name}" needs the numbers of its palette and typeface`);
    if (new Set(I.map((x) => x.palette)).size < I.length || new Set(I.map((x) => x.font)).size < I.length) faults.push('two ideas share a palette or a typeface: they should differ in ground, layout and type');
    if (folder) for (const x of I) {
      const file = x.file && resolve(folder, x.file);
      if (!file || !existsSync(file)) faults.push(`idea "${x.name}": ${x.file || 'its file'} is missing`);
      else if (!/var\(--ground\)/.test(readFileSync(file, 'utf8')) || !/var\(--display\)/.test(readFileSync(file, 'utf8'))) faults.push(`${x.file} should use var(--ground), var(--ink), var(--accent) and var(--display), or the choices cannot change it`);
    }
  }
  if (P.length < 4) faults.push(`${P.length} palettes, at least 4 are needed`);
  if (F.length < 4) faults.push(`${F.length} typefaces, at least 4 are needed`);
  const house = P.length && P.every((p) => p.look === 'instrument');
  if (house) {
    if (!P.some((p) => p.shade === 'night')) faults.push('no palette stands on the night shade');
    P.forEach((a, i) => P.slice(i + 1).forEach((b) => { if (a.shade === b.shade && Math.abs(((a.hue - b.hue + 540) % 360) - 180) < 20) faults.push(`"${a.name}" and "${b.name}" are the same colours`); }));
  }
  let grounds = [];
  try { grounds = P.map((p) => ({ name: p.name, ...toOklch(parse(p.ground)) })); } catch (e) { faults.push(`a palette has a colour that cannot be read: ${e.message}`); return faults; }
  if (!house && grounds.length && !grounds.some((g) => g.l < 0.4)) faults.push('no palette has a dark ground');
  if (!house && grounds.length && !grounds.some((g) => g.c >= 0.07 && g.l >= 0.4)) faults.push('no palette has a ground in a strong colour');
  if (!house && grounds.length && !grounds.some((g) => g.l >= 0.85)) faults.push('no palette has a light ground');
  const away = (a, b) => Math.hypot(a.l - b.l, a.c * Math.cos(a.h * Math.PI / 180) - b.c * Math.cos(b.h * Math.PI / 180), a.c * Math.sin(a.h * Math.PI / 180) - b.c * Math.sin(b.h * Math.PI / 180));
  if (!house) grounds.forEach((a, i) => grounds.slice(i + 1).forEach((b) => { if (away(a, b) < 0.04) faults.push(`the grounds of "${a.name}" and "${b.name}" look the same`); }));
  for (const p of P) if (!p.name) faults.push(`the ${p.colour || p.ground} palette has no name`);
  for (const f of F) if (!f.says) faults.push(`"${f.font}" does not say how it sounds (says)`);
  for (const p of P) if (!p.why) faults.push(`palette "${p.name}" does not say what in the subject it comes from (why)`);
  for (const f of F) if (!FONTS.some((x) => x.name === f.font)) faults.push(`"${f.font}" is not among the checked typefaces (start.mjs --list)`);
  if (new Set(F.map((f) => f.font)).size < F.length) faults.push('a typeface is offered twice');
  if (/^(ru|uk|be|bg|sr|mk|kk|ky|mn)/.test(mood.lang || '')) for (const f of F) if (FONTS.some((x) => x.name === f.font && !x.cyrillic)) faults.push(`"${f.font}" has no Cyrillic`);
  return faults;
};

const rolesOf = (p) => {
  if (p.look === 'instrument') return { dark: p.shade === 'night', weak: false, css: Object.entries(bench(p)).map(([k, v]) => `--${k}:${v}`).join(';') };
  const w = world({ ground: parse(p.ground), ink: p.ink && parse(p.ink), accent: p.accent && parse(p.accent) });
  return { dark: w.dark, weak: contrast(w.roles.ink, w.roles.ground) < 4.5, css: Object.entries(w.roles).map(([k, v]) => `--${k}:${toHex(v)}`).join(';') };
};

const TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif' };
const picture = (src, folder) => {
  const file = src && resolve(folder, src), type = file && TYPES[extname(file).toLowerCase()];
  return type && existsSync(file) ? `data:${type};base64,${readFileSync(file).toString('base64')}` : undefined;
};

export const page = (mood, { folder = '.', post = '' } = {}) => {
  const fonts = fontLink(...mood.fonts.map((f) => f.font));
  const ideas = (mood.ideas || []).map((x) => ({ ...x, html: `${fonts}${readFileSync(resolve(folder, x.file), 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '')}` }));
  const data = { ...mood, ideas, post, words: { ...WORDS, ...mood.words },
    palettes: mood.palettes.map((p) => ({ ...p, ...rolesOf(p) })),
    pictures: (mood.pictures || []).map((p) => ({ ...p, src: picture(p.src, folder) })) };
  const html = readFileSync(fileURLToPath(new URL('../assets/mood.html', import.meta.url)), 'utf8');
  return html.replace('<html lang="en">', () => `<html lang="${(mood.lang || 'en').replace(/[^\w-]/g, '')}">`).replace('<!-- fonts -->', () => fonts).replace('"mood"', () => JSON.stringify(data).replace(/</g, '\\u003c'));
};

/* What the answers mean for the next step */
export const brief = (mood, a) => {
  const idea = mood.ideas?.[a.idea];
  const pal = a.palette === 'own' ? { name: 'their own colours', ...a.own } : mood.palettes[a.palette ?? idea?.palette], font = mood.fonts[a.font ?? idea?.font], form = a.form ?? idea?.form;
  const lines = ['Answers of the mood board. They count as the brief.'];
  const say = (what, value) => lines.push(`${what.padEnd(11)} ${value ?? 'open: you decide, from the subject'}`);
  if (mood.ideas) say('idea', idea && `${idea.name} (${idea.file})`);
  say('colours', pal && `${pal.name}: ground ${pal.ground}${pal.ink ? `, ink ${pal.ink}` : ''}${pal.accent ? `, accent ${pal.accent}` : ''}`);
  say('typeface', font && `${font.font} ${font.weight || ''}`.trim());
  say('rhythm', a.rhythm); say('form', form); say('pictures', mood.pictures?.[a.pictures]?.name); say('movement', a.motion);
  say('character', a.character && Object.entries(a.character).map(([k, v]) => `${k} ${v}/5`).join(', '));
  if (a.like) say('likes', a.like);
  if (a.never) say('never', a.never);
  if (pal?.look === 'instrument' && font) lines.push('', `node scripts/start.mjs page.html --look instrument --shade ${pal.shade} --hue ${pal.hue} --grey ${pal.grey} --font "${font.font}"${form ? ` --corners ${form}` : ''}`);
  else if (pal && font) lines.push('', `node scripts/start.mjs page.html --ground "${pal.ground}"${pal.ink ? ` --ink "${pal.ink}"` : ''}${pal.accent ? ` --accent "${pal.accent}"` : ''} --font "${font.font}"${font.weight ? ` --weight ${font.weight}` : ''}${form ? ` --corners ${form}` : ''}`);
  return lines.join('\n');
};

/* Only what the page can really send goes through: indexes, known words, two short texts */
export const clean = (mood, raw = {}) => {
  const a = {}, index = (v, list) => (Number.isInteger(v) && list?.[v] ? v : undefined), one = (v, list) => (list.includes(v) ? v : undefined);
  const hex = (v) => (/^#[0-9a-f]{6}$/i.test(v) ? v : undefined), text = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, 600) || undefined : undefined);
  a.palette = raw.palette === 'own' && hex(raw.own?.ground) ? 'own' : index(raw.palette, mood.palettes);
  if (a.palette === 'own') a.own = { ground: raw.own.ground, accent: hex(raw.own.accent) };
  a.idea = index(raw.idea, mood.ideas); a.font = index(raw.font, mood.fonts); a.pictures = index(raw.pictures, mood.pictures);
  a.rhythm = one(raw.rhythm, ['poster', 'calm', 'dense', 'magazine']); a.form = one(raw.form, ['sharp', 'small', 'soft', 'round']); a.motion = one(raw.motion, ['still', 'gentle', 'lively']);
  const c = Object.fromEntries(['playful', 'loud', 'new', 'rich'].filter((k) => Number.isInteger(raw.character?.[k]) && raw.character[k] >= 1 && raw.character[k] <= 5).map((k) => [k, raw.character[k]]));
  if (Object.keys(c).length) a.character = c;
  a.like = text(raw.like); a.never = text(raw.never);
  return JSON.parse(JSON.stringify(a));
};

const main = async () => {
  const argv = process.argv.slice(2), opt = {}, files = [];
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) files.push(argv[i]);
    else if (['--example', '--help', '--no-open'].includes(argv[i])) opt[argv[i].slice(2)] = true;
    else opt[argv[i].slice(2)] = argv[++i];
  }
  if (opt.example) { console.log(JSON.stringify(EXAMPLE, null, 2)); return; }
  if (opt.help || !files.length) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = opt.help ? 0 : 2; return; }
  let mood;
  try { mood = JSON.parse(readFileSync(files[0], 'utf8')); } catch (e) { console.error(`${files[0]} cannot be read: ${e.message}`); process.exitCode = 2; return; }
  const folder = dirname(resolve(files[0])), faults = check(mood, folder);
  if (faults.length) { console.error(`The board is not ready:\n${faults.map((f) => `  ${f}`).join('\n')}`); process.exitCode = 2; return; }
  if (opt.file) { writeFileSync(opt.file, page(mood, { folder })); console.log(`${opt.file}: give it to the person. They choose, press the button and paste the text into the chat.`); return; }

  const key = randomBytes(12).toString('hex'), minutes = Number(opt.minutes) || 30, answers = resolve(folder, 'mood.answers.json');
  const server = createServer((req, res) => {
    const { port } = server.address(), here = `127.0.0.1:${port}`;
    const reply = (code, body = '', type = 'text/plain') => { res.writeHead(code, { 'content-type': `${type}; charset=utf-8`, 'cache-control': 'no-store', connection: 'close' }); res.end(body); };
    if (req.headers.host !== here || !req.url.startsWith(`/${key}/`)) return reply(404);
    if (req.method === 'GET') return req.url === `/${key}/` ? reply(200, page(mood, { folder, post: `/${key}/` }), 'text/html') : reply(404);
    if (req.method !== 'POST' || req.headers.origin !== `http://${here}`) return reply(403);
    let body = '';
    req.on('data', (d) => { body += d; if (body.length > 20000) req.destroy(); });
    req.on('end', () => {
      let raw; try { raw = JSON.parse(body); } catch { return reply(400); }
      if (req.url.endsWith('/colours')) { try { return reply(200, JSON.stringify(rolesOf(raw)), 'application/json'); } catch { return reply(400); } }
      const a = clean(mood, raw);
      writeFileSync(answers, JSON.stringify(a, null, 2));
      reply(200, 'ok');
      console.log(`\n${brief(mood, a)}\n\nSaved in ${answers}`);
      clearTimeout(timer); server.close();
    });
  });
  const timer = setTimeout(() => { console.log('Nobody answered. Go on with your own choice and say so.'); server.close(); server.closeAllConnections(); process.exitCode = 3; }, minutes * 60000);
  server.listen(0, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${server.address().port}/${key}/`;
    console.log(`Mood board: ${url}\nWaiting for the answers, ${minutes} minutes at most.`);
    if (opt['no-open']) return;
    const [cmd, ...args] = process.platform === 'darwin' ? ['open', url] : process.platform === 'win32' ? ['cmd', '/c', 'start', '', url] : ['xdg-open', url];
    spawn(cmd, args, { stdio: 'ignore', detached: true }).on('error', () => console.log('The browser did not open by itself. Give the person the address.')).unref();
  });
};

if (process.argv[1] && fileURLToPath(import.meta.url) === (await import('node:fs')).realpathSync(process.argv[1])) await main();
