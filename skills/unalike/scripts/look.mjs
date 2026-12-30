#!/usr/bin/env node
/* look.mjs: opens a page in headless Chrome, takes screenshots and measures it, or films it.
 *
 *   node look.mjs page.html
 *   node look.mjs http://localhost:3000/pricing --widths 390,1440 --dark
 *   node look.mjs page.html --film 1600
 *   node look.mjs page.html --film 1200 --do "click .send @200" --only ".queue"
 *
 * Nothing to install: Node 22 or newer and any Chrome, Chromium, Edge or Brave.
 * Set CHROME_PATH if the browser is not found.
 *
 * Options
 *   --out DIR         where to save (default: a new folder in the system temp directory)
 *   --widths A,B,C    window widths in px (default 390,1440)
 *   --dark            also render with prefers-color-scheme: dark
 *   --reduced         render with prefers-reduced-motion: reduce
 *   --click SELECTOR  click before looking; repeat it for several clicks
 *   --only SELECTOR   also save this part alone, three times enlarged; with --film, film only it
 *   --wait MS         extra time for the page to settle (default 600)
 *   --max-shots N     at most N screenshots per width (default 5)
 *   --json            print the full report as JSON instead of the summary
 *   --allow-no-sandbox  only for containers where Chrome refuses to start
 *
 * Places: every screen, sheet, dialog and case of a flow on one sheet
 *   --places FLOW     the file of ends.mjs. The page opens a place at its address (#give-the-lane-back)
 *                     and marks it data-place="give-the-lane-back"; what does not open is named
 *
 * Film: one sheet of pictures taken at exact moments while the page moves
 *   --film TO         from opening the page to TO milliseconds; 400:1600 starts later
 *   --every MS        time between two pictures (default: twelve pictures)
 *   --do ACTION       what happens meanwhile, repeatable: "click .send @200", "hover .card @300",
 *                     "scroll 0:1200 @400 for 900"
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findBrowser } from './browser.mjs';
import { address, drawn } from './ends.mjs';

const fail = (message, code = 1) => { console.error(`Not measured. ${message}`); process.exit(code); };

/* ---------- arguments ---------- */
const argv = process.argv.slice(2);
const opt = { wait: 600, maxShots: 5, clicks: [], only: [], acts: [] };
let target;
for (let i = 0; i < argv.length; i += 1) {
  const a = argv[i];
  const value = () => argv[++i] ?? fail(`${a} needs a value`);
  if (a === '--out') opt.out = resolve(value());
  else if (a === '--widths') opt.widths = value().split(',').map(Number).filter((n) => n >= 200 && n <= 4000);
  else if (a === '--wait') opt.wait = Number(value());
  else if (a === '--max-shots') opt.maxShots = Number(value());
  else if (a === '--click') opt.clicks.push(value());
  else if (a === '--only') opt.only.push(value());
  else if (a === '--places') opt.places = value();
  else if (a === '--film') opt.film = value().split(':').map(Number);
  else if (a === '--every') opt.every = Number(value());
  else if (a === '--do') opt.acts.push(value());
  else if (a === '--dark') opt.dark = true;
  else if (a === '--reduced') opt.reduced = true;
  else if (a === '--json') opt.json = true;
  else if (a === '--allow-no-sandbox') opt.noSandbox = true;
  else if (a === '--help' || a === '-h') { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^.*\n\/\* /, '').replace(/^ \* ?/gm, '')); process.exit(0); }
  else if (a.startsWith('--')) fail(`Unknown option ${a}. Try --help.`);
  else target = a;
}
if (!target) fail('Usage: node look.mjs <file.html or URL> [--widths 390,1440] [--dark]. Try --help.');
opt.widths ??= opt.film ? [1440] : [390, 1440];
if (!opt.widths.length) fail('--widths needs numbers between 200 and 4000, for example 390,1440');
if (opt.film) {
  if (opt.film.length === 1) opt.film.unshift(0);
  const [from, to] = opt.film;
  if (!(from >= 0 && to > from && to <= 20_000)) fail('--film needs milliseconds up to 20000: 1600 or 400:1600');
  opt.every = Math.max(opt.every || Math.ceil((to - from) / 11 / 10) * 10, (to - from) / 47);
  opt.acts = opt.acts.map((text) => {
    const at = Number(text.match(/@\s*(\d+)/)?.[1] ?? 0);
    const scroll = text.match(/^scroll\s+(\d+):(\d+)/);
    if (scroll) return { kind: 'scroll', from: +scroll[1], to: +scroll[2], at, lasts: Number(text.match(/\bfor\s+(\d+)/)?.[1] ?? 800) };
    const [, kind, selector] = text.match(/^(click|hover)\s+(.+?)\s*(?:@\s*\d+)?$/) || fail(`Cannot read --do "${text}". Examples: "click .send @200", "hover .card @300", "scroll 0:1200 @400 for 900".`);
    return { kind, selector, at };
  }).sort((a, b) => a.at - b.at);
}
if (typeof WebSocket === 'undefined') fail(`Node ${process.version} has no built-in WebSocket. Use Node 22 or newer, or open the page with any browser tool and run measure.js there.`);
const url = /^(https?|file|data|about):/i.test(target) ? target : pathToFileURL(resolve(target)).href;
if (url.startsWith('file:') && !existsSync(fileURLToPath(url.split(/[?#]/)[0]))) fail(`No such file: ${target}`);

/* ---------- browser ---------- */
let browserPath = null;
try { browserPath = findBrowser(); } catch (e) { fail(e.message); }
browserPath ||= fail('No Chrome, Chromium, Edge or Brave found. Set CHROME_PATH, or open the page with any browser tool and run measure.js there.');

const out = opt.out || mkdtempSync(join(tmpdir(), 'look-'));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'look-profile-'));
const chrome = spawn(browserPath, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check',
  '--use-mock-keychain', '--password-store=basic', '--disable-component-update', '--disable-default-apps', '--disable-extensions',
  '--disable-background-networking', '--disable-sync', '--mute-audio', '--hide-scrollbars', '--force-color-profile=srgb',
  ...(opt.noSandbox ? ['--no-sandbox'] : []), 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

const pending = new Map();
let finished = false;
const cleanUp = () => {
  if (finished) return;
  finished = true;
  try { chrome.kill('SIGKILL'); } catch { /* already gone */ }
  for (let i = 0; i < 5; i += 1) { try { rmSync(profile, { recursive: true, force: true }); break; } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 80); } }
};
process.on('exit', cleanUp);
['SIGINT', 'SIGTERM'].forEach((s) => process.on(s, () => process.exit(130)));
const LIMIT = Number(process.env.LOOK_TIMEOUT_MS) || (opt.film || opt.places ? 150_000 : 60_000);
let stage = 'the browser to start';
const watchdog = setTimeout(() => fail(`Gave up after ${LIMIT / 1000} seconds while waiting for ${[...pending.values()].map((p) => p.method).join(', ') || stage}.`), LIMIT);
const began = Date.now();
const step = (name) => { stage = name; if (process.env.LOOK_DEBUG) console.error(`${String(Date.now() - began).padStart(6)}ms  ${name}`); };

const sleep = (ms) => new Promise((r) => { setTimeout(r, ms); });
const wsUrl = await new Promise((ok, no) => {
  let log = '';
  chrome.stderr.on('data', (d) => { log += d; const m = log.match(/DevTools listening on (ws:\S+)/); if (m) ok(m[1]); });
  chrome.on('error', no);
  chrome.on('exit', (code) => no(new Error(`Chrome stopped with code ${code}.\n${log.slice(-400)}${/sandbox/i.test(log) ? '\nIn a container, try --allow-no-sandbox.' : ''}`)));
}).catch((e) => fail(e.message));

/* ---------- a tiny DevTools client ---------- */
step('the DevTools connection');
const socket = new WebSocket(wsUrl);
await new Promise((ok, no) => { socket.onopen = ok; socket.onerror = () => no(new Error('Could not talk to Chrome.')); }).catch((e) => fail(e.message));
let id = 0;
const listeners = new Set();
socket.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) { const p = pending.get(m.id); pending.delete(m.id); if (m.error) p.no(new Error(`${p.method}: ${m.error.message}`)); else p.ok(m.result); } else listeners.forEach((l) => l(m));
};
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { id += 1; pending.set(id, { ok, no, method }); socket.send(JSON.stringify({ id, method, params, sessionId })); });

