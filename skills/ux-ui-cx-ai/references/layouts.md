# Layouts: whole screens with their measures

Open this when words and look are there and the screen needs a skeleton. Rules served: F1, F2, F12 and L.

1. Find the need in the table, read Shared measures and that layout.
2. Its middle is a placeholder. Put in the subject's own scale, object or paper: the tide table, the firing curve, the seating plan.
3. Change at least one large proportion or the order, for a reason in the subject: 9 to 3 in place of 8 to 4, the figure before the picture.
4. Never fill a region because the skeleton has it. An empty one goes, and its neighbour grows.

| People come to | Layout | Looks |
|---|---|---|
| see what today needs | [Day at a glance](#day-at-a-glance) | instrument, hue |
| steer one of many units | [Map or object in the middle](#map-or-object-in-the-middle) | scope, instrument |
| decide case by case, change settings | [List with a detail](#list-with-a-detail) | instrument, hue |
| help the worst first | [Board by urgency](#board-by-urgency) | instrument, scope |
| see how long money lasts | [Money overview](#money-overview) | hue, instrument |
| watch and act all day | [Terminal](#terminal) | scope |
| make something in rounds | [Editor or generator](#editor-or-generator) | instrument, scope, light |
| check their day | [Home of a daily app](#home-of-a-daily-app) | hue, light, window |
| know if a value is good | [One measured value](#one-measured-value) | hue, light, scope |
| follow or find something | [Map with a sheet](#map-with-a-sheet) | instrument, scope, hue |
| set one thing, book one time | [Device or booking page](#device-or-booking-page) | instrument, window, paper |
| say it with busy hands | [Speak and check](#speak-and-check) | light, instrument |
| take one serious decision | [Pay or approve](#pay-or-approve) | hue, instrument |
| start with an app | [First use](#first-use) | the app's own |
| test a tool or an AI | [Product you can try](#product-you-can-try) | instrument, hue, light |
| want one object | [Object-led page](#object-led-page) | paper, stage, window |
| find somebody for a job | [Small firm](#small-firm) | window, instrument, voice |
| visit a show, hire a studio | [Studio or exhibition](#studio-or-exhibition) | voice, hue, paper |
| compare offers | [Price page](#price-page) | the site's own |
| choose by eye | [Catalogue](#catalogue) | paper, window |
| decide on one thing or place | [Product, room or property](#product-room-or-property) | paper, window |
| see something new | [Launch or showcase](#launch-or-showcase) | stage, voice |

## Shared measures

- What people decide by, price and action included, ends above 760, on a phone above 640: browser bars take the rest.
- Work screens: 24 from the window's edge, top line 48. With three columns the page is `100dvh` high and only its lists scroll. People choose left, look in the middle, act right. Below 1100 wide or 600 high, zoomed windows included, the page scrolls.
- On a phone the upper half is read, the lower half pressed. A fixed action at 752 hangs 36 above the bottom edge. The `dock` covers the last 100 px. Side columns become sheets or pages.
- Front doors, shops and launches stand in `.page`, 1360 wide. Heights include the air: 120 to 180 above a chapter, none between pictures. Each chapter has one large thing, words from 56 px or a picture at least 7 columns wide. Rows take 8 columns, their heading the 4 at the left. Questions are such rows too, before the last chapter.
- `.tile` and `.deep` come with the part `seam`. On `deep` use `press hot`. Two tiles side by side on a phone need `grid-column: span 6` in `@layer page`. A `flag` writes to the right of its pole: keep 200 free there.

Numbers without a unit are px. Frames and sketches run in reading order. The number at the left is where a row begins, for whole pages the height of the chapter. Parts go behind `start.mjs --parts`.

## Work screens, 1440 by 900

### Day at a glance

For a tram depot, a ferry terminal. Parts: `statement,dock,seam,light,track,figure,press,note`

```
 24  name          [places as a dock]            person
104  Fourteen trams are out.
        Two have no driver after 16:00.
288  [the day on its scale, 8 of 12]  [the case, 4 of 12]
752  [next]     [stock]     [handover, cut by the fold]
```

**Frame.** The news is 64 to 76 px, the middle row 456 high. Left one `track` for each vehicle or person, one `now` line through all. Right a `lit` tile: figure, reason, the one action. Quiet day? The case goes, the scale takes all twelve.

**Phone.** News, case, then only the six hours around now.

**Trap.** Equal number tiles push the day below the fold.

### Map or object in the middle

For a wind farm, the rig above a stage. Parts: `seam,glass,flag,figure,press`

**Frame.** The picture fills the window, two thirds of it stay bare. Panels float 16 from the edge. Upper left the news, 28 to 36 px. Right, 340 wide, the chosen unit: state in words, one figure, commands at the foot. Below, a strip 104 high, every unit a tile, the worst first.

**Phone.** [Map with a sheet](#map-with-a-sheet), the strip as a list.

**Trap.** Panels pile up until the map is a stamp. Opening one closes the other. The strip gives the keyboard every unit.

### List with a detail

For archive loans, repairs. Parts: `seam,chips,path,press,note`

**Frame.** `240px minmax(0, 1fr) 440px`. Left the places with counts, rows of 40. Middle a head of 56 with total and filters, then rows of 56 to 64: name, deciding value, state, date. Right the chosen case: state, next step with its button, its `path`, papers last.

**Settings.** Without the third column. Groups left, rows up to 720 wide with their present value.

**Phone.** The list alone, rows of 72. The detail is a page, filters are a sheet.

**Trap.** The right side says "Select an item". Open the first case that needs somebody, after the act the next one, with undo.

### Board by urgency

For a veterinary practice, a blood bank. Parts: `statement,seam,figure,band,press,note`

```
 96  Thirty-one are in the house. Three can't wait.
184  Now, 6 of 12       Today, 3 of 12     Can wait, 3 of 12
224  [216 high]         [100 high]         [rows of 48, one button
     [216 high]         [100 high]          for all normal ones]
```

**Frame.** News in 56 px. Width is rank. A tile under Now reads: worst value as a figure of 88, name, its `band` with the limits in words, since when, who has it, action. More than three shrink to 120.

**Phone.** One column, Can wait as one row with its count.

**Trap.** Equal cards sorted by name drown the emergency. A red corner gives no reason: write "O negative lasts until 16:00".

### Money overview

For a theatre, a printing press. Parts: `figure,seam,curve,flag,track,press`

**Frame.** At 88 the horizon, 8 columns, 440 high: weeks left as the figure, below it the balance as a `curve` over named months, dashed after today, down to the day the money ends, with a `flag` on the next two large payments. Beside it the movements by day, rows of 64, waiting ones on top. At 536 three sums in a row, 36 px, no tiles: in the bank, promised, free. At 664 where it goes, one lying `track` for each kind, cut by the fold.

**Phone.** Same order. The curve shows four weeks and one flag, then three payments, the sums as rows.

**Trap.** The balance stands alone, and people spend the landlord's money.

### Terminal

For a control room, an energy desk. Parts: `seam,curve,flag,band,switch,press`

**Frame.** `272px minmax(0, 1fr) 320px`, edge 12. Strip of 32 with clock and connection, head of 56. Left rows of 32: name, value, change. Middle the curve, 432 high, its last value on a `flag`, below it a table. Right, at the foot, the act: fields, cost, one button. A choice at the left changes all three.

**To monitor.** The middle shows each signal in its `band`, the right the alarm with "Take over".

**Phone.** Three tabs for list, curve and act. Name and value stay on top.

**Trap.** Forty numbers flicker red and green. Change them in place, with their sign.

### Editor or generator

For a poster, a lighting cue. Parts: `seam,prompt,chips,switch,range,press,note`

**Frame.** `88px minmax(0, 1fr) 360px`, head 56 with saved state, undo, share. Middle the result, two thirds of the window, at its foot the `prompt`, 640 to 720 wide, with the only filled button and its cost: "Make four more, about 20 s". Right the recipe, rows of 48 with their present value. Left the versions, thumbnails of 72.

**Phone.** Result on top, 390 by 400, versions in a row, prompt above the keyboard, recipe in a sheet.

**Trap.** A chat takes half the window and the result scrolls away. Give it a fixed place, overwrite no version ([ai.md](ai.md)).

## Phone screens, 390 by 844

### Home of a daily app

For a ferry pass, a swim club. Parts: `statement,seam,track,press,dock,note`

```
 56  the day in words, person at the right
112  the news, 36 to 44 px, three lines
264  what is next as a track, plan or picture, 256 high,
     its one action at the foot
528  two facts side by side, 120 high
664  the rest of today, rows of 64, cut by the dock at 740
```

**Wide.** News and facts at the left in 5 columns, what is next in the other 7 with a longer scale, rows below, the dock on top.

**Trap.** A greeting and a streak take the upper third. Nothing due? Name the next date.

### One measured value

For the ice of a rink, a kiln. Parts: `figure,band,seam,bars,dock,press`, with `--size-figure` from `6rem` to `9rem`

```
  0  field from edge to edge, 380 high: --accent if somebody
     must act, otherwise --tile
 72    what was measured, and when
136    the figure, 96 to 144 px, unit and word
308    band: usual range, both limits written out
404  its meaning and what to do, two lines
488  two causes side by side, 120 high
616  the week as bars, cut by the dock
```

**Wide.** The field takes 5 columns in full height, its figure 200 to 240 px. At the right the meaning, then a month as bars, 440 high, then the causes.

**Trap.** No verdict, or one in colour only. Write "−3 °C, too soft for hockey".

### Map with a sheet

For a ferry on its way, a free berth. Parts: `seam,glass,flag,figure,path,press`

**Frame.** The map lies under everything. The sheet has three heights: 200, 444, full less 56. First row: name in 28 px, at the right in 64 the figure that decides, minutes or free berths. Then the person with Call and Write, then the `path`. The action is fixed at 752. At 56 one line of news on `glass`. Map buttons of 48 stand at the right, 12 above the sheet.

**Wide.** The sheet becomes the panel of [Map or object](#map-or-object-in-the-middle).

**Trap.** The map centres its pin in the window, and the sheet covers it. Centre it in the free part. A button moves the sheet too.

### Device or booking page

For a kiln, a boiler, a swimming lane. Parts: `pic,seam,switch,figure,press,note`

```
112  the thing, cut out, 280 high (a place: photograph, 200)
408  what it does now, and until when
456  [-]  value, 40 to 44 px, small unit  [+]  80 by 72 each
544  modes as a switch
608  two facts side by side, 72 high
752  [one button, 56 high, fixed]
```

**To book.** Setting, modes and facts go, the photograph shrinks to 160. At 288 the choice in 44 px, "Thursday, 16:00", under it price and length. At 392 days, cells of 56 by 72. At 480 times, three per row, 48 high, taken ones struck through. The button repeats the choice: "Book Thursday, 16:00".

**Wide.** Thing 7 columns in full height, controls 5: value or choice in 80 px, controls, button, then cancelling and what to bring.

**Trap.** Set and real value appear as one. Write "Set to 1,240 °C, now 1,020".

### Speak and check

For treatment notes, tram faults. Parts: `seam,light,statement,chips,press,note`

**Frame.** Three states, one frame. A round button of 72 stays at 704 in the middle: Speak, Stop, Send. "Start again" stands left of it, "Write" right. Ready: the question at 112 in 36 px, three examples. Listening: the screen turns `lit`, its `light orb` 220 wide at 112, under it the words as they are understood, 28 px. Check: the draft as a tile, who, what and when as rows of 56 that can be changed.

**Wide.** The talk is a side panel of 400, the draft opens in the middle.

**Trap.** The end of speech sends the message. Nothing leaves without a tap.

### Pay or approve

For a payment, stopping a turbine. Parts: `figure,ruler,press`

```
120  who receives it, name and account
200  the sum, 72 px, or the question in 36 px
344  the facts that decide, rows of 48: fee, total, arrival, rest
660  what cannot be taken back, one sentence
692  [Pay Anna Weiss      £ 84.00], 56 high
752  Not now, 44 high
```

**To approve.** Checks stand in the rows, the failed one first with its reason, the time left as a `ruler` above.

**Wide.** A column of 480 or a `dialog.box`. A slide to confirm has a button beside it.

**Trap.** Fee, date or failed check turn up only after the press.

### First use

For an app whose answers show on the home screen at once. Otherwise ask one question per screen, as in [patterns.md](patterns.md). Parts: `screen,seam,statement,press`

**Frame.** The real home screen stands at 104 to 384, in a `phone` cut by its panel, and fills up as people answer. At 56 back, "2 of 3", Skip. At 408 the question in 28 px with one line on why. At 504 the answers: three rows of 56, or four tiles, two per row, 104 high. At 752 a button that says what comes: "Show my week".

**Wide.** Preview left, question right, 5 to 7.

**Trap.** Account, permissions and tour before anything useful.

## Front doors, 1440 wide

### Product you can try

For software, calculators, assistants. Parts: `statement,seam,prompt,range,figure,chips,press,screen`

```
900  claim in two tones; from 320 the tool itself, full width,
     first control above 640, cut by the fold
640  one job up close: 7 columns live part, 5 words
480  what goes in, where the answer comes from
640  a second job, mirrored, in another form
560  prices in full
480  the visitor's own result, large, with the action
```

**For an AI product.** A `prompt` with three ready questions that bring an answer and its source. Then what it does alone, asks before and can't do.

**For a phone app.** Claim left, download right. From 320 a panel, 720 high: the real app in a `phone` 360 wide, cut by its foot, beside it two loose pieces of interface.

**Phone.** Claim, one control, its result, all above 640.

**Trap.** The result hides behind an email field, or the tool is a picture of itself.

### Object-led page

For a kiln, a cello. Parts: `pic,statement,flag,press`

```
900  the object, 60 to 80% of the height, one edge cut; name
     from 96 px; at the foot price, delivery, action
480  what is different, one sentence, from column 5
880  the object closer, three flags on what matters
560  facts as rows of 56, in two columns
800  at work, one photograph over the full width
640  what comes with it, what it needs on site, price again
```

**Phone.** Object in the upper 520, name 48 to 64 px, price and action in a fixed bar of 64, flags as a list.

**Trap.** The object stands whole and small in a box.

### Small firm

For a luthier, a vet, a printer. Parts: `statement,seam,pic,press,path`

```
900  what, for whom, where: one sentence over the full width,
     88 to 120 px. From 480 left 5 of 12 phone number in 28 px,
     hours, one action; right 7 free days or prices, cut by fold
720  three jobs done, unequal photographs with place, work, price
560  price list, rows of 56, what is included
640  left 5 the person who comes, a portrait; right name, two
     sentences and the path after the call, address last
```

**Phone.** Sentence in 36 px, free days, a fixed bar of 64 with Call and "Ask for a day".

**Trap.** It dresses up as a start-up: slogan, stock team, no price. Write "Bow rehair £ 65, ready in two days".

### Studio or exhibition

For a name that can be the picture: museum, festival, print studio. Parts: `index,pic,press`

```
900  on top dates, hours, place, price in four columns; the name
     from edge to edge, whatever size that gives; a picture, 7
     columns wide, over its lower edge, cut by the fold
640  one sentence, 56 to 64 px, from column 4
800  index of works, lines of 88, picture in columns 8 to 12
900  one work in a chapter of full colour
480  way, hours, ticket, the name again
```

**Phone.** Name in two or three lines, facts two by two, pictures inside the list.

**Trap.** Nobody finds when, where and how much. The ticket stays in the header.

### Price page

For two or three offers that differ little. Parts: `statement,seam,switch,figure,range,press`

**Frame.** Title at 104, two lines of 64 px, at their right end the `switch` for month or year. Offers from 272 to about 740, two or three tiles, the usual one `deep`. With `subgrid` name, for whom, price in 64 px, limits and buttons line up across. Below, the comparison in rows of 48, cut by the fold, then leaving, tax and what happens at the limit.

**Priced by use.** A `range` with the total as a figure replaces the tiles.

**Phone.** Names and prices in one switch, one offer open.

**Trap.** "£ 12 a month" while £ 144 leaves the account today. Show both.

## Shops and places

### Catalogue

For glazes, prints, instruments. Parts: `pic,seam,chips,switch,press`

**Frame.** At 104 the title in 72 px, the number of things beside it. At 200 one line of 48: search, filters with counts, sort, grid or map. From 272 four cells of 340, narrower beside a filter column of 240. Pictures 4 to 5, then a line of 40: name left, price right. One lead item takes 2 by 2, its line on top. The fold cuts the second row.

**Phone.** Search and filter in one line, two columns 1 px apart, for places one. The lead item takes the whole width.

**Trap.** Every picture has its own angle and ground, so people compare photographs.

### Product, room or property

Parts: `pic,switch,chips,flag,figure,press`

**Frame.** Two halves without a gap, 6 and 6 columns for a thing, 7 and 5 for a place. Left one photograph over the full height, no words on it. Right a sticky column that begins at 96: name and price, versions as pictures of 64 with the chosen one named, size as words, the button with the sum above 700, delivery in one line, facts as rows of 48.

**A place.** The plan replaces the versions, the room marked, then three facts in a row, free days and the total. All change together.

**Phone.** Photograph 390 by 440, name, price, choice, a fixed bar of 64 with price and action.

**Trap.** A description slips between photograph and choice, or the price waits for a size.

## Showcase

### Launch or showcase

For a first day, a film, a case study. Parts: `horizon,statement,seam,macro,figure,pic,press`

```
 900  loud   the thing, one sentence, the date
 480  quiet  one thought in two tones
1000  loud   a detail larger than the window
 640  quiet  up to three figures, each with its source
 900  loud   the whole thing at work
 560  quiet  price, date, for whom, action
 480         hard facts on a light ground
```

**Frame.** A header of 56 keeps name, date and action. The ground turns once, before the facts (`deep`).

**Phone.** Loud chapters `100svh`, quiet ones as tall as their words.

**Trap.** Every chapter shouts, or the page takes over the scroll ([motion.md](motion.md)).
