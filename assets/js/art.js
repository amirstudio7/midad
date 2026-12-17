/* MIDAD — generative artwork engine.
   Every work in the collection is drawn as SVG from a seed, so no photograph of a real artwork is used. */

(function (global) {
  'use strict';

  const PALETTES = {
    ink:    { bg: '#F1EEE6', c: ['#14110E', '#332C25', '#5A5045'] },
    madder: { bg: '#F5EDE3', c: ['#9C3A22', '#C0663F', '#2A1B14'] },
    sand:   { bg: '#EFE6D6', c: ['#C2A578', '#8B6A43', '#2C2318'] },
    ochre:  { bg: '#F2E8D3', c: ['#B08240', '#D3A24C', '#3A2C1A'] },
    indigo: { bg: '#E8E9E2', c: ['#26374F', '#41597A', '#15171A'] },
    rust:   { bg: '#F1E5D9', c: ['#8A4526', '#AF6A3E', '#2A211A'] },
    chalk:  { bg: '#F6F4EE', c: ['#CFC8B8', '#A9A192', '#14110E'] },
    teal:   { bg: '#E5E9E4', c: ['#2F5D57', '#4E7C73', '#14110E'] },
    ash:    { bg: '#ECE9E4', c: ['#55514A', '#8B857A', '#14110E'] }
  };

  const RATIOS = {
    '4x5':  [800, 1000],
    '3x4':  [750, 1000],
    '1x1':  [900, 900],
    '16x9': [1280, 720],
    '16x10': [1280, 800]
  };

  function rng(seed) {
    let s = seed >>> 0 || 1;
    return function () {
      s += 0x6D2B79F5;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const r2 = n => Math.round(n * 100) / 100;
  const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length) % arr.length];
  const between = (rnd, a, b) => a + rnd() * (b - a);

  function waveBand(rnd, x0, x1, y, h, fill) {
    const segs = 2 + Math.floor(rnd() * 3);
    const step = (x1 - x0) / segs;
    let d = `M${r2(x0)},${r2(y)}`;
    for (let i = 0; i < segs; i++) {
      const ax = x0 + step * i;
      const bx = ax + step;
      const dy = between(rnd, -h * 0.18, h * 0.18);
      d += ` C${r2(ax + step * 0.35)},${r2(y + dy)} ${r2(bx - step * 0.35)},${r2(y - dy * 0.6)} ${r2(bx)},${r2(y)}`;
    }
    d += ` L${r2(x1)},${r2(y + h)} L${r2(x0)},${r2(y + h)} Z`;
    return `<path d="${d}" fill="${fill}"/>`;
  }

  /* ---------------------------------------------------------------- families */

  const families = {

    field(rnd, p, w, h) {
      const out = [];
      const vertical = rnd() > 0.52;
      const n = 4 + Math.floor(rnd() * 3);
      let pos = (vertical ? w : h) * between(rnd, 0.04, 0.14);
      const span = vertical ? w : h;
      for (let i = 0; i < n && pos < span * 0.97; i++) {
        const size = span * between(rnd, 0.055, 0.2);
        const col = pick(rnd, p.c);
        const op = r2(between(rnd, 0.78, 1));
        if (vertical) {
          const inset = rnd() > 0.7 ? h * between(rnd, 0.05, 0.16) : 0;
          out.push(`<rect x="${r2(pos)}" y="${r2(inset)}" width="${r2(size)}" height="${r2(h - inset)}" fill="${col}" opacity="${op}"/>`);
        } else {
          out.push(waveBand(rnd, 0, w, pos, size, col));
        }
        pos += size + span * between(rnd, 0.015, 0.075);
      }
      // a pale window cut through the field
      const pw = w * between(rnd, 0.16, 0.32);
      const ph = h * between(rnd, 0.1, 0.22);
      const px = w * between(rnd, 0.08, 0.6);
      const py = h * between(rnd, 0.12, 0.62);
      out.push(`<rect x="${r2(px)}" y="${r2(py)}" width="${r2(pw)}" height="${r2(ph)}" fill="${p.bg}" opacity=".8"/>`);
      out.push(`<rect x="${r2(px)}" y="${r2(py)}" width="${r2(pw)}" height="${r2(ph)}" fill="none" stroke="${p.c[0]}" stroke-width="1" opacity=".7"/>`);
      // incised lines
      const ly = h * between(rnd, 0.22, 0.78);
      for (let i = 0; i < 3; i++) {
        out.push(`<rect x="${r2(w * 0.07)}" y="${r2(ly + i * 7)}" width="${r2(w * 0.86)}" height="1" fill="${p.c[0]}" opacity="${r2(between(rnd, 0.16, 0.46))}"/>`);
      }
      return out;
    },

    stroke(rnd, p, w, h) {
      const out = [];
      const n = 3 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) {
        const x0 = w * between(rnd, -0.1, 0.32);
        const x1 = w * between(rnd, 0.55, 1.1);
        const y0 = h * between(rnd, 0.5, 1.0);
        const y1 = h * between(rnd, 0.0, 0.5);
        const c1x = w * between(rnd, 0.12, 0.66), c1y = h * between(rnd, 0.58, 1.12);
        const c2x = w * between(rnd, 0.3, 0.88), c2y = h * between(rnd, -0.12, 0.36);
        const sw = w * between(rnd, 0.012, 0.048);
        const col = i === 0 ? p.c[0] : pick(rnd, p.c);
        const d = `M${r2(x0)},${r2(y0)} C${r2(c1x)},${r2(c1y)} ${r2(c2x)},${r2(c2y)} ${r2(x1)},${r2(y1)}`;
        out.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${r2(sw * 1.55)}" stroke-linecap="round" opacity=".13"/>`);
        out.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${r2(sw)}" stroke-linecap="round" opacity="${r2(between(rnd, 0.8, 1))}"/>`);
        if (rnd() > 0.45) {
          out.push(`<path d="${d}" fill="none" stroke="${p.c[0]}" stroke-width="1" opacity=".45" transform="translate(0 ${r2(between(rnd, -16, 16))})"/>`);
        }
        if (rnd() > 0.6) {
          out.push(`<circle cx="${r2(x1)}" cy="${r2(y1)}" r="${r2(sw * between(rnd, 0.26, 0.5))}" fill="${col}"/>`);
        }
      }
      const ry = h * between(rnd, 0.5, 0.66);
      out.push(`<rect x="${r2(w * 0.08)}" y="${r2(ry)}" width="${r2(w * 0.84)}" height="1.2" fill="${p.c[0]}" opacity=".45"/>`);
      return out;
    },

    grid(rnd, p, w, h) {
      const out = [];
      const m = w * between(rnd, 0.1, 0.14);
      const cols = Math.max(4, Math.floor((w * 0.9) / m));
      const rows = Math.max(5, Math.floor((h * 0.92) / m));
      const ox = (w - cols * m) / 2;
      const oy = (h - rows * m) / 2;
      for (let cx = 0; cx < cols; cx++) {
        for (let cy = 0; cy < rows; cy++) {
          const rv = rnd();
          if (rv < 0.3) {
            out.push(`<rect x="${r2(ox + cx * m)}" y="${r2(oy + cy * m)}" width="${r2(m)}" height="${r2(m)}" fill="${pick(rnd, p.c)}"/>`);
          } else if (rv < 0.42) {
            out.push(`<circle cx="${r2(ox + cx * m + m / 2)}" cy="${r2(oy + cy * m + m / 2)}" r="${r2(m * between(rnd, 0.14, 0.3))}" fill="${pick(rnd, p.c)}"/>`);
          } else if (rv < 0.52) {
            out.push(`<path d="M${r2(ox + cx * m)},${r2(oy + cy * m + m)} L${r2(ox + (cx + 1) * m)},${r2(oy + cy * m)}" stroke="${p.c[0]}" stroke-width="1.2" fill="none" opacity=".8"/>`);
          }
        }
      }
      const gy = oy + Math.floor(rnd() * rows) * m;
      out.push(`<rect x="0" y="${r2(gy)}" width="${w}" height="${r2(m * between(rnd, 0.12, 0.3))}" fill="${p.c[0]}"/>`);
      const gx = ox + Math.floor(rnd() * cols) * m;
      out.push(`<rect x="${r2(gx)}" y="0" width="${r2(m * between(rnd, 0.1, 0.24))}" height="${h}" fill="${p.c[0]}" opacity=".92"/>`);
      return out;
    },

    weave(rnd, p, w, h) {
      const out = [];
      const n = 6 + Math.floor(rnd() * 3);
      const bandW = w / (n + 0.6);
      const vcols = [];
      for (let i = 0; i < n; i++) vcols.push(pick(rnd, p.c));
      for (let i = 0; i < n; i++) {
        const x = i * bandW + bandW * 0.06;
        out.push(`<rect x="${r2(x)}" y="0" width="${r2(bandW * 0.62)}" height="${h}" fill="${vcols[i]}"/>`);
      }
      const rows = 4 + Math.floor(rnd() * 3);
      const bandH = h / (rows + 0.4);
      for (let j = 0; j < rows; j++) {
        const y = j * bandH + bandH * 0.1;
        const col = pick(rnd, p.c);
        for (let i = 0; i < n; i++) {
          if ((i + j) % 2 === 0) {
            const x = i * bandW + bandW * 0.06;
            out.push(`<rect x="${r2(x)}" y="${r2(y)}" width="${r2(bandW * 0.62)}" height="${r2(bandH * 0.55)}" fill="${col}" opacity=".94"/>`);
          }
        }
        out.push(`<rect x="0" y="${r2(y)}" width="${w}" height="${r2(bandH * 0.55)}" fill="${col}" opacity=".32"/>`);
      }
      out.push(`<rect x="0" y="${r2(h * 0.5 - 0.8)}" width="${w}" height="1.6" fill="${p.c[0]}" opacity=".6"/>`);
      return out;
    },

    void(rnd, p, w, h) {
      const out = [];
      const cx = w * between(rnd, 0.42, 0.58);
      const cy = h * between(rnd, 0.42, 0.56);
      const rad = Math.min(w, h) * between(rnd, 0.16, 0.26);
      const marks = [];
      for (let i = 0; i < 520; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const d = Math.hypot(x - cx, y - cy);
        if (d < rad) continue;
        const edge = Math.min(1, (d - rad) / (rad * 1.4));
        if (rnd() > 0.25 + edge * 0.75) continue;
        const len = between(rnd, 3, 14) * (1.1 - edge * 0.5);
        const ang = between(rnd, -0.5, 0.5) + (rnd() > 0.5 ? 0 : Math.PI / 2);
        marks.push(`<path d="M${r2(x)},${r2(y)} l${r2(Math.cos(ang) * len)},${r2(Math.sin(ang) * len)}" stroke="${p.c[0]}" stroke-width="${r2(between(rnd, 0.8, 2.2))}" opacity="${r2(between(rnd, 0.25, 0.85))}" fill="none"/>`);
      }
      out.push(marks.join(''));
      out.push(`<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rad)}" fill="${p.bg}"/>`);
      out.push(`<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rad)}" fill="none" stroke="${p.c[1]}" stroke-width="1.2"/>`);
      if (rnd() > 0.5) {
        out.push(`<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rad * between(rnd, 0.3, 0.6))}" fill="${pick(rnd, p.c)}" opacity=".9"/>`);
      }
      return out;
    },

    arch(rnd, p, w, h) {
      const out = [];
      const layers = 3 + Math.floor(rnd() * 3);
      const baseY = h * 0.9;
      const maxW = w * 0.78;
      for (let i = 0; i < layers; i++) {
        const iw = maxW * (1 - i * between(rnd, 0.12, 0.2));
        const ih = h * between(rnd, 0.5, 0.66) * (1 - i * 0.09);
        const x = (w - iw) / 2;
        const y = baseY - ih;
        const r = iw / 2;
        const d = `M${r2(x)},${r2(baseY)} L${r2(x)},${r2(y + r)} A${r2(r)},${r2(r)} 0 0 1 ${r2(x + iw)},${r2(y + r)} L${r2(x + iw)},${r2(baseY)}`;
        if (i === layers - 1) {
          out.push(`<path d="${d} Z" fill="${p.c[0]}"/>`);
        } else if (i % 2 === 0) {
          out.push(`<path d="${d}" fill="none" stroke="${pick(rnd, p.c)}" stroke-width="${r2(between(rnd, 1.4, 3))}"/>`);
        } else {
          out.push(`<path d="${d} Z" fill="${pick(rnd, p.c)}" opacity="${r2(between(rnd, 0.35, 0.8))}"/>`);
        }
      }
      out.push(`<rect x="${r2(w * 0.06)}" y="${r2(baseY)}" width="${r2(w * 0.88)}" height="${r2(h * 0.012)}" fill="${p.c[0]}"/>`);
      out.push(`<rect x="${r2(w * 0.1)}" y="${r2(baseY + h * 0.03)}" width="${r2(w * 0.8)}" height="${r2(h * 0.006)}" fill="${p.c[0]}" opacity=".55"/>`);
      return out;
    }
  };

  function art(work, opts) {
    opts = opts || {};
    const a = work.art || { family: 'field', palette: 'ink', seed: 1 };
    const ratio = opts.ratio || '4x5';
    const [w, h] = RATIOS[ratio] || RATIOS['4x5'];
    const p = PALETTES[a.palette] || PALETTES.ink;
    const rnd = rng(a.seed * 2654435761);
    const body = (families[a.family] || families.field)(rnd, p, w, h);
    let extra = '';
    if (a.scan) {
      const lines = [];
      for (let y = 0; y < h; y += 9) lines.push(`<rect x="0" y="${y}" width="${w}" height="1" fill="${p.c[0]}" opacity=".12"/>`);
      extra = lines.join('');
    }
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="presentation" preserveAspectRatio="xMidYMid slice">
      <rect width="${w}" height="${h}" fill="${p.bg}"/>
      ${body.join('')}
      ${extra}
      <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${p.c[0]}" stroke-width="1" opacity=".14"/>
    </svg>`;
  }

  function monogram(seed) {
    const rnd = rng((seed || 3) * 7919);
    const cells = [];
    for (let i = 0; i < 36; i++) {
      const rv = rnd();
      cells.push(`<rect x="${(i % 6) * 10}" y="${Math.floor(i / 6) * 10}" width="10" height="10" fill="${rv > 0.55 ? '#14110E' : 'none'}"/>`);
    }
    return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" role="presentation">${cells.join('')}</svg>`;
  }

  global.MidadArt = { art, monogram, PALETTES, RATIOS };
})(window);
