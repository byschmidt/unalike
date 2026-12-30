import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lintProject, lintText } from '../plugin/skills/unalike/scripts/lint.mjs';

const ids = (text, ext = '.tsx') => [...new Set(lintText(text, ext).map((h) => h.rule))].sort();

test('finds what it promises to find', () => {
  assert.deepEqual(ids('<div onClick={open}>Open</div>'), ['X3']);
  assert.deepEqual(ids('<img src="a.jpg" />'), ['X3']);
  assert.deepEqual(ids('<button>Submit</button>'), ['F3']);
  assert.deepEqual(ids('<a href="#">Prices</a>'), ['F5']);
  assert.deepEqual(ids('<h1 className="bg-gradient-to-r bg-clip-text">Hi</h1>'), ['C5']);
  assert.deepEqual(ids('.card { border-left: 4px solid teal; }', '.css'), ['C8']);
  assert.deepEqual(ids('a { outline: none; }', '.css'), ['X5']);
  assert.deepEqual(ids('<p>Seamless payroll</p>'), ['W3']);
  assert.deepEqual(ids('<p>10,000+ happy customers</p>'), ['W5']);
  assert.deepEqual(ids('import { Sparkles } from "lucide-react";'), ['I3']);
  assert.deepEqual(ids('Text("Hi").font(.system(size: 14))', '.swift'), ['T5']);
});

test('stays quiet where nothing is wrong', () => {
  assert.deepEqual(ids('<button onClick={send}>Send invoice</button>'), []);
  assert.deepEqual(ids('<img src="a.jpg" alt="Workshop in Leeds" />'), []);
  assert.deepEqual(ids('a:focus-visible { outline: 2px solid; } a { outline: none; }', '.css'), []);
  assert.deepEqual(ids('const seamlessLoop = true;', '.ts'), []);
  assert.deepEqual(ids('.row { border-left: 1px solid #ddd; }', '.css'), []);
});

test('a written reason silences exactly the rule it names', () => {
  const css = '/* design-ok: C5 brand gradient, hero only */\n.hero { background-clip: text; }\n.other { background-clip: text; }';
  assert.deepEqual(lintText(css, '.css').map((h) => h.line), [3]);
});

test('project rules look at everything together', () => {
  const moving = [{ name: 'a.css', ext: '.css', text: '@keyframes in { to { opacity: 1; } }' }];
  assert.ok(lintProject(moving).some((h) => h.rule === 'M3'));
  assert.ok(!lintProject([...moving, { name: 'b.css', ext: '.css', text: '@media (prefers-reduced-motion: reduce) { * { animation: none } }' }]).some((h) => h.rule === 'M3'));
});
