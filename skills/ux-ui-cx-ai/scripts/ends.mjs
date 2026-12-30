#!/usr/bin/env node
/* ends.mjs: finds the loose ends of a flow before anything is drawn.
 *
 *   node ends.mjs flow.json
 *   node ends.mjs --example > flow.json
 *   node ends.mjs --list flow.json        every place and case that has to be drawn, with its address
 *
 * The file names the people, the places (screens, messages, papers) and every thing that
 * changes: its states, who has to know each state and where they see it, and who moves it on.
 * A place has a kind (screen, sheet, dialog, notice, message, paper), where it is opened from, what it
 * holds (list, form) and its cases (empty, error ...). What every product of this sort has, settings, first
 * run, no connection, a question before something is lost, is covered by a place or left out with a reason.
 * Reported are: states nobody can reach or leave, people who must act on something they never
 * see, changes nobody can make, people and places with nothing to do, ways without a way back.
 */
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const EXAMPLE = {
  people: ['swimmer', 'attendant'],
  kind: 'app',
  places: [
    { name: 'lane plan', kind: 'screen', start: true, holds: 'list', cases: ['empty', 'loading', 'error', 'offline'], covers: ['first run', 'no connection', 'something failed'] },
    { name: 'book a lane', kind: 'sheet', from: ['lane plan'], holds: 'form', cases: ['wrong', 'sending', 'done'] },
    { name: 'give the lane back', kind: 'dialog', from: ['lane plan'], covers: ['before something is lost'] },
    { name: 'settings', kind: 'screen', from: ['lane plan'], covers: ['settings', 'messages on and off', 'help'] },
    { name: 'delete my data', kind: 'dialog', from: ['settings'], covers: ['leave for good'] },
    { name: 'desk screen', kind: 'screen', start: true }, { name: 'message', kind: 'message' },
  ],
  without: { 'sign in': 'a phone number is enough', 'a permission refused': 'the app asks for none' },
  things: [{
    name: 'lane booking', starts: 'free',
    states: {
      free: { seen: { swimmer: 'lane plan', attendant: 'desk screen' }, next: [{ to: 'booked', by: 'swimmer', at: 'lane plan' }] },
      booked: { seen: { swimmer: 'message', attendant: 'desk screen' }, next: [{ to: 'free', by: 'swimmer', at: 'lane plan' }, { to: 'closed', by: 'attendant', at: 'desk screen' }, { to: 'swum', by: 'attendant', at: 'desk screen' }] },
      closed: { seen: { swimmer: 'message', attendant: 'desk screen' }, next: [{ to: 'free', by: 'attendant', at: 'desk screen' }] },
      swum: { seen: { attendant: 'desk screen' }, end: true },
    },
  }],
};

