/* One browser start for the whole file. Skipped when no browser is available. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const path = (p) => fileURLToPath(new URL(p, import.meta.url));
const out = mkdtempSync(join(tmpdir(), 'look-test-'));
const run = spawnSync(process.execPath, [path('../plugin/skills/unalike/scripts/look.mjs'), path('./fixtures/faulty.html'), '--widths', '1280', '--out', out, '--json', ...(process.env.CI ? ['--allow-no-sandbox'] : [])], { encoding: 'utf8', maxBuffer: 1e8 });
const noBrowser = /No Chrome|no built-in WebSocket/.test(run.stderr);

test('measures the page with planted faults', { skip: noBrowser && 'no browser here' }, () => {
  assert.equal(run.status, 0, run.stderr);
  const [report] = JSON.parse(run.stdout);
  const found = new Set(report.findings.map((f) => f.rule));
  for (const rule of ['C2', 'C5', 'C8', 'D4', 'F2', 'F3', 'I3', 'I4', 'L5', 'L6', 'M2', 'S3', 'S6', 'T2', 'T3', 'W3', 'W5', 'W7', 'W9', 'X1', 'X2', 'X3', 'X4']) assert.ok(found.has(rule), `${rule} was not reported`);
  const said = (what) => report.findings.find((f) => f.what === what);
  for (const what of ['control lies on text', 'text lies on other text', 'text is cut off', 'text runs out of the window', 'something covers the text']) assert.ok(said(what), `"${what}" was not reported`);
  assert.equal(said('control lies on text').count, 1);
  assert.equal(said('text lies on other text').count, 1);
  assert.equal(said('something covers the text').count, 1);
  assert.ok(!report.facts.strongButtonsOnFirstScreen.some((l) => /Skip/.test(l)), 'a skip link outside the page is not a button on the first screen');
  assert.ok(report.shots.length >= 2 && report.shots.every((s) => existsSync(s)));
  assert.equal(report.facts.firstScreen.heading, true);
  rmSync(out, { recursive: true, force: true });
});
