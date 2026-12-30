import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../plugin/skills/unalike/scripts/start.mjs', import.meta.url));
const room = mkdtempSync(join(tmpdir(), 'start-test-'));
const start = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('writes a page with one look, the chosen parts and nothing else', () => {
  const file = join(room, 'a.html');
  const { status, stdout } = start(file, '--look', 'instrument', '--hue', '200', '--parts', 'statement,roll', '--corners', 'sharp', '--title', 'Harbour');
  assert.equal(status, 0, stdout);
  const page = readFileSync(file, 'utf8');
  assert.match(page, /--h: 200;/);
  assert.match(page, /--r-tile: 0px;/);
  assert.match(page, /<title>Harbour<\/title>/);
  assert.match(page, /\.statement \{/);
  assert.match(page, /const roll = /);
  assert.doesNotMatch(page, /\.gauge \{|const count = |data-look="scope"/);
  assert.match(stdout, /<h1 class="statement/);
});

test('every look and every part can be started', () => {
  const list = start('--list').stdout;
  const looks = [...list.split('PARTS')[0].matchAll(/^ {2}(\w+) /gm)].map((m) => m[1]);
  const parts = [...list.split('PARTS')[1].split('TYPEFACES')[0].matchAll(/^ {2}(\w+) /gm)].map((m) => m[1]);
  assert.equal(looks.length, 8);
  assert.ok(parts.length >= 25);
  for (const look of looks) {
    const file = join(room, `${look}.html`);
    assert.equal(start(file, '--look', look, '--parts', parts.join(',')).status, 0);
    const css = readFileSync(file, 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\/|url\("[^"]*"\)/g, '');
    assert.equal((css.match(/\{/g) || []).length, (css.match(/\}/g) || []).length, `${look}: brackets`);
  }
});

test('says what is wrong instead of guessing', () => {
  assert.notEqual(start().status, 0);
  assert.match(start(join(room, 'x.html'), '--look', 'nothing').stderr, /There are: instrument/);
  assert.match(start(join(room, 'x.html'), '--look', 'hue', '--parts', 'sparkle').stderr, /No part "sparkle"/);
  const file = join(room, 'twice.html');
  start(file, '--look', 'hue');
  assert.match(start(file, '--look', 'hue').stderr, /exists/);
  assert.match(start(join(room, 'ru.html'), '--look', 'paper', '--lang', 'ru').stdout, /no Cyrillic/);
});