// What people meet in every product of the sort, and what is forgotten first
export const USUAL = {
  app: ['first run', 'sign in', 'settings', 'messages on and off', 'help', 'a permission refused', 'no connection', 'something failed', 'before something is lost', 'leave for good'],
  tool: ['first run', 'sign in', 'settings', 'help', 'no connection', 'something failed', 'before something is lost', 'somebody else changed it'],
  page: ['small screen menu', 'something failed', 'request sent', 'who is behind it', 'legal'],
};
const HOLDS = { list: ['empty', 'loading', 'error'], form: ['wrong', 'sending', 'done'] };
const KINDS = ['screen', 'sheet', 'dialog', 'notice', 'message', 'paper'];
export const address = (...words) => words.join(' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
export const drawn = ({ places = [] }) => places.filter((p) => p.name && !['message', 'paper'].includes(p.kind)).flatMap((p) => [p.name, ...(p.cases || []).map((c) => `${p.name} ${c}`)]);
export const map = ({ kind = 'app', places = [], without = {} }) => {
  const out = [], known = places.filter((p) => p.name), names = known.map((p) => p.name), covered = new Set(known.flatMap((p) => p.covers || []));
  if (!known.length) return ['places are only names: give each a kind, where it is opened from and its cases, small windows included'];
  if (!USUAL[kind]) return [`kind is one of ${Object.keys(USUAL).join(', ')}`];
  for (const p of known) {
    if (!KINDS.includes(p.kind)) out.push(`${p.name}: kind is one of ${KINDS.join(', ')}`);
    if (!p.start && !['message', 'paper'].includes(p.kind) && !p.from?.length) out.push(`${p.name}: nothing opens it; name the places in "from", or write "start": true`);
    for (const f of p.from || []) if (!names.includes(f)) out.push(`${p.name}: is opened from "${f}", which is not among the places`);
    for (const c of HOLDS[p.holds] || []) if (!(p.cases || []).some((x) => x.includes(c)) && !without[`${p.name} ${c}`]) out.push(`${p.name}: holds a ${p.holds} and has no case "${c}"`);
  }
  for (const u of USUAL[kind]) if (!covered.has(u) && !without[u]) out.push(`no place covers "${u}"; draw it, or say in "without" why this product needs none`);
  return out;
};

export const ends = ({ people = [], places: all = [], things = [] }) => {
  const places = all.map((p) => p.name || p), out = [], usedPeople = new Set(), usedPlaces = new Set();
  if (!people.length || !places.length || !things.length) return ['people, places and things are all needed'];
  for (const t of things) {
    const states = t.states || {}, names = Object.keys(states), say = (s) => out.push(`${t.name}: ${s}`);
    if (!states[t.starts]) say(`starts as "${t.starts}", which is not among its states`);
    const reached = new Set([t.starts]), queue = [t.starts];
    while (queue.length) for (const n of states[queue.pop()]?.next || []) if (states[n.to] && !reached.has(n.to)) { reached.add(n.to); queue.push(n.to); }
    const back = (from, to) => { const seen = new Set([from]), way = [from]; while (way.length) for (const n of states[way.pop()]?.next || []) { if (n.to === to) return true; if (!seen.has(n.to)) { seen.add(n.to); way.push(n.to); } } return false; };
    for (const name of names) {
      const s = states[name], seen = s.seen || {}, next = s.next || [];
      if (!reached.has(name)) say(`nobody can bring it to "${name}"`);
      if (!next.length && !s.end) say(`"${name}" has no way out; if that is the end, write "end": true`);
      if (!Object.keys(seen).length) say(`nobody sees that it is "${name}"`);
      for (const [who, where] of Object.entries(seen)) {
        usedPeople.add(who); usedPlaces.add(where);
        if (!people.includes(who)) say(`"${name}" is seen by "${who}", who is not among the people`);
        if (!places.includes(where)) say(`"${name}" is seen at "${where}", which is not among the places`);
      }
      for (const n of next) {
        usedPeople.add(n.by); usedPlaces.add(n.at);
        if (!states[n.to]) say(`"${name}" leads to "${n.to}", which does not exist`);
        if (n.by !== 'time' && !people.includes(n.by)) say(`"${name}" to "${n.to}": "${n.by || 'nobody'}" is not among the people`);
        if (n.by !== 'time' && !places.includes(n.at)) say(`"${name}" to "${n.to}": there is no place where ${n.by || 'somebody'} can do it`);
        if (n.by !== 'time' && people.includes(n.by) && !seen[n.by]) say(`${n.by} should move it from "${name}" to "${n.to}" but never sees that it is "${name}"`);
        if (states[n.to] && !states[n.to].end && !n.final && !back(n.to, name)) say(`"${name}" to "${n.to}" cannot be taken back; if that is meant, write "final": true`);
      }
    }
  }
  for (const p of people) if (!usedPeople.has(p)) out.push(`${p}: sees nothing and does nothing here`);
  for (const p of all) if (!p.name && !usedPlaces.has(p)) out.push(`${p}: shows nothing and nothing is done there`);
  return out;
};

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
  const list = process.argv[2] === '--list', file = process.argv[list ? 3 : 2];
  if (file === '--example') console.log(JSON.stringify(EXAMPLE, null, 1));
  else if (!file || file === '--help') { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = file ? 0 : 2; } else {
    try {
      const flow = JSON.parse(readFileSync(file, 'utf8')), found = list ? [] : [...ends(flow), ...map(flow)];
      if (list) { console.log(drawn(flow).map((d) => `#${address(d)}`).join('\n')); process.exit(0); }
      console.log(found.length ? found.join('\n') : `Every state can be reached, seen and left. ${drawn(flow).length} places and cases to draw: --list names them.`);
      process.exitCode = found.length ? 1 : 0;
    } catch (e) { console.error(`${file} cannot be read: ${e.message}`); process.exitCode = 2; }
  }
}
