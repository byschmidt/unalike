# Paper and object

Bright paper, thin lines, and the thing itself. Nothing competes with it: no colour, no card, no slogan. It looks like a good catalogue because it does the same job, showing something so well that the price can stand beside it.

**Start**: find the objects first and take them out of their backgrounds ([pictures.md](../pictures.md)), then `node scripts/start.mjs page.html --look paper --parts statement,pic,index,chips,switch,press,path,strip,figure`

## Values

| | |
|---|---|
| Ground and cells | 97.5% light, cells 95.5 or the same as the ground with a 1 px line at 87% |
| Corners | 0. Or 12 px with gaps of 10 px in place of the lines; not both |
| Object | 45 to 65% of the first screen's height, cut out or shot on white, standing on something: a contact shadow 4 px high and a soft one 60 px wide |
| Headline | 72 to 104 px, weight 400, tracking -0.035em; or no headline and the object alone |
| Facts | 15 px, name and price on one line in the same size, never bold red |
| Accent | 1 to 3%: the selected variant, the state of an order. The button is black |

## Five first screens

**One object.** The thing in the middle, as large as the height allows. Its name in 96 px behind or beside it. In the four corners four facts of one line each, such as weight, material, days to make, price. A line at the foot holds the button with the price in it.

**The shelf.** A grid of hairline cells, 4 columns, 340 to 480 px high, objects at their true relative size on one floor line. One lead object takes 2 by 2 cells and is cut by the fold. Name and price under each at 15 px. The head of the page counts: "Vases" in 160 px with a small raised 48, filters as words on its baseline at the right.

**The sheet.** Object on the left half on the paper itself, on the right the decision: name, price, the choice of version with its name written out, size, one button over the full width, then the hard facts as a table. Half and half, separated by a line.

**The detail.** One part of the thing, three times larger than life, enters from the right edge and is cut by it: a stitch, a hinge, a crust. The words keep to the left 5 columns, small, with much paper around. The whole thing appears once, 160 px high, at the foot.

**Laid out.** All parts of the thing lie apart on the paper, seen from straight above under one light, with a hairline and a word to each. The name stands small in a corner. A part that is touched gives its price or its use at the line.

## Type

Latin: Hanken Grotesk, Schibsted Grotesk, Instrument Sans, Young Serif or Instrument Serif for one line. With Cyrillic: Golos Text, Commissioner, Inter Tight, Source Serif 4, Literata. The type stays out of the way: two sizes for almost everything, 15 px and the headline.

## Colour

The objects bring it. Greys lean to warm (95) for ceramics, wood and food, to neutral for metal and glass. An accent, if any, is a printing colour: ultramarine, vermilion, bottle green, used flat.

## Picture

All from one series: the same height of the camera, the same light from the same side, the same share of the frame. Cut-outs stand in `pic stand` on their own shadow; pictures on white can go into `pic cut`, which multiplies them into the paper. Follow each object with its join, its material at 1:1 and the room it lives in. For objects with a past the open museum collection in `scripts/photo.mjs --from art` is excellent.

## Movement

Very little. A hovered object lifts by 6 px and its second view replaces the first at once; filters rearrange the shelf with `morph()`; the add button turns into a counter in place. No reveals while somebody browses.

## On a phone

Two columns with 1 px lines, or one object per screen height with the name and price at its foot. The buy line is fixed at the bottom, 64 px, and gives way when the button in the page is visible.

## Falls apart when

- the pictures come from five photographers. Convert them: same crop, same ground, `.mono` if nothing else helps
- lines are too dark. At 87% lightness they are edges, at 70% they are a table
- everything is centred and small. The object fills its cell to 80%
- price, delivery and what is in the box wait behind a click

## To vary

A serif for the headline and warm paper is a pottery, a condensed grotesque and cool paper a hardware shop. Turn one row over with `deep`. Replace the lines by gaps and `--corners small` for a younger shop.
