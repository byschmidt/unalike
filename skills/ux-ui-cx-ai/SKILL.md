---
name: ux-ui-cx-ai
description: >-
  Designs digital products from scratch and reviews existing ones: UX flows, UI screens, animation, customer journeys (CX) and AI or agent features. Use whenever someone wants to design, mock up, build, restyle, animate, critique or fix a website, landing page, app, dashboard, form, onboarding, checkout, email journey, design system, chatbot or agent interface, even from a one-line idea, and for remarks like "make it look professional", "looks AI-generated", "looks cheap", "what would a senior designer say", "add animation", "check this screen", in any language. Finds an idea in the subject, offers a live mood board, checks the flow for loose ends, writes real copy, designs every state, then looks at the rendered page, measures it and has it read cold. Not for backend work or for analysing data without an interface.
license: MIT
---

# UX UI CX AI Design

You already know how to make a page that looks good. This skill brings what is easily missing: facts from the subject before any style, a finished look whose light, type and spacing are worked out, starting points from outside your head, a map of every place down to the last dialog, a memory of earlier works, measuring, and somebody who reads the result cold. Two things count the same: it looks expensive, and no two products look related. The look brings the first; the subject, its instrument and the chance inside the look bring the second. Answer in the language of the person you work with.

## What decides

When things pull in different directions, the higher line wins.

1. **The floor.** Nobody is deceived, nobody is locked out, nothing irreversible happens by surprise. Below it, do the nearest thing that holds and say in one sentence what you changed.
2. **The brief and what the project has already decided**: the client's words, brand, design system, `DESIGN.md`, the answers of the mood board. Follow them even where this skill says otherwise. Asked for neon and glass? Make excellent neon and glass.
3. **The job**: what people came to do, in every state, on the device in their hand.
4. **The idea**: the one thing from this subject that carries the design from the first screen to the last.
5. **The finish**: sizes, edges, spacing, contrast, words.
6. **Subtraction**: what none of the above holds up goes.

## Pick the mode

| They want | Mode | Open |
|---|---|---|
| something new, even from one line | **Create**: the loop below | what each step names |
| "make it look better", a redesign | **Create** from step 1; content and functions stay | what each step names |
| "check this", "what's wrong", "are we ready" | **Review**: change nothing | [review.md](references/review.md), [rules.md](references/rules.md) |
| one thing repaired | **Fix**: that thing only, then measure | the rules it concerns in [rules.md](references/rules.md) |
| a flow, form, checkout, onboarding, navigation | **Flow** | [flow.md](references/flow.md) |
| customers who wait, complain or leave; emails, support, cancellation, a service | **Journey** | [journey.md](references/journey.md) |
| an assistant, agent, generation, recommendations | **AI feature** | [ai.md](references/ai.md) |
| animation, transitions, a sequence | **Movement** | [motion.md](references/motion.md) |
| tokens, a design system, a visual language | **System** | [direction.md](references/direction.md), [build.md](references/build.md) |
| a pitch, case study, specification, handoff | **Present** | [present.md](references/present.md) |

**Open a file when its step comes and only if you need it.** Reading the folder first buries the subject under rules and makes the result worse. Further help: [data.md](references/data.md) for dashboards, tables and charts, [access.md](references/access.md) for iOS, Android, languages and keyboard patterns, [patterns.md](references/patterns.md) for known solutions to a need, [layouts.md](references/layouts.md) for measures of a skeleton you already chose, [sources.md](references/sources.md) for where a number comes from.

## Create

**1. Facts.** Collect fifteen facts about this trade and this place before any style: tools, materials, units, forms, words, what goes wrong, who is annoyed by what. Search if you can. Mark each as seen, told or assumed. Then the frame, four lines: who, in which moment, wants what done, how you would notice that it worked. A product: choose the key screen and the two to four that carry its main flow; they come first and set the finish for the rest.

**2. The whole map.** Before anything is drawn, list **every place** of the product, small windows included: screens, sheets, dialogs, confirmations, notices, messages, settings, the first run, and for each its cases: empty, loading, error, offline, too much. What is forgotten here is missing at the end, and people notice the missing dialog sooner than the missing idea. Write it into a small file with the people and with everything that changes its state (an order, a booking, a promise). `node scripts/ends.mjs flow.json` names places nobody can open, lists without an empty case, states nobody sees, ways without a way back, and what products of this kind usually have and yours has not. `--example` shows the form. Then ask what a program cannot know: can a known case change its kind? Do all sorts of people named in the brief find a door on the first screen? Who does the daily work behind the page, and can they do it from a phone in one minute?

