// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade de la Meinau as renovated: a tall south stand behind white vertical blades cut from
// aircraft fuselages, and three lower stands under one hung roof inside a pale curved skin.
// X runs along the pitch, +Z is south.
import { masonry, rect } from './stade-de-la-meinau-parts.js';
import { SPEC, PALETTES } from './config.js';

const OUT = [[-74, 53], [-91.6, 33], [-90.6, -61], [-71.3, -85.5], [70, -85], [88.4, -64], [89, 38], [68.4, 56]];
const EAVE = [[-63.6, 34], [-59.6, 30], [-59.6, -57], [-59.6, -57], [59.7, -57], [59.7, -57], [58.9, 29], [58.9, 31]];
const SKIN = [[-80.3, 58], [-93, 50], [-99.5, 36], [-98.5, -61], [-95, -74], [-87, -84], [-75, -91], [73, -91], [86, -85], [93, -74], [95.5, -61], [95.5, 36], [89, 50], [72.3, 60]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { line: 'blade', rib: 'skin' }, far: { line: 'blade', steel: 'skin', rib: 'skin', aisle: 'seats', apron: 'seats', panel: 'zinc', dark: 'glass' } }), { near } = k;
  const N = (a, b) => (near ? a : b), len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const up = (p, y) => [p[0], y, p[1]];
  k.within({}, () => {
    // ================= pitch =================
    k.flat('apron', rect(119, 86, 0, -13.5), .12);
    for (let i = 0; i < N(14, 1); i++) { const w = 105 / N(14, 1); k.flat(i % 2 ? 'grass2' : 'grass', rect(w, 68, -52.5 + (i + .5) * w, -14.7), .2); }
    if (near) { const l = (x, z, w, d) => k.flat('line', rect(w, d, x, z), .28); l(0, -48.6, 105, .25); l(0, 19.2, 105, .25); for (const s of [-1, 1]) { l(s * 52.4, -14.7, .25, 68); l(s * 44, -34.8, 16.5, .25); l(s * 44, 5.4, 16.5, .25); l(s * 36, -14.7, .25, 40.3); for (const z of [-18.4, -11]) k.bar('line', [s * 52.8, .2, z], [s * 52.8, 2.6, z], .14); k.bar('line', [s * 52.8, 2.6, -18.4], [s * 52.8, 2.6, -11], .14); } l(0, -14.7, .25, 68); for (let i = 0; i < 24; i++) { const t = i / 24 * 2 * Math.PI, q = (i + 1) / 24 * 2 * Math.PI; k.poly('line', [[9.3 * Math.cos(t), .28, -14.7 + 9.3 * Math.sin(t)], [9.3 * Math.cos(q), .28, -14.7 + 9.3 * Math.sin(q)], [9 * Math.cos(q), .28, -14.7 + 9 * Math.sin(q)], [9 * Math.cos(t), .28, -14.7 + 9 * Math.sin(t)]], [0, 1, 0]); } }

    // ================= three lower stands: seats, back wall, roof, skin =================
    const inner = [[-59.5, 24], [-59.5, 22], [-59.5, -54], [-57, -56.5], [57, -56.5], [59.5, -54], [59.5, 22], [59.5, 24]];
    for (let i = 0; i < 7; i++) {
      const a = inner[i], b = inner[i + 1], c = mix(b, OUT[i + 1], .86), d = mix(a, OUT[i], .86), hint = [a[0] + b[0] - c[0] - d[0], 40, a[1] + b[1] - c[1] - d[1]], M = [a[0] + b[0], 0, a[1] + b[1] + 20].map((v) => -v);
      k.quad('concrete', up(a, 0), up(b, 0), up(b, 1.6), up(a, 1.6), M);
      const e = mix(a, d, .46), f = mix(b, c, .46); k.quad('seats', up(a, 1.6), up(b, 1.6), up(f, 6.2), up(e, 6.2), hint); k.quad('concrete', up(e, 6.2), up(f, 6.2), up(f, 7.8), up(e, 7.8), M); k.quad('seats', up(e, 7.8), up(f, 7.8), up(c, 15.8), up(d, 15.8), hint);
      if (near && len(a, b) > 5) { const n = Math.round(len(a, b) / 11); for (let j = 1; j < n; j++) { const p = mix(a, b, j / n), q = mix(e, f, j / n), r = mix(d, c, j / n); k.bar('aisle', up(p, 1.62), up(q, 6.24), 1.1, .16); k.bar('aisle', up(q, 7.84), up(r, 15.84), 1.1, .16); } }
      const w = [OUT[i], OUT[i + 1]].map(([x, z]) => [x * .985, z * .985]); k.quad('concrete', up(w[0], 0), up(w[1], 0), up(w[1], 17.9), up(w[0], 17.9), M.map((v) => -v)); if (near) k.quad('concrete', up(w[0], 15.8), up(w[1], 15.8), up(w[1], 17.9), up(w[0], 17.9), M);
      // Roof sheet, fascia and hanging frames.
      const O = OUT[i], P = OUT[i + 1], I = EAVE[i], J = EAVE[i + 1], tri = len(I, J) < .1, sheet = (yo, yi) => (tri ? [up(O, yo), up(P, yo), up(I, yi)] : [up(O, yo), up(P, yo), up(J, yi), up(I, yi)]);
      k.poly('roof', sheet(18.5, 19.9), [0, 1, 0]); k.poly('steel', sheet(17.9, 19.2), [0, -1, 0]); k.quad('skin', up(O, 17.9), up(P, 17.9), up(P, 18.5), up(O, 18.5), M.map((v) => -v)); if (!tri) k.quad('skin', up(I, 19.2), up(J, 19.2), up(J, 19.9), up(I, 19.9), M);
      const n = Math.max(1, Math.round(len(O, P) / (tri ? 8 : i === 3 ? 10.1 : 12))); for (let j = i ? 1 : 0; j <= n; j++) { const p = mix(O, P, j / n), q = mix(I, J, j / n), h = mix(p, q, .62), y = (t) => 18.5 + 1.4 * t; k.bar('steel', up(p, 18.4), up(mix(p, q, -.02), 23), N(.55, .7), N(.8, .7)); k.bar('steel', up(p, 22.9), up(h, y(.62) + .15), N(.22, .35)); if (near) { k.bar('steel', up(mix(p, q, .02), 18.6), up(q, 19.98), .28, .22); k.bar('steel', up(p, 22.9), up(mix(p, q, .3), y(.3) + .1), .16); } }
    }
    // Curved pale skin on columns, with a low apron roof running up to the masts.
    const top = 15, foot = 4.2, cum = [0]; for (let i = 1; i < SKIN.length; i++) cum.push(cum[i - 1] + len(SKIN[i - 1], SKIN[i]));
    const near2 = (p) => { let best = null; for (let i = 0; i < 7; i++) for (let s = 0; s <= 40; s++) { const q = mix(OUT[i], OUT[i + 1], s / 40), d = len(p, q); if (!best || d < best.d) best = { d, q }; } return best.q; };
    for (let i = 0; i < SKIN.length - 1; i++) {
      const a = SKIN[i], b = SKIN[i + 1], n = [b[1] - a[1], 0, a[0] - b[0]].map((v) => -v), L = len(a, b), o = Math.sign(n[0] * (a[0] + b[0]) + n[2] * (a[1] + b[1] + 24)) || 1, out = n.map((v) => v * o), A = near2(a), B = near2(b);
      k.quad('skin', up(a, foot), up(b, foot), up(b, top), up(a, top), out); k.quad('concrete', up(a, foot), up(b, foot), up(b, top), up(a, top), out.map((v) => -v)); k.poly('zinc', len(A, B) < .1 ? [up(a, top), up(b, top), up(A, 17.6)] : [up(a, top), up(b, top), up(B, 17.6), up(A, 17.6)], [0, 1, 0]); k.poly('concrete', len(A, B) < .1 ? [up(a, foot), up(b, foot), up(A, foot)] : [up(a, foot), up(b, foot), up(B, foot), up(A, foot)], [0, -1, 0]);
      const u = out.map((v) => v / L), m = Math.round(L / N(2.4, 14)); for (let j = 0; j < m; j++) { const p = mix(a, b, (j + .5) / m); if (near) k.bar('rib', [p[0] + u[0] * .1, foot, p[1] + u[2] * .1], [p[0] + u[0] * .1, top + .1, p[1] + u[2] * .1], .22, .2); if (j % N(4, 1) === 0) k.bar('concrete', [p[0] - u[0] * .7, 0, p[1] - u[2] * .7], [p[0] - u[0] * .7, foot, p[1] - u[2] * .7], .6); }
      k.bar('rib', up(a, top), up(b, top), .5, .4);
    }

    // ================= south stand =================
    k.within({ x: -4 }, () => {
      const X = 76, F = 26, B = 88, tier = (z0, y0, z1, y1) => { k.quad('concrete', [-X + 3, y0 - 1.5, z0], [X - 3, y0 - 1.5, z0], [X - 3, y0, z0], [-X + 3, y0, z0], [0, 0, -1]); k.quad('seats', [-X + 3, y0, z0], [X - 3, y0, z0], [X - 3, y1, z1], [-X + 3, y1, z1], [0, 1, -1]); if (near) for (let i = 1; i < 13; i++) k.bar('aisle', [-X + 3 + i * 11.23, y0 + .04, z0], [-X + 3 + i * 11.23, y1 + .04, z1], 1.1, .16); };
      tier(F, 1.6, 42, 7.6); tier(41, 10.6, 48, 13.6); tier(47, 17, 74, 27.4);
      for (const [y, z] of [[7.6, 42], [13.6, 48]]) { k.quad('glass', [-X + 3, y, z], [X - 3, y, z], [X - 3, y + 1.6, z], [-X + 3, y + 1.6, z], [0, 0, -1]); k.quad('concrete', [-X + 3, y + 1.6, z], [X - 3, y + 1.6, z], [X - 3, y + 1.6, z - 1.2], [-X + 3, y + 1.6, z - 1.2], [0, -1, 0]); }
      k.quad('concrete', [-X + 3, 27.4, 74], [X - 3, 27.4, 74], [X - 3, 27.4, B - 2.5], [-X + 3, 27.4, B - 2.5], [0, 1, 0]);
      // Glazed ends: storeys of glass between slabs, stepping up with the seats.
      for (const s of [-1, 1]) k.within({ x: s * (X - 3), z: (46 + B - 2.5) / 2, r: s * Math.PI / 2 }, () => { const w = B - 48.5, a = [-w / 2, 0], c = [w / 2, 0]; k.wall('concrete', a, c, 0, 20.4, [1.2, 5.2, 9.2, 13.2, 17].map((y) => ({ u: w / 2, w: w - 1.2, y0: y, y1: y + 2.9, depth: .3, mull: N(15, 0), bar: .16 }))); k.poly('concrete', [[-w / 2, 20.4, 0], [w / 2, 20.4, 0], [s > 0 ? w / 2 : -w / 2, 27.4, 0], [s > 0 ? 9 : -9, 27.4, 0]], [0, 0, -1]); });
      for (const s of [-1, 1]) { k.poly('concrete', [[s * (X - 3), 0, F], [s * (X - 3), 0, 46], [s * (X - 3), 13, 46], [s * (X - 3), 7.6, 42], [s * (X - 3), 1.6, F]], [s, 0, 0]); }
      // Park front: floors of glass and white walls behind the hung blades.
      k.within({ x: X - 3, z: B - 2.5, r: Math.PI }, () => { const w = 2 * X - 6; k.wall('concrete', [0, 0], [w, 0], 0, 27.4, [[.4, 3.4], [6, 8.6], [10.2, 12.8], [15.4, 17.6]].map(([y0, y1]) => ({ u: w / 2, w: w - 5, y0, y1, depth: .35, mull: N(47, 0), bar: .18 })).concat([{ u: w / 2, w: w - 9, y0: 20, y1: 26.4, depth: 3, glass: 'dark', mull: N(13, 0), bar: .5 }])); });
      const n = N(98, 38), wave = (i) => 15.6 + 3.4 * Math.sin(i / n * Math.PI * 5);
      for (let i = 0; i < n; i++) { const x = -X + .6 + (i + .5) * (2 * X - 1.2) / n, m = wave(i), w = N(.62, 1.9); for (const [a, b, z] of [[3, m, B], [m + 1.1, 29.2, B + .25]]) { k.quad('blade', [x - w / 2, a, z], [x + w / 2, a, z + .22], [x + w / 2, b, z + .22], [x - w / 2, b, z], [-.3, 0, 1]); if (near) { k.quad('blade', [x - w / 2, a, z - .06], [x + w / 2, a, z + .16], [x + w / 2, b, z + .16], [x - w / 2, b, z - .06], [.3, 0, -1]); k.quad('blade', [x + w / 2, a, z + .22], [x + w / 2 - .12, a, z - .3], [x + w / 2 - .12, b, z - .3], [x + w / 2, b, z + .22], [1, 0, -.2]); } } }
      for (const y of N([4.4, 9.6, 14, 18.6, 23.5, 28.4], [14])) k.bar('steel', [-X + .3, y, B - .7], [X - .3, y, B - .7], .22); for (let i = 0; i <= 13; i++) { const x = -X + 1 + i * (2 * X - 2) / 13; k.bar('steel', [x, 0, B - 1.1], [x, 30, B - 1.1], N(.7, .8)); if (near) for (const y of [8, 19]) k.bar('steel', [x, y, B - 1.1], [x, y, B - 2.4], .25); }
      // Wide hung roof, falling gently towards the pitch, with a glazed strip along its front edge.
      const y = (z) => 27.2 + (z - F) / (B - F) * 3.6, r0 = F - 1, r1 = B - .4, G = F + 6; const strip = (m, z0, z1, d, u) => k.quad(m, [-X - 2, y(z0) + d, z0], [X + 2, y(z0) + d, z0], [X + 2, y(z1) + d, z1], [-X - 2, y(z1) + d, z1], [0, u, 0]);
      strip('panel', r0, G, .9, 1); strip('roof', G, r1, .9, 1); strip('steel', r0, r1, 0, -1); for (const [z, h] of [[r0, -1], [r1, 1]]) k.quad('skin', [-X - 2, y(z), z], [X + 2, y(z), z], [X + 2, y(z) + .9, z], [-X - 2, y(z) + .9, z], [0, 0, h]); for (const s of [-1, 1]) k.quad('skin', [s * (X + 2), y(r0), r0], [s * (X + 2), y(r1), r1], [s * (X + 2), y(r1) + .9, r1], [s * (X + 2), y(r0) + .9, r0], [s, 0, 0]);
      for (let i = 0; i <= 13; i++) { const x = -X + 1 + i * (2 * X - 2) / 13, z = B - 9; k.bar('steel', [x, y(z) + .8, z], [x, 36.6, z + .6], N(.8, .9)); for (const t of N([.35, .62], [.5])) k.bar('steel', [x, 36.4, z + .6], [x, y(z - t * 50) + 1, z - t * 50], N(.26, .4)); k.bar('steel', [x, 36.4, z + .6], [x, y(r1) + .9, r1 - .4], N(.3, .4)); if (near) k.bar('steel', [x, y(r0) + 1, r0 + .2], [x, y(r1) + 1, r1 - .2], .35, .3); }
      if (near) for (let i = 0; i < 13; i++) k.bar('steel', [-X + 1 + i * (2 * X - 2) / 13, 36.5, B - 8.4], [-X + 1 + Math.min(13, i + 1) * (2 * X - 2) / 13, 36.51, B - 8.4], .22);
    });
  });
  return k.finish();
}
