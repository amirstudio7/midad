# Credits

MIDAD (مِداد) is a fictional museum. Every plate on this site is **drawn in code**: the artwork
engine in `art.js` renders each work as SVG from a seed stored on the work itself, at build time.
No photograph of a real artwork is used anywhere, and the site ships no photography at all.

## Plates

Each work in `data.js` carries an `art` object — a composition family, a palette and a seed. The
build renders that to SVG and inlines it into the page. Palettes are drawn from the materials the
collection is made of: ink, madder, sand, ochre, indigo, rust, chalk, teal, ash.

## Typefaces

Self-hosted WOFF2 subsets (Arabic and Latin) in `assets/fonts/`. Nothing is hot-linked and no
third-party script or stylesheet is loaded at runtime.

- **IBM Plex Sans Arabic** — SIL Open Font License 1.1 — https://github.com/IBM/plex
- **Aref Ruqaa** — SIL Open Font License 1.1 — https://github.com/aliftype/aref-ruqaa
- **Instrument Serif** — SIL Open Font License 1.1 — https://github.com/Instrument/instrument-serif

## Code

Site design and build: Amir Studio. All HTML, CSS, JavaScript and the plate engine are original
work written for this project. No framework, no runtime dependencies.
