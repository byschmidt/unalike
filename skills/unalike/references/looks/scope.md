# Scope

A dark room with one good display. Almost black, hairlines, one lit colour, and something alive that fills the frame: a map, a curve, a field of points. People watch it, often at night, and look up when it lights.

**Start**: `node scripts/start.mjs page.html --look scope --parts statement,figure,ruler,track,bars,band,gauge,flag,curve,switch,chips,press,glass,note`

## Values

| | |
|---|---|
| Ground, tile, raised | 15, 19 and 25% light with a breath of blue. Never pure black, never dark blue |
| Lines | 1 px at 28% lightness. They carry the structure; boxes do not |
| Corners | 14 px for tiles, 8 for parts and controls |
| Headline | 52 to 68 px, weight 300, tracking -0.035em; inside a tool 28 px |
| Figures | 64 to 140 px, weight 300, white; units in soft grey |
| Text | 15 px at 72% lightness for the second voice, white for the first; codes and coordinates in a monospace of the same height |
| Lit colour | under 5% of the area: the curve of today, the one selected thing, the live mark. Black text on it |

## Five first screens

**The field.** Map, chart or point field from edge to edge with nothing around it. A rail of 72 px on the left with named places, a line of 56 px at the top with the site and the hour. Upper left the statement of the hour in 28 to 36 px, lower left one figure, on the right a panel of 340 px for the selected thing. At the foot a strip of 104 px with a ruler for time. Keep the middle 60% free.

**The terminal.** Three columns: 272 px list, the free middle with the curve, 320 px for the act. Seams of 4 px, tiles without titles where the content explains itself. Prices and rows in tabular digits, 32 px high. The act sits lower right, always in the same place.

**Front door of a technical product.** Statement of two lines at the upper left on the bare ground, one light button beside it. From 46% of the height down the product runs over the full width, live, its lower edge cut by the fold. Under it four facts on one line, each with a hairline above.

**The dial.** One round instrument, 560 to 640 px, in the middle: a day, a turn, a compass. Hairlines and ticks, the lit colour on what is now. Values stand at the rim where they belong, lists only at the foot in one line.

**The stack.** Five to eight thin curves lie above each other over the full width, 64 to 88 px each, sharing one time axis. The one that needs attention is lit, twice as high and carries its sentence and its act.

## Type

Latin: Geist, Funnel Display, Hubot Sans, Mona Sans, Zalando Sans. With Cyrillic: Geist, Sofia Sans, Roboto Flex, Golos Text for dense rows. For codes: Geist Mono, JetBrains Mono, Martian Mono. White on black looks bolder than black on white: take one weight less.

## Colour

One lit hue: lime, ice, amber, mint, coral. Everything else is white, three greys and the ground. Trouble needs its own sign: a filled mark and a word, in the lit colour if that means "look here", otherwise in red. If the lit colour means good news, it may not mean danger as well. Data in several series: one lit, the others in greys of different lightness, each named at the end of its line.

## Picture

The live field. A map loses its labels and roads until only what matters is drawn. A curve gets its axis values on the line, a dashed future and a flag with the cause at its bend. No photo of a control room, no globe of dots.

## Movement

The field is there at once; the curve draws itself from left to right in 1.1 seconds; the value counts with it; the panel comes last. Afterwards only data moves: a new point pushes the line, the live mark breathes once every two seconds and stops when somebody looks.

## On a phone

One figure, one curve, one list. The map takes the upper 55%, a sheet the rest. The panel of the selected thing becomes the sheet.

## Falls apart when

- everything glows. One lit thing per screen, glow only on the stage
- the greys are too dark to read: second text at 72% lightness, not at 45%
- panels of glass float over an empty ground. Glass needs the map behind it
- it is used for a shop, a form or a long text. Those people want paper

## To vary

Hue 128 with sharp corners is a workshop, 85 (amber) a radio studio, 195 (ice) a clinic at night. `--corners round` and a map make it a consumer app. A light counterpart is Instrument with the same hue.
