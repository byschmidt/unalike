# Data: dashboards, tables, charts and numbers

Open this when a screen is mostly information: an overview, a list with many columns, a report, a chart, a figure that matters. Rules served: D1 to D5, C1, C3, C6, L1, W6. Whole screens are in [layouts.md](layouts.md#work-screens-1440-by-900), names in `code` are parts of the kit.

Contents: [Start from the decision](#start-from-the-decision), [Three kinds of dashboard](#three-kinds-of-dashboard), [Tables](#tables), [Which form for which question](#which-form-for-which-question), [Drawing a chart](#drawing-a-chart), [Single figures](#single-figures), [Data that moves](#data-that-moves), [States of data](#states-of-data), [In code](#in-code)

## Start from the decision

Ask of every number, chart and column: **who does what differently because of it?** No answer, no place on the screen. This one question removes about half of most dashboards.

Then write the screen as sentences somebody might say in the morning: "Two buses will leave without a driver." "Returns doubled since Monday, all from one batch." The first of them becomes the headline. The screen has to say the others faster than a colleague could.

## Three kinds of dashboard

They look alike and work differently. Decide which one you are building.

| | People ask | Shape | Large on it |
|---|---|---|---|
| **Operate** | What needs me now? | exceptions ranked by harm and time left, the action in the row; below them the running state; totals last or never | the worst case with its figure and its button |
| **Watch** | Is everything normal? | few signals, each inside its usual range; silent when fine; one screen, readable from two metres | one instrument over most of the screen |
| **Understand** | Why did this change? | one question at a time, a chart with a comparison, filters that stay, a way down to the single record | one chart with its finding as the title |

A mixture of all three with a row of number tiles on top answers none of them. Say how many are hidden by "all fine".

## Tables

A good table is the most underrated screen in software. People read down to find and across to compare.

**Columns and lines**

- **In the order of the decision**: the name that identifies the row and opens it, the value that decides, what explains it, the action. Everything else can be switched on.
- **Quantities right, names left.** Numbers one compares stand flush right with equal decimals, their heading too. Dates, phone numbers, postcodes and article numbers are names made of digits: left.
- **Units in the heading**, not in every cell.
- **One line per item.** The full text appears on opening. Cut in the middle when the end identifies the thing: `invoice-2026…-0417`.
- **Lines or space, not stripes and boxes.** Thin horizontal lines are enough. A tint marks the row under the pointer, `--invert` the chosen one.
- **State is a word.** Colour only where somebody has to act: a column of green marks hides the red one. A group shows its worst member.
- **Zero, unknown and not applicable differ**: `0`, "no reading", and an empty cell with a legend.
- **Density** belongs to the people who live in it: 32 to 40 px for dense reading with a mouse, 56 to 64 with an action in the row, 56 and more for a thumb.
- **The heading stays** while scrolling, and so does the first column if the table scrolls sideways.
- **Totals** at the bottom, in the same alignment, saying what they include: all, or only what is filtered.

**Working in it**

- **Sort by what matters** at first opening, and show by which column. Sorting, filters, tab and page live in the address, so that reload, Back and a link to a colleague show the same.
- **Filters search everything**, not only the rows that are loaded. A saved view that was changed says "unsaved" beside its name.
- **Selecting says what it covers.** The box in the heading takes the rows one can see: "20 selected". "Select all 1,284 that match" is a second step. Sorting or filtering clears the selection.
- **Change one value in place**, several in a side panel. A dialog hides the rows people compare with. The changed row stays where it is until the next refresh, even if it no longer fits the filter.
- **Actions of a row are visible**, two at most and then a menu. What shows only under the pointer does not exist on a touch screen.
- **Pages for lists people work through**: position, total and links survive. Draw only the visible rows (virtual scrolling) as the last resort, above several thousand, and then with `aria-rowcount`.

**On a phone** a table becomes one of three things. Decide by the job: a list with name, deciding value and state, when people look for one thing; a table with a fixed first column and sideways scrolling in its own box, when they compare; a summary with a way to the full table, when they only check.

## Which form for which question

| The question | The plainest answer | Rather not |
|---|---|---|
| What is it now? | a `figure` with its comparison, or a sentence | a dial without limits |
| Is that good? | a `band` with both limits written; a `gauge` where people know the thing as a dial: pressure, charge, heat | traffic lights |
| How did it change? | a line; `bars` when there are few periods | an area under a line that does not start at zero |
| Which is biggest? | bars lying flat, sorted, with names on the left | upright bars with slanted names, a pie |
| How is the whole divided? | one stacked bar with labels; two or three parts at most in a pie | a ring with a legend |
| How many of them? | `cells`, one mark for each thing | a percentage of a small number |
| Do two things go together? | dots in a plane, with the odd ones named | two lines on two axes |
| How are they spread? | a strip of dots, `bars needles` | only the average |
| How do many series compare? | the same small chart repeated on one scale | ten coloured lines in one |
| Where? | a map, only if the place explains something | a map because there are addresses |
| When, and does it fit? | a `track` on a `ruler` with now marked | a calendar full of coloured blocks |
| Exact values? | a table | a chart with every point labelled |

Try the sentence first. "Three of 41 buses are late" needs no chart.

## Drawing a chart

It should look like the scale on a good instrument: marks 1 to 2 px wide, much air, no furniture.

1. **The title is the finding**: "Returns doubled after the March delivery". Below it measure, unit and period: "Returns per week, 2026".
2. **Ink for today, pale for the past, hatched or dashed for the plan, the accent for the exception.** That is enough for nearly every chart. More than about five colours cannot be told apart.
3. **Names on the data**, at the end of the line or on the bar, in ink and not in the colour of the line. No legend if you can avoid it.
4. **Few guides.** No frame, no background, no vertical grid. Three to five hairlines at most; if values are written on the bars, none.
5. **Bars start at zero**; cropped ones mislead even people who were warned. A line may start elsewhere: take the range from the usual band, the target or the alarm, and write both ends.
6. **Smooth only what flows**, such as temperature or water level, with a line that passes through every point and never beyond (`curve` does). Counts per day are bars or straight lines.
7. **Leave a gap where nothing was measured.** An estimate is dashed and called an estimate.
8. **Show what is normal**: a band for the usual range, last year as a pale line, a mark for the target.
9. **Write on the chart** what happened, on a `flag`: "price change", "bank holiday". One or two notes explain more than any colour.
10. **Touching adds, it does not carry.** The message is there without it, on a phone and on paper. A finger or pointer moves a thin line through all series and the figure on top changes with it.
11. **Equal scales** for charts that stand side by side. Two scales in one chart only for one measure in two units, such as °C and °F.

Colours follow meaning: order from light to dark for amounts; two directions from a neutral middle for better and worse; distinct hues only for kinds without an order. Test in greyscale, and never let red and green be the only difference.

## Single figures

- Round to what the decision needs. "€12.4k" to steer, "€12,418.20" to pay.
- Name the period and what it is compared with: "412 orders this week, 38 more than usual for a May".
- Compare equal lengths, and Mondays with Mondays. Today's half total drawn beside full days looks like a fall: mark it as unfinished or stop at yesterday.
- From 10% to 9% is one percentage point less, or ten per cent less. Write which.
- Up is not always good. Say better or worse in words.
- Do not turn small numbers into percentages: "2 of 3" and not "67%".
- Say when it is from: "as of 09:40".
- A definition is one press away: what counts as an "active" customer?
- A row of tiles is right only if each of them can make somebody get up. Two are often enough, set as text.

## Data that moves

- Update values in place. Never reorder or insert while somebody is reading or about to press; offer "3 new" instead.
- Mark a change briefly at the value, not on the whole row. Large figures may turn over (`roll`), numbers in a table simply change.
- Say when the connection is gone, and keep the last values with their time.
- Let people pause.
- Refresh as often as decisions are made, not as often as is technically possible.

## States of data

| | Show |
|---|---|
| loading | the real frame: headings and row outlines. Never "No records" in the meantime |
| nothing yet | what will appear and what it needs: "The first numbers come after the first delivery, probably on Thursday" |
| a true zero | "0", and if it is good news, a sentence: "No breakdowns since Friday" |
| nothing matches | which filter excludes everything, and a way to drop it |
| failed | that it failed, since when, the last known values, "Try again". It must not look like "nothing" |
| partly missing | the rest, and a note at the place: "The depot in Cork has not reported since 14:00" |
| no access | who can grant it |
| too little to judge | the raw count without a trend: "4 answers so far" |
| one item | the item, not a chart with one bar |
| absurdly many | the first ones by consequence, a count, a search |

## In code

- Take the kit's parts for figures, bands, tracks, cells, bars and curves; draw other simple charts by hand as inline SVG, with text as text and colours from the role tokens. A library pays off with axes, zoom and large amounts of data. Restyle it, its defaults are recognised at once.
- A chart gets `role="img"` and an `aria-label` that states the finding, plus the numbers as a table, visible or one press away.
- Tables are `<table>` with `<caption>` and `<th scope>`. Sorting is a button in the heading, with `aria-sort`.
- `font-variant-numeric: tabular-nums` on every column of figures.
- Format numbers, money and dates with `Intl` for the reader's locale, never by gluing strings.
- Draw charts for the narrow width separately: fewer labels, taller shape. Scaling the wide one down makes the text unreadable.
