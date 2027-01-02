// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, outward } from './bmo-field-parts.js';
import { SPEC, PALETTES } from './config.js';

const sub = (a, b) => a.map((v, i) => v - b[i]), unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { stripe: 'grass', line: 'grass', lamp: 'white', grey: 'steel', screen: 'glass' } }), { near } = k, S = (n, f) => (near ? n : f);
  /** Straight tube between two points. */
  const tube = (mat, a, b, r, n = S(6, 3)) => { const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), t = cross(s, d), at = (p, i, q) => { const w = (i / n) * Math.PI * 2; return q ? s.map((v, j) => v * Math.cos(w) + t[j] * Math.sin(w)) : p.map((v, j) => v + (s[j] * Math.cos(w) + t[j] * Math.sin(w)) * r); }; for (let i = 0; i < n; i++) k.smooth(mat, [at(a, i), at(a, i + 1), at(b, i + 1), at(b, i)], [at(0, i, 1), at(0, i + 1, 1), at(0, i + 1, 1), at(0, i, 1)]); };
  /** Everything beside the pitch is drawn in a frame with +x away from it and z along it. */
  const beside = (r, fn) => k.within({ r }, fn);
  /** Raked seating [p0, y0] to [p1, y1] over z0..z1, with its aisles, front wall and end walls. */
  const tier = (p0, y0, p1, y1, z0, z1, foot = 0, mat = 'seat') => { k.quad(mat, [p0, y0, z0], [p1, y1, z0], [p1, y1, z1], [p0, y0, z1], [-(y1 - y0), p1 - p0, 0]); k.quad('concrete', [p0, foot, z0], [p0, foot, z1], [p0, y0, z1], [p0, y0, z0], [-1, 0, 0]); for (const [z, e] of [[z0, -1], [z1, 1]]) k.poly('concrete', [[p0, foot, z], [p0, y0, z], [p1, y1, z], [p1, foot, z]], [0, 0, e]);
    if (!near) return; const n = Math.max(2, Math.round((z1 - z0) / 11)), f = (p) => y0 + (y1 - y0) * (p - p0) / (p1 - p0) + .12; for (let i = 0; i <= n; i++) { const z = z0 + .6 + (z1 - z0 - 1.2) * i / n; k.quad('concrete', [p0, f(p0), z - .55], [p1, f(p1), z - .55], [p1, f(p1), z + .55], [p0, f(p0), z + .55], [0, 1, 0]); } for (const t of [.33, .66]) { const p = p0 + (p1 - p0) * t; k.quad('concrete', [p - .08, f(p) + .02, z0], [p + .08, f(p) + .06, z0], [p + .08, f(p) + .06, z1], [p - .08, f(p) + .02, z1], [0, 1, 0]); } };
  /** Folded canopy: `line` is its section [[p, y], …] from the pitch outwards. */
  const canopy = (line, z0, z1, t) => { for (let i = 0; i < line.length - 1; i++) { const [a, b] = line[i], [c, d] = line[i + 1]; k.quad('roof', [a, b, z0], [c, d, z0], [c, d, z1], [a, b, z1], [b - d, c - a, 0]); k.quad('steel', [a, b - t, z0], [c, d - t, z0], [c, d - t, z1], [a, b - t, z1], [0, -1, 0]); for (const [z, e] of [[z0, -1], [z1, 1]]) k.quad('grey', [a, b - t, z], [c, d - t, z], [c, d, z], [a, b, z], [0, 0, e]); } for (const [[p, y], e] of [[line[0], -1], [line.at(-1), 1]]) k.quad('grey', [p, y - t, z0], [p, y - t, z1], [p, y, z1], [p, y, z0], [e, 0, 0]); };
  /** White bowstring truss standing on a canopy: one arched chord over two straight ones. */
  const truss = (p, z0, z1, base, end, mid, wide, panels) => { const m = (z0 + z1) / 2, h = (z1 - z0) / 2, top = (z) => mid - (mid - end) * ((z - m) / h) ** 2, n = S(panels, Math.round(panels / 2)), z = (i) => z0 + (z1 - z0) * i / n, R = S(.42, .5), q = near ? [-wide, wide] : [0];
    for (let i = 0; i < n; i++) { tube('white', [p, top(z(i)), z(i)], [p, top(z(i + 1)), z(i + 1)], R); const c = (z(i) + z(i + 1)) / 2; for (const o of q) { tube('white', [p, top(z(i)), z(i)], [p + o, base, c], near ? .22 : .3, S(5, 3)); tube('white', [p, top(z(i + 1)), z(i + 1)], [p + o, base, c], near ? .22 : .3, S(5, 3)); } } for (const o of q) tube('white', [p + o, base, z0], [p + o, base, z1], S(.34, .42)); return top; };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.turn * Math.PI / 180 }, () => {
    const [v0, v1] = SPEC.along, H = SPEC.roof, [A0, A1] = SPEC.arch;
    // ---- Pitch.
    k.flat('grass', [[-41, -53], [41, -53], [41, 62], [-41, 62]], .12); if (near) { for (let i = 0; i < 10; i++) k.flat('stripe', [[-34, -52 + i * 10.5], [34, -52 + i * 10.5], [34, -46.75 + i * 10.5], [-34, -46.75 + i * 10.5]], .22);
      const bar = (x, z, w, d) => k.flat('line', rect(w, d, x, z), .32), ring = (cx, cz, r, a0, a1, n) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, q = (R, t) => [cx + Math.cos(t) * R, .32, cz + Math.sin(t) * R]; k.quad('line', q(r - .1, a), q(r + .1, a), q(r + .1, b), q(r - .1, b), [0, 1, 0]); } }; const Z = .5, L = 52.5;
      for (const x of [-34, 34]) bar(x, Z, .2, L * 2); for (const z of [-L, 0, L]) bar(0, Z + z, 68, .2); ring(0, Z, 9.15, 0, Math.PI * 2, 28); for (const s of [-1, 1]) { bar(0, Z + s * (L - 16.5), 40.3, .2); for (const x of [-20.15, 20.15]) bar(x, Z + s * (L - 8.25), .2, 16.5); bar(0, Z + s * (L - 5.5), 18.3, .2); for (const x of [-9.15, 9.15]) bar(x, Z + s * (L - 2.75), .2, 5.5); ring(0, Z + s * (L - 11), 9.15, s > 0 ? -2.5 : .64, s > 0 ? -.64 : 2.5, 8); for (const x of [-3.66, 3.66]) k.block('line', [x, 1.3, Z + s * L], [.15, 2.5, .15]); k.block('line', [0, 2.5, Z + s * L], [7.5, .15, .15], { skip: '' }); } }

    // ---- The two long sides: lower bowl, a row of boxes, an upper deck, canopy and bowstring truss.
    for (const [r, s, [e0, tp, e1]] of [[0, 1, SPEC.east], [Math.PI, -1, SPEC.west]]) beside(r, () => {
      const z = (v) => s * v, lo = Math.min(z(v0), z(v1)), hi = Math.max(z(v0), z(v1)), a = Math.min(z(-50), z(62)), b = Math.max(z(-50), z(62)), back = e1 - 9.5, dk = back - 7;
      tier(42, 1.1, 58, 8, a, b); k.block('concrete', [62, 9.5, (a + b) / 2], [9, 3.4, b - a - .4]); k.block('glass', [57.44, 9.7, (a + b) / 2], [.24, 2.1, b - a - 2], { skip: 'ensbt' }); if (near) for (let i = 0; i <= 18; i++) k.block('concrete', [57.35, 9.7, a + 1 + (b - a - 2) * i / 18], [.3, 2.2, .4], { skip: 'esbt' });
      tier(56.5, 11.6, dk, 11.6 + (dk - 56.5) * .57, a + 2, b - 2, 11.2); const yT = 11.6 + (dk - 56.5) * .57;
      // press boxes under a flat roof of their own
      { const w = 26, c = (a + b) / 2; k.block('grey', [dk + 2.6, yT + 1.6, c], [5.2, 3.6, w * 2]); k.block('glass', [dk - .06, yT + 1.8, c], [.24, 1.8, w * 2 - 3], { skip: 'ensbt' }); k.block('steel', [dk + 1, yT + 3.8, c], [11, .7, w * 2 + 6], { skip: '' }); }
      k.quad('steel', [dk, 11.2, a + 2], [dk, 11.2, b - 2], [dk, yT, b - 2], [dk, yT, a + 2], [1, 0, 0]);
      // concourse building behind: grey and red cladding, open decks and stairs
      const w0 = s > 0 ? 84 : 78, w1 = back + 5; k.block('grey', [(w0 + w1) / 2, 5.6, (a + b) / 2], [w1 - w0, 11.2, b - a], { cap: 'concrete' }); k.flat('concrete', [[58, a], [w0, a], [w0, b], [58, b]], 11.2); for (const [c, e] of [[a, -1], [b, 1]]) k.quad('concrete', [58, 0, c], [w0, 0, c], [w0, 11.2, c], [58, 11.2, c], [0, 0, e]);
      const face = w1 + .1, len = b - a, at = (t) => a + len * t; for (const [t, w, h, mat] of [[.12, 17, 9.4, 'red'], [.3, 13, 14, 'grey'], [.67, 8, 17, 'red'], [.86, 20, 12.6, 'concrete']]) k.block(mat, [w1 - 1.2, h / 2, at(s > 0 ? t : 1 - t)], [3, h, w]); if (near) { for (const y of [3.2, 5.1, 7]) for (const j of [-4, 1, 5]) k.block('white', [face + .28, y, at(s > 0 ? .12 : .88) + j + (y * 3 % 2)], [.2, .22, 4], { skip: 'wbt' }); }
      for (const y of [4, 7.6]) k.block('glass', [w1 + .02, y, at(s > 0 ? .49 : .51)], [.24, 2.2, 22], { skip: 'wns' });
      if (near) { const c = at(s > 0 ? .4 : .6); for (let f = 0; f < 4; f++) for (const o of [-4, 4]) { const y = 2.7 * f, d = f % 2 ? -1 : 1; k.quad('white', [face + .3, y, c + o - 3 * d], [face + 2.1, y, c + o - 3 * d], [face + 2.1, y + 2.7, c + o + 3 * d], [face + .3, y + 2.7, c + o + 3 * d], [0, 1, 0]); k.block('white', [face + 1.2, y + 2.65, c + o + 3.7 * d], [1.9, .22, 1.5], { skip: 'w' }); k.quad('white', [face + 2.15, y, c + o - 3 * d], [face + 2.15, y + 1.1, c + o - 3 * d], [face + 2.15, y + 3.8, c + o + 3 * d], [face + 2.15, y + 2.7, c + o + 3 * d], [1, 0, 0]); } }
      if (s < 0) { k.block('grey', [94.5, 14.2, 4.5 * -1], [7, 28.4, 49], { cap: 'roof' }); if (near) for (const y of [6, 11, 16, 21, 26]) k.block('glass', [98.02, y, -4.5], [.24, 2.4, 45], { skip: 'wns' }); for (const c of [-1, 1]) k.block('red', [94.6, 14.3, -4.5 + c * 26], [6.6, 27, 3.4]); }

      // canopy, its ribs and columns
      const tip = H, out = s > 0 ? 38.9 : 38.4, line = [[e0, tip], [e1 - 30, H], [e1 - 18, H + .5], [e1, out]]; canopy(line, lo, hi, .9); const n = 12, yAt = (p) => { for (let i = 0; i < 3; i++) if (p <= line[i + 1][0]) return line[i][1] + (line[i + 1][1] - line[i][1]) * (p - line[i][0]) / (line[i + 1][0] - line[i][0]); return out; };
      for (let i = 0; i <= n; i++) { const c = lo + 1 + (hi - lo - 2) * i / n; if (near || i % 3 === 0) tube('steel', [e1 - 6, 0, c], [e1 - 6, out - 1.4, c], .4, S(6, 4)); if (!near) continue; for (const [p, h, P, G] of [[e0 + .3, .3, tp, 2.8], [tp, 2.8, e1 - 8, 1.6], [e1 - 8, 1.6, e1 - .3, .4]]) for (const f of [-.12, .12]) k.quad('steel', [p, yAt(p) - .9 - h, c + f], [P, yAt(P) - .9 - G, c + f], [P, yAt(P) - .9, c + f], [p, yAt(p) - .9, c + f], [0, 0, f]); if (i % 2) { tube('steel', [e1 - 6, 24, c], [e1 - 17, H - 1, c], .28, 5); tube('steel', [dk + 5, 11, c], [dk + 5, H - 1.4, c], .22, 5); } }
      if (near) { for (const p of [e0 + 4, tp + 1]) k.block('steel', [p, H - 2.6, (lo + hi) / 2], [.5, .5, hi - lo - 4], { skip: '' }); for (let i = 0; i < 30; i++) k.block('lamp', [e0 + 3.6, H - 2.7, lo + 6 + (hi - lo - 12) * i / 29], [.35, .7, 1.6], { skip: '' }); }
      const top = truss(tp, lo + 1, hi - 1, H + .7, A0, A1, 1.7, 14);
      // masts at both ends: a tall leg under the truss, a shorter one outside it
      for (const [c, d, y2] of [[lo + 1, -1, s > 0 ? 33 : 29], [hi - 1, 1, s > 0 ? 29 : 33]]) { for (const o of near ? [-1.7, 1.7] : [0]) { tube('white', [tp + o, 0, c], [tp + o * .2, top(c), c], S(.6, .8), S(8, 4)); tube('white', [tp + o, 0, c + d * 7.5], [tp + o, y2, c + d * 7.5], S(.5, .7), S(8, 4)); if (near) tube('white', [tp + o, y2, c + d * 7.5], [tp + o * .3, top(c) - 1, c], .3); } if (near) for (const y of [8, 16, 24]) { tube('white', [tp - 1.7, y, c], [tp + 1.7, y, c], .25, 5); for (const o of [-1.7, 1.7]) { tube('white', [tp + o, y, c], [tp + o, y + 5, c + d * 7.5], .22, 5); tube('white', [tp + o, y, c], [tp + o, y, c + d * 7.5], .2, 5); } } }
      if (near) for (let i = 0; i <= 14; i += 2) { const c = lo + 1 + (hi - lo - 2) * i / 14; tube('white', [tp, top(c) - .3, c], [e0 + 3, H + .1, c], .1, 4); }
    });

    // ---- South end: one deck under a lower canopy.
    beside(Math.PI / 2, () => {
      const [p0, tp, p1] = SPEC.south, Y = SPEC.southRoof, a = -55, b = 52; tier(63.5, 1.1, 80, 9, -44, 44); for (const [c, d] of [[-44, -1], [44, 1]]) { k.poly('seat', [[63.5, 1.1, c], [80, 9, c], [72, 9, c + d * 11.5]], [-.4, 1, 0]); k.poly('concrete', [[80, 0, c], [80, 9, c], [72, 9, c + d * 11.5], [72, 0, c + d * 11.5]], [1, 0, d]); }
      canopy([[p0, Y + .4], [p1, Y - .2]], a, b, .8); const top = truss(tp, a + 5, b - 4, Y + .5, 26.4, 32, 1.4, 12);
      for (const c of [a + 5, b - 4]) for (const o of [-6.5, 6.5]) { tube('white', [tp + o, 0, c], [tp + o * .15, top(c), c], S(.5, .7), S(8, 4)); }
      if (near) for (let i = 0; i <= 9; i++) { const c = a + 2 + (b - a - 4) * i / 9; k.block('steel', [(p0 + p1) / 2, Y - 1.2, c], [p1 - p0 - 1, .8, .25], { skip: 't' }); tube('steel', [p1 - 2, 0, c], [p1 - 2, Y - .9, c], .3, 5); } if (near) for (let i = 0; i < 20; i++) k.block('lamp', [p0 + 2, Y - 1.6, a + 6 + (b - a - 12) * i / 19], [.3, .6, 1.4], { skip: '' });
    });
    // concourse round the south end, from the mapped outline
    { const c = outward([[-78, 71], [-75, 77], [-68, 84], [-64, 88], [-53, 91.5], [40, 91.5], [49, 88], [88, 70], [56, 70], [49, 80], [-43, 80], [-54, 74], [-58, 70.5]]); k.prism('grey', c, 0, 7.6, { cap: 'concrete' }); k.band('concrete', c, 7.2, 8.2, .12, { under: true, lid: true }); if (near) { k.quad('glass', [-50, 2.2, 91.72], [38, 2.2, 91.72], [38, 5.2, 91.72], [-50, 5.2, 91.72], [0, 0, 1]); for (let i = 0; i <= 14; i++) k.block('grey', [-50 + i * 88 / 14, 3.7, 91.8], [.6, 3.4, .3], { skip: 'n' }); } for (const x of [-30, 6, 28]) k.block('red', [x, 4, 91.6], [7, 8, .8], { skip: 'n' }); }

    // ---- Open north end: gate buildings, terrace and the big screen.
    for (const [x0, x1, z0, z1, h, m] of [[-81, -46, -82, -70, 8.2, 'grey'], [24, 48, -88, -81, 7, 'grey'], [-22, 34, -80, -74, 5.8, 'concrete']]) { k.prism(m, rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), 0, h, { cap: 'concrete' }); if (near) k.block('glass', [(x0 + x1) / 2, 2.4, z0 - .02], [x1 - x0 - 4, 2.6, .24], { skip: 's' }); k.block('red', [x0 + 3, h / 2 + .4, z0 - .05], [4, h + .8, .5], { skip: 's' }); }
    k.block('grey', [0, 16.6, -78], [18, 14, 1.6], { skip: '' }); for (const [z, e] of [[-77.18, 1], [-78.82, -1]]) { k.block('screen', [-1.8, 16.2, z], [13, 10.6, .24], { skip: e > 0 ? 'n' : 's' }); k.block('red', [6.8, 16.2, z], [3, 10.6, .24], { skip: e > 0 ? 'n' : 's' }); k.block('white', [0, 22.5, z], [16.6, .5, .24], { skip: e > 0 ? 'n' : 's' }); } for (const x of [-6, 6]) k.block('grey', [x, 5, -78], [1.6, 10, 1.4]);
  });
  return k.finish();
}
