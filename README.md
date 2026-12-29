# UX UI CX AI

A design skill for coding agents. Give it one line, such as "an app for renting bikes", and it designs the product **from scratch**: who it is for, the path, the words, the look, the awkward states, a page that runs. Then it opens that page, looks at it, measures it and repairs what it finds.

![Four phone screens of a bike hire app: choosing a bicycle by height, the way to the stand, minutes left on the ride, the finished hire](docs/bikes.webp)

*"An app for renting bikes, make a design."*

![The morning screen of a manager with forty flats: a scale of the day, three late cleans first, one lit card with the next step](docs/flats.webp)

*"A working screen for a manager who runs 40 short-let flats. She has to know within a minute what today brings."*

![A yellow poster page with a clock at 9:06 and a slider for the number of people in the office](docs/espresso.webp)

![The same firm with a photograph of a green espresso machine, cut out of its background](docs/espresso-photo.webp)

*"One page website for two people in Leeds who service and rent espresso machines." One request, made twice: without photographs and with a free one.*

All four were made by agents that worked with this skill. The espresso pages are first results. The bike app was then put into English, and the flats screen was translated and revised once after a remark about its colour. Requests are shortened, names and figures are sample data. The photograph is CC0, from the [WordPress Photo Directory](https://wordpress.org/photos/photo/97767858db/).

It covers four disciplines that usually live in separate tools:

- **UX**: flows, forms, navigation, every state from empty to offline
- **UI**: eight finished looks, type, colour, layout, pictures, movement, code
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

**The subject decides what you see, a finished look decides how it is made.** The largest thing on the screen is the real object, number, plan or sentence of your business, and never a costume of it. Ground, type, corners, light and spacing come from one of eight contemporary looks whose values were worked out beforehand, with contrast proven at every hue. Hue, greys, typeface, corners and density are then moved until it belongs to you.

**It starts at a level and not at zero.** Twenty-eight small parts, such as a figure at 140 px, a time strip, a scale with ticks, a field of light with grain, a pane of glass, a device around your real screen, are written, tested and take on the character of the look. Layouts come with measures, movement with curves and durations.

**It does not always pick its own favourite.** A model that chooses from its own list nearly always takes the first entry, and every project drifts to the same place. So you choose, a small script draws, or two first screens are built and compared.

**It looks at its work.** `look.mjs` renders the page at phone and desktop width, takes screenshots and measures contrast against what is really behind the text, target sizes, line length, sideways scrolling, missing names, fonts that never arrived, frames in frames. The model has to open the pictures.

**There is an order of who wins.** Honest and accessible first, then your brief and your design system, then the job, then the look. If you ask for violet gradients and glass, you get them, well made and without a lecture.

**The awkward cases are designed too.** Nothing found, card declined, offline, someone else changed it, the model was wrong.

**It says what it does not know.** Invented figures and customers are not allowed. Sample data, assumptions and things it could not check are named in the answer.

## What is inside

```
skills/ux-ui-cx-ai/
  SKILL.md               the order of work, precedence, final questions
  references/
    direction.md         choosing a look           looks/        eight recipes
    craft.md             composing a screen        layouts.md    skeletons with measures
    patterns.md          known good ways to        motion.md     movement
                         solve a need              pictures.md   photographs, objects, light
    flow.md              UX                        journey.md    CX
    ai.md                AI features               data.md       tables, charts, dashboards
    access.md            access, iOS, Android,     build.md      code, tokens, systems
                         languages                 typefaces.md  68 free families
    review.md            how to review             present.md    pitch, spec, handoff
    rules.md             100 checkable rules
    sources.md           where the numbers come from, and popular claims without evidence
  scripts/               start, look, photo, color, draw, lint, pack: Node 22, nothing to install
                         cutout: takes things out of their photographs, on a Mac
  assets/                looks, parts and their script, the level sheet, a template for decisions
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
- It cannot take photographs. It finds free ones and says which of them stand in for your own, or it designs without.
- It takes longer than "make me a landing page". Thinking, looking and repairing cost time and tokens.
- For a component in an established design system you may not need it. For a chart library, a logo or an illustration, take something else.

## Contributing

Bad results are the most useful thing you can send. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence and thanks

[MIT](LICENSE).

The rules about cleaning up a screen owe a lot to the video series "How to unslop your UI" by @gkurttech and to the open skill deslop-ui by Grant Evans (MIT). They were rethought, regrouped and rewritten here; mistakes are ours. Research and standards are listed in [sources.md](skills/ux-ui-cx-ai/references/sources.md).