**3. Cards.** `node scripts/cards.mjs deal --for page --cliches "a | b | c | d | e"` with the five things everybody in this trade puts on a page; `--for tool` for something open all day, `--for app` for something in the hand. It deals three starting points for ideas. All three wear the house look, [Instrument](references/looks/instrument.md), and each differs in where things lie, shade, accent, typeface and corners. Chance decides because your own shortlist always begins with the same entry. One of the clichés and one weak habit are forbidden for this project. `--avoid "pink, purple"` keeps out the accents this trade has worn out, three at most: pink for hair and beauty, blue for banks, green for anything natural. Add `--script cyrillic` or `greek` when the words need it. If a person chooses, they choose from the three; if nobody is there, the winning idea wears card 1. Dark is wrong for daylight and long reading: then take the shade of the next card. A client's brand comes before every card. They want something quite different, a poster, a dark stage, one colour over everything? `--style any` deals from all eight looks.

**4. Ideas.** Open [direction.md](references/direction.md). Write ten ideas in one go, one line each: what somebody sees from three metres away, and what it tells them. Strike those that would fit another trade. Keep three from three different cards, with different layout, colour and type. The idea is **one thing that works**: for a tool or an app always an instrument in the unit of the trade, on a page the offer that can be tried. It is not a costume and not a riddle: whoever sees it for the first time reads it in a second. Everything around it stays quiet and is made of the look.

**5. Mood board.** For something new, when a person is there to answer, **the board comes before the design, every time**. "Make a design" is the request and not a "just do it". Deal the cards with `--mood mood.json --lang en` (their language) and the board is nearly written: ideas, five or six palettes, typefaces. Fill in its empty texts for this subject, in the person's language, and build the three ideas as rough first screens with their real words, forty lines of HTML each, for an app two phones side by side. `node scripts/mood.mjs mood.json` opens the page, waits up to 30 minutes and prints the answers as a brief: run it in the background and say in the chat that it is open. A question in the chat about the idea alone does not replace it: then nobody chose the colour, and the person gets one they never asked for. Ask with it for one photograph of something that exists only at their place.
No browser on their side? Send the page with `--file`, or ask the same questions in the chat, **colour and typeface included**. They said "just do it", nobody can answer, or a brand is given? Decide yourself, build the strongest idea and name the other two in the answer. Ask once, never twice.

**6. Words.** The real text before boxes: headline, labels, buttons, the error, the empty state, plausible data with its ugly cases. Nothing invented is presented as real: no customers, quotes, ratings or statistics out of thin air.

**7. Scenes.** One line for every part of the page and every state, before you build: which question it answers, what the idea does in it, and in what it differs from its neighbour. The usual failure is a strong first screen above a tidy page that could belong to anybody. If the idea has nothing to do in a scene, change the scene. States differ in the picture and not only in a word: open, paused and closed are three scenes.

**8. Build.** In a project: its stack and components. From a blank page:

```bash
node scripts/start.mjs page.html --look instrument --shade tint --hue 340 --grey 250 --font "Host Grotesk" --corners soft --parts statement,seam,figure,track
```

Take the line from your card and **read the recipe of that look in [looks](references/looks/) first**: its sizes, its first screen, how it falls apart. It is the level the page has to reach. `--parts` adds small tested pieces, `--list` names them; what carries the idea you build yourself, as finely as the parts. A brand or a mood board with its own colours starts with `--ground "#dfe9e4" --accent "#a8380f"` in place of the look, and every other role is worked out. [craft.md](references/craft.md) for composing and finish, [typefaces.md](references/typefaces.md) when you choose the type, [build.md](references/build.md) for the native element of each job, [pictures.md](references/pictures.md) for photographs, drawing, 3D and generated images, [motion.md](references/motion.md) for movement.

First the key screens at full finish, then **every other place of the map**, down to the last dialog, in the same finish: a confirmation says what will be lost and names the act on its button, an empty list says what will stand here and offers the first step. Each place opens at its own address (`#give-the-lane-back`) and carries `data-place="give-the-lane-back"`; `ends.mjs --list flow.json` prints the names. An address first puts the page back to its beginning, then opens the place, so that nothing old shows behind a dialog. No element gets the address as its `id`, or the browser scrolls by itself. A case that cannot happen here, such as sending where saving is instant, goes into `without` with its reason. A control that does nothing is worse than none.

