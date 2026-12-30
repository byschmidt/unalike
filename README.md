# UX UI CX AI

A design skill for coding agents. Give it one line, such as "an app for renting bikes", and it designs the product **from scratch**: who it is for, the path, the words, the look, the awkward states, a page that runs. Then it opens that page, looks at it, measures it and repairs what it finds.

![The front desk of a vet practice: a German shepherd stands large in front, "Nox must not wait", four other animals wait behind it in the blue of the page](docs/vet.webp)

*"Start screen for a vet practice: who is waiting, who is next, which animal must not wait."*

![Four phone screens of a sleep app, joined by one line of light under a bedroom door; on the third, the shadow of two feet stands in it](docs/sleep.webp)

*"An app for people on night shifts who have to sleep by day."*

![A night screen for 24 cold rooms: all hang below one line, their limit; one climbs towards it in red with 26 minutes left](docs/cold.webp)

*"A working screen for the one person on night duty who looks after 24 cold rooms. They have to see within a minute which room gets warm."*

![A beach seen from the towel, next to a form where the water rises to the line you choose: feet, waist or shoulders](docs/swim.webp)

*"Swimming lessons for adults who never learned. They are ashamed."*

![Five old radios on a black floor; the one you choose is switched on, its dial glows, and its price and guarantee stand below](docs/radio.webp)

*"Two people who repair and sell old radios, about 30 in the shop at a time. Each one works and has a year of guarantee."*

Made by agents that worked with this skill, one attempt each; we picked five of the seven subjects of the last trial. Requests are shortened; names, prices and figures are sample data. The radios were built and rendered with Blender. The photographs are CC0: the dog by [Christoph Schmid](https://commons.wikimedia.org/wiki/File:German_Shepherd_%28Unsplash%29.jpg), the beach by [Yaoqi Lai](https://commons.wikimedia.org/?curid=61774426), the small animals from the [WordPress Photo Directory](https://wordpress.org/photos/).

It covers four disciplines that usually live in separate tools:

- **UX**: flows, forms, navigation, every state from empty to offline
- **UI**: ideas, type, colour, layout, pictures, movement, code
- **CX**: the journey around the screen, emails, support, waiting, cancelling
- **AI**: assistants and agents that people can check, correct and stop

## Install

Claude Code:

```bash
/plugin install ux-ui-cx-ai --marketplace byschmidt/ux-ui-cx-ai
```

Any agent that reads `SKILL.md` (Codex, Cursor, Copilot, Gemini and others):

```bash
npx skills add byschmidt/ux-ui-cx-ai
```

By hand: copy the folder `skills/ux-ui-cx-ai` to `~/.claude/skills/` or to the skills folder of your tool.

A new version for Claude Code: `claude plugin update ux-ui-cx-ai@byschmidt`.

Then just ask. If you want to be sure that it is used, begin with `/ux-ui-cx-ai`, or ask "which design skill are you following?".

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

**Finished looks, dealt by chance.** Eight looks are worked out down to light, type and spacing, each with five first screens. A model that chooses for itself takes the same one nearly every time, and a thousand pages get one face. So a small script deals: where to look for the idea, whose eyes to use, and which look, accent, typeface, corners and first screen it wears. It also forbids one cliché of your trade and one habit of this skill per project.

**It remembers its earlier works.** Idea, look, ground, typeface and layout of the last projects are kept in `~/.ux-ui-cx-ai/works.json` on your computer, so that the next one differs. `UX_WORKS=off` keeps nothing, `cards.mjs forget` empties the list.

**The idea works, it does not dress up.** One thing in the middle carries it: the water that rises to the line you choose, the rooms that hang below their limit. Everything around it stays quiet.

**Loose ends are found by a program.** For everything that changes hands, `ends.mjs` reads the flow and names states nobody sees and people who must act on something they never learn.

**Somebody else reads it cold.** Where the tool has helpers, a fresh one gets the page without any explanation, says what it understands and walks the main path and the unlucky one. One author builds; helpers never build in pieces.

**It looks at its work.** `look.mjs` renders the page at phone and desktop width, takes screenshots and measures contrast against what is really behind the text, target sizes, line length, sideways scrolling, missing names, fonts that never arrived, frames in frames. The model has to open the pictures.

**There is an order of who wins.** Honest and accessible first, then your brief and your design system, then the job, then the idea. If you ask for violet gradients and glass, you get them, well made and without a lecture.

**The awkward cases are designed too.** Nothing found, card declined, offline, someone else changed it, the model was wrong.

**It says what it does not know.** Invented figures and customers are not allowed. Sample data, assumptions and things it could not check are named in the answer.

## What is inside

```
skills/ux-ui-cx-ai/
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
node skills/ux-ui-cx-ai/scripts/look.mjs page.html --widths 390,1440 --dark
```

```bash
node skills/ux-ui-cx-ai/scripts/color.mjs roles "#0f766e"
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

Version 1.1.0 then dealt colours and typefaces from nothing. Its pages no longer looked alike, and they looked worse: we saw it only when we put them beside those of 1.0.1. Version 1.2.0 deals finished looks instead. Seven new screens were compared by eye with both earlier versions, four of them from the same requests as in 1.1.0, now with free photographs allowed. There was no new blind trial.

## Contributing

Bad results are the most useful thing you can send. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Who uses this

If you use the skill, at work or for yourself, please say so: what for, and what came of it. The author would like to know how it is used, and results that were not good count too.

- [Fill in the short form](https://github.com/byschmidt/ux-ui-cx-ai/issues/new?template=usage-report.yml), about two minutes
- or add a line to [ADOPTERS.md](ADOPTERS.md)

## Author

Robert Gammershmidt, [@byschmidt](https://github.com/byschmidt) on GitHub.

## Licence and thanks

[MIT](LICENSE).

The rules about cleaning up a screen owe a lot to the video series "How to unslop your UI" by @gkurttech and to the open skill deslop-ui by Grant Evans (MIT). They were rethought, regrouped and rewritten here; mistakes are ours. Research and standards are listed in [sources.md](skills/ux-ui-cx-ai/references/sources.md).
