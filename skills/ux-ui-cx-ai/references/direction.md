# Direction: choose a look, then make it theirs

Open this when something new gets its face, when a brand has no visual language yet, or when a design works but looks cheap or like everybody else's. Rules served: B1 to B3, C4, C5, T2.

Contents: [Two sources](#two-sources), [The middle](#1-write-down-the-middle), [The look](#2-take-a-look), [Make it theirs](#3-make-it-theirs), [A brand exists](#4-a-brand-exists), [An effect is wanted](#5-the-brief-asks-for-an-effect), [Cheap twins](#6-the-cheap-twins), [Write it down](#7-write-it-down), [Tests by eye](#tests-by-eye)

## Two sources

A strong screen has two parents. Confuse them and it turns out dull or strange.

| | Comes from | For a swimming pool |
|---|---|---|
| **What is on it** | the subject: its real object, its numbers, its scale, its words, its moment | eight lanes, who swims in which, how warm the water is, when it gets quiet |
| **How it is made** | a finished contemporary look: ground, type, corners, light, spacing | near-white tiles on grey, light figures 140 px high, one hot colour |

So a bakery's oven gets no brown paper, wheat ears and letters that look baked. It gets the real temperature curve of last night, very large, in a look that would suit a good car as well. **Costume is the most common reason why careful work looks cheap**: colours, textures and ornaments that illustrate the subject in place of showing it. The second reason is timidity: medium sizes, medium weights, a card for everything.

## 1. Write down the middle

Three lines, before any colour:

1. **The one thing** this screen is about: an object, a number, a sentence, a person, a place. It will be the largest thing on it, two to ten times larger than feels normal.
2. **The scale this trade thinks in**: hours of a shift, degrees, laps, doses, metres of shelf. It often becomes the working part in the middle: the axis, the map, the control.
3. **The feeling**: from what people feel when they arrive, to what they should feel when they leave.

If you can search, look at the trade itself: its tools, its forms, its units. An insider should nod at the details.

## 2. Take a look

Eight looks are finished in [`assets/looks.css`](../assets/looks.css): colour roles with every contrast proven at every hue, type, corners, spacing. Each has a recipe with compositions, sizes and faults. Read only the one you take, or the two you compare.

| Look | What you see | Right for | It cannot live without |
|---|---|---|---|
| [**Instrument**](looks/instrument.md) | light grey bench, near-white tiles 6 px apart, black working parts, one hot colour | dashboards, planning, operations, settings, service sites with a real tool | something to measure |
| [**Scope**](looks/scope.md) | almost black, hairlines, one lit colour, a map or curve that fills the frame | monitoring, markets, energy, night work, media tools, developer products | live data, a map, a field of lines |
| [**Window**](looks/window.md) | one photograph is the room, glass and white cards in it | travel, hospitality, property, food, cars, events, local services | a strong, real photograph |
| [**One hue**](looks/hue.md) | a single hue from almost black to almost white | money, culture, member apps, a brand to be remembered by colour | the nerve to leave every other colour out |
| [**Paper and object**](looks/paper.md) | bright paper, hairline cells, the thing itself, large, with a real shadow | shops, crafts, beauty, food, print, small makers | product pictures |
| [**Soft light**](looks/light.md) | a pale room, one grainy field of light that answers | assistants, wellbeing, sleep, learning, music | a reason for the light to change |
| [**Big voice**](looks/voice.md) | one grotesque at poster size, one flat colour, hard rectangles | studios, media, exhibitions, festivals, campaigns, manifestos | a sentence or a name worth the size |
| [**Stage**](looks/stage.md) | a black room, one object, one edge of light, few words | hardware, launches, sound, cars, film | an object or a light |

**Choose like this:**

1. Strike what you cannot feed. Window without a photograph is a grey page. Paper without product pictures is an empty grid.
2. Strike what hurts the use. Dark is wrong for long reading and for daylight. Poster type is wrong for a form somebody fills in ten times a day.
3. Two or three are left. The client picks, or the draw does: `node scripts/draw.mjs "look: instrument | hue | light"`. Your first idea is the same for every project, and that is how projects start to look alike.
4. For a front door, when time allows, build the first screen in two looks and decide by looking. `scripts/start.mjs` makes that cheap.

If nothing comes to mind, shortlists that work: a local firm: Window with a photograph of its work or its machine, then Paper, Instrument. A software product: Instrument, One hue, Scope. An app for every day: One hue, Soft light, Window. An assistant: Soft light, Instrument, Stage. A shop: Paper, Window, Stage. Health: Soft light, Instrument, One hue. Culture: Big voice, One hue, Paper.

One look per product. The website and the tool behind it may use two, if they share hue, typeface and wording. Inside a page one section may turn over into its dark version (`deep`), which is not a second look.

## 3. Make it theirs

The values in the file are a safe start. Two projects in the same look must not be mistaken for each other, so decide these six, each with a reason:

| Decision | How |
|---|---|
| **Hue** | From the subject in its real light, or the brand's colour. If the first idea is the obvious one (green for nature, blue for water and trust), take the second thing in the picture: the orange of the lane rope, not the blue of the pool. Bright yellow is strong as the whole ground of a poster page in Big voice. It is also the first idea of many (warning signs, sticky notes), so take it for a reason and not twice in a row, and never fill the rows of a work tool with it. Set `--h` |
| **Greys** | Pure, or leaning a hair towards the accent or its opposite. Set `--n` (`--grey` in `start.mjs`) |
| **Typeface** | Three candidates from the recipe or from [typefaces.md](typefaces.md). Set the real headline and a real number in each and look. Check every language the product speaks |
| **Corners** | One family for everything: `sharp`, `small`, `soft` or `round`. It changes the character more than the colour does |
| **Density** | How much one screen carries: a tool for all day holds more than a page seen once |
| **The middle** | The thing from step 1, as large as the look allows. If it does a job that could only exist here, it is also the signature: the lane plan you book on, the oven curve you drag |

Hue alone is not a change. Move at least three of the six away from the recipe's own values. Draw typeface and corners if you have no reason: `node scripts/draw.mjs "face: Geist | Onest | Sofia Sans" "corners: small | soft | round"`.

Then start:

```bash
node scripts/start.mjs page.html --look instrument --hue 205 --font "Sofia Sans" --corners small --parts statement,seam,track,figure,dock
```

## 4. A brand exists

Their colours, typeface and logo are fixed. Pick the look that already leans their way and pour the brand into its roles: brand colour into `--accent` or, if it is dark and calm, into `--invert`. If white text fails on the brand colour, put near-black ink on it or use it as an area without text. `node scripts/color.mjs roles <accent>` writes both themes with every pair checked. An existing `DESIGN.md` or design system wins over everything here.

## 5. The brief asks for an effect

Someone who asks for gradients, glass, glow or neon gets them, well made. All four exist as parts: `light`, `glass`, `horizon`, and the lit colour of Scope.

- one light source and one direction for the whole page
- gradients between neighbouring hues with fine grain, so that they read as light and not as paint
- glass only above something worth seeing through
- text on the calm part, contrast measured at the weakest spot
- glow on one element, the one that matters; everything else flat, or the effect has nothing to stand out from

## 6. The cheap twins

Every look has a twin that generators hand in by the thousand. The difference is never the idea, always the values.

| The twin | What the real one does |
|---|---|
| Rounded white cards on grey, each with an icon, a number and a tiny chart | One tile carries the screen. The others take the form their content asks for. No icons in circles |
| Near-black with neon green, glass panels, glowing borders | One lit colour under 5% of the area, hairlines, and data worth lighting |
| Violet to blue gradient, white cards on top | One field of light in neighbouring hues, grain in it, nothing else coloured |
| Cream page, high-contrast serif, terracotta button | Paper that is nearly white, a real object, type that stays out of its way |
| Small pill, centred headline, two buttons, three cards, a row of grey logos | The headline is news, the product itself is on the first screen and works |
| Tiny capitals, monospace captions, facts strung together with dots | Words in sentence case at 15 px that somebody can read |
| Clip art of the subject, stickers, fake paper, hand-drawn arrows | A photograph, the real interface, or type. See [pictures.md](pictures.md) |

Rejecting one twin usually brings in the next. Compare with the recipe, not with the list.

## 7. Write it down

Put the result into `DESIGN.md` in the project (template: [../assets/DESIGN.md](../assets/DESIGN.md)): the look and its six decisions, the middle, the signature, agreed exceptions. If the project already has such a file, read it first and extend it. The next session, person or tool starts from there, and later "project decisions" can be told from accidents.

Turn the direction into two or three promises that can be checked on the finished screen: "the lane plan is the first thing you see at any width", "orange appears only on what is full". Check them in the render, or better, let someone who did not build it check them.

## Tests by eye

On a screenshot, not on the code.

- **Level**: put it beside [`assets/level.webp`](../assets/level.webp). Which one looks more expensive, and because of what: size, weight, spacing, picture, colour? Repair that reason, not everything.
- **One second**: what is it, and what is the one thing? If a picture has to be explained, it goes.
- **Cover**: hide the name and the navigation. Does the first screen still say what this is about?
- **Swap**: put in another company's name and text. Still fits? Then the middle is not theirs yet.
- **Neighbour**: the last project in this look, side by side. Could they be confused?
- **Blur**: which spot remains? It should be the middle or the main action.
- **Mute**: remove the accent colour. Does the order still stand?
- **Subtract**: remove one element at a time. If nobody would miss it, it goes.
- **Insider**: would someone from the trade nod, or smile at the wrong detail?
