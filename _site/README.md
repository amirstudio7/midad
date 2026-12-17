# مِداد — MIDAD

A fictional museum of contemporary Arab art in Riyadh, built as a design study for Amir Studio.

Live site: **https://amirstudio7.github.io/midad/**

## What it is

Arabic-first bilingual (AR/EN) institutional site with a working language toggle and full RTL support:

- **Collection archive** — 20 invented works with live filtering by medium, decade, artist and display status, plus an index view and per-work pages with tombstone data and curatorial text.
- **Exhibitions** — current, upcoming and past, each with dates, rooms and a curatorial note.
- **Visit** — opening hours (today highlighted), and a four-step timed ticket flow with ticket types, capacity and a demo confirmation.
- **Membership** — three tiers, benefits comparison, gift membership note.
- **Journal** — five articles with full text.
- **About** and **Contact** — institution history, building, team, governance, and a demo contact form.

Every artwork is generated in the browser as SVG from a seed (`assets/js/art.js`): six composition families, nine palettes. No stock artwork, no photographs of art.

## Structure

```
index.html  collection.html  work.html  exhibitions.html  visit.html
membership.html  journal.html  article.html  about.html  contact.html  404.html
assets/css/site.css      design system
assets/css/fonts.css     self-hosted @font-face
assets/js/data.js        content model (works, artists, exhibitions, hours, tickets, tiers)
assets/js/journal.js     article bodies
assets/js/art.js         generative SVG artwork engine
assets/js/app.js         language, filters, ticketing, forms, page rendering
assets/img/              bundled photography, grain tile, favicon
.github/workflows/pages.yml   deploy to GitHub Pages
```

Static HTML, no build step, no dependencies, no runtime third-party requests. Pages are generated once by a small local Python script (`midad_build/`, not part of this repo) so the header and footer stay identical across files; the deployed artefact is plain HTML.

## Notes

- Money and booking are simulated. Every place where a real museum would charge is marked "demo" in the interface, and no payment details are ever requested.
- Photographs are from Pexels and are bundled locally. Sources and licences are in `CREDITS.md`.
- Tested at 390 px and 1440 px, in both Arabic (RTL) and English (LTR).
