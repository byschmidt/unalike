# Big voice

Type is the picture. One grotesque at the size of a poster, one flat colour, photographs in hard rectangles, and a strict grid that you can feel. It is loud, so it says little.

**Start**: `node scripts/start.mjs page.html --look voice --hue 27 --parts index,pic,strip,press,chips`

## Values

| | |
|---|---|
| The word | 160 to 250 px, weight 500, line height 0.86, tracking -0.05em, from edge to edge |
| Text | 17 px, short columns of 32 to 40 characters, hanging from the grid |
| Grid | 12 columns, 20 px margins, 1 px seams, corners 0 everywhere |
| Colour | white, black and one flat colour that takes whole sections: 0% here, 100% there, never 20% |
| Gaps | 140 to 200 px between chapters, none between pictures |

## Five first screens

**The name over everything.** The name or the title of the season runs over the full width, cut by nothing, at the top or at the foot. A photograph in a hard rectangle, 5 to 7 columns wide, overlaps it. In the remaining columns three or four facts at 17 px: dates, place, price, how to come.

**One sentence.** The whole screen is a sentence of 8 to 14 words at 112 to 140 px. The last words are the link. No picture, no button beside it. The colour floods the ground.

**The index.** A list of 6 to 10 lines at 72 to 96 px: works, films, speakers. The line under the pointer is black, the others rest in grey at 3:1 or better, and its picture appears in a fixed place. On touch the pictures stand in the list.

**The word that turns.** One word of 5 to 9 letters stands upright along the left edge over the full height. The other 9 columns hold what people came for in 24 px on the flat colour, on three lines of the grid.

**The picture in the sentence.** A sentence at 96 to 120 px fills the screen, and in place of one word stands a photograph, as high as the letters and sharp at the corners. Without a photograph that place holds a live number.

## Type

Latin: Archivo from narrow to wide, Special Gothic, Mona Sans and Hubot Sans in their wide cuts, Big Shoulders, Anybody, Boldonse for one word. With Cyrillic: Sofia Sans Extra Condensed, Roboto Flex (width 25 to 151), Oswald, Unbounded, Inter Tight at 600. Set the actual word before you decide: at this size every letter pair counts, and `letter-spacing` may need a value for single pairs.

## Colour

One flat colour with a will: vermilion, cobalt, yellow, pink, grass green, deep red. It floods a chapter and then disappears. Text on it is black or white, whichever reaches 4.5:1. Photographs are black and white, or all from one series.

## Picture

Documentary, hard flash, faces and hands at work, cropped to rectangles that keep to the grid. Pictures may touch each other. If there are none, stay with type: a poster does not need a stock photo.

## Movement

Lines rise out of hidden edges, 90 ms apart, 880 ms each. Pictures open like a shutter. Chapters change colour at once or by a hard wipe. A strip of names may walk by with a pause button. Nothing fades.

## On a phone

The word breaks into two or three lines and stays at 22 to 28% of the width per letter group, 88 to 120 px. Columns stack, the index keeps its size at 40 px. Do not shrink the whole poster: set it again, with a `--size-display` of its own for the phone, because the token stops at about 60 px.

## Falls apart when

- the size is timid. At 72 px this is an ordinary page with a red box
- there are three sizes near each other. Poster, 17 px, and one step between them
- weight 800 and capitals shout on top of the size
- people cannot find when, where and how much. They stand at 17 px in the first screen

## To vary

Width of the letters is the strongest lever: 62% is a newspaper, 125% a car brand. A serif at 200 px (Playfair, Newsreader) turns it into a theatre. Colour first or white first. Corners stay sharp.
