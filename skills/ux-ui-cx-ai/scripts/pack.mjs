#!/usr/bin/env node
/* pack.mjs: turns the finished page into one file that opens anywhere, also without a network.
 *
 *   node pack.mjs page.html [handover.html] [--width 1920]
 *   node pack.mjs --help
 *
 * Puts the web fonts (only the alphabets the page uses), pictures, styles and scripts into the
 * page itself. Pictures over 250 KB are made smaller first when a browser is installed.
 * Keep working on the original: the packed file is long and hard to read.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findBrowser } from './browser.mjs';

const TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.ico': 'image/x-icon' };
const HEAVY = 250 * 1024;

/* A font file is needed only if the page has a character from its range */
export const covers = (range, text) => {
  const parts = range.split(',').map((r) => r.trim().replace(/^U\+/i, '')).map((r) => { const [a, b = a] = r.split('-'); return [parseInt(a.replace(/\?/g, '0'), 16), parseInt(b.replace(/\?/g, 'F'), 16)]; });
  for (const ch of text) { const c = ch.codePointAt(0); if (c > 32 && parts.some(([a, b]) => c >= a && c <= b)) return true; }
  return false;
};

const fonts = async (href, text) => {
  const css = await (await fetch(href.replace(/&amp;/g, '&'), { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' }, signal: AbortSignal.timeout(20_000) })).text();
  const faces = [...css.matchAll(/@font-face \{[^}]+\}/g)].map((m) => m[0]).filter((f) => { const r = f.match(/unicode-range: ([^;]+);/); return !r || covers(r[1], text); });
  return (await Promise.all(faces.map(async (f) => {
    const [whole, url] = f.match(/url\(([^)]+)\)/), data = Buffer.from(await (await fetch(url, { signal: AbortSignal.timeout(30_000) })).arrayBuffer());
    return f.replace(whole, `url(data:font/woff2;base64,${data.toString('base64')})`);
  }))).join('\n');
};

/* The browser draws the picture smaller and hands it back as WebP */
const shrink = (list, width) => {
  let browser = null;
  try { browser = findBrowser(); } catch { /* none */ }
  if (!browser || !list.length) return new Map();
  const room = mkdtempSync(join(tmpdir(), 'pack-')), page = join(room, 'page.html');
  writeFileSync(page, `<!doctype html><body>${list.map((p, i) => `<img id="i${i}" src="${p.uri}">`).join('')}<script>onload=()=>{for(const i of [...document.images]){const k=Math.min(1,${width}/i.naturalWidth),c=document.createElement('canvas');c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);const o=document.createElement('output');o.id='o'+i.id.slice(1);o.textContent=c.toDataURL('image/webp',.82);i.replaceWith(o)}}</script>`);
  const { stdout } = spawnSync(browser, ['--headless=new', '--no-sandbox', '--disable-gpu', `--user-data-dir=${join(room, 'profile')}`, '--virtual-time-budget=8000', '--dump-dom', pathToFileURL(page).href], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 60_000 });
  rmSync(room, { recursive: true, force: true });
  const small = new Map();
  for (const [, i, uri] of (stdout || '').matchAll(/<output id="o(\d+)">(data:image\/webp;base64,[^<]+)</g)) if (uri.length < list[i].uri.length) small.set(list[i].file, uri);
  return small;
};

const main = async () => {
  const argv = process.argv.slice(2), at = argv.indexOf('--width'), width = at >= 0 ? Number(argv.splice(at, 2)[1]) : 1920;
  if (argv.includes('--help') || !argv.length) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = argv.length ? 0 : 2; return; }
  const odd = argv.find((a) => a.startsWith('--'));
  if (odd) { console.error(`Unknown option: ${odd}. The second name is the file to write: node pack.mjs page.html handover.html`); process.exitCode = 2; return; }
  const source = resolve(argv[0]), here = dirname(source), target = resolve(argv[1] || join(here, `${basename(source, extname(source))}.packed.html`));
  if (!existsSync(source)) { console.error(`No such file: ${argv[0]}`); process.exitCode = 2; return; }
  let html = readFileSync(source, 'utf8');
  const local = (ref) => { if (/^(data:|https?:|#|mailto:|tel:|javascript:|\/\/|\$\{)/i.test(ref)) return null; const file = resolve(here, decodeURIComponent(ref.split(/[?#]/)[0])); return ref && existsSync(file) ? file : null; };

  html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, (tag) => { const file = local(tag.match(/href="([^"]+)"/)?.[1] || ''); return file ? `<style>\n${readFileSync(file, 'utf8')}\n</style>` : tag; })
    .replace(/<script\b([^>]*)\ssrc="([^"]+)"([^>]*)><\/script>/g, (tag, a, ref, b) => { const file = local(ref); return file ? `<script${a}${b}>\n${readFileSync(file, 'utf8').replace(/<\/script/g, '<\\/script')}\n</script>` : tag; });

  for (const [tag, href] of [...html.matchAll(/<link\b[^>]*href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/g)]) {
    try { const css = await fonts(href, html); html = html.replace(tag, () => `<style>\n${css}\n</style>`); } catch (e) { console.error(`CHECK  the fonts stay on the network: ${e.message}`); }
  }
  html = html.replace(/<link\b[^>]*rel="preconnect"[^>]*>\n?/g, '');

  const refs = new Map(), note = (ref) => { const file = local(ref.replace(/&amp;/g, '&')); if (file && TYPES[extname(file).toLowerCase()]) refs.set(ref, file); };
  for (const m of html.matchAll(/\b(?:src|poster|href)=(["'])(.*?)\1/g)) note(m[2]);
  for (const m of html.matchAll(/url\((["']?)([^"')]+)\1\)/g)) note(m[2]);
  for (const m of html.matchAll(/(["'`])([^"'`\s<>]+\.(?:jpe?g|png|webp|avif|gif|svg))\1/gi)) note(m[2]);
  const files = new Map([...new Set(refs.values())].map((file) => [file, `data:${TYPES[extname(file).toLowerCase()]};base64,${readFileSync(file).toString('base64')}`]));
  const small = shrink([...files].filter(([file, uri]) => /\.(jpe?g|png|webp)$/i.test(file) && uri.length * 0.75 > HEAVY).map(([file, uri]) => ({ file, uri })), width);
  for (const [ref, file] of refs) html = html.replaceAll(ref, () => small.get(file) || files.get(file));

  writeFileSync(target, html);
  const kb = Math.round(Buffer.byteLength(html) / 1024), outside = [...new Set([...html.matchAll(/(?:src|poster)="(https?:[^"]+)"|url\(["']?(https?:[^"')]+)/g)].map((m) => m[1] || m[2]))];
  console.log(`${target}\n${kb} KB, ${files.size} pictures inside${small.size ? `, ${small.size} of them made smaller` : ''}${kb > 4000 ? '. That is heavy: use fewer or smaller pictures' : ''}`);
  for (const o of outside) console.log(`CHECK  still loaded from outside: ${o.slice(0, 120)}`);
};

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) await main();
