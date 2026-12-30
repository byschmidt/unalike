# Window

You stand in the place. One photograph is the room; the interface is a pane of glass and a few white cards in it. It sells by being there, so everything depends on the picture.

**Start**: find the picture first ([pictures.md](../pictures.md)), then `node scripts/start.mjs page.html --look window --parts statement,glass,pic,seam,figure,switch,chips,press,dock,flag,index`

## Values

| | |
|---|---|
| Photograph | from 60 to 100% of the first screen, 2000 px wide, one light, a calm part where the words stand |
| Frame | the picture sits 8 to 10 px inside the window with corners of 32 px, or runs to all edges |
| Headline | 80 to 104 px, weight 400, tracking -0.04em, white or near-black, two or three short lines on the calm part |
| Glass | white for dark text: `--thick` 48% on a light part, 76% on a dark one, otherwise it turns to dishwater. Black for white text, 38%. Corners 20 |
| Cards | near white, 24 px padding, corners 32, seams of 8 px |
| Accent | small: one mark, one button. The picture brings the colour |

## Five first screens

**The room.** The picture fills the window inside a margin of 10 px. Name and three or four places stand directly on it in the top line. The headline takes the calm part, usually sky or fog in the upper left, in dark ink if that part is light. Lower left three facts as large light figures, lower right a pane of glass 360 to 400 px wide with the decision itself: the dates, the price, the free table, one button with the result in its label. Nothing else.

**Room and desk.** The picture takes 7 of 12 columns over the full height. On the ground beside it stand the name, one paragraph, the facts as large light numbers (area, guests, minutes to the sea) and the decision, always visible while the pictures scroll.

**The view below the line.** Headline on the bare ground, two lines, 96 px. Under it the picture over the full width, cut by the fold, and across its lower edge two or three white cards with live content: the weather there today, the next free hour, the way.

**Two pictures, one seam.** The window is divided by a seam of 8 px into a tall picture of 5 columns and a wide one of 7: the place and the hand at work, or before and after. The headline stands on the calmer one, the decision is a solid white strip under the wide one.

**The strip.** The picture is a band of 38 to 44% of the height across the middle, from edge to edge. Above it only name and places, below it the headline at the left and the decision at the right on the bare ground. Good for a long subject: a shelf, a shore, a street, a table.

## Type

Latin: Manrope, Instrument Sans, Albert Sans, Red Hat Display, Newsreader for places with a history. With Cyrillic: Manrope, Jost, Commissioner, Playfair at weight 300 for a house with ceremony. White type on a photograph takes 500 where black type on paper takes 400.

## Colour

Take the accent out of the photograph: the lamp, the awning, the evening. Greys lean to the same side. If pictures change from page to page, keep the interface neutral and let only the glass pick them up.

## Picture

One series: the same light, distance and height of the eye. First the whole, then the join, then the material, then somebody in it from behind. Crop closer than feels natural. If text has to stand on a busy part, use `.fade` or move the text, never a dark veil over the whole picture. `scripts/photo.mjs` finds pictures without copyright; say in your answer that they stand in for the client's own.

## Movement

The picture opens from its centre line in 1.1 seconds without an inner zoom, the headline rises line by line, the glass arrives last. Between places the picture changes first and the words follow 160 ms later. No slow drifting zoom.

## On a phone

The picture takes the upper 62% to all edges, the headline 40 to 48 px stands on its lower part, the decision is a white sheet over it with corners of 28 px. The button stays in reach.

## Falls apart when

- the picture is weak, dark in the wrong place or obviously from a stock. Take another look, not another filter
- several pictures compete on the first screen
- small grey text stands on the photo. On pictures there are two sizes: 16 px and headline
- every card is glass. One pane; the rest is solid
- the price or the free dates are missing. A beautiful place without them is a poster

## To vary

`--corners sharp` with a serif makes a gallery of houses, `round` a travel app. Dark glass and an evening picture turn it into a club or a restaurant. A map or a floor plan can take the photograph's place on the second screen.