const beside = (name) => readFileSync(join(dirname(fileURLToPath(import.meta.url)), name), 'utf8');

/* ---------- a tab with the page in it ---------- */
const evaluator = (page) => async (expression) => {
  const { result, exceptionDetails } = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
  return result.value;
};
const newTab = async () => {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  return { page, run: evaluator(page), sessionId, close: () => send('Target.closeTarget', { targetId }) };
};
const openPage = async (width, scheme, { clock } = {}) => {
  const phone = width < 600;
  const height = phone ? 844 : width < 1000 ? 1024 : 900;
  step(`a new tab, ${width}px ${scheme}`);
  const tab = await newTab();
  const { page, run, sessionId } = tab;
  const problems = [];
  let inFlight = 0;
  let lastActivity = Date.now();
  let loaded;
  const loadEvent = new Promise((r) => { loaded = r; });
  const requests = new Map();
  const onEvent = (m) => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Page.loadEventFired') loaded();
    if (m.method === 'Network.requestWillBeSent') { inFlight += 1; lastActivity = Date.now(); requests.set(m.params.requestId, m.params.request.url); }
    if (m.method === 'Network.loadingFinished' || m.method === 'Network.loadingFailed') { inFlight -= 1; lastActivity = Date.now(); }
    if (m.method === 'Network.loadingFailed' && !m.params.canceled) problems.push(`did not load: ${requests.get(m.params.requestId)?.slice(0, 120)}`);
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) problems.push(`${m.params.response.status}: ${m.params.response.url.slice(0, 120)}`);
    if (m.method === 'Runtime.exceptionThrown') problems.push(`script error: ${(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n')[0]}`);
  };
  listeners.add(onEvent);
  await Promise.all([page('Page.enable'), page('Network.enable'), page('Runtime.enable')]);
  await page('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: phone ? 2 : 1, mobile: phone });
  if (phone) await page('Emulation.setTouchEmulationEnabled', { enabled: true });
  await page('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }, { name: 'prefers-reduced-motion', value: opt.reduced ? 'reduce' : 'no-preference' }] });
  if (clock) await page('Page.addScriptToEvaluateOnNewDocument', { source: beside('clock.js') });
  const { errorText } = await page('Page.navigate', { url });
  if (errorText) fail(`Could not open ${url}: ${errorText}`);
  step('the page to load');
  await Promise.race([loadEvent, sleep(12_000)]);
  step('the network to go quiet');
  for (const until = Date.now() + 4_000; Date.now() < until && (inFlight > 0 || Date.now() - lastActivity < 300);) await sleep(100);
  step('fonts');
  await run('document.fonts.ready.then(() => true)');
  return { ...tab, width, height, phone, problems, close: () => { listeners.delete(onEvent); return tab.close(); } };
};
const save = (name, data) => { const file = join(out, name); writeFileSync(file, Buffer.from(data, 'base64')); return file; };
const boxOf = (tab, selector, margin) => tab.run(`(() => {
  const e = document.querySelector(${JSON.stringify(selector)});
  if (!e) return null;
  const r = e.getBoundingClientRect();
  const x = Math.max(0, r.left - ${margin});
  const y = Math.max(0, r.top + scrollY - ${margin});
  return { x, y, width: Math.min(innerWidth, r.right + ${margin}) - x, height: Math.max(1, r.bottom + scrollY + ${margin} - y) };
})()`);

/* ---------- pixels: what a style sheet cannot tell ---------- */
let darkroom;
const inDarkroom = async (work, ...args) => {
  darkroom ??= await newTab();
  return darkroom.run(`(${work})(...${JSON.stringify(args)})`);
};
/* Text over a photo, a gradient or glass: take the text away, photograph what is left, compare */
const readGround = async (png, wanted) => {
  const picture = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob());
  const ctx = new OffscreenCanvas(picture.width, picture.height).getContext('2d', { willReadFrequently: true });
  ctx.drawImage(picture, 0, 0);
  const linear = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const light = (c) => 0.2126 * linear(c[0]) + 0.7152 * linear(c[1]) + 0.0722 * linear(c[2]);
  return wanted.map(({ ink, need, where, rects }) => {
    const ratios = [];
    for (const [x, y, w, h] of rects) {
      if (x < 0 || y < 0 || w < 2 || h < 2 || x + w > picture.width || y + h > picture.height) continue;
      const { data } = ctx.getImageData(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
      const stride = Math.max(1, Math.floor(data.length / 4 / 600)) * 4;
      for (let i = 0; i < data.length; i += stride) {
        const ground = [data[i], data[i + 1], data[i + 2]];
        const text = ground.map((v, k) => ink[k] * ink[3] + v * (1 - ink[3]));
        const [hi, lo] = [light(ground), light(text)].sort((a, b) => b - a);
        ratios.push((hi + 0.05) / (lo + 0.05));
      }
    }
    /* the weakest tenth decides: grain does not matter, a bright patch under a word does */
    ratios.sort((a, b) => a - b);
    return { where, need, ratio: ratios.length ? Math.round(ratios[Math.floor(ratios.length / 10)] * 100) / 100 : null };
  });
};
/* How much of the first screen is colour, and which */
const weighColour = async (png) => {
  const picture = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob());
  const ctx = new OffscreenCanvas(240, Math.round(240 * picture.height / picture.width)).getContext('2d');
  ctx.drawImage(picture, 0, 0, ctx.canvas.width, ctx.canvas.height);
  const { data } = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
  const linear = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const hues = new Map();
  let vivid = 0;
  let dark = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [linear(data[i]), linear(data[i + 1]), linear(data[i + 2])];
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    if (0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s < 0.35) dark += 1;
    if (Math.hypot(A, B) < 0.09) continue;
    vivid += 1;
    const hue = Math.round(((Math.atan2(B, A) * 180 / Math.PI + 360) % 360) / 30) % 12;
    hues.set(hue, (hues.get(hue) || 0) + 1);
  }
  const all = data.length / 4;
  const share = (n) => Math.round(n / all * 1000) / 10;
  const NAMES = ['pink', 'red', 'orange', 'yellow', 'lime', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'magenta'];
  return { vivid: share(vivid), dark: share(dark), hues: [...hues].sort((a, b) => b[1] - a[1]).filter(([, n]) => n / all > 0.003).map(([h, n]) => `${NAMES[h]} ${share(n)}%`) };
};

