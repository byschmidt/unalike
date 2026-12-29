#!/usr/bin/env node
/* lint.mjs: reads source files and points at places worth a second look.
 *
 *   node lint.mjs src            a folder, or any number of files
 *   node lint.mjs src --json
 *
 * It knows HTML, CSS, JSX, TSX, Vue, Svelte, Astro, SwiftUI, Compose and Flutter files.
 * A hit is a question, not a verdict: the rule IDs lead to references/rules.md, where
 * the exceptions are. When the choice is deliberate, say so next to it and the line is
 * skipped:  design-ok: C5 brand gradient, agreed for the hero only
 *
 * Exit code is 0 unless --strict is given and something marked "fix" was found.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const WEB = ['.html', '.htm', '.css', '.scss', '.less', '.jsx', '.tsx', '.js', '.ts', '.mjs', '.vue', '.svelte', '.astro', '.mdx'];
const MARKUP = ['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro', '.mdx'];
const STYLE = ['.css', '.scss', '.less', ...MARKUP];
const APPS = ['.swift', '.kt', '.dart'];
const ALL = [...WEB, ...APPS];
const SKIP = /(^|[/\\])(node_modules|\.git|dist|build|out|\.next|\.nuxt|\.svelte-kit|coverage|vendor|Pods|DerivedData|\.venv|__snapshots__)([/\\]|$)|\.min\.|\.d\.ts$|\.(test|spec|stories)\./;

/* weight "fix": wrong almost everywhere. weight "ask": right only when somebody chose it. */
const LINE_RULES = [
  { rule: 'X1', weight: 'fix', on: WEB, re: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?["',\s]/i, say: 'zoom is blocked' },
  { rule: 'X3', weight: 'fix', on: MARKUP, re: /<(div|span|li|td|p|img)\b(?![^>]*\brole=)[^>]*\b(onClick|onclick|@click|on:click)\b/, say: 'click handler on something that is not a button or link' },
  { rule: 'X3', weight: 'fix', on: MARKUP, re: /<img\b(?![^>]*\balt\s*=)(?![^>]*\{\.\.\.)[^>]*>/i, say: 'image without alt' },
  { rule: 'X5', weight: 'fix', on: MARKUP, re: /tabindex\s*=\s*["'{]?[1-9]/i, say: 'positive tabindex breaks the keyboard order' },
  { rule: 'F5', weight: 'ask', on: MARKUP, re: /href\s*=\s*["']#["']|href\s*=\s*["']javascript:|on(Click|click)=\{\(\)\s*=>\s*(\{\s*\}|null|undefined|console\.log)/, say: 'control that leads nowhere' },
  { rule: 'F7', weight: 'ask', on: WEB, re: /\b(window\.)?(confirm|alert|prompt)\(\s*['"`]/, say: 'native dialog: could the action be undone instead?' },
  { rule: 'F3', weight: 'ask', on: [...MARKUP, ...APPS], re: />\s*(Submit|OK|Okay|Confirm|Click here|Learn more|Read more|Get started|Отправить|ОК|Подтвердить|Подробнее|Начать)\s*[→»]?\s*<|(Button|Text)\(\s*"(Submit|OK|Confirm|Learn more|Get started|Отправить|ОК|Подробнее)"/, say: 'label does not say what will happen' },
  { rule: 'C5', weight: 'ask', on: STYLE, re: /background-clip:\s*text|\bbg-clip-text\b/, say: 'gradient or image inside text' },
  { rule: 'C5', weight: 'ask', on: STYLE, re: /gradient\([^;]*#(6366f1|4f46e5|8b5cf6|7c3aed|a855f7|667eea|764ba2|ec4899)\b|\bfrom-(indigo|violet|purple|blue)-\d{3}\b/i, say: 'the violet to blue gradient of every generated page' },
  { rule: 'C4', weight: 'ask', on: STYLE, re: /#(6366f1|4f46e5|8b5cf6|7c3aed|a855f7|9333ea|667eea|764ba2)\b|\b(bg|text|from|to|via|border)-(indigo|violet|purple)-\d{3}\b/i, say: 'the violet every generator starts with' },
  { rule: 'C8', weight: 'ask', on: STYLE, re: /border-left:\s*[2-9]px\s+solid|\bborder-l-(2|4|8)\b/, say: 'stripe down one side' },
  { rule: 'C9', weight: 'ask', on: STYLE, re: /(?<!repeating-)linear-gradient\([^)]*\b1px,\s*transparent\s+1px\s*\)|\bbg-grid\b|\bbg-dot/, say: 'grid or dots behind content' },
  { rule: 'X5', weight: 'fix', on: STYLE, re: /outline:\s*(none|0)\b|\boutline-none\b/, say: 'focus outline removed: is there a visible replacement?', unless: /focus-visible/ },
  { rule: 'M1', weight: 'ask', on: STYLE, re: /transition:\s*all\b|\btransition-all\b/, say: 'everything animates: name the property that should' },
  { rule: 'M2', weight: 'ask', on: WEB, re: /\bwhileInView\b|\bdata-aos\b|ScrollReveal|\bfade-in-up\b/, say: 'content appears only on scroll' },
  { rule: 'S8', weight: 'ask', on: STYLE, re: /(^|[^-\w])height:\s*100vh|\bh-screen\b/, say: '100vh is taller than a phone shows: use dvh or svh' },
  { rule: 'W3', weight: 'ask', on: ALL, text: true, re: /\b(seamless(ly)?|effortless(ly)?|supercharge|elevate your|empower(s|ing)?|revolutioni[sz]e|cutting[- ]edge|game[- ]chang(er|ing)|next[- ]level|world[- ]class|unleash|unlock (the|your)|reimagined)\b|бесшовн|без усилий|раскро(й|йте) (свой )?потенциал|на новый уровень|инновационн/i, say: 'word that would fit any product' },
  { rule: 'W5', weight: 'ask', on: ALL, text: true, re: /lorem ipsum|\bJohn Doe\b|\bJane Doe\b|\bAcme\b/i, say: 'placeholder left in' },
  { rule: 'W5', weight: 'ask', on: ALL, text: true, re: /\b\d{1,3}([,.]\d{3})*[kKmM]?\+\s*(happy|customers|users|teams|companies|клиент|пользовател|компани)|\b99\.9+\s?%|\b\d+x (faster|more|better)\b/i, say: 'claim that needs a source' },
  { rule: 'W7', weight: 'ask', on: [...MARKUP, ...APPS], text: true, re: /[\w})]\s+[•·]\s+[\w{(]/, say: 'facts joined with a separator' },
  { rule: 'W9', weight: 'ask', on: MARKUP, re: /\buppercase\b[^"'`]*\btracking-(wide|wider|widest|\[)|\btracking-(wide|wider|widest|\[)[^"'`]*\buppercase\b/, say: 'spaced small capitals: is this a label above a heading?' },
  { rule: 'I3', weight: 'ask', on: ALL, re: /\b(Sparkles?|WandSparkles|AutoAwesome|MagicWand)(Icon)?\b|✨|systemName:\s*"(sparkles?|wand\.and\.stars)"|Icons\.(auto_awesome|Default\.AutoAwesome)/, say: 'sparkle used as a sign for AI' },
  { rule: 'I3', weight: 'ask', on: [...MARKUP, ...APPS], text: true, re: /[\u{1F300}-\u{1FAFF}\u{2B50}\u{26A1}\u{2705}\u{274C}]/u, say: 'emoji in the interface' },
  { rule: 'I4', weight: 'ask', on: MARKUP, re: /[\p{L}}]\s*(→|&rarr;|➜)\s*<\/(a|button|Button|Link)>/u, say: 'arrow on a button' },
  { rule: 'I5', weight: 'ask', on: MARKUP, re: />\s*0[1-9]\.?\s*<|(number|step|index):\s*["']0[1-9]["']/, say: 'numbered like a sequence: is it one?' },
  { rule: 'T5', weight: 'ask', on: ['.swift'], re: /\.font\(\.system\(size:|\.custom\([^)]*size:(?![^)]*relativeTo)/, say: 'fixed size ignores the text size people set on the phone' },
];

const FILE_RULES = [
  { rule: 'M3', weight: 'fix', say: 'moves, but nowhere respects reduced motion', test: (all) => /@keyframes|\banimate-(?!none)|framer-motion|from ['"]motion|gsap|withAnimation|\.animate\(/.test(all) && !/prefers-reduced-motion|useReducedMotion|motion-reduce|motion-safe|accessibilityReduceMotion|reducedMotion/i.test(all) },
  { rule: 'T1', weight: 'ask', say: (n) => `${n} font sizes in the code: is there a scale?`, count: (all) => new Set([...all.matchAll(/font-size:\s*([\d.]+(?:px|rem|em))|\btext-(xs|sm|base|lg|xl|[2-9]xl|\[[\d.]+(?:px|rem)\])(?=[\s"'`])/g)].map((m) => m[1] || m[2])).size, over: 9 },
  { rule: 'L6', weight: 'ask', say: (n) => `${n} corner radii in the code: is there a system?`, count: (all) => new Set([...all.matchAll(/border-radius:\s*([\d.]+(?:px|rem))|\brounded-(sm|md|lg|xl|2xl|3xl|4xl|\[[\d.]+(?:px|rem)\])/g)].map((m) => m[1] || m[2])).size, over: 6 },
  { rule: 'C1', weight: 'ask', say: (n) => `${n} raw colour values: are they named by role anywhere?`, count: (all) => new Set([...all.matchAll(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?=[;,\s"')])/gi)].map((m) => m[0].toLowerCase())).size, over: 24 },
];

/* Prose rules look only at what people read, not at identifiers and class names */
const readable = (line, ext) => {
  if (APPS.includes(ext) || ['.js', '.ts', '.mjs'].includes(ext)) return (line.match(/(["'`])(?:\\.|(?!\1).)*\1/g) || []).join(' ');
  return line.replace(/\b(class|className|style|href|src|id|d|key|data-[\w-]+)\s*=\s*("[^"]*"|'[^']*'|\{[^}]*\})/g, ' ').replace(/^\s*(import|export)\b.*from.*$/, '').replace(/^\s*(\/\/|\/?\*|<!--).*$/, '');
};

export const lintText = (text, ext, file = 'input') => {
  const hits = [];
  const lines = text.split(/\r?\n/);
  const allowed = (i, rule) => [lines[i], lines[i - 1]].some((l) => l && new RegExp(`design-ok:?[^\\n]*\\b${rule}\\b`).test(l));
  lines.forEach((line, i) => {
    if (line.length > 4000) return;
    for (const r of LINE_RULES) {
      if (!r.on.includes(ext)) continue;
      const m = (r.text ? readable(line, ext) : line).match(r.re);
      if (!m || allowed(i, r.rule) || (r.unless && r.unless.test(text))) continue;
      hits.push({ rule: r.rule, weight: r.weight, say: r.say, file, line: i + 1, found: m[0].trim().slice(0, 60) });
    }
  });
  return hits;
};

export const lintProject = (files) => {
  const all = files.map((f) => f.text).join('\n');
  const hits = files.flatMap((f) => lintText(f.text, f.ext, f.name));
  for (const r of FILE_RULES) {
    if (r.test ? r.test(all) : r.count(all) > r.over) hits.push({ rule: r.rule, weight: r.weight, say: r.count ? r.say(r.count(all)) : r.say, file: 'whole project', line: 0, found: '' });
  }
  return hits;
};

const collect = (path) => {
  if (SKIP.test(path)) return [];
  const s = statSync(path);
  if (s.isDirectory()) return readdirSync(path).flatMap((n) => collect(join(path, n)));
  return ALL.includes(extname(path)) && s.size < 1_000_000 ? [path] : [];
};

const main = (argv) => {
  const paths = argv.filter((a) => !a.startsWith('--'));
  if (!paths.length) { console.log('Usage: node lint.mjs <folder or files> [--json] [--strict]'); return 2; }
  const files = paths.flatMap(collect).map((p) => ({ name: relative(process.cwd(), p) || p, ext: extname(p), text: readFileSync(p, 'utf8') }));
  const hits = lintProject(files);
  if (argv.includes('--json')) console.log(JSON.stringify(hits, null, 2));
  else {
    const groups = new Map();
    hits.forEach((h) => { const k = `${h.rule}|${h.say}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(h); });
    [...groups.values()].sort((a, b) => a[0].weight.localeCompare(b[0].weight) * -1 || b.length - a.length).forEach((g) => {
      console.log(`${g[0].weight === 'fix' ? 'FIX' : 'ask'}  ${g[0].rule.padEnd(3)} ${g[0].say} (${g.length})`);
      g.slice(0, 4).forEach((h) => console.log(`       ${h.file}${h.line ? `:${h.line}` : ''}${h.found ? `   ${h.found}` : ''}`));
      if (g.length > 4) console.log(`       and ${g.length - 4} more`);
    });
    console.log(`\n${files.length} files read, ${hits.length} places to look at. Deliberate? Write "design-ok: ID reason" on the line above.`);
  }
  return argv.includes('--strict') && hits.some((h) => h.weight === 'fix') ? 1 : 0;
};
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { process.exitCode = main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 2; }
}
