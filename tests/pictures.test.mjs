import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { covers } from '../plugin/skills/unalike/scripts/pack.mjs';
import { freeLicence, SOURCES } from '../plugin/skills/unalike/scripts/photo.mjs';

const tool = (name) => fileURLToPath(new URL(`../plugin/skills/unalike/scripts/${name}`, import.meta.url));

test('only pictures without copyright get through', () => {
  for (const name of ['CC0', 'cc0', 'pdm', 'Public domain', 'PD-old']) assert.ok(freeLicence(name), name);
  for (const name of ['CC BY-SA 4.0', 'CC BY 2.0', 'by-nc', 'All rights reserved', '', undefined]) assert.ok(!freeLicence(name), String(name));
  const page = (value, index) => ({ index, title: `File:Cup ${index} (Unsplash).jpg`, imageinfo: [{ width: 4000, height: 3000, url: 'u', thumburl: 'https://x/500px-cup.jpg', descriptionurl: `p${index}`, extmetadata: { LicenseShortName: { value }, Artist: { value: '<a>Ann</a>' } } }] });
  const read = SOURCES.commons.read({ query: { pages: { 1: page('CC BY-SA 4.0', 1), 2: page('CC0', 2) } } });
  assert.deepEqual(read.map((p) => [p.title, p.author, p.licence, p.full]), [['Cup 2', 'Ann', 'CC0', 'https://x/1920px-cup.jpg']]);
});

test('a font file is taken only for alphabets the page uses', () => {
  assert.ok(covers('U+0000-00FF, U+0131', 'Hello'));
  assert.ok(!covers('U+0301, U+0400-045F', 'Hello'));
  assert.ok(covers('U+0301, U+0400-045F', '\u0416'));
  assert.ok(covers('U+04??', '\u0416'));
});

test('packs local pictures, styles and scripts into one file', () => {
  const room = mkdtempSync(join(tmpdir(), 'pack-test-'));
  writeFileSync(join(room, 'dot.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/iZk9HQAAAABJRU5ErkJggg==', 'base64'));
  writeFileSync(join(room, 'a.css'), 'body{background:url(dot.png)}');
  writeFileSync(join(room, 'a.js'), 'document.title = "</script>"');
  writeFileSync(join(room, 'page.html'), '<!doctype html><link rel="stylesheet" href="a.css"><img src="dot.png" alt=""><a href="#top">up</a><script src="a.js"></script>');
  const { status, stdout, stderr } = spawnSync(process.execPath, [tool('pack.mjs'), join(room, 'page.html')], { encoding: 'utf8' });
  assert.equal(status, 0, stderr);
  assert.match(stdout, /1 pictures inside/);
  const packed = readFileSync(join(room, 'page.packed.html'), 'utf8');
  assert.doesNotMatch(packed, /dot\.png|a\.css|a\.js/);
  assert.equal((packed.match(/data:image\/png;base64/g) || []).length, 2);
  assert.match(packed, /<\\\/script>/);
  assert.match(packed, /href="#top"/);
});
