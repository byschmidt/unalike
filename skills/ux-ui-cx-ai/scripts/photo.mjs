#!/usr/bin/env node
/* photo.mjs: real photographs that anybody may use, when the client has none.
 *
 *   node photo.mjs "road bike white wall" "bicycle detail" [--shape wide|tall|square] [--from art] [--to pictures]
 *   node photo.mjs --take 3,11 [--to pictures]
 *   node photo.mjs --help
 *
 * Searches open collections for pictures without copyright (CC0 or public domain) and puts
 * numbered previews on one sheet. --from art looks in a museum instead: single objects on
 * plain grounds. OPEN THE SHEET, choose with your eyes, then --take the numbers. Taken
 * pictures land in the folder with CREDITS.md: file, source page, author, licence.
 *
 * Search for the thing and its light ("espresso glass dark"), not for a mood ("quality").
 * No copyright does not mean no other rights: avoid recognisable faces, brands and artworks
 * for advertising, and tell the client where every picture came from.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync, appendFileSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AGENT = { 'user-agent': 'ux-ui-cx-ai photo search' };
const ask = async (url, again = true) => {
  const r = await fetch(url, { headers: AGENT, signal: AbortSignal.timeout(20_000) });
  const d = r.ok ? await r.json() : { error: { info: `${new URL(url).host} answered ${r.status}` } };
  if (!d.error) return d;
  if (!again || r.status === 429) throw new Error(d.error.info || 'an error');
  await new Promise((ok) => setTimeout(ok, 3000));
  return ask(url, false);
};
const shapeOf = (p) => (p.w > p.h * 1.15 ? 'wide' : p.h > p.w * 1.15 ? 'tall' : 'square');
const plain = (html) => String(html || '').replace(/<[^>]+>/g, '').replace(/&hellip;/g, '…').replace(/&#?\w+;/g, ' ').replace(/\s+/g, ' ').trim();
export const freeLicence = (name) => /^(cc0|cc0 1\.0|pdm|public domain( mark)?( 1\.0)?|pd\b.*)$/i.test(String(name || '').trim());

/* Every source turns its answer into the same record: {title, author, licence, page, preview, full, w, h} */
export const SOURCES = {
  // Wikimedia keeps a large set of professional photographs given away under CC0
  commons: {
    url: (q) => `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', generator: 'search', gsrnamespace: 6, gsrlimit: 16, gsrsearch: `${q} unsplash filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: 500, iiextmetadatafilter: 'LicenseShortName|Artist' })}`,
    read: (d) => Object.values(d.query?.pages || {}).sort((a, b) => a.index - b.index).map((x) => ({ x, i: x.imageinfo?.[0] })).filter(({ i }) => freeLicence(i?.extmetadata?.LicenseShortName?.value))
      .map(({ x, i }) => ({ title: plain(x.title.replace(/^File:|\s*\(Unsplash[^)]*\)|\.\w+$/g, '')), author: plain(i.extmetadata.Artist?.value) || 'unknown', licence: i.extmetadata.LicenseShortName.value, page: i.descriptionurl, preview: i.thumburl, full: i.width > 2000 ? i.thumburl.replace(/\/\d+px-/, '/1920px-') : i.url, w: i.width, h: i.height })),
  },
  wordpress: {
    url: (q, shape) => `https://wordpress.org/photos/wp-json/wp/v2/photos?orderby=relevance&per_page=12&search=${encodeURIComponent(q)}${shape ? `&photo-orientations=${{ wide: 23, tall: 24, square: 25 }[shape]}` : ''}&_fields=link,title,content,featured_media,photo-thumbnail-url`,
    read: (d) => (Array.isArray(d) ? d : []).map((x) => {
      const [, w, h] = x['photo-thumbnail-url']?.match(/-(\d+)x(\d+)\.\w+$/) || [];
      return { title: plain(x.content?.rendered || x.title?.rendered), author: 'WordPress Photo Directory', licence: 'CC0', page: x.link, preview: x['photo-thumbnail-url'], full: `https://wordpress.org/photos/wp-json/wp/v2/media/${x.featured_media}`, w: +w, h: +h };
    }),
  },
  openverse: {
    url: (q, shape) => `https://api.openverse.org/v1/images/?license=cc0,pdm&source=stocksnap,rawpixel&page_size=12&q=${encodeURIComponent(q)}${shape ? `&aspect_ratio=${shape}` : ''}`,
    read: (d) => (d.results || []).filter((x) => freeLicence(x.license)).map((x) => ({ title: plain(x.title), author: x.creator || x.source, licence: x.license.toUpperCase(), page: x.foreign_landing_url, preview: x.thumbnail || x.url, full: x.url, w: x.width, h: x.height })),
  },
  cleveland: {
    art: true,
    url: (q) => `https://openaccess-api.clevelandart.org/api/artworks/?cc0=1&has_image=1&limit=14&fields=title,creators,creation_date,url,images,share_license_status&q=${encodeURIComponent(q)}`,
    read: (d) => (d.data || []).filter((x) => freeLicence(x.share_license_status) && x.images?.web?.url).map((x) => ({ title: plain(`${x.title}, ${x.creation_date || ''}`), author: plain(x.creators?.[0]?.description) || 'The Cleveland Museum of Art', licence: 'CC0', page: x.url, preview: x.images.web.url, full: (x.images.print || x.images.web).url, w: +x.images.web.width, h: +x.images.web.height })),
  },
};

