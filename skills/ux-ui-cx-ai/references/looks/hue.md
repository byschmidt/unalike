# One hue

A single colour from almost black to almost white, and nothing beside it. People remember the colour before they remember the name. It looks simple and forgives nothing: every tone has to be exact.

**Start**: `node scripts/start.mjs page.html --look hue --hue 158 --parts statement,seam,figure,bars,curve,range,chips,switch,press,dock,screen,note,roll`

## Values

| | |
|---|---|
| The ladder | 98, 94, 90, 83, 58, 45, 29, 25% light in one hue. Strongest at 83, weakest at both ends |
| Blocks | flat, large, corners 36 px, seams 8 px. A screen shows at least three steps of the ladder |
| Headline | 80 to 96 px, weight 400, line height 1, tracking -0.045em |
| Figures | 110 to 144 px, weight 300 |
| Text | 15 to 17 px, deep tone on pale, pale tone on deep, never grey |
| Buttons | the deepest tone, or the bright one with deep text. One filled per view |

## Five first screens

**The flag.** A deep block over 60 to 70% of the height, 8 px inside the window. In it the headline in the palest tone and one bright button. On its lower edge, half over it, the product: a phone or a panel 480 px wide in the pale tones, cut by the fold. Below, the ground.

**The steps.** Four to six tiles, each one step further on the ladder, from almost white to deep. Every tile says one thing in one form: a figure, a curve, a sentence, a control that works. The bright tile holds the action.

**The bright room.** The whole first screen in the bright tone at 83%, text almost black in the same hue. One object, one sentence, 120 px. Only for a brand that wants to be loud, and only on the front door.

**The split.** The screen is cut upright, not in the middle but at 5 of 12. One side in the deepest step, the other in the palest. The question stands on the one, the answer on the other, and what people choose moves the cut.

**The band.** A pale page. The bright step appears once, as a band over the full width whose height is the value itself: how full, how long, how much. The figure stands on its edge, half in the colour.

## Type

Latin: Bricolage Grotesque, Familjen Grotesk, Funnel Display, Rethink Sans, Onest. With Cyrillic: Onest, Geologica, Golos Text, Unbounded for one or two words. Choose a face with a character of its own; the colour is plain, so the letters are heard.

## Colour

Which hue: take one the competition does not own, and check it at both ends. Yellow (95) turns olive in the depth, which can be beautiful. Blue (255) needs more strength in the pale steps or it looks like office grey. Red (25) fills the page with alarm: use it for culture, not for money. Trouble and success still need their own sign: a word and a mark, plus a small amount of a second colour for real errors only.

## Picture

Flat shapes cut from the ladder, the product's own screen, or photographs with `.pic.tint` so that they take the hue. No full-colour photographs next to the blocks: they break the spell. If photos have to be in colour, use Window.

## Movement

Blocks grow from 0.9 in reading order; numbers count once; a block may change its step on the ladder when its state changes, in 300 ms. Screens slide as whole surfaces of colour.

## On a phone

Strongest here. The upper 45% in the bright or deep tone with one figure of 88 to 104 px, a pale sheet below with the rows, the floating bar in the deepest tone.

## Falls apart when

- a neutral grey or pure black slips in. All greys carry the hue
- text stands on the middle steps (58 to 75%), where neither dark nor light reads well
- the steps are so close that the blocks look like one dirty surface: at least 4% between neighbours
- charts need five colours. Use lightness, hatching and names on the lines

## To vary

Hue and strength change the whole world: 158 is a garden bank, 300 a club, 60 a bakery. Halve the chroma of the pale steps for a quiet, expensive version. `--corners sharp` with Familjen Grotesk makes it a publisher.
