/* The texts are the product. These checks keep them consistent. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const skill = join(root, 'plugin/skills/unalike');
const read = (p) => readFileSync(p, 'utf8');
const inside = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? inside(join(folder, e.name)) : [join(folder, e.name)]));
const references = inside(join(skill, 'references'));
const texts = [join(skill, 'SKILL.md'), ...references, ...['README.md', 'CONTRIBUTING.md', 'plugin/README.md'].map((f) => join(root, f))];
const withoutCode = (s) => s.replace(/```[\s\S]*?```/g, '');
const rules = [...read(join(skill, 'references/rules.md')).matchAll(/^\*\*([A-Z]\d+) /gm)].map((m) => m[1]);

test('rule numbers are unique and complete', () => {
  assert.equal(new Set(rules).size, rules.length);
  for (const rule of rules) {
    const block = read(join(skill, 'references/rules.md')).split(`**${rule} `)[1].split('\n\n')[0];
    for (const part of ['Check:', 'Why:', 'Fix:']) assert.ok(block.includes(part), `${rule} has no ${part}`);
    assert.match(block, /\((look|compare|use|code|ask)(, (look|compare|use|code|ask))*\)/, `${rule} does not say what is needed to answer it`);
  }
});

test('every rule number used anywhere exists', () => {
  const known = new Set(rules);
  const sources = [...texts, ...['measure.js', 'lint.mjs'].map((f) => join(skill, 'scripts', f))];
  for (const file of sources) {
    const text = file.endsWith('.md') ? withoutCode(read(file)) : [...read(file).matchAll(/(?:note\(|rule: )'([A-Z]\d+)'/g)].map((m) => m[1]).join(' ');
    for (const [, id] of text.matchAll(/\b([BJFSWLTCIDMAXH]\d{1,2})\b/g)) assert.ok(known.has(id), `${id} in ${file}`);
  }
});

test('links and anchors lead somewhere', () => {
  const slug = (h) => h.replace(/[`*]/g, '').trim().toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
  const anchorsOf = (md) => new Set([...withoutCode(md).matchAll(/^#+ (.*)$/gm)].map((m) => slug(m[1])));
  for (const file of texts) {
    const text = withoutCode(read(file));
    const anchors = anchorsOf(text);
    for (const [, link] of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(link)) continue;
      const [path, anchor] = link.split('#');
      if (path) assert.ok(existsSync(join(dirname(file), path)), `${link} in ${file}`);
      if (anchor) assert.ok((path ? anchorsOf(read(join(dirname(file), path))) : anchors).has(anchor), `${link} in ${file}`);
    }
  }
});

test('SKILL.md stays within the limits of the format', () => {
  const text = read(join(skill, 'SKILL.md'));
  const description = text.match(/description: >-\n((?: {2}.*\n)+)/)[1].replace(/\s+/g, ' ').trim();
  assert.ok(description.length <= 1024, `description has ${description.length} characters`);
  assert.ok(text.split('\n').length < 500);
  for (const file of readdirSync(join(skill, 'references'))) assert.ok(text.includes(`references/${file}`), `${file} is never mentioned, so nobody will open it`);
  const index = read(join(skill, 'references/direction.md'));
  for (const file of readdirSync(join(skill, 'references/looks'))) assert.ok(index.includes(`looks/${file}`), `${file} is missing in the table of looks`);
});

test('it follows its own rules about wording', () => {
  for (const file of texts) {
    const text = withoutCode(read(file)).split('\n').filter((l) => !/["„«“]/.test(l)).join('\n');
    assert.ok(!text.includes('·'), `separator dots in ${file}`);
    assert.ok(!/\b(seamless|effortless|supercharge|cutting-edge|next-level|unleash)\w*/i.test(text), `empty word in ${file}`);
    assert.ok(!/[\u{1F300}-\u{1FAFF}\u2728]/u.test(text), `emoji in ${file}`);
  }
});