/* ---------- looking ---------- */
const lookAt = async (width, scheme) => {
  const tab = await openPage(width, scheme);
  const { page, run, height, phone, problems } = tab;
  await sleep(opt.wait);
  for (const selector of opt.clicks) {
    const hit = await run(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); if (!e) return false; e.click(); return true; })()`);
    if (!hit) problems.push(`nothing to click at ${selector}`);
    await sleep(400);
  }
  step('measuring');
  const { onPicture, ...report } = await run(beside('measure.js'));
  const { cssContentSize } = await page('Page.getLayoutMetrics');
  step('screenshots');
  // Pictures further down wait for a visitor to scroll; here nobody does
  await run(`Promise.race([new Promise((done) => setTimeout(done, 5000)), Promise.all([...document.images].map((i) => { i.loading = 'eager'; i.decoding = 'sync'; return i.decode().catch(() => {}); }))]).then(() => true)`);
  const name = `${width}${scheme === 'dark' ? '-dark' : ''}`;
  const shots = [];
  const full = Math.ceil(cssContentSize.height);
  const slice = phone ? height * 2 : Math.round(width * 0.9);
  for (let y = 0; y < full && shots.length < opt.maxShots; y += slice) {
    const h = y === 0 ? height : Math.min(slice, full - y);
    const { data } = await page('Page.captureScreenshot', { format: 'png', captureBeyondViewport: y > 0, clip: { x: 0, y, width, height: Math.max(h, 1), scale: 1 } });
    if (y === 0) report.facts.colourOnFirstScreen = await inDarkroom(weighColour, data);
    shots.push(save(`${name}-${String(shots.length + 1).padStart(2, '0')}.png`, data));
    if (y === 0) y = height - slice;
  }
  const cutShort = height + (shots.length - 1) * slice < full;
  for (const [i, selector] of opt.only.entries()) {
    const clip = await boxOf(tab, selector, 12);
    if (!clip) { problems.push(`nothing to enlarge at ${selector}`); continue; }
    const { data } = await page('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: Math.min(phone ? 2 : 3, 2600 / clip.width) } });
    shots.push(save(`${name}-part-${i + 1}.png`, data));
  }
  if (onPicture.length) {
    step('text over pictures');
    await run(`(() => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important}svg text{fill:transparent!important;stroke:none!important}'; document.head.append(s); document.getAnimations().forEach((a) => a.pause()); })()`);
    const deepest = Math.min(full, 16_000);
    const { data } = await page('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: deepest, scale: phone ? 0.5 : 1 } });
    const read = (await inDarkroom(readGround, data, onPicture)).filter((r) => r.ratio !== null);
    const weak = read.filter((r) => r.ratio < r.need).sort((a, b) => a.ratio - b.ratio);
    report.facts.textOverPictures = `${read.length} text pieces over a photo, gradient or glass, weakest ${Math.min(...read.map((r) => r.ratio))}:1`;
    if (weak.length) report.findings.unshift({ rule: 'C2', what: 'text over a photo, gradient or glass is hard to read in places', count: weak.length, examples: weak.slice(0, 5).map((r) => `${r.where}: ${r.ratio}:1, needs ${r.need}:1`) });
  }
  await tab.close();
  return { width, scheme, shots, cutShort, problems: [...new Set(problems)], ...report };
};

