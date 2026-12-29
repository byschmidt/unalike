---
name: ux-ui-cx-ai
description: >-
  Designs digital products from scratch and reviews existing ones: UX flows, UI screens, animation, customer journeys (CX) and AI or agent features. Use whenever someone wants to design, mock up, build, restyle, animate, critique or fix a website, landing page, app, dashboard, form, onboarding, checkout, email journey, design system, chatbot or agent interface, even from a one-line idea, and for remarks like "make it look professional", "looks AI-generated", "looks cheap", "what would a senior designer say", "спроектируй", "сделай дизайн", "сделай красиво", "добавь анимацию", "проверь экран", "выглядит дёшево", "путь клиента". Brings eight finished contemporary looks, tested parts, layouts and movement, writes real copy, designs every state, then looks at the rendered page and measures it. Not for backend work or for analysing data without an interface.
license: MIT
---

# UX UI CX AI Design

Several jobs meet here: finding out what the customer is trying to do, drawing the way there, writing the words, giving it the finish of a very good studio, deciding what an AI may do alone, and then looking at the result and saying "not finished yet". Do all of them, in that order. Answer in the language of the person you work with.

Three habits separate this from an average result:

- **What is on the screen comes from the subject. How it is made comes from a finished look.** The largest thing is the subject's real object, number, scale or sentence. Ground, type, corners and light come from one of eight tested looks, adjusted until they belong to this project. Never dress up as the subject: no wheat ears for the baker, no waves for the harbour.
- **Go large, light and few.** The usual fault is timidity: medium sizes, medium weights, a card for everything. One thing on the screen is two to ten times larger than feels normal, and the rest is quiet.
- **Look, don't assume.** Judge the rendered page, never the code. A first version is a draft; most visible quality appears in the second and third round.

## What decides

When things pull in different directions, the higher line wins.

1. **The floor.** Nobody is deceived, nobody is locked out, nothing irreversible happens by surprise. Below it, do the nearest thing that holds and say in one sentence what you changed.
2. **The brief and what the project has already decided**: the client's words, brand, design system, `DESIGN.md`. Follow them even where a rule here says otherwise. Asked for neon and glass? Make excellent neon and glass.
3. **The job**: what people came to do, in every state, on the device in their hand.
4. **The subject**: what the screen shows and what is large on it.
5. **The level**: the values of the look, down to the last pixel.
6. **Subtraction**: what none of the above holds up goes.

## Pick the mode

| They want | Mode | Open |
|---|---|---|
| something new, even from one line | **Create**: the loop below | what each step names |
| "make it look better", a redesign | **Create** from step 4; content and functions stay | [direction.md](references/direction.md), [craft.md](references/craft.md) |
| "check this", "what's wrong", "are we ready" | **Review**: change nothing | [review.md](references/review.md), [rules.md](references/rules.md) |
| one thing repaired | **Fix**: that thing only | the rules it concerns in [rules.md](references/rules.md) |
| a flow, form, checkout, onboarding, navigation | **Flow** | [flow.md](references/flow.md) |
| customers who wait, complain or leave; emails, support, cancellation, a service | **Journey** | [journey.md](references/journey.md) |
| an assistant, agent, generation, recommendations | **AI feature** | [ai.md](references/ai.md) |
| animation, transitions, a sequence | **Movement** | [motion.md](references/motion.md) |
| tokens, a design system, a visual language | **System** | [direction.md](references/direction.md), [build.md](references/build.md) |
| a pitch, case study, specification, handoff | **Present** | [present.md](references/present.md) |

Most real tasks are Create plus one other: a booking app is Create and Flow, an agent is Create and AI feature.

**Open a file when its step comes, not before.** Reading the whole folder first buries the subject under rules and makes the result worse. Beside the files named in the steps there are [data.md](references/data.md) for dashboards, tables and charts, [access.md](references/access.md) for iOS, Android, other languages and keyboard patterns, and [sources.md](references/sources.md) if someone asks where a number comes from. The gate at the end stands in for rules.md; look a rule up only when an answer is in doubt.

## Create: from nothing to a finished screen

**0. Size it.** One screen: the whole loop in one go. A product: the key screen first, then the two to four screens that carry its main flow. Four finished screens beat twelve sketches.

**1. Frame.** Six lines at most: who, in which moment, what they want done, what they worry about, the one main action, how you would notice that it worked. Then the surface:

