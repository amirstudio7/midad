# مِداد — MIDAD

A fictional museum of contemporary Arab art in Riyadh. Design study for Amir Studio.

Live: **https://amirstudio7.github.io/midad/**

## What it is

The site is the catalogue, not a brochure. The front door is the collection index: every work is a
line in a ledger, and rooms and decades are facets that reshape that ledger. The structure of the
site is the structure of the museum — works, rooms, decades — and exhibitions and visiting hang off
the index rather than preceding it.

- **index.html** — the collection index: 20 works as a sortable ledger, facet filters (room, decade,
  medium, display status), grouping by decade or by room, and a live preview plate of the focused work.
- **works/w01–w20.html** — one catalogue entry per work: plate, tombstone (accession, medium,
  dimensions, credit line, room, status), curatorial note, artist, previous/next in the index.
- **exhibitions.html** — current, upcoming and archived exhibitions as dated entries.
- **visit.html** — hours (today marked), admission, membership tiers, access.
- **journal.html**, **journal/a1–a5.html** — five texts.
- **about.html**, **contact.html**, **404.html**.

Arabic-first, bilingual AR/EN with a working toggle on every page, correct RTL, and document titles
that switch with the language. Contrast and keyboard focus are handled throughout; the ledger is
keyboard-navigable and the facets are real buttons with live counts.

## How it is built

Static HTML, no build step at runtime, no third-party requests. Pages are generated once by a small
local Node script from the content model, so header, footer and index stay identical across files:

```
data.js    content model: works, artists, media, rooms, exhibitions, hours, tickets, tiers
journal.js article bodies
art.js     generative SVG plate engine, run at build time (no artwork photographs)
```

Every plate is drawn in code from a seed per work, so no photograph of a real artwork is used.

## Notes

- Everything is fictional: the museum, its team, the works, the prices. No payment is taken anywhere.
- No photography is used: every plate is generated in code. Typeface licences are in `CREDITS.md`.
- Tested at 390 px and 1440 px, in Arabic (RTL) and English (LTR).
