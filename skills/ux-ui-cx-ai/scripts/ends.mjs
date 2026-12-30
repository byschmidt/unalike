#!/usr/bin/env node
/* ends.mjs: finds the loose ends of a flow before anything is drawn.
 *
 *   node ends.mjs flow.json
 *   node ends.mjs --example > flow.json
 *
 * The file names the people, the places (screens, messages, papers) and every thing that
 * changes: its states, who has to know each state and where they see it, and who moves it on.
 * Reported are: states nobody can reach or leave, people who must act on something they never
 * see, changes nobody can make, people and places with nothing to do, ways without a way back.
 */
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const EXAMPLE = {
  people: ['swimmer', 'attendant'],
  places: ['lane plan', 'desk screen', 'message'],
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

export const ends = ({ people = [], places = [], things = [] }) => {
  const out = [], usedPeople = new Set(), usedPlaces = new Set();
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
  for (const p of places) if (!usedPlaces.has(p)) out.push(`${p}: shows nothing and nothing is done there`);
  return out;
};

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
  const [file] = process.argv.slice(2);
  if (file === '--example') console.log(JSON.stringify(EXAMPLE, null, 1));
  else if (!file || file === '--help') { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').match(/\/\*([\s\S]*?)\*\//)[1].replace(/^ \* ?/gm, '').trim()); process.exitCode = file ? 0 : 2; } else {
    try {
      const found = ends(JSON.parse(readFileSync(file, 'utf8')));
      console.log(found.length ? found.join('\n') : 'Every state can be reached, seen and left.');
      process.exitCode = found.length ? 1 : 0;
    } catch (e) { console.error(`${file} cannot be read: ${e.message}`); process.exitCode = 2; }
  }
}