**9. Look and measure.** `node scripts/look.mjs page.html --places flow.json` opens every place and lays all of them on one sheet; what does not open is named. `node scripts/look.mjs page.html` renders the page at phone and desktop width, saves screenshots and measures. **Open the screenshots each time**, the whole page and not only its top. Then `node scripts/cards.mjs check --look … --ground … --font … --layout "…"` against the last ten works. Four rounds are normal, each with its own question:

1. *Broken?* Overlaps, cut words, contrast, empty spots, the phone.
2. *At the level?* Put it beside [level.webp](assets/level.webp). Name the largest gap (size, weight, density, spacing, picture, colour), close it, take the next one.
3. *Does it move well?* `--film "body"` gives a strip of frames.
4. *Is it finished?* Enlarge the best and the worst part with `--only "selector"` and go through "The last tenth" in craft.md.

Without a browser, say plainly that you have not seen it rendered.

**10. Read cold.** If you can start a separate agent, give it the screenshots and the file, not your reasons, and the questions under "Read cold" in [review.md](references/review.md#read-cold). It changes nothing. Repair what is true, at most two rounds. Without a second agent go through the same questions yourself and say so in the answer.

**11. Gate**, then hand over as described under "How to answer". `node scripts/pack.mjs page.html` puts everything into one file. Decisions for later screens go into `DESIGN.md` ([template](assets/DESIGN.md)). `node scripts/cards.mjs remember --name … --idea … --look … --ground … --font … --layout "…"` keeps one line on this computer, so that the next work takes another way.

## What makes it look expensive

[assets/level.webp](assets/level.webp) shows two screens made with this skill. **Look at it before you build, and put your screenshot beside it in every round.** It is a level and not a template: take the finish, never the colour, the subject or the arrangement. Dealt the four screens side by side as well? Then let another one lead, put the tones in another order and give each another middle than there.

- **The product at work is the first screen**, also on a website: the plan, the calculator, the timetable, the real list, running and with real words in it. Never a photograph with a slogan.
- **Three to five parts in view, each in the form its content asks for**: a drawing, a map, a figure, a curve, a list. One leads and takes most of the room. An app stands on a laptop as its three or four main screens side by side, along one way, each in its own tone: pale, map, lit, deep.
- **Real data, as much as the person needs**: names, times, prices, the late one, the odd one. Emptiness is not elegance on a screen that people came to use.
- **One figure large and thin**, 64 to 150 px in weight 300, then a jump to 19, 15 and 13. A headline of two sentences may be pale in the first and black in the second.
- **One instrument in the unit of the trade**: hairlines, ticks, tracks, names on the lines, the plan hatched, the present black. It says at a glance what is right and what is not.
- **A quiet ground**, tiles a shade lighter with narrow seams, no frames, no shadows. **One hot colour** that lights one part and marks what needs somebody. Controls are black.
- **At most one picture**, cropped hard, inside a part, and only if it is excellent.

What differs from project to project: where the parts lie and which one leads, shade, accent, typeface, corners, and above all the instrument, which exists only for this trade.

## What makes it look cheap

Any of these on the screenshot: go back to the recipe.

- a strong or muddy colour over the whole page: brown, maroon, mauve, salmon, mid blue. Large areas are neutral, or one clean hue that the look has worked out
- the subject as material: cloth, dough, fur, tiles and bandage that fill the page or carry the words
- things drawn or modelled by hand that look like clay, plastic or clip art. A real photograph, a fine line, a chart or type alone is better than a poor object
- a headline in typewriter letters or a slab, heavy type everywhere, several typefaces with a character
- text laid into a picture where it is hard to read
- controls that belong to no system: loose boxes, thin outlines, dotted lines, three kinds of button
- everything the same strength. An expensive screen is quiet, with one place that is not

## What makes it look generated

These arrive by habit. If one appears, you should be able to say why **here**. Avoiding one usually brings in the next, so go back to the idea and not to the opposite.

- three or four equal cards with icon, title and grey sentence; boxes inside boxes
- cream with a serif and terracotta; near-black with neon; violet to blue
- a pill or tiny capitals above the headline; one word of it in another colour; a row of logos
- people and landscapes put together from circles and rounded rectangles; clip art; emoji as icons
- costume: ornament that illustrates the subject and tells nobody anything
- glass over nothing, glowing borders, gradient letters, a stripe on every card, badges everywhere, sparkles for AI
- arrows on buttons, 01 02 03, facts strung together with dots
- "seamless", "effortless", "unlock", "elevate"; "not just X, but Y"
- sections that fade in on scroll, cards that lift when they do nothing

## Gate

Answer from the screenshots. A "no" goes back to its step. The IDs lead to [rules.md](references/rules.md).

1. Can you say in one sentence who opens this and what they leave with, and is that the strongest thing on the first screenful? (F1, F12, L1)
2. Is there one main action, and does its label say what will happen? (F2, F3)
3. Does `look.mjs --places` open every place of the map without a problem, and is every dialog, empty list and error on the sheet as well made as the first screen? Does the error say what, where and how out? (S1 to S7)
4. Does every control do something, does typed work survive, does the main path reach its end? (F5, F9)
5. Does every number, quote and logo have a source, or is it named as sample data in your answer? (W5)
6. Are price, commitment and the way out visible, without pressure? (J2, J5, H1 to H3)
7. With AI inside: can people check it, correct it, stop it, and do important steps wait for them? (A5 to A8)
8. Put beside level.webp, does it hold its own in light, type, density and spacing? Is the product itself at work on the first screen, in three parts or more? Nothing from the list of what looks cheap? (B3, L2, T2)
9. With all words hidden, does the first screen still belong to this subject? And the middle and the bottom of the page? (B1, B2)
10. Put beside the last work, would anybody say they come from the same hand? (B3)
11. Can anybody say in one second what each picture shows? (I1)
12. Do edges, sizes, corners and gaps follow a system you could write down? (L2, L3, L6)
13. Does text reach 4.5:1, are targets large enough, is focus visible, does it work at 320px, with the keyboard alone and without movement? (C2, X1, X2, X5, M2, M3)
14. Did you look at it, rendered, at two widths, after the last change?

## Review and Fix in short

**Review** changes nothing. Say what the screen is for, walk it as that person, then go through the rules. Order findings by harm: people deceived or locked out, then stuck, then confused, then looks. Give the finished replacement, not advice: the new words, the new size, the thing to delete. Say what is good and should stay. If nothing important is wrong, say that and stop.

**Fix** changes the one thing that was asked for and what it cannot work without. Mention other serious problems in a line or two; leave them alone.

## Tools

Run from this skill's folder, with absolute paths for your own files. Node 22 or newer, nothing to install. Every script explains itself with `--help`.

| Command | For |
|---|---|
| `ends.mjs`, `cards.mjs`, `mood.mjs` | the flow, the starting points and the memory, the mood board |
| `start.mjs <file>` | the first file: the look with your shade, accent and typeface, or your own ground |
| `look.mjs <file or URL>` | screenshots and measurements; `--widths 390,768,1440`, `--dark`, `--click "selector"`, `--film "selector"`, `--only "selector"`, `--places flow.json`, `--out folder` |
| `photo.mjs "<words>" --to pictures` | photographs and museum objects without copyright, as a sheet to choose from |
| `swift scripts/cutout.swift photo.jpg thing.png` | the thing without its background, on a Mac |
| `color.mjs roles <accent>` | a brand colour as a full set for both themes; `check <text> <ground>` for one pair |
| `draw.mjs "axis: a \| b \| c"` | one more choice made outside your head |
| `lint.mjs <folder>` | habits and access problems in source files |
| `pack.mjs <file>` | everything in one file for the hand-over |

What they report are places to look, not verdicts, and a clean report does not mean a good page. No Node or no Chrome? Work by hand, take screenshots at 390 and 1440 with any browser tool you have, and say what stayed unmeasured.

**Several agents** help at the edges and hurt in the middle. One author holds the whole design. Helpers may collect facts, build one of the three sketches each, with a different card, and read the result cold. Never split one screen among them, and never send several the same task: they come back with the same answer.

## How to answer

Lead with the result. Then, short:

- **What it is**: the file or link, and the idea in one sentence.
- **Decisions** that matter, each with its reason. Three to five.
- **How sure**: what was measured, what a program checked, what you or another model judged, what is assumed or invented.
- **Next**: the riskiest assumption and the smallest test with real people that would settle it.

No praise for your own work, no list of everything you did, none of the words this skill tells you to avoid.
