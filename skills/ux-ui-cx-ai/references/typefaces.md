# Typefaces

Sixty-eight free families from Google Fonts, sorted by look, job and voice. Weights, axes and scripts were read from Google Fonts' own metadata on 30 December 2026; the voices are our judgement.

Contents: [How to choose](#how-to-choose), [By look](#by-look), [Large and light](#large-and-light), [Pairing](#pairing), [Loading](#loading), [Text and interface](#text-and-interface), [Display](#display-with-width-or-attitude), [Serif](#serif), [Monospace](#monospace), [Russian](#when-the-interface-speaks-russian)

## How to choose

1. Write the voice as two adjectives and one "not": "exact, friendly, not cute".
2. Check the languages first. No Cyrillic in the table means that Russian, Ukrainian or Bulgarian text silently falls back to another font.
3. Pick three candidates: two from the row of your look, one from outside it.
4. Set the real headline, a real number and one real paragraph in each, at the real size, and look at them side by side.
5. Take the one you can defend in a sentence. If two are equally good, let `scripts/draw.mjs` decide: your habit would take the same one every time.

This list is a way out of habit and turns into a habit itself if every project uses the same three rows. Paid foundries, the platform's system font and the client's own typeface are all good answers.

What gives a default away is less its name than its setting: a common grotesque at 48 px, weight 700 and normal spacing. The same letters at 110 px, weight 300, tracking -0.045em and line height 0.95 look like another typeface.

## By look

| Look | Latin | With Cyrillic |
|---|---|---|
| Instrument | Inter Tight, Host Grotesk, Geist, SUSE, Hanken Grotesk | TikTok Sans, Inter Tight, Geist, Sofia Sans, Onest |
| Scope | Geist, Funnel Display, Hubot Sans, Mona Sans, Zalando Sans | Geist, Sofia Sans, Roboto Flex, Golos Text |
| Window | Manrope, Instrument Sans, Albert Sans, Red Hat Display, Newsreader | Manrope, Jost, Commissioner, Playfair |
| One hue | Bricolage Grotesque, Familjen Grotesk, Funnel Display, Rethink Sans | Onest, Geologica, Golos Text, Unbounded |
| Paper and object | Hanken Grotesk, Schibsted Grotesk, Instrument Sans, Young Serif | Golos Text, Commissioner, Inter Tight, Source Serif 4, Literata |
| Soft light | Figtree, Outfit, Parkinsans, Albert Sans | Mulish, Onest, Manrope, Commissioner |
| Big voice | Archivo, Special Gothic, Mona Sans, Big Shoulders, Anybody, Boldonse | Sofia Sans Extra Condensed, Roboto Flex, Science Gothic, Oswald, Unbounded |
| Stage | Hanken Grotesk, Zalando Sans SemiExpanded, Albert Sans, Host Grotesk | Inter Tight, Jost, Manrope, Geologica |

## Large and light

A headline of 80 px in weight 300 needs a family that is really drawn thin. Many stop at 400, and the browser does not tell you.

- **Truly light, with Cyrillic**: Inter Tight, TikTok Sans, Sofia Sans, Manrope, Commissioner, Jost, Mulish, Geist, Onest. Geologica looks heavier than its number.
- **Truly light, Latin only**: Hanken Grotesk, Albert Sans, Outfit, SUSE, Red Hat Display, Figtree, Host Grotesk, Funnel Display, Zalando Sans.
- **Start at 400**: Golos Text, Wix Madefor, Instrument Sans, Schibsted Grotesk, Rethink Sans, Familjen Grotesk. Fine for headlines with body, wrong for thin figures.
- Families with an optical size draw a finer cut for large sizes by themselves (`font-optical-sizing: auto` is the default), if the axis was requested in the link.

## Pairing

- One family with several widths or optical sizes usually beats a pair.
- If you pair, contrast the jobs: a strong display voice with a quiet text face. Two characters compete, two neutrals add nothing.
- Similar x-height and similar darkness at text size make a pair sit together.
- A third family needs a job nobody else can do, such as code.

## Loading

- `node scripts/start.mjs page.html --look … --font "Sofia Sans"` writes the link with the right axes and warns when the alphabet is missing. `scripts/pack.mjs` puts the fonts into the file for the hand-over.
- Load only what is in use, with `font-display: swap`, and name a fallback of similar width. `size-adjust` on the fallback keeps the page from jumping.
- For self-hosting, keep the licence file (most of these are under the SIL Open Font License; check each).
- Then look: `scripts/look.mjs` reports a font that was named but never arrived (T2).

### Text and interface

Hold up at 14 to 18 px in tables and paragraphs. Most of them also go large and light.

| Family | Voice and where it fits | Weights | Other axes | Beyond Latin | Italic |
|---|---|---|---|---|---|
| Inter Tight | neutral and close-set, steps behind the content; tools, data, large light figures | 100 to 900 | none | Cyrillic, Greek | yes |
| Geist | drawn for software: exact, a little square; developer products, operations | 100 to 900 | none | Cyrillic | yes |
| TikTok Sans | compact, contemporary, sturdy at every size; consumer apps, headlines with long words | 300 to 900 | optical size, width 75 to 150 | Cyrillic, Greek | no |
| Manrope | open and wide, geometric; property, travel, finance | 200 to 800 | none | Cyrillic, Greek | no |
| Onest | soft, even, slightly rounded; calm product screens | 100 to 900 | none | Cyrillic | no |
| Golos Text | open and official without being cold, made for Russian first; public services, dense rows | 400 to 900 | none | Cyrillic | no |
| Sofia Sans | friendly engineer, with sisters from normal to extra condensed; transport, sport, retail | 1 to 1000 | none | Cyrillic, Greek | yes |
| Mulish | round and light on its feet; wellbeing, learning | 200 to 1000 | none | Cyrillic | yes |
| Jost | geometry of the 1920s; culture, hospitality, architecture | 100 to 900 | none | Cyrillic | yes |
| Commissioner | humanist, its own axes add flare and volume for headings; health, institutions | 100 to 900 | flare, volume | Cyrillic, Greek | no |
| Geologica | geometric, axes turn it sharp or cursive; brands of one colour | 100 to 900 | cursive, sharpness | Cyrillic, Greek | no |
| IBM Plex Sans | engineered, a little stubborn; tools and infrastructure | 100 to 700 | width 75 to 100 | Cyrillic, Greek | yes |
| Source Sans 3 | quiet and roomy; documentation, public services | 200 to 900 | none | Cyrillic, Greek | yes |
| Wix Madefor Text | friendly, tight; shops and small business | 400 to 800 | none | Cyrillic | yes |
| Hanken Grotesk | clean with a warm edge; services, shops, launches | 100 to 900 | none | none | yes |
| Host Grotesk | plain with a few odd curves; startups that do not want to look like one | 300 to 800 | none | none | yes |
| Figtree | round, clear, cheerful in small doses; apps for every day | 300 to 900 | none | none | yes |
| Albert Sans | Scandinavian calm; interiors, travel, objects | 100 to 900 | none | none | yes |
| Instrument Sans | crisp, narrows well; editorial product pages | 400 to 700 | width 75 to 100 | none | yes |
| Schibsted Grotesk | newsroom voice; media, reports, shops | 400 to 900 | none | none | yes |
| SUSE | technical with soft corners; infrastructure, hardware | 100 to 900 | none | none | yes |
| Zalando Sans | one family from narrow to wide; fashion, retail, campaigns | 200 to 900 | width 75 to 125 | none | yes |
| Rethink Sans | geometric, bold at heart; learning, non-profits | 400 to 800 | none | none | yes |
| Familjen Grotesk | square bowls, dry humour; publishers, clubs | 400 to 700 | none | none | yes |
| Outfit | pure circles; short headlines, music, sleep | 100 to 900 | none | none | no |
| Parkinsans | round with a wink; health, community | 300 to 800 | none | none | no |
| Atkinson Hyperlegible Next | letters that cannot be mistaken for each other; health, forms | 200 to 800 | none | none | yes |
| Public Sans | plain on purpose; services that must not look like marketing | 100 to 900 | none | none | yes |

### Display with width or attitude

For the headline, the number, the sign.

| Family | Voice and where it fits | Weights | Other axes | Beyond Latin | Italic |
|---|---|---|---|---|---|
| Funnel Display | geometric with small cuts; technology, launches, night looks | 300 to 800 | none | none | no |
| Bricolage Grotesque | uneven on purpose, has a voice of its own; culture, food, member apps | 200 to 800 | optical size, width 75 to 100 | none | no |
| Red Hat Display | wide and open; hospitality, services, large light lines | 300 to 900 | none | none | yes |
| Mona Sans | strong and wide-ranging; products, sport, posters | 200 to 900 | width 75 to 125 | none | yes |
| Hubot Sans | the technical sister with cut joints; robotics, tools, developer products | 200 to 900 | width 75 to 125 | none | yes |
| Archivo | grotesque with a wide range of widths; posters, retail, exhibitions | 100 to 900 | width 62 to 125 | none | yes |
| Special Gothic | American gothic from narrow to wide; magazines, streets, workwear | 400 to 700 | width 75 to 125 | none | no |
| Special Gothic Expanded One | broad and confident; brand lines, cars | 400 | none | none | no |
| Special Gothic Condensed One | tight headlines; newspapers, sport | 400 | none | none | no |
| Zalando Sans SemiExpanded | calm width; hardware, launches on black | 200 to 900 | none | none | yes |
| Zalando Sans Expanded | very wide, fashion voice; one or two words | 200 to 900 | none | none | yes |
| Roboto Flex | a toolbox: set width, weight and grade by hand; posters in every script | 100 to 1000 | grade, optical size, width 25 to 151 | Cyrillic, Greek | no |
| Science Gothic | from narrow to very wide; industry, sport, machines | 100 to 900 | contrast, width 50 to 200 | Cyrillic | no |
| Sofia Sans Extra Condensed | timetables, posters, prices, long words in small spaces | 1 to 1000 | none | Cyrillic, Greek | yes |
| Oswald | narrow classic; signs, headlines that must fit | 200 to 700 | none | Cyrillic | no |
| Big Shoulders | tall and industrial; construction, workshops, the city | 100 to 900 | optical size | none | no |
| Anybody | squarish and elastic; sport, games, events | 100 to 900 | width 50 to 150 | none | yes |
| Unbounded | wide, round, loud; one or two words for music, youth, launches | 200 to 900 | none | Cyrillic | no |
| Stack Sans Notch | small cuts in the joints; hardware, audio | 200 to 700 | none | none | no |
| Boldonse | a single very heavy cut; one word as a poster | 400 | none | none | no |

### Serif

Reading, authority, ceremony. Light and large they are as contemporary as any grotesque.

| Family | Voice and where it fits | Weights | Other axes | Beyond Latin | Italic |
|---|---|---|---|---|---|
| Literata | made for reading books on screens | 200 to 900 | optical size | Cyrillic, Greek | yes |
| Source Serif 4 | even-tempered at any size; reports, research, law | 200 to 900 | optical size | Cyrillic, Greek | yes |
| Newsreader | newspaper with optical sizes; journalism, places with a history | 200 to 800 | optical size | none | yes |
| Playfair | a true display cut appears as size grows; hotels, menus, theatre | 300 to 900 | optical size, width 87.5 to 112.5 | Cyrillic | yes |
| Cormorant | very fine, very high contrast; ceremony, jewellery, from 48 px up | 300 to 700 | none | Cyrillic | yes |
| Noto Serif Display | high contrast in many widths; fashion, perfume, stage | 100 to 900 | width 62.5 to 100 | Cyrillic, Greek | yes |
| Instrument Serif | narrow and warm; one line beside a grotesque | 400 | none | none | yes |
| Young Serif | heavy old style; one strong line for makers | 400 | none | none | no |
| Bodoni Moda | thick and hair-thin; fashion, invitations | 400 to 900 | optical size | none | yes |
| Montagu Slab | soft slab with optical sizes; workshops, education | 100 to 700 | optical size | none | no |
| Piazzolla | sharp and economical; news, dense pages | 100 to 900 | optical size | Cyrillic, Greek | yes |
| Roboto Serif | sturdy enough for interface labels | 100 to 900 | grade, optical size, width 50 to 150 | Cyrillic | yes |
| Spectral | light and airy on screens; essays, architecture | 200, 300, 400, 500, 600, 700, 800 | none | Cyrillic | yes |
| Brygada 1918 | historical revival with odd details; culture, archives | 400 to 700 | none | Cyrillic, Greek | yes |
| STIX Two Text | scientific journal; research, medicine, data | 400 to 700 | none | Cyrillic, Greek | yes |

### Monospace

For code, identifiers and machine output. A small mono label on everything is a habit, not a choice.

| Family | Voice and where it fits | Weights | Other axes | Beyond Latin | Italic |
|---|---|---|---|---|---|
| Geist Mono | goes with Geist; developer products, codes in tables | 100 to 900 | none | Cyrillic | yes |
| JetBrains Mono | clear at small sizes; editors, logs | 100 to 800 | none | Cyrillic, Greek | yes |
| Martian Mono | wide and solid, adjustable width; machines, night looks | 100 to 800 | width 75 to 112.5 | Cyrillic | no |
| IBM Plex Mono | typewriter memory; receipts, records | 100, 200, 300, 400, 500, 600, 700 | none | Cyrillic | yes |
| Red Hat Mono | round and friendly; docs | 300 to 700 | none | none | yes |

## When the interface speaks Russian

Set a real Russian sentence before deciding. Д, Ж, Л, Ф, Щ, Ы and the italic т and д show quickly whether the Cyrillic was drawn with care. Russian headlines are longer and carry fewer tall letters, so they look wider and heavier: one size smaller, or a narrower family, and tracking a little less tight (-0.03em where Latin takes -0.045em).
