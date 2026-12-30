# Present: help someone decide or build

Open this for a concept, a pitch, a case study, a specification or a handoff. Each of them exists because one reader has to do one thing next. Name that reader and that thing first; the form follows.

Contents: [Which document](#which-document), [Concept](#concept), [Pitch and case study](#pitch-and-case-study), [Specification](#specification), [Handoff](#handoff), [Showing the work](#showing-the-work), [Talking about it](#talking-about-it)

## Which document

| Reader | Has to | Give them |
|---|---|---|
| client, founder, product lead | say yes to a direction | **Concept**: one recommendation with its reasons, the rejected routes as proof that you looked |
| investor, board, a buyer | believe and say yes | **Pitch**: one claim, the product doing it, the ask |
| future clients, peers | trust your judgement | **Case study**: what was hard, what you decided, what came of it |
| engineers, writers, testers | build it without guessing | **Specification** and **Handoff** |
| the team in six months | not undo it by accident | `DESIGN.md` ([template](../assets/DESIGN.md)) |

Put the decision first, the reasons second, the process last or nowhere. Nobody needs the history of how you got there, except in a case study, and there only the turning points.

## Concept

1. **The job in one sentence**, and the constraint that shapes everything.
2. **How that fails today**, with one real example.
3. **Your recommendation**: the key screen at real size, the fact it grows from, what it does for the people who use it and for the business.
4. **What you rejected**, small, with one line each on why.
5. **What you need decided**, as a question that can be answered today: "Does this do the job?" and never "Do you like it?"

If they want to choose themselves, show two or three directions side by side: the same key screen with the same real content in each, otherwise people compare texts and photos instead of designs. More than three make the choice harder, not better. One person decides, and is named before the meeting.

Show the screen at real size, on the device it is for. A phone screen shrunk to a third looks calm and hides every problem.

Never show a direction you would not want to build. It will be the one they choose.

## Pitch and case study

This is the Showcase surface: a sequence with pace. The reader scrolls or clicks through it in one or two minutes, so plan it like a short film and not like a report. A skeleton with heights is in [layouts.md](layouts.md#launch-or-showcase), the movement in [motion.md](motion.md).

**Find the claim.** One sentence that is only true here: "A clinic with two nurses now answers 300 calls a day without a queue." Everything in the sequence supports it or leaves.

**Order by curiosity.** What is it? Why was that hard? What did you do differently? What does it feel like to use? Does it work? What now?

**Alternate the spreads.** A full-size screen, then a detail three times enlarged, then a sentence alone, then a flow, then a table. Two of a kind in a row slow it down. Plan it as a strip of thumbnails before you design one page:

```
1 claim + product, full bleed          loud
2 the situation, one photo or number   quiet
3 the key screen, real size            loud
4 the decision, before and after       medium
5 a detail, very large                 loud
6 the awkward state, solved            medium
7 the system: type, colour, parts      quiet
8 what happened, with sources          medium
9 what we would do next                quiet
```

**Every spread shows the work.** If a page only has words about the work, move the words next to a picture of it.

**Include one ugly case**: an error, an empty screen, a failed payment, solved well. It says more about a team than ten perfect screens.

**Results only with a source** and a period: "In the twelve weeks after launch, 41 of 60 clinics …". No results yet? Say what will be measured. Never fill the gap with plausible numbers.

**Name who did what**, and what belongs to others.

## Specification

For every screen, only what the picture cannot say:

```markdown
### Screen: Pick a time

Purpose      A patient picks a slot in under a minute.
Comes from   Reminder text, clinic page, "Change appointment"
Goes to      Confirm details

Content      Heading: "When suits you?"  Data: next 14 days with free slots, clinic time zone
Order        First free slot is preselected. Days without slots stay visible, greyed, with "full"

States       loading: outline of the day list, after one second
             nothing free: "No free times in the next two weeks." + "Tell me when one opens"
             offline: last loaded times with "as of 09:40", booking switched off with the reason
             slot taken meanwhile: "14:30 has just been taken." + the two nearest

Rules        Hold a chosen slot for 5 minutes. Show the hold only when under a minute is left
Limits       Clinic name up to 60 characters, wraps to two lines
Access       Days are a list of buttons; arrow keys move by day; a taken slot is announced
Measure      share who confirm; "how easy was it?" once, after confirming
Open         Can patients book for a child? Owner: Ana, by Friday
```

Write the texts out in full. "Error message here" is a hole in the specification, and an engineer will fill it at eleven at night.

Mark clearly what is decided, what is assumed and what is open, with a name next to each open point.

## Handoff

What builders miss most often. Tick it off:

- [ ] Tokens by role, both themes, as a file and not as a picture
- [ ] The key screen at every width where the layout changes, and what happens in between
- [ ] Every state of every new component, including focus and disabled
- [ ] What is a link, what is a button, what is the reading order
- [ ] Real content with the longest and the shortest example
- [ ] What is reused, what is new, what is changed in the shared library
- [ ] Movement: what triggers it, how long, which curve, what happens with reduced motion
- [ ] Images: ratio, crop, who delivers them, what if one is missing
- [ ] What may be simplified if time runs out, and what may not
- [ ] Who answers questions, and when you look at the build together

Then look at the built version next to the design, on a real device. That hour finds more than the document.

## Showing the work

- **Large beats staged.** Whole screens stand straight, at a readable size, cut by the edge of the page if need be (`screen`). Small tilted phones floating in the middle hide the design.
- **Crop to the point.** If the page is about the price table, show the price table, filling the frame, two to four times its real size.
- **One detail may lie tilted** with shallow focus (`macro`), as a pause between two chapters. It is the live interface, not a picture of it, and larger than the window.
- **The ground is part of it.** One light grey, warm or black ground for the quiet pages, one flood of the product's colour or one photograph for the loud ones. No gradient behind every screen.
- **Real content**, in the language of the audience, with believable names and sums. Mark sample data once.
- **Before and after** in the same crop and at the same scale.
- **One idea per page**, said in its heading as a sentence: "Late rooms come first", not "Dashboard overview".
- **The presentation has the product's own character.** Its type and colours, not the template's.
- **The last page asks for something.** A decision, a date, a name.

## Talking about it

Reasons people accept, from strongest to weakest: we watched it happen; we measured it; it is required; it follows from the job; the platform does it this way; similar products do it; I believe. Use the strongest you really have, and call it by its name.

| They say | What usually helps |
|---|---|
| "Make the logo bigger" | Ask what should be easier to notice. Often it is the name of the product in the heading |
| "Can we add …" | "Yes. What should become less visible for it?" |
| "Our competitor has it" | "What does it do for them, and do our people come for the same thing?" |
| "I don't like the colour" | "What does it say to you that it should not?" Then change the message, not the hue |
| "It is too empty" | Show the screen on the device with the real task. If it still is, something is missing, not something decorative |
| "Just make it pop" | Make one thing bigger and the rest quieter, and show that |

Give up a preference quickly and a principle slowly. Say which one it is.
