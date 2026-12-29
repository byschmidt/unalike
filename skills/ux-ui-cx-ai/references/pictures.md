# Pictures: photographs, objects, light

Open this before you choose a look that lives from pictures, and whenever a page needs one. Rules served: I1 to I4, B2, W5.

A weak picture pulls down everything around it, and the most common weak picture is a drawing made of circles and rounded rectangles that is meant to be a thing. **If somebody cannot say in one second what it is, delete it.** A page without a picture is a decision; a page with a poor one is a mistake.

## Which picture

Take the first step that you can do really well:

1. **The client's own photographs or renders.** Ask for them once. Treat them as one series.
2. **An image tool in this session**, if there is one and the client agrees. See [the prompt](#a-prompt-that-gives-a-usable-picture).
3. **A free photograph**, found with `scripts/photo.mjs`. Good for places, food, materials, weather, tools, machines, hands at work.
4. **A museum object**, `photo.mjs --from art`: thousands of single things on plain grounds, without copyright.
5. **The product itself**, real interface, large, cropped or in a device: `screen`, `macro`. For software this is step 1.
6. **Its data as an instrument**: the curve of last night, the plan of the hall, the forty berths. See the charts in [craft.md](craft.md#charts-as-instruments).
7. **Light**: a grainy field, an orb, a horizon (`light`, `horizon`). It sets a mood and claims nothing.
8. **Type at poster size.** Always possible, never embarrassing.

Steps 5 to 8 need nobody's permission and no network. They are the reliable way to a first version; change them for photographs when the client sends some.

Never: an object, animal, person, vehicle or plate of food assembled from basic shapes. Icons blown up to illustrations. A fake photograph presented as the client's shop, team or work. Hotlinked pictures.

What may be drawn in code: plans, sections, maps, curves, scales, seat charts, floor plans, wiring, routes. Things that are drawings in real life.

## Finding a photograph

```bash
node scripts/photo.mjs "printing press dark" "metal type detail" --shape wide --to pictures
node scripts/photo.mjs --take 4,9 --to pictures
```

1. Search for the thing and its light in two or three plain English words, several versions at once. Not "quality" or "teamwork".
2. **Open the sheet of previews.** Judge like an art director: is the subject clear at the size of a stamp? One light? A calm part for words? Would you believe it belongs to this client? Two that match beat one that is brilliant alone.
3. Take one to three. `CREDITS.md` in the folder records source and licence.
4. In your answer say which pictures stand in for the client's own.

No faces that could be identified, no brands and no artworks by living artists in advertising: free of copyright does not mean free of other rights.

## Making it belong

- **Crop closer.** Cut the object by one or two edges. The middle of the frame is for passports.
- **One treatment for all**: `pic mono`, `pic tint`, `pic night`, or full colour in one series. A strong picture may stay as it is; three from different sources need the same treatment.
- **On paper** the thing stands free, without its background. On a Mac this takes two seconds and stays on the computer:

```bash
swift scripts/cutout.swift chair.jpg chair.png lamp.jpg lamp.png
```

  `pic stand` puts the PNG on the floor of its cell with a shadow. Look at the edges at full size, above all where light shines through. Without a Mac: things shot on white work with `pic cut`, others keep their ground and fill the cell to its edges, all with the same crop. Five objects at their true relative size on one floor line look like a catalogue.
- **On black**: the ground of the photo and of the page must be the same black. Fade the edges: `mask: radial-gradient(56% 74% at 50% 60%, #000 46%, transparent 92%)`. Make it larger than the screen, so that its foot is cut by the fold, and keep the words above it on the black.
- **Words on a photo** stand on its calm part, 16 px or headline size, dark ink on fog and sky, white on trees and night. If the calm part is on the wrong side, turn the picture round (`scale: -1 1`), unless it shows lettering or a place people know, or make it larger than its frame and move it. `look.mjs` samples the pixels behind them and names the weakest spot. Use `pic fade` at the foot, never a veil over everything.
- **Sequence**: whole, join, material, room. One of each says more than eight views from the same distance.
- **Weight**: 2000 px wide for a full screen, 1200 for half of it, `loading="lazy"` below the fold, `width` and `height` always set, alt text that says what the picture contributes. `scripts/pack.mjs` makes them smaller and puts everything into one file.

## The product as a picture

- Show one screen, real words and numbers, large. In a phone frame 300 to 380 px wide, cut by the fold or the panel.
- `macro`: a part of the interface at 1.3 to 1.8 times its size, tilted, with only a band in focus. It works when the part has thin lines, one dark mark and one colour. One per page, for pages and presentations, never inside the product.
- Loose pieces of the interface around the object, two to four, on the same grid: a value, a message, a control that really works.
- Two devices are enough. A fan of six says that nobody chose.

## Light

- `light` for the one card or panel with the news. Hues 20 to 60 degrees apart, the strongest part away from the words, grain visible at 100%.
- `light orb` for voice and presence, `light dawn` for time, `horizon` for a stage.
- If one is on the screen, nothing else has a gradient.

## A prompt that gives a usable picture

Say, in this order: the thing in five words; what it stands on and what is behind it; camera height and distance; one light and where it comes from; what stays empty for words; the ratio; what must not be there.

> A brass ship's bell, slightly worn. On black slate, black behind it. Camera at the height of the rim, close, the right edge cuts the bell. One narrow light from behind left that draws the edge, the front almost dark. The left half empty and dark. 16:10. No text, no hands, no smoke, no reflections of a studio.

Make a series with the same sentence for light and camera and change only the thing. Look at every result at full size: letters, hands, screws and reflections betray it. Tell the client which pictures were generated.
