import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../plugin/skills/unalike/scripts/draw.mjs', import.meta.url));
const draw = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('the same seed gives the same draw, and every option can win', () => {
  const winners = new Set();
  assert.equal(draw('direction: tide | ledger | bell', '--seed', 's1').stdout, draw('direction: tide | ledger | bell', '--seed', 's1').stdout);
  for (let i = 0; i < 10; i++) {
    const { stdout, status } = draw('direction: tide | ledger | bell', '--seed', `s${i}`);
    assert.equal(status, 0);
    winners.add(['tide', 'ledger', 'bell'].find((o) => new RegExp(`direction\\W+${o}`).test(stdout)));
  }
  assert.deepEqual([...winners].sort(), ['bell', 'ledger', 'tide']);
});

test('several axes are drawn at once', () => {
  const { stdout } = draw('ground: slate | chalk', 'type: slab | grotesk', '--seed', 'x');
  assert.match(stdout, /ground/);
  assert.match(stdout, /type/);
});

test('one option is not a choice', () => {
  assert.notEqual(draw('direction: only').status, 0);
  assert.notEqual(draw().status, 0);
});
