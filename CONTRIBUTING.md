# Contributing

Thank you for looking. The skill gets better mainly through three things: a screen it judged wrongly, a rule that turned out to be false, and a subject it handled in a boring way.

## Reporting a bad result

Open an issue with the request you typed, the result (a screenshot is enough), what you expected, and the model and tool you used. "It came out looking like every other page" is a valid bug.

## Changing a rule

Rules live in one place: `plugin/skills/unalike/references/rules.md`. The other files point to them by ID.

- One rule, one question, and **yes always means fine**.
- Four lines: Check, Why, Fix, and Unless if there is an honest exception.
- IDs do not change and are not reused, because scripts and written reviews refer to them. A new rule takes the next free number in its group.
- A number needs a source in `references/sources.md`, or the words "rule of thumb".
- Taste is not a rule. If two good designers would answer differently, it belongs in `direction.md` or in the recipe of a look.
- If the fact can be measured, consider adding it to `scripts/measure.js` or `scripts/lint.mjs`, with a planted fault in `tests/fixtures/faulty.html` and a case where it must stay quiet.

## Changing examples

Examples become habits. A model that reads "a tide curve you book on" will start drawing tide curves. So:

- keep examples short and from very different trades
- never use an example that matches one of the cases in `plugin/evals/`

## Changing looks and parts

A look is a set of values that hold together, and a part is a small piece of tested code. What a page shows still has to come from its subject, so no finished pages.

- A new look needs a reason that the other eight do not cover, all roles from the top of `looks.css`, contrast that passes at every hue (`tests/looks.test.mjs`), and a recipe in `references/looks/` with values, five first screens, movement, the phone and the ways it falls apart.
- A new part must be useful in at least three trades, take colour, corner and type from the tokens, work with the keyboard and with reduced motion, and carry its markup in the comment above it. Show it in two looks, a light one and a dark one.
- Judge by the picture. Attach the output of `look.mjs`.
- Take values from your own work or from measuring, never a palette, layout or picture from somebody else's design.

## Style of the text

Short sentences, ordinary words, an instruction a careful beginner could follow. Say why whenever it is not obvious. No exclamation marks, no capitals for emphasis. The skill is read by a model on every use, so each line has to earn its place: `SKILL.md` stays under 500 lines, details go into `references/`.

## Tests

```bash
npm test
```

Nothing to install. You need Node 22 or newer; the browser test skips itself if there is no Chrome. The cases in `plugin/evals/` run with `claude plugin eval plugin` and cost real tokens.

## Releasing

1. Raise the version in `package.json`, `plugin/.claude-plugin/plugin.json`, `plugin/.codex-plugin/plugin.json` and `CITATION.cff`, there with the new `date-released`, and write the entry in `CHANGELOG.md`. `npm test` fails if one of the four is forgotten.
2. After the merge, tag that commit: `git tag -a v1.2.3 -m "Version 1.2.3"`, then `git push origin v1.2.3`.