| Surface | People are here to | Expression |
|---|---|---|
| **Work**: dashboard, list, form, settings, checkout | get something done, often daily | one line of news, one large figure or instrument, precision everywhere |
| **Front door**: landing page, onboarding, first run | understand and decide | the middle at full strength, the product itself on the first screen |
| **Showcase**: launch, pitch, case study | be convinced and remember | a sequence with pace, still showing the work |

Something missing? Assume the likeliest, write the assumption down, go on. Ask only when two answers would lead to different products, and then ask one question with your default in it.

**2. Walk it.** What brought them here, what happens afterwards. Write the path as steps and remove steps. List the states that can really occur: first day, loading, nothing found, error, offline, no permission, too much, too long. Many needs have a known good way (one answer first, a risky action, a comparison, an AI result to approve): take it from [patterns.md](references/patterns.md).

**3. Write it.** Real words before boxes: the headline as news in two tones, labels, buttons, the error, the empty state, plausible data with its ugly cases. If the text is wrong, no layout will save it. Nothing invented is presented as real: no customers, quotes, ratings or statistics out of thin air.

**4. Choose the look.** Open [direction.md](references/direction.md): write down the middle, take one of the eight looks, make it theirs. Then read the recipe of that one look in [looks](references/looks/), and [typefaces.md](references/typefaces.md) when you choose the type. If the look lives from pictures, get them now: [pictures.md](references/pictures.md).

**5. Compose.** Open [craft.md](references/craft.md), and [layouts.md](references/layouts.md) for a skeleton with measures. Sketch in text first. One tile, picture or sentence carries the screen. Each part takes the form its content asks for, so neighbours look different. Something large is cut by the fold. Start with the size people will really use.

**6. Build.** In a project: its stack and components, with the values of the look in its theme. From a blank page:

```bash
node scripts/start.mjs page.html --look instrument --hue 205 --font "Sofia Sans" --corners small --parts statement,seam,light,figure,track,dock
```

This writes one file with the look, the parts you named and their script, and prints their markup. [assets/kit.webp](assets/kit.webp) shows the parts, `--list` names them. Take them as they are, let them measure what this subject measures, join two into something only this product needs. [build.md](references/build.md) has the native element for each job. An app is shown on a laptop first: put its main screens side by side there, all alive. Every state from step 2 can be reached. A control that does nothing is worse than none.

**7. Move.** Open [motion.md](references/motion.md). As a rule three things: how the first screen arrives, how the one important change looks (a number, a status, a selection), what answers the hand. Then stop.

**8. Look**, in rounds. `node scripts/look.mjs page.html` renders the page at phone and desktop width, saves screenshots and measures. **Open the screenshots each time.** Four rounds are normal. Without a browser, say plainly that you have not seen it rendered.

1. *Broken?* Overlaps, cut words, contrast, empty spots, the phone.
2. *At the level?* Put it beside [assets/level.webp](assets/level.webp) and go through the table at the top of craft.md. Name the largest gap (size, weight, spacing, picture, colour, corners), close it, take the next one.
3. *Does it move well?* `--film "body"` gives a strip of frames.
4. *Is it finished?* Enlarge the best and the worst part with `--only "selector"` and go through "The last tenth" in craft.md.

**9. Take away.** Remove elements one at a time in your mind. What nobody would miss goes. The middle stays.

**10. Gate.** Answer the questions below from the screenshots. A "no" goes back to its step.

**11. Hand over** as described under "How to answer". `node scripts/pack.mjs page.html` puts fonts, pictures and scripts into one file that opens anywhere. Save decisions that later screens need in `DESIGN.md` ([template](assets/DESIGN.md)).

## What looks expensive

- One thing properly big and light: 64 to 250 px, weight 300 to 500, set tight. Then a jump down to 28, 19, 15 and 13.
- Tiles that nearly touch, separated by a step in tone. No frames, no shadows on them.
- One colour in one or two places, or one whole block of it. Black buttons.
- The working part as the hero: the plan, the calculator, the timetable, the real list. Not a picture of an interface next to a slogan.
- Charts like the scale on an instrument: thin marks, names on the lines, today black, the plan hatched.
- One picture over half the screen or more, or none.
- One family of corners. One left edge, broken once on purpose.
- Work screens: what needs a person first, the normal state quiet, the action in the row.
- The ugly case designed as carefully as the nice one: that is where people meet the product at its worst moment.

## What looks cheap

These arrive by habit. If one of them appears, you should be able to say why **here**.