/* The collection keeps several sizes; about 2000 px is enough for a full-width picture */
const biggest = async (p) => {
  if (!p.full.includes('/wp/v2/media/')) return p.full;
  const m = await ask(p.full), sizes = Object.values(m.media_details?.sizes || {}).filter((s) => s.width <= 2200 && s.height <= 2600).sort((a, b) => b.width * b.height - a.width * a.height);
  return sizes[0]?.source_url || m.source_url;
};

const main = async () => {
  const argv = process.argv.slice(2), opt = {}, words = [];
  for (let i = 0; i < argv.length; i++) { if (argv[i] === '--help') opt.help = true; else if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i]; else words.push(argv[i]); }
  const folder = resolve(opt.to || 'pictures'), memory = join(folder, '.search.json');
  if (opt.help || (!words.length && !opt.take)) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = opt.help ? 0 : 2; return; }
  mkdirSync(folder, { recursive: true });

  if (opt.take) {
    if (!existsSync(memory)) { console.error('Search first: there is no list in this folder yet.'); process.exitCode = 2; return; }
    const list = JSON.parse(readFileSync(memory, 'utf8')), credits = join(folder, 'CREDITS.md');
    if (!existsSync(credits)) writeFileSync(credits, '# Pictures\n\n| File | What | Author | Licence | Source |\n|---|---|---|---|---|\n');
    for (const n of opt.take.split(',').map(Number)) {
      const p = list[n - 1];
      if (!p) { console.error(`There is no number ${n}`); process.exitCode = 2; continue; }
      const url = await biggest(p), r = await fetch(url, { headers: AGENT, signal: AbortSignal.timeout(60_000) });
      if (!r.ok) { console.error(`${n}: ${new URL(url).host} answered ${r.status}`); process.exitCode = 1; continue; }
      const kind = (r.headers.get('content-type') || '').match(/image\/(\w+)/)?.[1]?.replace('jpeg', 'jpg') || 'jpg';
      const name = `${p.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').split('-').filter(Boolean).slice(0, 5).join('-') || 'picture'}-${n}.${kind}`;
      const bytes = Buffer.from(await r.arrayBuffer());
      writeFileSync(join(folder, name), bytes);
      appendFileSync(credits, `| ${name} | ${p.title.replace(/\|/g, '/')} | ${p.author.replace(/\|/g, '/')} | ${p.licence} | ${p.page} |\n`);
      console.log(`${join(folder, name)}  ${Math.round(bytes.length / 1024)} KB, ${p.licence}, ${p.page}`);
    }
    return;
  }

  // One question at a time to each collection: they are free, and they do refuse whoever hurries
  const answers = (await Promise.all(Object.entries(SOURCES).filter(([, s]) => !!s.art === (opt.from === 'art')).map(async ([name, s]) => {
    const lists = [];
    for (const q of words) {
      try {
        // Some collections want every word in the caption: if nothing comes back, the first word alone
        for (const ask1 of new Set([q, q.split(/\s+/)[0]])) {
          const hits = s.read(await ask(s.url(ask1, opt.shape))).filter((p) => !opt.shape || !p.w || shapeOf(p) === opt.shape);
          if (hits.length) { lists.push(hits); break; }
        }
      } catch (e) { console.error(`  ${name} gave nothing: ${e.message}`); break; }
      if (words.length > 1) await new Promise((r) => setTimeout(r, 1200));
    }
    return lists;
  }))).flat();
  const seen = new Set(), found = [];
  for (let i = 0; i < 16; i++) for (const a of answers) { const p = a[i]; if (p?.preview && !seen.has(p.page)) { seen.add(p.page); found.push(p); } }
  const list = found.slice(0, 40);
  if (!list.length) { console.log('Nothing found. Name the thing in one or two plain English words.'); process.exitCode = 1; return; }
  writeFileSync(memory, JSON.stringify(list, null, 1));
  const page = join(folder, '.sheet.html');
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:12px;background:#777;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;font:600 15px system-ui}div{position:relative;background:#666}img{width:100%;height:250px;object-fit:contain;display:block}b{position:absolute;left:0;top:0;padding:3px 8px;background:#000;color:#fff}</style>${list.map((p, i) => `<div><b>${i + 1}</b><img src="${p.preview}" alt=""></div>`).join('')}`);
  const look = spawnSync(process.execPath, [fileURLToPath(new URL('look.mjs', import.meta.url)), page, '--out', join(folder, '.sheet'), '--widths', '1400', '--wait', '1500', '--max-shots', '2'], { encoding: 'utf8', timeout: 90_000 });
  const shots = [...(look.stdout || '').matchAll(/look at\s+(\S.*\.png)/g)].map((m) => m[1]);
  list.forEach((p, i) => console.log(`${String(i + 1).padStart(3)}  ${(p.w && p.h ? shapeOf(p) : '').padEnd(6)} ${p.licence.padEnd(14)} ${p.title.slice(0, 90)}`));
  console.log(shots.length ? `\nOpen the sheet and choose with your eyes:\n  ${shots.join('\n  ')}\nThen: node photo.mjs --take 3,11${opt.to ? ` --to ${opt.to}` : ''}` : `\nNo browser here: open ${pathToFileURL(page)} yourself, then --take the numbers.`);
};

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) await main();
