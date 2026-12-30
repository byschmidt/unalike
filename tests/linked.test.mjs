/* Many installers link the folder of a skill. A script that does not notice says nothing and does nothing. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const folder = fileURLToPath(new URL('../plugin/skills/unalike/scripts', import.meta.url));
const link = join(mkdtempSync(join(tmpdir(), 'linked-')), 'scripts');
symlinkSync(folder, link);

test('every script answers when its folder is a link', { skip: process.platform === 'win32' }, () => {
  for (const name of readdirSync(folder).filter((n) => n.endsWith('.mjs') && n !== 'browser.mjs')) {
    const { stdout, stderr } = spawnSync(process.execPath, [join(link, name), '--help'], { encoding: 'utf8', timeout: 15000 });
    assert.ok((stdout + stderr).trim().length > 40, `${name} says nothing`);
  }
});

test('pack.mjs does not take an option for a file name', () => {
  const { status, stderr } = spawnSync(process.execPath, [join(folder, 'pack.mjs'), 'page.html', '--out', 'x.html'], { encoding: 'utf8' });
  assert.equal(status, 2);
  assert.match(stderr, /Unknown option: --out/);
});