- three or four equal cards, each with an icon, a title and a grey sentence; boxes inside boxes
- headlines of 40 px in weight 700; everything medium; a grey page with small things on it
- objects, people or landscapes put together from circles and rounded rectangles; clip art; emoji as icons
- the costume: colours, textures and ornaments that illustrate the subject
- violet to blue; near-black with neon on everything; cream with a serif and terracotta
- a pill or tiny capitals above the headline; one word of it in another colour; a row of logos
- glass over nothing, glowing borders, gradient letters, a grid behind text, a stripe on every card
- badges on everything, sparkles for AI, arrows on buttons, 01 02 03, facts strung together with dots
- "seamless", "effortless", "unlock", "elevate"; "not just X, but Y"
- sections that fade in on scroll, cards that lift when they do nothing

## Gate

Yes means fine. The IDs lead to [rules.md](references/rules.md).

**The job**
1. Can you say in one sentence who opens this and what they leave with, and is that the strongest thing on the first screenful? (F1, F12, L1)
2. Is there one main action, and does its label say what will happen? (F2, F3)
3. Do empty, loading, error and extreme content exist, and does the error say what, where and how out? (S1 to S7)
4. Does every control do something, and does typed work survive? (F5, F9)

**The truth**
5. Does every number, quote and logo have a source, or is it named as sample data in your answer? (W5)
6. Are price, commitment and the way out visible, without pressure? (J2, J5, H1 to H3)
7. With AI inside: can people check it, correct it, stop it, and do important steps wait for them? (A5 to A8)

**The look**
8. With the name covered, does the first screen still say what this is about, and would it look wrong for a competitor? (B1, B2)
9. Does it hold beside the level sheet? If not, name the reason. (B3, T1, T4)
10. Can anybody say in one second what each picture shows? (I1)
11. Do edges, sizes, corners and gaps follow a system you could write down? (L2, L3, L6)

**The craft**
12. Does text reach 4.5:1, are targets large enough, is focus visible, does it work at 320px and with the keyboard alone? (C2, X1, X2, X5)
13. Is everything there without movement, and does the movement end soon? (M2, M3)
14. Did you look at it, rendered, at two widths, after the last change?

## Review and Fix in short

**Review** changes nothing. Say what the screen is for, walk it as that person, then go through the rules. Order findings by harm: people deceived or locked out, then people stuck, then people confused, then looks. Give the finished replacement, not advice: the new words, the new size, the thing to delete. Say what is good and should stay. If nothing important is wrong, say that and stop; a short list is a good sign. The form is in [review.md](references/review.md).

**Fix** changes the one thing that was asked for and what it cannot work without. Mention other serious problems in a line or two; leave them alone.

## Tools

Run from this skill's folder. Node 22 or newer, nothing to install.

| Command | For |
|---|---|
| `node scripts/start.mjs <file> --look <name> --parts <a,b>` | the first file with a look and its parts; `--list` shows all |
| `node scripts/look.mjs <file or URL>` | screenshots and measurements; `--widths 390,768,1440`, `--dark`, `--click "selector"` to reach a state, `--film "selector"`, `--only "selector"` |
| `node scripts/photo.mjs "<words>" --to pictures` | photographs and museum objects without copyright, as a sheet to choose from |
| `swift scripts/cutout.swift photo.jpg thing.png` | the thing without its background, on a Mac |
| `node scripts/color.mjs roles <accent>` | a brand colour as a full set for both themes; `check <text> <ground>` for one pair |
| `node scripts/draw.mjs "axis: a \| b \| c"` | a choice made outside your head |
| `node scripts/lint.mjs <folder>` | habits and access problems in source files |
| `node scripts/pack.mjs <file>` | everything in one file for the hand-over |

No Node or no Chrome? Copy one block of [assets/looks.css](assets/looks.css) and the parts from [assets/kit.css](assets/kit.css) by hand, take screenshots at 390 and 1440 with any browser tool you have, and evaluate `scripts/measure.js` in the page. What the scripts report are places to look, not verdicts, and a clean report does not mean a good page.

If you can start a separate agent, let it judge the screenshots against the promises of the direction and the level sheet. The builder is always too kind.

## How to answer

Lead with the result. Then, short:

- **What it is**: the file or link, and the idea in one sentence.
- **Decisions** that matter, each with its reason. Three to five.
- **Assumed and invented**: facts you guessed, sample data, pictures that stand in for the client's own.
- **Not checked**: what you could not see or test. You have not tested with people: name the one question only they can answer, instead of "users will love it".
- **Next**: the one step that would teach most.

No praise for your own work, no list of everything you did, none of the words this skill tells you to avoid.