/* ---------- many pictures on one sheet ---------- */
const sheetOf = async (name, pictures, box, cell) => {
  step('the contact sheet');
  const columns = Math.min(pictures.length, Math.max(1, Math.floor(1960 / (cell + 8))));
  const high = Math.ceil(cell * box.height / box.width);
  const sheet = { width: columns * (cell + 8) + 8, height: Math.ceil(pictures.length / columns) * (high + 30) + 8 };
  const table = await newTab();
  await table.page('Emulation.setDeviceMetricsOverride', { ...sheet, deviceScaleFactor: 1, mobile: false });
  await table.run(`document.body.style.cssText = 'margin:0;padding:8px 0 0 8px;background:#5c5c5c;font:13px/22px system-ui;color:#fff;display:flex;flex-wrap:wrap;gap:0 8px'; true`);
  for (const [t, data] of pictures) await table.run(`(async () => { const f = document.createElement('figure'); f.style.cssText = 'margin:0;width:${cell}px;height:${high + 30}px'; const i = new Image(); i.src = 'data:image/jpeg;base64,${data}'; i.style.cssText = 'display:block;width:${cell}px;height:${high}px'; f.append(i, ${JSON.stringify(t)}); document.body.append(f); await i.decode(); return true; })()`);
  const { data } = await table.page('Page.captureScreenshot', { format: 'png' });
  await table.close();
  return save(name, data);
};

