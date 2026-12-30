# Direction: a face of its own

Open this when something new gets its face, when a brand has no visual language yet, or when a design works but looks cheap or like everybody else's. Rules served: B1 to B3, C4, C5, T2.

Contents: [Its own face](#its-own-face), [The middle](#1-write-down-the-middle), [A sign of its own](#2-find-a-sign-of-its-own), [Ideas](#3-ten-ideas-three-sketches-one-survives), [Palette, type, form](#4-palette-type-and-form-from-the-idea), [Habits of this skill](#5-the-habits-of-this-skill), [The finished looks](#6-the-finished-looks), [A brand exists](#7-a-brand-exists), [An effect is wanted](#8-the-brief-asks-for-an-effect), [Cheap twins](#9-the-cheap-twins), [Write it down](#10-write-it-down), [Tests by eye](#tests-by-eye)

## Its own face

Many people use this skill. If it handed out a style, there would soon be a thousand products with the same face, and each would look like nobody in particular. So the face comes from the subject every time. What the skill brings is the finish: clear order, large contrast in size, exact edges, readable colour, calm movement, honest words.

| | Comes from | For a swimming pool |
|---|---|---|
| **What is on it** | the subject: its real object, numbers, scale, words, moment | eight lanes, who swims in which, how warm the water is, when it gets quiet |
| **What it looks like** | the same subject: its materials, marks, light, custom | painted depth numbers, lane ropes in two colours, wet tile |
| **How well it is made** | [craft.md](craft.md) and measuring | sizes, spacing, contrast, states, movement |

Two mistakes lie on either side. **Costume** decorates: wheat ears, paper texture, letters that look baked. **The uniform** is worse and harder to see, because it looks good: grey ground, pale tiles, a thin giant number, one card that glows. It would suit a bank, a gym and a graveyard.

## 1. Write down the middle

Three lines, before any colour:

1. **The one thing** this screen is about: an object, a number, a sentence, a person, a place. It will be the largest thing on it, two to ten times larger than feels normal.
2. **The scale this trade thinks in**: hours of a shift, degrees, laps, doses, metres of shelf. It often becomes the working part in the middle: the axis, the map, the control.
3. **The feeling**: from what people feel when they arrive, to what they should feel when they leave.

If you can search, look at the trade itself: its tools, its forms, its units. An insider should nod at the details.

## 2. Find a sign of its own

Good values make a page well made. They do not make it belong. For that you need one thing that could not move to another product by changing the words, and it has to carry meaning.

Look for something people there already read without a legend:

- **a state they see in the material**: dough that has risen, ink that is still wet, ice that bears
- **a mark they make**: chalk on a crate, a knot in a rope, a stamp, a coloured thread
- **a form their things have**: the ticket, the drawer, the key board, the pattern sheet
- **a custom of the place**, in its own drawing and colours

Then test it with three questions:

1. **Does it tell something?** It shows a state, a kind, an amount or a choice. If it only decorates, it is costume.
2. **Does it return?** It works in at least three spots: the first screen, the control people use, a small mark in a list, the message or the package at the end.
3. **Does it say one thing?** One colour or form, one meaning, everywhere.

Without photographs this is the best answer there is: draw the things as a set, with one hand, one line and few colours.

## 3. Ten ideas, three sketches, one survives

Do this before you open a look, a skeleton or a part. The cards from `cards.mjs` give three places to look, three pairs of eyes and three ways to use the screen. Ten ideas in one go, one line each. A line says what somebody sees from three metres away, and what it tells them. Asking yourself to be bolder does not help; another place to look does.

Then strike:

- the one that fits another trade after changing the words
- the one you could describe with words from this skill alone: "big number, tiles, one accent"
- the one that needs an explanation
- the one that uses what the cards forbid

If none is left, go back to the facts and not to a style. Draw the obvious idea too, if the client is sure to ask for it: seen beside the others it either wins honestly or stops being asked for.

Keep three from three cards and build a rough first screen of each. They must differ in ground, layout **and** type. Two versions of one layout in two colours are one idea. The mood board shows them side by side, and the person chooses. Nobody there? Take the one that tells most without words and still has something to do at the foot of the page.

A tool for all day needs this as much as a front door. Its idea is smaller and works harder: how a state looks, what stands in the middle, which form a row has. An idea never costs a click or a second look.

If the business has one real number that changes during the day (the tide, the free seats, the hours until the oven opens), let it drive the sign: one CSS property set once, read everywhere.

## 4. Palette, type and form from the idea

| Decision | How |
|---|---|
| **Ground** | The first thing people see and the first that makes products alike. Take it from the material, the light or the place: it may be white, dark, strong or soft, but not pale grey out of habit |
| **Colours** | As many as there are meanings, usually one to four, each with one meaning everywhere. An obvious colour is fine when it tells something: dark for wet, red for danger. A colour that needs a reason in the reply is the wrong one |
| **Typeface** | A voice, not a default. Write down how the subject would speak (blunt, exact, warm, official, playful), then set the real headline and a real number in three faces that differ from each other: [typefaces.md](typefaces.md). Heavy, narrow, wide, serif and slab are as good as thin and neutral |
| **Form** | What shape a thing has here: a ticket, a drawer, a strip, a tag, a plain line. Tiles are one form among many. Corners follow from it |
| **Layout** | From the order of questions and the shape of the middle. [layouts.md](layouts.md) lends measures once you know what goes where |
| **Movement** | The sign changes state in front of your eyes: it soaks, tightens, tips over, fills |

Then start with your own colours. All other roles, with the contrast they need, are worked out from the ground:

```bash
node scripts/start.mjs page.html --ground "#dfe9e4" --ink "#10261f" --accent "#a8380f" --signs "deep:#0f5c6e,shallow:#8fd3d6" --font "Bricolage Grotesque" --weight 700 --corners sharp
```

## 5. The habits of this skill

These come back in every project if nobody stops them. Each is good once. Together they are the uniform.

- a headline in two tones, first half pale, second half dark
- a pale grey ground with nearly white tiles a few pixels apart
- one number, very large and very thin, as the hero
- one card with a glowing gradient and a dark button in it
- a pink, coral or orange accent on neutral grey
- a ruler with ticks, hatched bars, a floating bar of pills
- four phones side by side under one sentence

**At most one of them per product**, and only if you can say what it does here that nothing else would. Two or more: change the layout first, then the ground, then the type. `cards.mjs` forbids one of them each time and compares with your last works.

## 6. The finished looks

Eight looks lie ready in [`assets/looks.css`](../assets/looks.css), each with a recipe. They are examples of finish and a safety net, never the starting point. Use one when

- the brief names such a style, or a brand already lives in it
- it is a small internal tool or a quick prototype where nobody asks for character
- an honest search gave no idea, and you say so in the answer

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

Strike what you cannot feed: Window without a photograph is a grey page. Strike what hurts the use: dark is wrong for daylight and long reading. If two are left, the client picks, or the draw does: `node scripts/draw.mjs "look: scope | hue | paper"`. Then move ground, hue, greys (`--n`, in `start.mjs` `--grey`), typeface, corners and density away from the recipe, at least four of the six, and still bring the sign. Big voice stays `sharp`.

One look per product. The website and the tool behind it may use two, if they share hue, typeface and wording. Inside a page one section may turn over into its dark version (`deep`), which is not a second look.

## 7. A brand exists

Their colours, typeface and logo are fixed. Everything else on this page still applies: the middle, the sign, the three ideas. Put the brand into the roles: its colour as the ground, as `--accent` or, if it is dark and calm, as `--invert`. If white text fails on the brand colour, put near-black ink on it or use it as an area without text. `node scripts/color.mjs roles <accent>` writes both themes with every pair checked. An existing `DESIGN.md` or design system wins over everything here.

## 8. The brief asks for an effect

Someone who asks for gradients, glass, glow or neon gets them, well made. All four exist as parts: `light`, `glass`, `horizon`, and the lit colour of Scope.

- one light source and one direction for the whole page
- gradients between neighbouring hues with fine grain, so that they read as light and not as paint
- glass only above something worth seeing through
- text on the calm part, contrast measured at the weakest spot
- glow on one element, the one that matters; everything else flat, or the effect has nothing to stand out from

## 9. The cheap twins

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

## 10. Write it down

Put the result into `DESIGN.md` in the project (template: [../assets/DESIGN.md](../assets/DESIGN.md)): the idea in one sentence, the sign and what each colour means, ground, type, form, agreed exceptions. If the project already has such a file, read it first and extend it. The next session, person or tool starts from there, and later "project decisions" can be told from accidents.

Turn the direction into two or three promises that can be checked on the finished screen: "the lane plan is the first thing you see at any width", "orange appears only on what is full". Check them in the render, or better, let someone who did not build it check them.

## Tests by eye

On a screenshot, not on the code.

- **Level**: put it beside a page you admire. Which one looks more expensive, and because of what: size, weight, spacing, picture, colour? Repair that reason, not everything.
- **One second**: what is it, and what is the one thing? If a picture has to be explained, it goes.
- **Cover**: hide the name and the navigation. Does the first screen still say what this is about?
- **Swap**: put in another company's name and text. Still fits? Then the middle is not theirs yet.
- **Neighbour**: put it beside the last project. Could they be confused? Then it wears the uniform: go to [the habits](#5-the-habits-of-this-skill).
- **No words**: blur the text until it cannot be read. What remains should still belong to this subject.
- **Blur**: which spot remains? It should be the middle or the main action.
- **Mute**: remove the accent colour. Does the order still stand?
- **Subtract**: remove one element at a time. If nobody would miss it, it goes.
- **Insider**: would someone from the trade nod, or smile at the wrong detail?
