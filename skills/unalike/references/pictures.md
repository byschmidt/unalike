# Pictures: photographs, drawings, 3D, light

Open this when the idea needs a picture. The idea comes first and the tool second: every tool brings its own cliché. Rules served: I1 to I4, B2, W5.

A weak picture pulls down everything around it, and the most common weak picture is a drawing made of circles and rounded rectangles that is meant to be a thing. **If somebody cannot say in one second what it is, delete it.** A page without a picture is a decision; a page with a poor one is a mistake.

## Which picture

Take the simplest that carries the idea. Each ends as an ordinary file in the page.

1. **The client's own photographs.** Ask once, above all for the one thing that exists only at their place. It can also become a texture, a colour, a letter or a sign.
2. **A free photograph or museum object**, found with `scripts/photo.mjs`. Good for places, food, materials, weather, tools, machines, hands at work.
3. **The product itself**, real interface, large. For software this comes first.
4. **A drawing in code**: a plan, a process, a quantity, a set of things that belong together. See [Drawing](#drawing).
5. **A rendered still**, when the thing cannot be photographed: a section, a machine from inside, a thing that does not exist yet. See [3D](#3d).
6. **A generated picture**, if there is a tool in this session and the client agrees. See [the prompt](#a-prompt-that-gives-a-usable-picture).
7. **Live 3D**, only when the visitor turns, opens or assembles something and learns from it.
8. **Type.** Always possible, never embarrassing.

Never: a fake photograph presented as the client's shop, team, food or work. Icons blown up to illustrations. Hotlinked pictures. Paid services and large downloads without a yes.

## The series sheet

Before the first picture, half a page, the same for photographs, drawings, renders and prompts. It is what makes a set look like one hand. Write it new for every project; a recipe from here would only be the next sameness.

- **light**: one source, where from, how hard; **viewpoint**: height, distance, crop
- **matter**: what things are made of, what the ground is; **colours**: from the palette, how many per picture
- **line and form**, if drawn: one stroke, one kind of corner, what is left out
- **one odd rule from the trade**: always seen from the ladder, always half unpacked, always with yesterday's chalk
- **never**: three things that everybody else in this trade shows

Put all pictures on one sheet, small, and throw out the single beauty that does not belong.

## Drawing

Models draw plans, sections, tools, plants, patterns and signs well, and people and animals badly. What raises the quality is work before the drawing:

- **Proportions from a source.** Look at a photograph or a technical drawing and take the measures. Do not draw from memory.
- **Few parts with names**, reused: the same leaf, the same screw, the same window. Forty small pictures from twelve parts look like one hand.
- **A grid** and the few angles and radii of the series sheet.
- **Three rounds**, each with questions: can it be named in one second at 64 px? Does everything touch what it stands on? Is anything cut, floating, or in front of what it should be behind?
- A figure that still looks like clip art is replaced by its trace: the glove, the footprint, the empty chair.

## 3D

**Blender**, if `blender --version` answers. Nothing is installed for this. Write a Python script for the installed version and run it with `blender --background --python scene.py`. Good at objects with hard edges, still lifes and sections; weak at people, cloth and camera height.

1. Grey clay, one light, small size: is the form right, does everything stand on the ground, is the camera where the sheet says?
2. Matter and colour, then the light of the sheet. Metal needs something to reflect.
3. Check the render against the list of the sheet point by point; "looks right" is not a check. Up to ten drafts, then one large picture as WebP or AVIF, with transparency if it stands on the page.

A turn of two seconds in 48 pictures is often all the 3D a page needs, and it runs on every phone.

**Three.js** or a shader, when the visitor steers it or when real data moves it: water at its level, heat, wind. The library alone weighs about 160 kB packed. Without exception it has a still picture before it loads and where it cannot run, a state without movement, controls for the keyboard, a stop when it is out of sight, and it is tried on a phone. If it only turns by itself, use the still.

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

Take light and camera word for word from the series sheet and change only the thing. Look at every result at full size: letters, hands, screws and reflections betray it. Tell the client which pictures were generated.
