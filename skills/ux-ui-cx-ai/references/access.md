# Access: every body, every device, every language

Open this while you build, not after. Most of it costs nothing at the start and weeks at the end. Rules served: X1 to X5, C2, C3, T5, S8, M3, W10.

Contents: [From the first line](#from-the-first-line), [Numbers](#numbers), [Keys for each part](#keys-for-each-part), [What a screen reader hears](#what-a-screen-reader-hears), [Test it in ten minutes](#test-it-in-ten-minutes), [Hard days](#hard-days), [iPhone and iPad](#iphone-and-ipad), [Android](#android), [The web on a phone](#the-web-on-a-phone), [Other languages](#other-languages), [Russian](#russian), [The law](#the-law)

## From the first line

- Native elements. A `<button>` knows a dozen things that a `<div>` has to be taught.
- One `<h1>`, then an outline that makes sense when only the headings are read, with no level skipped: most people with a screen reader look for their place on a long page by its headings. `<main>`, `<nav>`, `<header>`, and a link that skips to the content if much comes before it.
- `lang` on the page, and on passages in another language.
- The order in the code is the reading order. Do not rearrange with CSS what then jumps under the Tab key.
- Every state has a word: "Late", not only red.
- Text in `rem`, boxes that grow with it, zoom never switched off.

Six defects make up nearly everything a scanner finds on the web: pale text, pictures without a description, fields without a label, empty links, empty buttons, no page language. Put them right in the shared parts and they are right everywhere.

## Numbers

From WCAG 2.2, level A and AA, unless noted. They are floors.

| What | At least | Criterion |
|---|---|---|
| text | 4.5:1; from 24px, or 18.7px bold, 3:1 | 1.4.3 |
| outlines of controls, icons that carry meaning, focus ring | 3:1 against what is next to it | 1.4.11 |
| target | 24 by 24 CSS px, or enough distance around it | 2.5.8 |
| enlarged text | 200% without loss | 1.4.4 |
| narrow window | 320 CSS px without sideways scrolling, except tables, maps, code | 1.4.10 |
| reader's own spacing | line 1.5, paragraph 2, letters 0.12, words 0.16 times the size, nothing breaks | 1.4.12 |
| focused element | not hidden behind sticky bars | 2.4.11 |
| dragging | also possible with single presses | 2.5.7 |
| the same question | never asked twice in one process | 3.3.7 |
| signing in | without a memory test; pasting allowed | 3.3.8 |
| time limits | warning, at least 20 seconds, simple extension | 2.2.1 |
| flashing | three times a second at most | 2.3.1 |

Disabled controls are exempt from contrast, but people still need to know why something is disabled.

## Keys for each part

| Part | Keys | Focus |
|---|---|---|
| dialog | Escape closes, Tab stays inside | goes to the first field or the safe button, returns to where it was |
| menu button | Enter or Space opens, arrows move, Escape closes | first entry, then back to the button |
| tabs | arrows between tabs, Tab into the panel | on the selected tab |
| choice of one | arrows | one stop for the whole group |
| combobox | arrows through suggestions, Enter takes, Escape closes | stays in the field |
| disclosure | Enter or Space | stays |
| row with several actions | Tab through them, the row link first | a deleted row hands focus to its neighbour |
| message that disappears | must also be reachable elsewhere | focus never moves into it by itself |
| page change without reload | | to the new heading, title updated |

The navigation of a site is a list of links, not `role="menu"`. A tooltip holds nothing that can be focused.

The focus ring is part of the design: 2px, a gap, a colour that shows on every ground. `outline: none` only together with something better. Sticky headers, cookie bars and chat buttons like to cover it: check with the Tab key.

## What a screen reader hears

- The name of a control contains the words that are visible on it. "Message Olivia" may be the full name of a button that says "Message".
- Icons beside a word are hidden (`aria-hidden="true"`), icons alone have a name.
- `alt` says what the picture adds here. Ornament gets `alt=""`. A chart says its finding.
- Changes that happen elsewhere are announced through `role="status"`; only what cannot wait uses `role="alert"`.
- An error is connected to its field with `aria-describedby`, and `aria-invalid="true"` marks it.
- Text that streams in is announced when it is finished, not word by word.
- Wrong ARIA is worse than none.

## Test it in ten minutes

1. **Unplug the mouse.** Do the main job with Tab, Enter, Space, Escape and arrows. Do you always see where you are?
2. **Zoom to 400%**, or make the window 320 wide.
3. **Turn on the screen reader** (VoiceOver, TalkBack, NVDA) and do the main job once with your eyes on the ceiling.
4. **Grey**: take the colour away. What is lost?
5. **Largest text** in the phone's settings.
6. **Run a checker** (axe, Lighthouse, `scripts/look.mjs`). It finds a part of the problems, never all of them.

Write down what you could not test. A clean automatic report is not proof of an accessible product.

## Hard days

People are tired, in pain, old, new to the language, in a hurry, holding a child. Designing for them makes it better for everybody.

- One instruction at a time, in short sentences with ordinary words.
- Large, obvious controls with distance between them; nothing that depends on speed or a precise gesture.
- Nothing disappears by itself while it is needed.
- Say how long it takes and what is needed beforehand. Allow pausing without loss.
- Show what was entered before it counts, and let it be corrected.
- Never a gesture without a visible button for the same thing.
- Distance decides the size. What is comfortable at 17pt in the hand needs about 35pt at 70cm on a stand and about 100pt from two metres.

## iPhone and iPad

| | |
|---|---|
| Target | 44 by 44pt |
| Text | text styles; body is 17pt and grows to 53pt at the largest setting. No fixed heights, and rows turn into stacks |
| Edges | content respects safe areas; background and scrolling content run underneath |
| Main navigation | tab bar with three to five words and symbols, for places and never for actions, covered only by a sheet |
| Going deeper | push with Back at the top left; the swipe from the edge keeps working |
| A task of its own | one sheet at a time, "Cancel" on the leading side, a named action on the trailing side; ask before throwing away entries |
| Choices about a thing | menu or confirmation dialog at the thing |
| Symbols | SF Symbols in the weight of the text beside them |
| Glass | belongs to the system's bars and controls, not to cards, lists or backgrounds. Colour goes into the content and one main action. Test with transparency reduced |
| Window | arrange by size class, not by device: iPad windows are resized freely, and the iPhone Duo is narrow when closed and wide when open. Keep text and buttons off the fold |
| Numbers | equal width with `.monospacedDigit()` |

People recognise a foreign app by small things: a menu icon at the top left, tabs at the top, home-made switches, text that ignores their size setting.

On the Mac every command is also in the menu bar, unavailable ones are greyed out and not hidden, and the usual shortcuts work.

## Android

| | |
|---|---|
| Target | 48 by 48dp, 8dp apart |
| Text | `sp`, tested at a font scale of 2.0 |
| Edges | drawn edge to edge, with insets for the system bars |
| Main navigation | bar with three to five named destinations; from 600dp of width a rail instead, never both. The drawer and segmented buttons are no longer recommended: take the expanded rail and connected button groups |
| Back | the system gesture works everywhere and shows where it leads |
| Main action | a floating button only if there really is one |
| Colour | roles of the Material theme; the wallpaper's colours if the brand allows it |
| Sizes | by window width, not by device: one column under 840dp, two from there, three from 1600. Large screens ignore a locked orientation |
| Movement | springs: position and size may swing past the goal, colour and opacity may not |

An app that lives on both platforms keeps its words, colours and structure, and lets navigation, dialogs, switches and gestures be those of the platform.

## The web on a phone

- No hover. Everything that appears on hover needs another way.
- Input text of at least 16px, otherwise iOS zooms into the field.
- The right keyboard through `inputmode` and `type`, "Next" and "Done" through `enterkeyhint`.
- The keyboard takes half the screen: the field and the button that belongs to it stay visible.
- The important action in the lower half, away from the edges where system gestures live.
- `touch-action: manipulation` on controls; never block zooming.

## Other languages

- Leave room. Labels of up to ten characters may double or triple; longer text grows by about a third.
- Never build sentences from pieces: word order changes. Plurals have up to six forms; use `Intl.PluralRules` or the platform's string files. Put inserted names into `<bdi>`, or neighbouring digits and punctuation jump in mixed directions.
- Dates, numbers, money and lists come from `Intl` with the reader's locale, region included: Germany writes 1.234,50, German-speaking Switzerland 1'234.50. Write out the month where 03/04 could be read two ways.
- Names have one field and no rules. Addresses differ by country, postcodes contain letters, phone numbers have different lengths.
- Right-to-left: `dir="rtl"` and logical properties (`margin-inline-start`). Mirror arrows and progress, do not mirror clocks, logos, music controls and numbers.
- Flags stand for countries, not for languages. Write each language in itself: Deutsch, Українська, العربية.
- Check the typeface in every script, and check sorting.

## Russian

- «Ёлочки» outside, „лапки“ inside. Long dash with spaces, a non-breaking one before it. En dash in ranges without spaces: 10–12.
- Non-breaking space after one-letter prepositions and conjunctions, between number and unit, before «г.» and «₽».
- Sums: 12 490 ₽, comma for decimals. Dates: 5 мая 2027, 05.05.2027. Time: 14:30.
- Plurals: 1 заявка, 2 заявки, 5 заявок, 21 заявка, 1,5 заявки. «Заявок: 5» avoids the question.
- Leave a good third more width than for English: Russian words are longer and the letters wider.
- Buttons in the infinitive: «Оплатить», «Отправить заявку». Sentence case, never Every Word With A Capital.
- «Вы» in a small letter in interface texts to many people. No mixing of «ты» and «вы».
- Gender: «Аня добавила», or a form without it: «Добавлено: Аня».
- Write ё where its absence changes the meaning or the name: все/всё, Семёнов.

## The law

Know that there are duties, and send the details to a lawyer. As of December 2026:

- **EU**: the accessibility act has covered shops, banking, tickets, e-books and other consumer services since 28 June 2025; service firms with fewer than ten people and at most €2 million turnover are exempt. Courts have begun to set deadlines and daily fines. The European standard EN 301 549 follows WCAG 2.2 since version 4.1.1.
- **United States**: state and local government has to meet WCAG 2.1 AA by April 2027 or April 2028, depending on size. Claims against companies rest on the ADA.
- **Everywhere**: WCAG 2.2 AA is the sensible goal. WCAG 3 is a draft and years away. A widget that promises compliance does not deliver it.
