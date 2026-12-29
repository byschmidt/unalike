# Motion: a page that moves as one

Open this when a page arrives dead or nervous, when a press feels late, or when something changes and nobody sees it. Rules served: M1 to M4, S3. Browser support checked on 30 December 2026: only Firefox lacks wheel-driven movement and shows its end.

Contents: [When to move](#when-to-move), [Curves](#curves), [Lengths](#lengths), [Build a sequence](#build-a-sequence), [Recipes](#recipes), [Five sequences](#five-sequences), [Feel](#feel), [Mistakes](#mistakes), [Film it](#film-it), [Speed](#speed)

## When to move

A good page opens as one composed sequence. One thing leads, the rest follows close behind, and after about a second all rests. Nobody waits for it: words can be read within half a second, controls work from the first frame.

Movement has four jobs: **cause** (my press did this), **place** (where it comes from or goes), **state** (something changed) and **character** (the one entrance that belongs to this product). If you cannot name the job, leave the thing still.

Never move text while it is read, nor what people do a hundred times a day: focus, typing, sorting, shortcuts. Nothing enters again after a return, a filter or a refresh. Only slow light and a `strip` with a stop may loop.

## Curves

| Curve | For | Four fifths done after |
|---|---|---|
| `--arrive` | appears where nothing was | 36% of its time |
| `--settle` | answers a hand, rises, comes in from the side | 27% |
| `--move` | travels from one visible place to another | 63% |
| `--leave` | goes for good | 87% |
| `linear` | light, colour, what the wheel or a finger drives | 80% |

So an arrival may be long and a journey may not: 800 ms of `--arrive` look finished after 290, of `--move` after 500. The kit has the first three. Add the fourth and three lengths:

```css
:root { --leave: cubic-bezier(0.4, 0, 1, 1); --t-control: 160ms; --t-part: 320ms; --t-page: 420ms; }
@media (prefers-reduced-motion: reduce) { :root { --t-part: 1ms; --t-page: 1ms; } }
```

`--t-control` is for colour and fades, the other two move things. They fall to 1 ms and not to 0, so that `transitionend` still comes.

Only position and size may overshoot, by 3 to 4%, after a throw or for a message from outside.

## Lengths

| | Work, used daily | Front door or showcase |
|---|---|---|
| press, colour, mark | 80 to 160 ms | to 240 |
| thumb, menu, hovered picture | 200 to 320 ms | to 480 |
| panel, page, picture to full size | 320 to 420 ms | 480 to 900 |
| headline | stands | 800 per line, 80 to 100 apart |
| tiles | from 0.96, 320 ms, 30 apart | from 0.6 to 0.9, 640 to 800, a row every 120 to 160 |
| bars | 400 ms, 16 apart | 640 to 760, 24 apart |
| number | 460 ms, if it changed | 900 to 1,200 |
| route, sweep | 900 ms, on request | 2,000 to 2,400 |
| all at rest after | 600 ms | 1,200, a dark stage 2,400 |

The right column is watched once. For a tool it is the ceiling, not the aim: a panel of 900 instead of 420 ms, opened a hundred times a day, costs 48 seconds. Leaving takes half as long as arriving. Your look names its own entrance, and that one counts.

## Build a sequence

1. **Draw the end first.** Plain CSS is the page at rest, movement only says where things come from.
2. **Decide what stands**: ground, header, axes, units, price, main button.
3. **One leads**, within 80 ms and on the longest way: headline or picture.
4. **The rest overlaps**, in reading order. Each part starts once the one before is a tenth to a quarter through. More parts, smaller steps: all starts lie within half a second.
5. **One gesture per kind**, by `data-enter`: words `rise`, tiles `grow`, spans `wipe`, bars `climb`, lines `draw`, pictures `open` or on black `lamp`, and a `light` blooms. Hard edges, few fades.
6. **The answer lands last**: the total, the verdict, the one coloured mark.
7. **Then rest**, at least 300 ms.

## Recipes

`--i` is a thing's place in the queue, `--step`, `--for`, `--after` and `--small` its values. Write them inline: the kit's rules beat `@layer page`, where the CSS below goes. `still()`, `roll()`, `count()`, `morph()` and `say()` are in `kit.js`. Bare names in the scripts, such as `tabs` and `shelf`, are ids.

### Arrive

**The first screen.** One `rise` per sentence, one `--i` per row of tiles. The total follows its bars: `--after` is their number times 24 ms. From 20 bars on, a smaller `--step` keeps the wave under 480. The main picture waits until it can be painted. Reduced: all stand.

```html
<h1 class="statement" style="--step:90ms; --after:80ms"><span data-enter="rise">Nine trams are out.</span> <b data-enter="rise" style="--i:1">One has no driver at noon.</b></h1>
<div class="bars" style="height:160px"><i data-enter="climb" style="--v:42"></i><i data-enter="climb" style="--v:71; --i:1"></i></div>
<p class="figure"><b data-enter="rise" style="--after:48ms">86</b><span>trips</span></p>
```

```js
for (const img of document.querySelectorAll('img[data-enter="open"]')) {
  img.style.animationPlayState = 'paused';
  img.decode().catch(() => {}).then(() => { img.style.animationPlayState = ''; });
}
```

**Number, line and colour on one clock**, so that they never disagree. `data-enter="run"` goes on the box, `seen` on the bright copy of the curve over a pale one, `warm` on the mark. `follow` writes the value under the edge. With the class `wheel` instead, scrolling drives the clock, without `follow`. Reduced: complete.

```css
@property --p { syntax: "<number>"; inherits: true; initial-value: 1; }
@keyframes run { from { --p: 0; } }
[data-enter="run"] { --how: run; --for: 1100ms; --curve: var(--move); }
.seen { clip-path: inset(-8px calc(100% - var(--p) * 100%) -8px 0); }
.warm { background: color-mix(in oklab, var(--accent) calc(var(--p) * 100%), var(--well)); }
@media (prefers-reduced-motion: no-preference) { .wheel { animation: run linear both; animation-timeline: view(); animation-range: entry 60% cover 50%; } }
```

```js
const follow = (box, out, values) => {
  const tick = () => {
    const p = +getComputedStyle(box).getPropertyValue('--p');
    out.textContent = values[Math.round(p * (values.length - 1))];
    if (p < 1) requestAnimationFrame(tick);
  };
  tick(); box.onanimationstart = tick;
};
```

**A route with its stops.** The same clock on the `<svg>`, `--curve:linear`, 2,000 ms. The path has `pathLength="1"`. A `<g>` puts each stop on the line, a `<g class="stop">` in it has its share of the way in `--at`. The stops also stand in a list. Reduced: the whole route.

```css
.way { stroke-dasharray: 1; stroke-dashoffset: calc(1px - var(--p) * 1px); }
.stop { scale: clamp(0, (var(--p) - var(--at)) * 24 + 1, 1); }
```

**Before and after.** The edge sweeps to the middle once and shows that it moves. Then hand or arrow keys have it. Reduced: it stands there.

```html
<figure class="pic" data-enter="run" style="--p:0.5; aspect-ratio:3/2">
  <img src="before.jpg" alt="Hull before the work"><img class="seen" src="after.jpg" alt="The same hull, painted">
  <input class="range" type="range" aria-label="Show more of the painted hull" oninput="parentElement.style.setProperty('--p', value / 100)">
</figure>
```

```css
.pic > .seen, .pic > .range { position: absolute; inset: 0; height: 100%; }
```

**A drum of words** past a fixed arrow, for four to six things a product covers, which also stand in a plain list. 600 ms of travel, a new word every 750, neighbours tilt and fade. It runs through once and rests on the last word, or follows the row people choose. Reduced: it stands.

```css
.drum { position: relative; height: 7em; overflow: clip; padding-inline-start: 1.4em; font-size: clamp(2rem, 9vw, 4rem); white-space: nowrap; }
.drum::before { content: "\2192"; position: absolute; left: 0; top: 2.9em; }
.drum > li { --far: max(var(--d), -1 * var(--d)); position: absolute; top: 2.9em; translate: 0 calc(var(--d) * 1.15em); rotate: calc(var(--d) * 4deg); transform-origin: -1em 50%; opacity: calc(1 - var(--far) * 0.32); }
@media (prefers-reduced-motion: no-preference) { .drum > li { transition: translate 600ms var(--move), rotate 600ms var(--move), opacity 600ms; } }
```

```js
const turnTo = (at) => [...words.children].forEach((li, i) => li.style.setProperty('--d', i - at));
turnTo(0); words.classList.add('drum');
if (!still()) for (let i = 1; i < words.children.length; i++) setTimeout(turnTo, i * 750, i);
```

### Answer

**Press and underline.** A press goes 2 to 4 px deep at any size: 0.96 for an icon, 0.97 for a button, 0.99 for a card. The line is for menus, links in text keep theirs. Reduced: at once.

```css
.give { transition: scale 80ms; } .give:active { scale: 0.99; }
.way-in { text-decoration: none; background: linear-gradient(currentColor 0 0) 100% 100% / 0 1px no-repeat; transition: background-size var(--t-part) var(--settle); }
.way-in:is(:hover, :focus-visible) { background-position: 0 100%; background-size: 100% 1px; }
```

**A word or number changes in place.** `roll()` for the one value worth watching, `swap()` for the rest, such as the day in a button. `min-width` for the widest word keeps the neighbours still. Reduced: direct.

```js
const swap = (el, text) => {
  if (still() || el.textContent === text) { el.textContent = text; return; }
  el.animate({ opacity: [1, 0, 1] }, 240);
  setTimeout(() => { el.textContent = text; }, 120);
};
```

**A row wakes its picture**, for an `index` whose names say little. On touch screens it stands, small. Reduced: it fades in at full size.

```css
.wake img { position: absolute; z-index: 1; right: 0; top: 50%; width: 240px; translate: 0 -50%; scale: 0.4; opacity: 0; pointer-events: none; transition: scale var(--t-part) var(--settle), opacity var(--t-control); }
.wake > li:is(:hover, :focus-within, [aria-current]) img { scale: 1; opacity: 1; }
@media (hover: none) { .wake > li { padding-inline-end: 88px; } .wake img { width: 72px; scale: 1; opacity: 1; } }
```

### Change place

**The thumb first, the page after it.** The `switch` answers at once, the page starts 40 ms later and arrives last. Reduced: direct.

```css
.pages { overflow: clip; }
.pages > div { display: grid; grid-auto-flow: column; grid-auto-columns: 100%; translate: calc(var(--at, 0) * -100%); transition: translate var(--t-page) var(--move) 40ms; }
```

```js
const turn = () => {
  const at = [...tabs.querySelectorAll('input')].findIndex((i) => i.checked);
  pages.style.setProperty('--at', at);
  [...pages.firstElementChild.children].forEach((page, i) => { page.inert = i !== at; });
};
tabs.onchange = turn; turn();
```

**Thumbnail into picture.** One picture, two sizes, one name. It travels once the large file (`data-big`) can be painted. The way back is the same call reversed, focus on the thumbnail. Reduced: direct.

```css
.shelf [aria-current] img, .full img { view-transition-name: shot; }
::view-transition-group(shot) { animation-duration: var(--t-page); animation-timing-function: var(--move); }
::view-transition-old(shot), ::view-transition-new(shot) { height: 100%; object-fit: cover; overflow: clip; }
::view-transition-old(root) { animation-duration: 120ms; }
::view-transition-new(root) { animation-duration: 160ms; animation-delay: 160ms; }
```

```js
const show = async (thumb) => {
  shelf.querySelector('[aria-current]')?.removeAttribute('aria-current');
  thumb.setAttribute('aria-current', 'true');
  const big = full.querySelector('img');
  big.src = thumb.dataset.big; big.alt = thumb.querySelector('img').alt;
  await big.decode().catch(() => {});
  return morph(() => { shelf.hidden = true; full.hidden = false; full.querySelector('button').focus(); });
};
```

**List into detail**, on a phone. The header stands, the list steps aside, the detail covers it, and back runs in reverse. `change` also moves the focus, to the heading or back to the row. In a wide window only the detail changes. Reduced: direct.

```css
header { view-transition-name: top; } main { view-transition-name: main; background: var(--ground); }
::view-transition-group(main) { overflow: clip; }
::view-transition-old(main) { animation: aside var(--t-page) var(--move) both; }
::view-transition-new(main) { animation: onto var(--t-page) var(--move) both; }
[data-way="back"]::view-transition-old(main) { animation-name: onto; animation-direction: reverse; z-index: 1; }
[data-way="back"]::view-transition-new(main) { animation-name: aside; animation-direction: reverse; }
@keyframes aside { to { translate: -30%; } }
@keyframes onto { from { translate: 100%; } }
```

```js
const go = (way, change) => { document.documentElement.dataset.way = way; return morph(change); };
```

**A side panel pushes the page.** Page and `drawer` move as one body, so people see where the page went. Reduced: direct.

```css
.page { transition: translate var(--t-page) var(--settle), opacity var(--t-control); }
body:has(dialog.drawer[open]) .page { translate: max(-30rem, -50vw); opacity: 0.45; }
dialog.drawer::backdrop { background: none; }
```

### While scrolling

Scrolling picks the moment, time does the rest. Only a drawing or a picture is tied to the wheel.

**A picture grows into the window.** A small frame stands under the headline, and scrolling opens it to the edges. The picture keeps its size. It needs a large photograph and one screen of scroll. No parent may have `overflow: hidden`. Reduced: full from the start.

```css
.reach > img { position: sticky; top: 0; width: 100%; height: 100svh; object-fit: cover; }
@media (prefers-reduced-motion: no-preference) {
  .reach { height: 200svh; view-timeline: --reach; }
  .reach > img { animation: reach linear both; animation-timeline: --reach; animation-range: entry 40% contain 70%; }
}
@keyframes reach { from { clip-path: inset(20% 34% round 28px); } to { clip-path: inset(0 round 0px); } }
```

**Header and buy line trade places** when the block with the price has left. The page ends with as much room as the line is high. Reduced: direct.

```css
.top { transition: translate var(--t-part) var(--settle); }
.buy { position: fixed; inset: auto 0 0; translate: 0 100%; visibility: hidden; transition: translate calc(var(--t-part) / 2) var(--leave), visibility var(--t-part); }
[data-past] .buy { translate: none; visibility: visible; transition: translate var(--t-part) var(--settle); }
[data-past] .top:not(:focus-within) { translate: 0 -100%; transition: translate calc(var(--t-part) / 2) var(--leave); }
```

```js
new IntersectionObserver(([{ isIntersecting, boundingClientRect }]) => {
  document.body.toggleAttribute('data-past', !isIntersecting && boundingClientRect.top < 0);
}).observe(document.querySelector('.first'));
```

**A room turns dark** in the middle of the window. The fade is linear and the words flip halfway, where dark and light text read equally well. Buttons in it are `press hot`. Reduced: direct.

```css
.turn { position: relative; isolation: isolate; color: var(--ink); }
.turn::before { content: ""; position: absolute; z-index: -1; inset: 0; background: var(--invert); opacity: 0; }
.turn[data-dark]::before { opacity: 1; }
@media (prefers-reduced-motion: no-preference) { .turn::before { transition: opacity 480ms linear; } }
```

```js
for (const room of document.querySelectorAll('.turn')) new IntersectionObserver(([{ isIntersecting: dark }]) => {
  room.toggleAttribute('data-dark', dark);
  setTimeout(() => room.classList.toggle('deep', dark), still() ? 0 : 240);
}, { rootMargin: '-50% 0px' }).observe(room);
```

## Five sequences

Start, length and part, in milliseconds.

```
First screen of a front door
   0         ground, header, price and button stand
   0  1800   light blooms
  80   800   first sentence rises, the second 90 later
 120  1000   picture opens
 360   640   facts grow, 45 apart
 500         headline and action can be read
1200         rest

First screen of a tool
   0         rows, filters and buttons stand and work
   0   400   bars climb, 16 apart
 320   460   the total, with the last bar
 600         rest, until something changes

Press to result
   0    80   the button gives way
   0         label, colour and data have changed
  40   320   the thing itself moves or turns over
 120   460   the headline number rolls
 200   420   the note with undo
 660         rest

List to detail
   0   420   list aside, detail over it, header stands
 420         focus on the heading

A launch page while scrolling
load         as the front door
price gone   buy line for header, 320
mid-window   the room turns dark, 480
wheel        one drawing or picture per page
first seen   a chapter's total counts, 900
last screen  price, date and action stand
```

If a server has to answer first, the button says so and the sequence starts with the reply.

## Feel

- Answer a press within 100 ms, on the way down, before any reply. The state flips at once, only the way there takes time.
- Transitions turn round where they are, keyframes start again. So drawers, menus and switches use transitions.
- What is dragged stays under the finger. A button does the same.
- Hover opens after 300 to 500 ms and stays half a second. A click opens at once.
- What runs for over five seconds can be paused. Nothing flashes more than three times a second.

Reduced motion is a second finished version: a short fade or a direct change for travel and zoom, with colour and progress kept. Waiting itself is in [flow.md](flow.md).

## Mistakes

- Every section fades up on scroll or waits hidden for a script: it prints blank.
- Twenty parts start together, or queue 100 ms apart.
- A count passes through values that would be news: free beds `roll`.
- A curtain or loader covers a page that is ready.
- Pictures zoom under the pointer and lead nowhere.
- The scroll is held for more than one screen.

## Film it

```bash
node scripts/look.mjs page.html --film 1300 --every 100
node scripts/look.mjs page.html --film 200:900 --do "click .send @200" --only ".queue"
```

For scrolling it is `--do "scroll 0:1800 @400 for 1600"`. Open the sheet and ask:

1. At 500 ms, can you read the headline and find the action?
2. Which one thing leads? If you see three, delay two.
3. Do words overlap, is a slot empty, do two signs disagree?
4. Are the last three pictures equal?
5. With `--reduced`, is the first picture already the last?

Try drags by hand, on a phone.

## Speed

- Move `translate`, `scale` and `opacity`. `clip-path` and `--p` repaint: one large one at a time. `width`, `height` and `top` cost a layout per frame. Large blurs and shadows stay still.
- Headline and main picture `rise` or `open`, which count as painted at once. `grow` and `lamp` start transparent and do not.
- While `morph()` runs, the page takes no clicks: 420 ms at most.
- iOS: `.smooth` for travel, `.snappy` for answers, `.spring` for throws, `.navigationTransition(.zoom)` for thumbnail into picture. Check `accessibilityReduceMotion`. Android: the theme's motion scheme, `sharedElement`, the system's animation setting.
