# Instrument

A clean bench with good tools on it. Quiet light grey, tiles a shade lighter, black for everything that works, one hot colour for the thing that needs a person. The calm is the point: people live in it for hours.

**Start**: `node scripts/start.mjs page.html --look instrument --parts statement,seam,figure,light,glass,track,ruler,cells,bars,switch,press,dock,note,roll`

## Values

| | |
|---|---|
| Ground, tile, raised | 91, 96 and 99% light, almost neutral. The step in tone is the only separation: no frames, no shadows |
| Seam and padding | 6 px between tiles, 24 px inside, 10 to 28 px at the window's edge |
| Corners | tiles 28 px (squircle where the browser can), parts 12, controls round |
| Headline | 64 to 76 px, weight 300, line height 1.02, tracking -0.04em |
| The figure | 120 to 150 px, weight 300, unit at 19 px beside its foot |
| Text | 15 px, titles of tiles 19 px in weight 500, small print 13 px |
| Hot colour | 3 to 8% of the first screen, in one lit card and in marks for what is late |

## Five first screens

**News, then the bench.** Navigation as a floating bar in the middle of the top line. Below it, at the left edge, the news and two lines: what is known, quiet; what needs somebody, black. Then a seam of tiles: 8 of 12 columns, 440 to 480 px high, for the working part on its real scale (hours, metres, floors); 4 of 12 for the one lit card with a figure, one sentence and one glass pane holding the action. The next row starts above the fold and is cut by it.

**One instrument.** A single tile over the full width, 600 to 680 px high, with the object, plan or curve in the middle and 60% of the area free. Controls stand at its edges as small raised panels 280 to 320 px wide. The news shrinks to 28 px in the tile's upper left corner, the figure stands in the lower left one.

**List and answer.** 7 of 12 columns of rows, 56 px each, with the deciding value set in black. 5 of 12 the selected thing in a `deep` tile with a figure and its action. The row stays marked while its detail is open.

**The scale upright.** The trade's scale stands upright through the whole height at the left third: floors, degrees, hours from morning to night. What happens hangs on it to the right as short lines of text with one figure each. No tiles at all, the bench itself is the surface. The act stands at the foot on a black bar.

**One question, one answer.** A quiet page with 70% air. One figure of 150 px at the lower left, the sentence that explains it beside its foot, the control that changes it under both over 8 of 12 columns. The hot colour is only on the handle. The table with the details starts at the fold.

## Type

Latin: Inter Tight, Host Grotesk, Geist, SUSE, Hanken Grotesk. With Cyrillic: TikTok Sans, Inter Tight, Geist, Sofia Sans, Onest. Light weights belong to sizes from 48 px up; text below 24 px stays at 400 and 500. Tabular digits everywhere.

## Colour

Hot means hot: orange, vermilion, magenta, acid green. Yellow only in marks smaller than a hand's width. A blue accent turns this look into any other office tool; if the brand is blue, make the lit card blue and keep the marks for trouble in a second, warm colour with a word beside it. Hatched is planned, black is happening, pale is over.

## Picture

The data is the picture. Draw time, stock, load or distance as one large instrument: ticks, tracks, cells, needles 1 to 2 px wide, labels on the line and no legend. A photograph appears at most once, cropped hard, inside a tile.

## Movement

Lines of the headline rise, tiles grow from 0.92 in the order of reading, spans wipe in from the left, the light blooms last. At rest after 1.2 seconds. After an action the number in the headline rolls, the mark changes its colour and the note offers the way back.

## On a phone

The headline stays large (36 to 44 px) and loses its second indent. The lit card comes first, then the scale, shortened to the hours that matter. The bar of places floats at the bottom.

## Falls apart when

- every tile has the same shape: title, number, small chart. Give each the form its content asks for, and one of them two thirds of the width
- the grey text sinks below 4.5:1. `--quiet` is for 24 px and more
- the hot colour spreads to buttons, icons and links. Buttons are black
- whole rows or several panels are filled with it. Three late things are three marks and one lit card. Saturated yellow over a third of the screen is a warning sign and not a tool
- nothing overlaps the fold: the page looks finished and small

## To vary

`--corners small` makes it a laboratory, `round` a consumer product. Grey `--n` 250 is cooler and more technical, 80 warmer. The working part changes everything: a plan of the building, a clock face, a shelf, a queue.
