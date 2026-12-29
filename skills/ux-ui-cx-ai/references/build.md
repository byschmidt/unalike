# Build: turn the direction into something that runs

Open this when you write the code, set up tokens or a design system, or work inside an existing project. Browser support was checked on 30 December 2026.

Contents: [Inside an existing project](#inside-an-existing-project), [From a blank page](#from-a-blank-page), [Tokens](#tokens), [Layout](#layout), [Parts](#parts), [States in code](#states-in-code), [Fonts and pictures](#fonts-and-pictures), [Speed is part of the design](#speed-is-part-of-the-design), [What browsers can do now](#what-browsers-can-do-now), [Other stacks](#other-stacks), [From screens to a system](#from-screens-to-a-system), [Before you hand it over](#before-you-hand-it-over)

## Inside an existing project

Look before you write: `DESIGN.md`, the theme or token file, the component folder, two finished screens, the way texts are stored. Then:

- Use what is there. A new button next to an existing button component is a fault, however beautiful.
- Add to the token file instead of writing values into components.
- Follow the project's names, formatting and folder structure.
- If the system itself is the problem, say so separately and do the task inside it anyway.
- Component kits arrive with a look: the default radius, ring, grey scale and accent of the kit are recognised at once. Change them in the theme, in one place, and not by overriding each use.

## From a blank page

One self-contained HTML file unless the project says otherwise: no build step, styles in a `<style>`, script in a `<script>`, opens with a double click.

```bash
node scripts/start.mjs page.html --look scope --hue 85 --font "Sofia Sans" --lang de --parts statement,figure,ruler,curve,note
```

writes it: the reset and plain elements from [base.css](../assets/base.css), one look from [looks.css](../assets/looks.css), the parts you named from [kit.css](../assets/kit.css), the functions they need from [kit.js](../assets/kit.js), the font link. It prints the markup of every part. [kit.webp](../assets/kit.webp) shows them.

- Parts read their position from numbers in the markup: `style="--from:20;--to:46"` is a span from 20 to 46% of the axis. Compute them from data, never by eye.
- They take colour, corner and type from the look. Change tokens, not parts. If a part has to look different, give it a class of its own in `@layer page`.
- Joining is where the design begins: a `track` with a `flag` at the hour that matters, `cells` that are also the filter, a `figure` that rolls when the `switch` moves.
- Whatever is left over from the start and not used goes out before the hand-over.

**A phone app as an HTML mock-up** is opened on a laptop first. Show its main screens side by side there, in the order of the flow, each one alive, with one short line above each that says which moment it is. One phone alone in the middle of a white window hides most of the work. On a real phone the same file fills the screen and runs as the app.

Head of the page, complete:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>What this page is, then the name</title>
<meta name="description" content="One sentence that is true only here.">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f6f6f6">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#171717">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'>…</svg>">
```

## Tokens

Three layers, and components only ever see the last two:

1. **Values**: the ramp, the size steps. Never used directly in a component.
2. **Roles**: `--ground`, `--tile`, `--raised`, `--well`, `--ink`, `--soft`, `--quiet`, `--line`, `--edge`, `--invert`, `--on-invert`, `--accent`, `--on-accent`, `--accent-ink`, `--wrong`. Themes change here and nowhere else. The list with its jobs stands at the top of looks.css.
3. **Parts**, only when needed: `--button-height`, `--row-height`.

Name by job, not by look: `--accent` survives a rebranding, `--green-600` does not. A role with two jobs is two roles.

**Both themes.** A look is light or dark. A product that needs both takes `node scripts/color.mjs roles <accent>`: it writes every role twice with `light-dark()`, and `color-scheme` on the page decides. Pictures, light fields and charts still need a look at their dark version.

To share tokens between tools, use the DTCG format (version 2025.10 is stable). Values are objects, not strings:

```json
{ "space": { "$type": "dimension", "inside": { "$value": { "value": 12, "unit": "px" } } } }
```

It knows only `px` and `rem`; fluid sizes and tracking stay in code.

## Layout

- **Page grid** with a text column and named ways out of it: `.full` for the whole width, `.to-edge` for something that runs off one side. In base.css.
- **Rows with `subgrid`** so that names, sums and buttons line up down the list, although each row is its own element.
- **Container queries** instead of window sizes for anything that can live in different places. Give the container a wrapper of its own; it needs a width from outside.
- **As many as fit**: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`. The `min()` keeps it from overflowing on narrow screens.
- **Full height** on phones: `min-height: 100dvh`, or `100svh` when nothing may jump as the browser bars come and go. Never `100vh`.
- **Sticky bars**: `scroll-padding-top` on `html` as high as the bar, so that focused fields and linked headings do not hide behind it.
- **`min-width: 0`** on grid and flex children that contain long text, otherwise they push the page wider.
- Decide the arrangement at the width where the content breaks, not at the width of a known phone.

## Parts

Take the native element first. It brings keyboard, focus and names with it.

| Need | Use | Watch out |
|---|---|---|
| does something | `<button type="button">` | without `type` it submits the form |
| goes somewhere | `<a href>` | a row link: put the link on the name and stretch it with `::after` over the row; other buttons in the row get `position: relative` |
| modal question | `<dialog>` with `showModal()` | set `autofocus` on the safe choice; give it a name with `aria-labelledby`; a visible close button |
| menu, details, hint | `popover` with `popovertarget` | it has no role of its own; for a list of actions plain buttons are enough; `role="menu"` obliges you to support arrow keys |
| pick one | radio inputs, `<select>` | a styled `<select>` works in part of the browsers only; the plain one is the fallback |
| pick from many | `<input list>` or a tested combobox library | do not write your own for production |
| on or off | `<input type="checkbox" role="switch">` | takes effect at once, without "Save" |
| unfold | `<details>`, with the same `name` for one at a time | the summary says what is inside |
| tabs | buttons with `role="tab"`, arrow keys, `aria-selected` | if each has an address, they are links in a `<nav>` |
| message | an element with `role="status"` that exists before the text arrives | errors that stop people belong at the place, not here |
| table | `<table>` with `<th scope>` and `<caption>` | scrolls inside its own box with `tabindex="0"` and a name |
| progress | `<progress>` | with a text beside it |

Before you write a menu, a combobox, a date picker or a data grid by hand, look for a maintained accessible library in the project's stack.

## States in code

Give a state one source and let CSS read it: `<section data-state="loading">`, `aria-invalid`, `aria-busy`, `aria-current`, `aria-expanded`. Then the look can never disagree with what a screen reader hears.

- In a mock-up make every state reachable: a query such as `?state=error`, or a small switch outside the design that is clearly not part of it.
- An empty list and a failed request must not run through the same branch.
- `:user-invalid` marks a field only after people have touched it.
- A form in a file without a server cannot send by itself. Open the visitor's email with everything written, offer the text to copy as well, leave one marked place for a real address, and tell the client. Never show "Sent" when nothing was sent.
- Keep entries on reload (`sessionStorage` is enough for a form), and put filters and tabs into the address.
- Ignore the second press while the first is running, keep the width of the button, and change its text: "Sending…".
- Data from outside is shown as text, never as HTML.

## Fonts and pictures

```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400..700&display=swap">
```

- Two families, the weights in use, the scripts in use. A font from another server sends the visitor's address there; for a product with European visitors host the files yourself.
- Name a fallback of similar width, and adjust it with `size-adjust` in an `@font-face` when text jumps.
- Then check that it arrived: `scripts/look.mjs` says which font is really drawn.
- Every picture has `width`, `height` and `alt`. The largest one on the first screen is a plain `<img fetchpriority="high">`, never lazy, never a CSS background. Everything further down gets `loading="lazy"`.
- Draw diagrams and data as inline SVG with text as text. It stays sharp, follows the theme through `currentColor` and role tokens, and can be read aloud.

## Speed is part of the design

People feel three things: when the main content is there (LCP, good up to 2.5 s), whether it answers (INP, good up to 200 ms), whether it holds still (CLS, good up to 0.1). Design decisions that break them: a first screen that waits for a script, five font files, a banner that arrives late, a hero video, a list of a thousand rows with shadows, tracking scripts before content.

## What browsers can do now

| Safe to build on | Add on top, fine without it | Look it up first |
|---|---|---|
| container size queries, `:has()`, `subgrid`, nesting, `@layer` | scroll-driven animation, view transitions between pages, `corner-shape` | `interpolate-size`, `if()` |
| `oklch()` and `oklch(from …)`, `color-mix()`, `light-dark()` | anchor positioning for menus and hints | styled `<select>` |
| `<dialog>`, `popover`, `inert` | `command` and `commandfor`, `closedby` | scroll-state queries |
| `text-wrap: balance`, `dvh` and `svh` | `text-wrap: pretty`, `text-box`, `field-sizing` | animated closing of dialogs and popovers |

"Add on top" means: the design must be right without it.

## Other stacks

**Tailwind.** Put roles into `@theme` and use only those names in markup. Arbitrary values such as `mt-[13px]` are a sign that the scale is wrong.

**shadcn/ui and similar kits.** Good behaviour, well-known face. Change radius, ring, font, greys and accent in the theme before the first screen, and delete the card wrapper wherever a row would do.

**React and friends.** Text and states come from data, not from copies of a component. A form keeps its values when a request fails.

**SwiftUI.** Text styles instead of fixed sizes, `ContentUnavailableView` for empty and failed, `.monospacedDigit()`, `.contentShape` for the full row, system containers for navigation and sheets. Roles as colours in the asset catalogue with a light and a dark value.

**Jetpack Compose, Flutter.** Roles in the theme, never a hex value in a widget. `sp` for text. Test at a font scale of 2.0.

**Figma or another design tool.** If you are connected to one, read its variables, styles and components before you draw anything, and use their names. What you deliver there has real components, auto layout and named layers; a picture of a page is not a design file. Afterwards compare the built page with the frame at the same width.

Platform conventions and numbers are in [access.md](access.md).

## From screens to a system

A design system is not where a product starts. It is what you find when you look at three good screens.

1. Build the key screens first. Then list what repeats: sizes, distances, colours, parts, sentences.
2. Something becomes a shared part when the **third** place needs it, with the same job and not only the same look.
3. For each part write: what it is for, when *not* to use it, its states, what may be changed, one good and one bad example.
4. Wording belongs to the system: names of things, form of buttons, tone of errors.
5. Three to five principles, each of which a sensible team could reject: "Dense before airy, our people sit here all day". "Simple and clear" decides nothing.
6. Decide who may change it and how a change reaches the products.
7. Remove parts nobody uses. The best sign of health is a list that gets shorter.

## Before you hand it over

- [ ] Opens without a server and without errors in the console
- [ ] Works at 320, 390, 768 and 1440 wide, in both themes if there are two, at 200% zoom
- [ ] Every control does something, and Tab reaches all of them in order
- [ ] No text sits in a picture, no colour value in a component, no placeholder left over
- [ ] `node scripts/look.mjs` and `node scripts/lint.mjs` were run, and each remark was fixed or has a reason. A reason is written in the source as `design-ok: C5 brand gradient, hero only`
