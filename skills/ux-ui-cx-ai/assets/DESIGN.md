---
version: alpha
name: <product>
description: <what it is, for whom, in one sentence>
look: instrument         # which of the eight, or "own"
hue: 205                 # --h, the accent
grey: 95                 # --n, the greys
corners: small           # sharp, small, soft, round
colors:                  # paste from the look or from color.mjs roles
  ground: ""             # the page
  tile: ""               # things on it
  raised: ""             # floating things
  ink: ""                # what must be read
  soft: ""               # what may be read, 4.5:1
  quiet: ""              # large words only, 3:1
  line: ""               # separation
  edge: ""               # outlines of controls, 3:1
  invert: ""             # main button, selected thing
  accent: ""             # the one signal
  on-accent: ""
  wrong: ""              # real problems only, always with a word
typography:
  display: { fontFamily: "", fontSize: 4.75rem, fontWeight: 300, lineHeight: 1.02, letterSpacing: -0.04em }
  figure: { fontFamily: "", fontSize: 9rem, fontWeight: 300, lineHeight: 0.92, letterSpacing: -0.055em }
  title: { fontFamily: "", fontSize: 1.75rem, fontWeight: 400, lineHeight: 1.12 }
  lead: { fontFamily: "", fontSize: 1.1875rem, fontWeight: 500, lineHeight: 1.25 }
  text: { fontFamily: "", fontSize: 0.9375rem, fontWeight: 400, lineHeight: 1.45 }
  small: { fontFamily: "", fontSize: 0.8125rem, fontWeight: 400, lineHeight: 1.4 }
spacing: { seam: 6px, pad: 24px, group: 56px, chapter: 140px }
rounded: { tile: 14px, part: 8px, control: 8px }
motion:
  arrive: { duration: 620ms, timingFunction: "cubic-bezier(0, 0, 0, 1)" }
  move: { duration: 420ms, timingFunction: "cubic-bezier(0.65, 0, 0.35, 1)" }
  answer: { duration: 160ms, timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }
---

<!--
Copy to the root of the project, fill in, delete what does not apply. Two pages at most.
It is read before anything new is designed and wins over general rules.
Write reasons, not adjectives. The layout follows the open DESIGN.md format, so other tools can read it too.
-->

## Overview

- **Who and when**: <one person in one moment>
- **They come to**: <the job>. **They worry about**: <what could stop them>
- **It worked if**: <behaviour> and <how it felt>
- **From** <feeling on arrival> **to** <feeling on leaving>
- **The middle**: <the subject's object, number, scale or sentence that is largest on the key screen>
- **The look and why**: <one of the eight, what was moved away from its recipe and for which reason>
- **Signature**: <the one element people remember, and what it does>
- **Promises**: <two or three sentences that can be checked on a finished screen>

## Colors

<Where the hue comes from. What the accent means. Where it may appear, and where never.>

## Typography

<Why these faces. The voice in two adjectives and one "not". Languages checked.>

## Layout

<The skeleton in one sentence. Widths. What stays in place on every screen. What changes on a phone.>

## Elevation & Depth

<Space, tone, line or shadow: which one, and when.>

## Shapes

<One decision about corners, and why.>

## Motion

<How the first screen arrives, how a change looks, what answers the hand. What happens with reduced motion.>

## Voice & Content Strategy

| We say | We do not say |
|---|---|
| | |

Dates, times, money and units: <one example each>

## Components

- <component>: <where it lives>, <when to use it, when not>

## Do's and Don'ts

- Do <…>
- Do not <…>

## Agreed exceptions

What a general rule would call a fault and we keep on purpose.

- <what>, <where>, <why>, <who decided, date>

## Decisions

| Date | Decision | Because | Rejected instead |
|---|---|---|---|
| | | | |

## Open questions

- <question>, <owner>, <by when>
