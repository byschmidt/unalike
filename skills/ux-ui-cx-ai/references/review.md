# Review: say what is wrong, in order of harm, with the fix

Open this when someone shows you a screen, a page, a flow or a file and wants to know what to do about it. A review changes nothing in the files. Its worth is measured by what gets fixed afterwards, not by the number of remarks.

Contents: [Before you start](#before-you-start), [Walk it first](#walk-it-first), [Then measure](#then-measure), [Then the rules](#then-the-rules), [Rank by harm](#rank-by-harm), [Write the finding](#write-the-finding), [The report](#the-report), [Special cases](#special-cases), [Read cold](#read-cold), [How reviewers go wrong](#how-reviewers-go-wrong)

## Before you start

1. **Say what the screen is for** in one sentence: who, in which moment, to get what. If you had to guess, say so. Every finding is judged against this sentence.
2. **Collect what was decided already**: `DESIGN.md`, brand rules, the design system, earlier remarks from the team. A decision is not a fault. You may question it once, separately.
3. **Know what you can judge.** A screenshot shows looks and words. A running page also shows states, speed and keyboard. Source code shows structure and conditions. Only the team knows whether a number is true. Do not guess across these borders.

| You have | You can answer | You cannot |
|---|---|---|
| one screenshot | rules marked *look* | states, keyboard, speed, whether data is real |
| several screens | also *compare* | what happens in between |
| a link or a file that runs | also *use* | what the business knows |
| the source | also *code* | how it feels at real speed |

## Walk it first

Rules find small faults. Walking finds the big ones. Be the person from your sentence and do the main job, from the message that brought them here to the moment after it is done. At each step ask:

1. Do I know what to do here, without being told?
2. Do I see the thing I need, and do I recognise it?
3. After I act, do I understand what happened?
4. What would make me stop, doubt or leave?

Then walk it a second time as the unlucky one: wrong card, no signal, a very long name, one hand, a screen reader, second visit, wants to cancel.

This is an expert walking in somebody's shoes, not a test with users. Call it that.

## Then measure

If it runs, run it:

- `node scripts/look.mjs <file or URL>` for screenshots at two widths and measurements. Look at the pictures yourself.
- `--click "<selector>"` to open dialogs, errors and menus, `--dark`, `--widths 320` for the narrow case.
- `node scripts/lint.mjs <folder>` if there is source.

Numbers end arguments: "3.1:1, needs 4.5:1" is not a matter of taste. But the scripts only point. Confirm each point in the picture before you report it.

Is the question how good it looks? Read the line `finish` and go down the table [Finish in numbers](craft.md#finish-in-numbers). It turns "looks dated" into "nine boxes with borders and shadows, eleven sizes, blue in fourteen places", and each of these has a value to put in its place.

## Then the rules

Go through [rules.md](rules.md) by group. There are five possible answers, and only one of them is a finding:

| Answer | Meaning |
|---|---|
| **yes** | fine |
| **no** | a finding |
| **project decision** | the team chose this on purpose, and it is written down or they told you |
| **cannot see** | what you were given does not show it; list what you would need |
| **not applicable** | the rule has no object here |

Never turn "cannot see" into "no". A reader who catches one invented fault stops believing the rest.

## Rank by harm

| Level | Meaning | Examples |
|---|---|---|
| **1 Must not ship** | people are deceived, locked out, lose money, data or safety | hidden fee, pre-ticked consent, keyboard trap, deletion without warning, an AI that sends mail by itself |
| **2 Blocks** | people cannot finish, or finish wrongly | an error without a way out, a main button hidden by the keyboard, a label that misleads |
| **3 Slows** | people hesitate, search, repeat, ask support | unclear headings, two main buttons, mixed formats, distance between control and object |
| **4 Weakens** | it works but looks careless, timid or like everybody else | nothing is large, boxes in boxes, unequal corners, eleven type sizes, borrowed look, decorative icons |

Within a level, what more people meet comes first. If the look is really the reason the thing fails, as on a front door, say that and rank it higher.

Say how sure you are when you are not: "likely", with what would settle it.

## Write the finding

Four parts, as short as possible: **where, what happens to the person, the finished replacement, the rule.**

Weak:

> The CTA could be clearer. Consider improving the error handling and visual hierarchy.

Strong:

> **The error does not say what to do (S4, blocks).** After a declined payment people read "Request failed, code 51". They do not know whether they were charged.
> Replace with: "Your bank declined this card. You have not been charged." and a button "Use another card" that opens the card field with everything else still filled in.

The replacement is finished work: the exact words, the size in pixels, the colour that passes, the element to delete, the five lines of code. "Improve", "consider" and "optimise" are not replacements.

One cause, one finding. If eleven labels are missing, that is one finding with a list.

## The report

Lead with the verdict. Then the few things that matter. Adapt the length to the question: "is this ok?" deserves five lines.

```markdown
**Verdict**: ready / ready after 1 to 3 / not ready. One sentence why.

**For**: who, when, to get what. (assumed, if so)

### Fix before launch
1. **Name of the problem** (S4, blocks). Where. What happens to people.
   → the finished replacement

### Fix soon
...

### Small
- one line each

**Keep**: two or three things that work, and why, so that nobody "improves" them.

**Could not check**: keyboard, real loading times, whether "4.8 stars" has a source.

**Only people can tell**: the question, how to ask it, what would count as a pass.

**First step**: the one change with the largest effect.
```

About seven findings with replacements help more than thirty remarks. If there are more, group them, give the first seven in full and the others in a line each. Do not hide that there are more.

If somebody asks for the fixes too, make them in this order and stop after each level to show the result.

## Special cases

**Only a screenshot.** Say so in the first line. Do not mention keyboard, code or speed except under "could not check".

**"Does it look AI-made?"** Do not guess who made it. Say where it looks undecided: which choices would be the same for any other product, and what to decide instead, with values. The cheap twins in [direction.md](direction.md) name the usual ones.

**A redesign was asked for, not a review.** Review silently for yourself first, keep what works, then go to Create in SKILL.md.

**Two versions to compare.** Same person, same job, both walked. Say which one wins for this job and what the other does better.

**A whole product.** Take the path most people take and the path that earns the money. Review those completely, sample the rest, and say which screens you did not open.

**Your own work.** You are the worst reviewer for it. Hand the screenshots, the sentence of purpose and the rules to a separate agent if you can, without telling it what you think of the result.

**A competitor or a well-known product.** Judge what can be seen, not what you suppose about their goals. Their numbers are unknown to you.

## Read cold

For a separate reader who did not build it and gets no reasons. It opens the screenshots and the running file, changes nothing, and writes before it reads any text of the project:

1. **Three glances.** After one second: what is this? After five: what can I do here? After a minute: what do I remember?
2. **The idea.** Name it in one sentence. Where on the page does it stop? With the words covered, which part could belong to somebody else?
3. **Two walks.** First write the steps of the main job, with what should be visible after each, then do them. Then the same as the unlucky one: the person who is away, the case that turns out worse, the answer that is no. Say how sure you were at each step.
4. **The daily work.** Who keeps this running, how often, with what device, and would they still do it in March?
5. **Up to eight faults**, worst first, each with the place where it can be seen. Try each one a second time before you write it down; what does not happen again is struck.

The builder then repairs what is true and says what was left on purpose. Two rounds at most: later rounds polish and do not improve.

## How reviewers go wrong

- **They list instead of ranking.** Then the team fixes the easy ones.
- **They report taste as fact.** "I would use a warmer colour" is not a finding. "The main button has less contrast than the link beside it" is.
- **They apply rules to things that were chosen.** The platform's own patterns, a brand's gradient and a calendar's coloured edges are fine.
- **They praise by reflex.** "Great use of white space" helps nobody. Name what works only if it protects it.
- **They ask for more.** More text, more hints, more options. Most screens get better by losing something.
- **They invent users.** "Users will be confused" is a guess. Say what on the screen contradicts what.
- **Machines report too much.** When a model and experts reviewed the same apps, nearly all of the findings that were thrown out came from the model, and the same model rated the severity differently from one run to the next. Drop every finding you cannot point at in the picture.
