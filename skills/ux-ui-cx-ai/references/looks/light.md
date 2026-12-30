# Soft light

A pale room and one field of light with fine grain. The light is the only colour and it means something: how the night went, whether somebody listens, what time it is. Everything else is quiet and round.

**Start**: `node scripts/start.mjs page.html --look light --hue 28 --parts statement,light,figure,glass,prompt,chips,dock,press,curve,screen,note`

## Values

| | |
|---|---|
| Room | 96.5% light with a breath of violet or the accent's opposite; tiles 99% |
| The field | one per screen, from 30 to 100% of it. Neighbouring hues, 20 to 60 degrees apart, light end 97%, strong end 68 to 76%, grain at 28 to 40% |
| Corners | 36 px, parts 22, controls round |
| Headline | 68 to 84 px, weight 400, line height 1.06 |
| Figure on the light | 96 to 144 px, weight 300, almost black in the accent's hue |
| Space | generous: 28 px inside tiles, half of the screen may stay empty |

## Five first screens

**Somebody listens.** An orb of 420 to 560 px, right of the middle or behind the lower half of the headline. Left the sentence. At the foot, in the middle, the prompt, 640 px wide, with three ready questions above it. The orb answers: calm while waiting, tighter while listening, brighter when the answer comes.

**The day as light.** The field fills the screen as a sky (`light dawn`) and stands for the hour or the result. On its calm part one figure and one sentence, below it a curve over the day, a white tile hanging over the edge with the next step.

**The page of a product.** Headline and one button on the pale ground at the upper left. The field lies in a panel of 36 px corners over the full width, 520 px high, and carries a phone or a prompt cut by its lower edge.

**The light between.** Two pale columns of text, 4 of 12 each, stand at the outer edges. Between them the field of light runs from top to bottom as a tall window with corners of 36 px. Left what was, right what comes next, the button under the right column.

**Light in one tile.** A bench of pale tiles with narrow seams, each in the form its content asks for. One of them, 5 of 12 columns and the full height, holds the field of light with the figure and the act; the others stay flat and quiet and carry the data. The light moves when the value moves.

## Type

Latin: Figtree, Outfit, Parkinsans, Albert Sans, Hanken Grotesk. With Cyrillic: Mulish, Onest, Manrope, Commissioner. Round but not childish; weight 400 for the headline, since 300 dissolves in the light.

## Colour

Warm light (20 to 60) for people, sleep, food and voice; cold light (200 to 260) for focus and analysis; green (140 to 170) for the body. Violet to blue is what everybody expects from an assistant, so take it only with a reason. The light changes with content: by the hour, by the result, by the voice. If it never changes, it is wallpaper, and this is the wrong look.

## Picture

The light is the picture. Photographs of people only cropped close and in the same warmth. No sparkles, no robot, no brain, no floating glass spheres in a row.

## Movement

The light blooms in 1.8 seconds and then drifts very slowly, 12 to 18 seconds for one way, behind everything and never behind small text. It answers the person within 200 ms. Give it a still version for reduced motion and a pause if it moves for more than five seconds.

## On a phone

The whole screen is the field, the figure stands in the upper third, a white sheet with corners of 32 px holds the rest from 60% down. The dock is glass.

## Falls apart when

- two fields of light fight on one screen, or every card has one
- the gradient jumps over the colour circle: pink, blue, yellow. Stay within 60 degrees
- text stands where the field is strongest. Measure it; `look.mjs` samples the weakest spot
- there is no grain, and the light shows bands
- the calm hides the facts. The number, its unit and what it means come first

## To vary

`--turn 60` is bolder, 12 almost one colour. The orb belongs to voice, the sky to time, the plain field to results. A dark room (`deep` page) makes it a night version.
