# Stage

The room is black, one thing is lit. Few words, a lot of dark, and an edge of light that shows the form. For something that deserves a moment of silence before the price.

**Start**: find or make the object first ([pictures.md](../pictures.md)), then `node scripts/start.mjs page.html --look stage --hue 230 --parts horizon,statement,figure,pic,index,press,strip,screen,macro`

## Values

| | |
|---|---|
| Room | 10% light, almost no hue; tiles 16% |
| Object | 55 to 80% of the screen's height, lit from one side or from behind, its dark parts sinking into the ground |
| Headline | 96 to 120 px, weight 300, line height 1, white and grey |
| Figures | 180 to 300 px, weight 200, one per chapter |
| Text | 17 to 19 px at 72% light, no more than two lines at once |
| Light | one source, one colour, at the edge of a form. 3 to 10% of the screen |

## Five first screens

**The horizon.** The edge of a very large dark sphere crosses the screen at 62% of its height with light behind it (`horizon`). The sentence stands above it in the middle or at the left, one white button. It needs no photograph and suits a launch, a sound, a service at night.

**The object.** The thing on the axis, wider than two thirds of the screen, its foot cut by the fold. The sentence above it on the black, 120 to 140 px. One flag on the detail that makes it special. In the lower corners, on its floor, two lines of facts at the left and the act at the right: the free times, the price, one button.

**The number.** One figure of 240 px, the unit small, one sentence. Then the next chapter. Good for a machine whose argument is a measure: 14 hours, 38 dB, 0.2 mm.

**The edge.** The object stands at the right edge, only its outline drawn by the light from behind, two thirds in the dark. The sentence at the lower left, one button. The light goes on when somebody touches the object's name.

**The row.** Three or four objects of the same family stand on one dark floor at their true sizes, one of them lit. Name and price of the lit one stand below in one line, a step to the side moves the light.

## Type

Latin: Hanken Grotesk, Zalando Sans SemiExpanded, Albert Sans, Host Grotesk. With Cyrillic: Inter Tight, Jost, Manrope, Geologica. Weight 200 only from 120 px up. Generous, never condensed.

## Colour

The light has the colour, nothing else. Cold (200 to 260) for precision and night, warm (30 to 70) for sound, craft and engines. Metal and glass bring their own. The button is white.

## Picture

A photograph on black (`photo.mjs "… dark background"`), the client's render, or the product's own screen glowing in the dark. Raise the contrast until the ground of the picture and the page are the same black, or let the edge fade with a mask. Never put a rectangle of slightly different black on the page.

## Movement

This is the look for a real sequence: dark for 200 ms, light rises along the edge in 1.4 seconds (a photograph on black takes `data-enter="lamp"`), the words come line by line, the button last, all within 2.4 seconds and readable from the first second. While scrolling, chapters hold still for one screen height and the object turns or opens; people keep control of the pace.

## On a phone

The object goes above, the words below it on plain black. Figures at 120 to 150 px. Shorten the sequence by half.

## Falls apart when

- there is no strong object and no light: a black page with white text is just dark
- glow stands around buttons and cards. Light belongs to one edge
- the greys drown. Second text at 72% lightness
- the show delays the price, the date or the order. They have a fixed place in the header
- the page is long. Four to six chapters, then specifications on a light ground

## To vary

The light's height and width: a flat horizon is a planet, a narrow one a stage. One warm lamp from above in place of the horizon. After the black part turn over into Paper for the facts, with the same typeface.
