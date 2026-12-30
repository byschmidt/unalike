# Changelog

## 1.4.0

The skill has a name of its own: **Unalike**. Until now it was called `ux-ui-cx-ai`.

- Claude Code takes people who installed the plugin over to the new name. Everyone else installs it once more and deletes the old folder. The list of earlier works is kept.
- What is installed is now only the folder `plugin/`. The live examples, their pictures and the tests stay in the repository, so an install is much smaller.
- [plugin/README.md](plugin/README.md) says what the scripts run, keep and send.
- `pack.mjs` starts Chrome with its sandbox on.
- An icon, and the description that the plugin directories ask for.

## 1.3.1

An early user asked for a hairdresser's app, got pink and was never asked about colours.

- The mood board comes before every new design when a person is there. `cards.mjs deal --mood mood.json` writes it from the three cards, so that it is no longer skipped.
- `--avoid "pink, purple"` keeps the worn out accents of a trade out of the deal, and every card names its colour.
- Three new live examples: a cat at five in the morning, running until March, a weekend on the Moon.
- `CITATION.cff` names its format correctly again.
- A board from the cards keeps the house look: the answer becomes a shade and an accent, not a new ground.

## 1.3.0

The finish of the bike app and the flats screen is now the level of every work, and no small window is forgotten.

- One house look, Instrument. `cards.mjs deal` changes where things lie, shade, accent, typeface and corners from project to project: sixteen first screens for tools, apps and pages, five shades of the ground, six families of accents. `--style any` still deals from all eight looks.
- The whole map before drawing: every screen, sheet, dialog, confirmation, empty list and error goes into one file, and `ends.mjs` names what products of the kind usually have and yours has not.
- `look.mjs --places` opens every place of the map, puts all of them on one sheet and names what does not open.
- `start.mjs --shade` for the five shades, every contrast tested.
- A list of what makes a screen look expensive, with `level.webp` to put beside your own.
- One large photograph with a slogan now counts as a weak habit. Pale tiles, a large thin figure and one lit part are no longer forbidden by turns.
- A page with live examples.

## 1.2.0

The pages of 1.1.0 no longer looked alike, but they looked cheaper than those of 1.0.1. This version brings the finish back and keeps the variety.

- `cards.mjs deal` gives each idea one of the eight finished looks, with accent, typeface, corners and a first screen from its recipe, in place of a colour and a typeface from nothing. `--for tool`, `app` or `page` keeps out what does not suit the job.
- The looks of your last two works are not dealt again. Warm, green, blue and violet accents come up about equally often.
- Every look has five first screens in place of three.
- The idea is one thing that works in the middle, and no longer a costume for the whole page.
- A list of what makes a page look cheap, and a question about it at the end of the work.
- `CITATION.cff`, a list of adopters and a form for telling us how you use the skill.

## 1.1.0

The skill no longer hands out a finished look. It asks, deals, compares and remembers, so that two projects do not come out alike.

- A mood board as the first step: two or three rough first screens with different ideas, then palette, typeface, form, rhythm, movement and pictures, all seen live.
- `cards.mjs` deals starting points for ideas, a colour, a surface and a voice for the type, forbids one cliché of the trade and one habit of the skill, and compares with earlier works on your computer.
- `ends.mjs` reads a flow and finds loose ends.
- A cold read by a fresh helper before the hand-over.
- `start.mjs --ground --accent --font` starts from your own palette. The eight looks are still there for whoever asks for one.
- New advice from blind trials: the idea is the interface, answers while people are still choosing, a promised hour, the largest type for what can hurt, the last part of the page as good as the first.
- Drawing, Blender and Three.js: when they are worth it and how to check them.
- The level sheet and the headline in two tones are gone.
- About forty more typefaces, all checked with Google Fonts.
- `color.mjs`, `lint.mjs`, `photo.mjs` and `pack.mjs` did nothing when the skill was installed as a link. They work now.

## 1.0.1

- Everything is in English now. The skill still answers in your language.
- `look.mjs` waits for pictures further down the page, so they are no longer blank in the screenshots.
- `.deep` works for any section, and a plain button on it can be seen.
- New advice: forms without a server, typefaces from another look's list, how strong colour is counted.
- Four examples in the README.

## 1.0.0

First public version.

- One order of work from a single line to a rendered, measured and repaired design: frame, walk, write, choose the look, compose, build, move, look, take away, gate, hand over.
- Ten modes: create, redesign, review, fix, flow, journey, AI feature, movement, system, present.
- Eight finished looks with recipes, twenty-eight tested parts that take on the look, skeletons for whole screens, forms for everyday needs, recipes for movement.
- 100 rules that can be answered with yes or no, each with a reason and a repair.
- Guides for direction, craft, pictures, 68 free typefaces with Cyrillic marked, flows, customer journeys, AI features, data, access and platforms, building, reviewing and presenting.
- Scripts without dependencies: `start.mjs` writes the first file, `look.mjs` renders, films and measures it, `photo.mjs` finds free pictures, `color.mjs` derives and checks colours, `draw.mjs` decides when habit should not, `lint.mjs` reads source files, `pack.mjs` makes one file of it, and `cutout.swift` takes things out of their photographs on a Mac.
- Test cases for `claude plugin eval`.