/* ---------- every place ---------- */
const visit = async (width, scheme) => {
  const tab = await openPage(width, scheme), { page, run, height, phone, problems } = tab, pictures = [];
  await sleep(opt.wait);
  step('visiting the places');
  for (const name of drawn(JSON.parse(readFileSync(opt.places, 'utf8')))) {
    const at = address(name);
    await run(`(() => { location.hash = ${JSON.stringify(`#${at}`)}; return true; })()`);
    await sleep(Math.min(opt.wait, 450));
    const there = await run(`[...document.querySelectorAll('[data-place~="${at}"]')].some((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; })`);
    if (!there) problems.push(`"${name}" does not open at #${at}`);
    pictures.push([`${there ? '' : 'MISSING  '}${name}`, (await page('Page.captureScreenshot', { format: 'jpeg', quality: 86 })).data]);
  }
  await tab.close();
  const sheet = await sheetOf(`places-${width}${scheme === 'dark' ? '-dark' : ''}.png`, pictures, { width, height }, phone ? 240 : 480);
  return { width, scheme, sheet, pictures: pictures.length, problems: [...new Set(problems)] };
};

/* ---------- filming ---------- */
const film = async (width, scheme) => {
  const tab = await openPage(width, scheme, { clock: true });
  const { page, run, height, phone, problems } = tab;
  await run('__clock.drawn().then(() => true)');
  let now = 0;
  const turn = async (to) => { await run(`__clock.to(${to}).then(() => true)`); now = to; };
  const act = async (a) => {
    a.done = true;
    if (a.kind === 'click') { if (!await run(`(() => { const e = document.querySelector(${JSON.stringify(a.selector)}); if (!e) return false; e.click(); return true; })()`)) problems.push(`nothing to click at ${a.selector}`); }
    if (a.kind === 'hover') {
      const spot = await run(`(() => { const r = document.querySelector(${JSON.stringify(a.selector)})?.getBoundingClientRect(); return r ? [r.left + r.width / 2, r.top + r.height / 2] : null; })()`);
      if (spot) await page('Input.dispatchMouseEvent', { type: 'mouseMoved', x: spot[0], y: spot[1] }); else problems.push(`nothing to point at: ${a.selector}`);
    }
  };
  const runTo = async (goal) => {
    for (;;) {
      const wheel = opt.acts.find((a) => a.kind === 'scroll' && a.done && now < a.at + a.lasts);
      const next = opt.acts.find((a) => !a.done && a.at < goal);
      if (wheel) {
        const t = Math.min(goal, now + 1000 / 30, wheel.at + wheel.lasts);
        const share = (t - wheel.at) / wheel.lasts;
        await run(`scrollTo({ top: ${wheel.from + (wheel.to - wheel.from) * share}, behavior: 'instant' })`);
        await turn(t);
        if (t >= goal) return;
      } else if (next) {
        await turn(Math.max(now, next.at));
        await act(next);
      } else { await turn(goal); return; }
    }
  };
  opt.acts.forEach((a) => { a.done = false; });
  const [from, to] = opt.film;
  const part = opt.only[0] ? await boxOf(tab, opt.only[0], 16) : null;
  if (opt.only[0] && !part) fail(`Nothing at ${opt.only[0]}`);
  const box = part || { x: 0, y: 0, width, height };
  const cell = Math.round(Math.min(phone && !part ? 240 : 480, box.width * 1.5));
  const pictures = [];
  step('filming');
  for (let t = from; t <= to + 1e-6; t += opt.every) {
    await runTo(t);
    const { data } = await page('Page.captureScreenshot', { format: 'jpeg', quality: 86, ...(part ? { captureBeyondViewport: true, clip: { ...box, scale: Math.min(2, cell * 1.5 / box.width) } } : {}) });
    pictures.push([`${Math.round(t)} ms`, data]);
  }
  await tab.close();
  return { width, scheme, sheet: await sheetOf(`film-${width}${scheme === 'dark' ? '-dark' : ''}.png`, pictures, box, cell), pictures: pictures.length, every: opt.every, problems: [...new Set(problems)] };
};

const jobs = [...opt.widths.map((w) => [w, 'light']), ...(opt.dark ? opt.widths.map((w) => [w, 'dark']) : [])];
const reports = [];
try { for (const [w, s] of jobs) reports.push(await (opt.places ? visit : opt.film ? film : lookAt)(w, s)); } catch (e) { fail(e.message); }
clearTimeout(watchdog);
writeFileSync(join(out, 'report.json'), JSON.stringify(reports, null, 2));

/* ---------- what the agent reads ---------- */
if (opt.json) console.log(JSON.stringify(reports, null, 2));
else if (opt.places) {
  for (const r of reports) {
    console.log(`\n== ${r.width}px ${r.scheme}: ${r.pictures} places and cases\n   look at  ${r.sheet}`);
    r.problems.forEach((p) => console.log(`   PROBLEM  ${p}`));
  }
  console.log('\nAsk of the sheet: is every small window as well made as the first screen, does each say what happens and how to leave it?');
  process.exitCode = reports.some((r) => r.problems.length) ? 1 : 0;
} else if (opt.film) {
  for (const r of reports) {
    console.log(`\n== ${r.width}px ${r.scheme}: ${r.pictures} pictures, one every ${Math.round(r.every)} ms`);
    console.log(`   look at  ${r.sheet}`);
    r.problems.forEach((p) => console.log(`   PROBLEM  ${p}`));
  }
  console.log('\nAsk of the sheet: is there one leading movement, is the page readable early, does it come to rest, does anything jump or lie on something else?');
} else {
  for (const r of reports) {
    const f = r.facts;
    console.log(`\n== ${r.width}px ${r.scheme}: ${f.pageHeight}, ${f.words} words, background ${f.pageBackground}`);
    r.shots.forEach((s) => console.log(`   look at  ${s}`));
    if (r.cutShort) console.log('   the page is longer than these screenshots: raise --max-shots to see the rest');
    r.problems.forEach((p) => console.log(`   PROBLEM  ${p}`));
    console.log(`   fonts    ${f.fontFamilies.join(', ')} | sizes ${f.fontSizes.join(' ')} | weights ${f.fontWeights.join(' ')}`);
    console.log(`   corners  ${f.cornerRadii.join(', ') || 'square'}`);
    const first = f.firstScreen;
    const c = f.colourOnFirstScreen;
    console.log(`   first    heading ${first.heading ? 'visible' : 'NOT visible'}, largest text ${first.largestText}px is ${first.timesRunningText}x the running text, largest picture ${first.largestPicture}% of the screen, strong buttons: ${f.strongButtonsOnFirstScreen.join(' / ') || 'none'}`);
    console.log(`   finish   largest text: ${f.finish.largest} | vivid colour ${c.vivid}% of the first screen${c.hues.length ? ` (${c.hues.join(', ')})` : ''} | ${f.finish.surfaces}`);
    if (c.vivid > 14) console.log(`   ask      strong colour covers ${c.vivid}% of the first screen. One field chosen for this page, or an accent that spread? In a tool it stays under 10%`);
    if (f.textOverPictures) console.log(`   note     ${f.textOverPictures}`);
    r.findings.forEach((x) => { console.log(`   ${x.rule.padEnd(3)} ${x.what} (${x.count})`); x.examples.slice(0, 3).forEach((e) => e && console.log(`         ${e}`)); });
    if (!r.findings.length) console.log('   nothing for a ruler to report');
  }
  console.log(`\nFull report: ${join(out, 'report.json')}`);
  console.log('Findings are places to look, not verdicts. Open the screenshots: a ruler cannot see whether the page is good.');
}
socket.close();
process.exit();
