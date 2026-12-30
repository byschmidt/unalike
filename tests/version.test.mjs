/* A release raises the version in four places. If one is forgotten, this says which. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('package, plugin, citation and changelog name the same version', () => {
  const { version } = JSON.parse(read('package.json'));
  assert.equal(JSON.parse(read('.claude-plugin/plugin.json')).version, version, '.claude-plugin/plugin.json');
  assert.equal(read('CITATION.cff').match(/^version: "?([\d.]+)"?$/m)?.[1], version, 'CITATION.cff');
  assert.match(read('CITATION.cff'), /^cff-version: 1\.2\.0$/m, 'the format of the citation file, not our version');
  assert.equal(read('CHANGELOG.md').match(/^## ([\d.]+)/m)?.[1], version, 'CHANGELOG.md, the newest entry');
});
