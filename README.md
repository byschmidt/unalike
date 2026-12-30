# Unalike

A UX, UI, CX and AI design skill for coding agents, made so that no two projects come out alike. Give it one line, such as "an app for renting bikes", and it designs the product **from scratch**: who it is for, the path, the words, the look, the awkward states, a page that runs. Then it opens that page, looks at it, measures it and repairs what it finds.

![Four phone screens of a charging app: the way to the stop, the free bay, eleven minutes left, the drive on](docs/pictures/charge.webp)

*"An app for people who charge their electric car on the road, make a design."* [Try it](https://byschmidt.github.io/unalike/examples/charge/), or [see all examples](https://byschmidt.github.io/unalike/).

## Install

Claude Code:

```bash
/plugin install unalike --marketplace byschmidt/unalike
```

Grok Build:

```bash
npx skills add byschmidt/unalike --agent grok -g
```

Start Grok again in your project folder and type `/unalike`, then your line. This is for Grok Build in the terminal, not for the Grok chat on the web or on the phone.

Any other agent that reads `SKILL.md` (Codex, Cursor, Copilot, Gemini and others):

```bash
npx skills add byschmidt/unalike
```

The scripts need Node 22 or newer, and Google Chrome to look at the page.

By hand: copy the folder `skills/unalike` to `~/.claude/skills/` or to the skills folder of your tool.

A new version for Claude Code: `claude plugin update unalike@byschmidt`.

Up to version 1.3.1 this skill was called `ux-ui-cx-ai`. If you copied it by hand or used `npx skills add`, install it once more under the new name and delete the old folder.

Then just ask. If you want to be sure that it is used, begin with `/unalike`, or ask "which design skill are you following?".

Used it? [Tell us what came out](https://github.com/byschmidt/unalike/issues/new?template=usage-report.yml), good or bad.

## More examples

![A cat with orange eyes at 05:02, 38 minutes until the feeder opens, beside it the evening plan and the morning after](docs/pictures/cat.webp)

*"An app for people whose cat wakes them up at five in the morning, make a design."* [Try it](https://byschmidt.github.io/unalike/examples/cat/). Two more from the same day: [running from January to March](https://byschmidt.github.io/unalike/examples/run/) and [a weekend on the Moon](https://byschmidt.github.io/unalike/examples/moon/).

![A coffee roasting screen: the batch climbs an upright scale of degrees, what is missing to the profile is red, the lit part says 2:25 to first crack](docs/pictures/roast.webp)

*"A working screen for the person who roasts coffee in a small roastery, 14 batches a day on one machine. They have to see while they work whether this batch is going right and what comes next."* [Try it](https://byschmidt.github.io/unalike/examples/roast/)

![An observatory website: the Moon in the headline tile, the chance of a clear evening, and the season as a sheet of dates and hours](docs/pictures/observatory.webp)

*"Website for a small public observatory run by volunteers. People book an evening at the telescope, and they are disappointed when it is cloudy."* [Try it](https://byschmidt.github.io/unalike/examples/observatory/)

**The small windows are designed too.** The charging app, the roastery and the observatory have 67, 51 and 68 places and cases, from the refused card to the cloudy evening, and each one opens.

![Six small windows: a refused card, a parking fee, a silent probe, a stopped batch, an evening that is full, a red pass for the dark](docs/pictures/windows.webp)

Made by agents that worked with version 1.3.0, one request and one attempt each; the cat app and the running app went back once after remarks. Names, places, prices and figures are sample data. The cat is from the WordPress Photo Directory, CC0, the Moon by NASA's Scientific Visualization Studio.

## What it covers

Four disciplines that usually live in separate tools:

- **UX**: flows, forms, navigation, every state from empty to offline
- **UI**: ideas, type, colour, layout, pictures, movement, code
- **CX**: the journey around the screen, emails, support, waiting, cancelling
- **AI**: assistants and agents that people can check, correct and stop

## What to ask for

| You want | Say something like |
|---|---|
| a new product from one line | "an app for borrowing tools from neighbours, design it" |
| a page | "one-page site for a two-person piano workshop in Ghent, no photos yet" |
| a working screen | "what a night nurse sees at the start of the shift, 24 beds" |
| a review | "check this screen before we launch, change nothing" |
| one repair | "the payment error is useless, fix just that" |
| a flow | "people give up at step three of our sign-up, look at it" |
| a journey | "a third of our pupils never book a second course" |
| an AI feature | "an agent that answers tenants' repair requests, some things alone, some with approval" |
| a direction or a design system | "we look like everyone else, show me three ways out" |
| a pitch or a specification | "turn this into a handoff for the developers" |

It answers in your language.

## What it does differently

**A mood board before a page.** For a new product the skill first builds a board in your browser: two or three rough first screens, each with another idea from your subject. You choose one, then palette, typeface, form, rhythm, movement and pictures inside it, and see each change at once. The board makes a short brief, and that is what gets built. Nobody there to choose? Say "decide for me".

**One finish, another face every time.** The look is worked out down to light, type and spacing, so that a page starts at a high level. A model that arranges by itself takes the same arrangement nearly every time, and a thousand pages get one face. So a small script deals: which of sixteen first screens, which shade, accent, typeface and corners, and where to look for the idea. Colours a trade has worn out, such as pink for hairdressers, stay in the box. The instrument in the middle is new for every trade. Seven other looks lie ready for a client who wants something quite different.

**The whole map before the first picture.** Every screen, sheet, dialog, confirmation, empty list and error is listed first. A script names what is usually forgotten, and at the end another one opens every place and lays all of them on one sheet.

**It remembers its earlier works.** Idea, look, ground, typeface and layout of the last projects are kept in `~/.unalike/works.json` on your computer, so that the next one differs. `UX_WORKS=off` keeps nothing, `cards.mjs forget` empties the list.

**The idea works, it does not dress up.** One thing in the middle carries it: the water that rises to the line you choose, the rooms that hang below their limit. Everything around it stays quiet.

**Loose ends are found by a program.** For everything that changes hands, `ends.mjs` reads the flow and names states nobody sees and people who must act on something they never learn.

**Somebody else reads it cold.** Where the tool has helpers, a fresh one gets the page without any explanation, says what it understands and walks the main path and the unlucky one. One author builds; helpers never build in pieces.

**It looks at its work.** `look.mjs` renders the page at phone and desktop width, takes screenshots and measures contrast against what is really behind the text, target sizes, line length, sideways scrolling, missing names, fonts that never arrived, frames in frames. The model has to open the pictures.

**There is an order of who wins.** Honest and accessible first, then your brief and your design system, then the job, then the idea. If you ask for violet gradients and glass, you get them, well made and without a lecture.

**The awkward cases are designed too.** Nothing found, card declined, offline, someone else changed it, the model was wrong.

**It says what it does not know.** Invented figures and customers are not allowed. Sample data, assumptions and things it could not check are named in the answer.

## What is inside

```
skills/unalike/
  SKILL.md               the order of work, precedence, final questions
  references/
    direction.md         ideas and looks           looks/        eight recipes
    craft.md             composing a screen        layouts.md    skeletons with measures
    patterns.md          known good ways to        motion.md     movement
                         solve a need              pictures.md   photographs, drawing, 3D
    flow.md              UX                        journey.md    CX
    ai.md                AI features               data.md       tables, charts, dashboards
    access.md            access, iOS, Android,     build.md      code, tokens, systems
                         languages                 typefaces.md  free families
    review.md            how to review             present.md    pitch, spec, handoff
    rules.md             100 checkable rules
    sources.md           where the numbers come from, and popular claims without evidence
  scripts/               mood, cards, ends, start, look, photo, color, draw, lint, pack:
                         Node 22, nothing to install
                         cutout: takes things out of their photographs, on a Mac
  assets/                the mood board, parts and their script, a template for decisions
evals/                   the cases it is tested with
```

The files are read one at a time, when their step comes.

`look.mjs` starts a Chrome that is already on your computer; the page you show it may load its own fonts. If no browser is found it says "Not measured" and stops with an error, so nobody mistakes that for a pass. Only two scripts use the network: `photo.mjs` sends your search words to Openverse, WordPress Photos, Wikimedia Commons or a museum, and `pack.mjs` fetches the fonts and pictures that the page names. Nothing else leaves your computer.

The scripts are useful without an agent, too:

```bash
node skills/unalike/scripts/look.mjs page.html --widths 390,1440 --dark
```

```bash
node skills/unalike/scripts/color.mjs roles "#0f766e"
```

## What it cannot do

- It does not replace five conversations with people who will use the thing. It says so in its answers.
- Next to the same model without it, it is better more often than not, and not always. See below.
- It cannot take photographs. It finds free ones and says which of them stand in for your own, or it designs without.
- It takes longer than "make me a landing page". Thinking, looking and repairing cost time and tokens.
- For a component in an established design system you may not need it. For a chart library, a logo or an illustration, take something else.

## How it was tested

Eight new subjects, each built twice from the same request by the same model, once with the skill and once without. Two judges per pair saw anonymous copies: one for the look, one who used the pages. This was a version before 1.1.0.

| | With the skill | Without |
|---|---|---|
| Look, 8 votes | 5 | 3 |
| Use, 8 votes | 6 | 2 |

Most margins were small. The judges were models and not people, and eight subjects are few.

Later versions were compared by eye, by the author. Version 1.1.0 dealt colours and typefaces from nothing: its pages no longer looked alike, and they looked worse. Version 1.2.0 dealt eight finished looks: better, but still below two screens of 1.0.1. Version 1.3.0 takes the finish of those two for every work and varies arrangement, colour and type inside it. There was no new blind trial.

## Contributing

Bad results are the most useful thing you can send. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Who uses this

If you use the skill, at work or for yourself, please say so: what for, and what came of it. The author would like to know how it is used, and results that were not good count too.

- [Fill in the short form](https://github.com/byschmidt/unalike/issues/new?template=usage-report.yml), about two minutes
- or add a line to [ADOPTERS.md](ADOPTERS.md)

## Author

Robert Gammershmidt, [@byschmidt](https://github.com/byschmidt) on GitHub.

## Licence and thanks

[MIT](LICENSE).

The rules about cleaning up a screen owe a lot to the video series "How to unslop your UI" by @gkurttech and to the open skill deslop-ui by Grant Evans (MIT). They were rethought, regrouped and rewritten here; mistakes are ours. Research and standards are listed in [sources.md](skills/unalike/references/sources.md).
