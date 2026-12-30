# Unalike

A UX, UI, CX and AI design skill, made so that no two projects come out alike. Give it one line, such as "an app for renting bikes", and it designs the product from scratch: who it is for, the path, the words, the look, the awkward states, a page that runs. Then it opens that page, looks at it, measures it and repairs what it finds. It also reviews and repairs screens that exist already.

![A cat with orange eyes at 05:02, 38 minutes until the feeder opens, beside it the evening plan and the morning after](assets/cat.webp)

"An app for people whose cat wakes them up at five in the morning, make a design." [Try this one and seven more](https://byschmidt.github.io/unalike/).

## Install

Claude Code:

```bash
/plugin install unalike --marketplace byschmidt/unalike
```

Other agents: see the [main page](https://github.com/byschmidt/unalike#install).

## How to use it

Ask in your own words, in any language:

- "An app for people who charge their electric car on the road, make a design."
- "Review this checkout and repair what stops people."
- "This page looks AI-generated. Fix it."

For a new design it shows a mood board first: three directions, colours, typefaces and pictures. Choose, or let it choose. To be sure that it is used, begin with `/unalike`.

## What it runs, keeps and sends

The skill is text and a few small scripts in plain JavaScript, not minified, without packages to install. No hooks, no servers of its own on the internet, no account, no keys, no usage statistics. It needs Node 22 or newer, and Google Chrome to look at pages.

**It runs on your computer**

- Google Chrome, without a window and with an empty temporary profile, to take screenshots and measure the page. Your own Chrome profile is not touched.
- A page with the mood board, opened in your browser. A small server on `127.0.0.1` receives your answers. Only this computer can reach it, and it stops after the answers or after 30 minutes.
- On a Mac, if a picture has to be cut out: Apple's own image recognition, on the device.

**It keeps**

- The pages, pictures and answers it makes, in the folder of your project.
- Screenshots, in a temporary folder.
- One line about each finished design in `~/.unalike/works.json`, so that the next one differs. `UX_WORKS=off` keeps nothing, `cards.mjs forget` empties the list.

**It sends**

- The words of a picture search go to Openverse, WordPress Photos, Wikimedia Commons or the Cleveland Museum of Art, when a design needs free photographs.
- Typefaces come from Google Fonts. The pages it makes load them from there, until they are packed into one file.
- When it packs a page into one file, it fetches the pictures and typefaces that the page names.
- A page you ask it to look at may load whatever that page loads.

Nothing else leaves your computer through these scripts. Your agent itself sends the conversation to its own provider, as always.

## Questions

Something came out badly, or does not work: [open an issue](https://github.com/byschmidt/unalike/issues). Source, tests and the examples: [github.com/byschmidt/unalike](https://github.com/byschmidt/unalike).

MIT licence. The cat is from the WordPress Photo Directory, CC0.
