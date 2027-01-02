// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './gare-montpellier-sud-de-france-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X points south-east to the bus forecourt, +Z to the raised entrance square on the south-west side.
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const X0 = -50, X1 = 60, ZR = 34, ZF = 26, FIELD = [-44, -24.5, -4.5, 15.5, 35, 54]; // roof outline and the five shells
/** Roof surface: a flat-arched tray falling to thin eaves, with five shallow vaults laid side by side on it. */
const eave = (x, z) => 12.9 + 1.4 * (1 - ((x - 5) / 55) ** 2) + 2.4 * (1 - (z / ZR) ** 2);
function top(x, z) {
  const g = Math.abs(z) < ZF ? (1 - (z / ZF) ** 2) ** .55 : 0; let bump = 0;
  for (let i = 0; i < 5; i++) if (x >= FIELD[i] && x <= FIELD[i + 1]) { const t = (x - FIELD[i]) / (FIELD[i + 1] - FIELD[i]); bump = Math.max(bump, 1.3 + 8.4 * t * (1 - t)); }
  return eave(x, z) + g * bump;
}
const under = (x, z) => top(x, z) - (.25 + .65 * Math.min(1, Math.min(x - X0, X1 - x, ZR - Math.abs(z)) / 7));

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: {} }), { near } = k;
  const D = 7.3; // hall and entrance square level

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Shells: narrow arched palms side by side across the building, a slot of light between neighbours.
    const nx = near ? 6 : 4, palms = near ? 22 : 11, dz = 2 * ZF / palms, gap = near ? .42 : .7, xs = []; for (let i = 0; i < 5; i++) for (let j = 0; j < nx; j++) xs.push(FIELD[i] + (FIELD[i + 1] - FIELD[i]) * j / nx); xs.push(FIELD[5]);
    const sheet = (mat, x, w, z, q, h, up) => k.quad(mat, [x, h(x, z), z], [w, h(w, z), z], [w, h(w, q), q], [x, h(x, q), q], [0, up, 0]);
    for (let p = 0; p < palms; p++) {
      const a = -ZF + p * dz, m = a + dz / 2, b = a + dz;
      for (let i = 0; i < xs.length - 1; i++) {
        const x = xs[i], w = xs[i + 1];
        if (!near) { sheet('shell', x, w, a + gap / 2, b - gap / 2, top, 1); sheet('slot', x, w, b - gap / 2, b + (p < palms - 1 ? gap / 2 : 0), top, 1); if (!p) sheet('slot', x, w, a, a + gap / 2, top, 1); continue; }
        const lift = (u, z) => { const s = FIELD.findLastIndex((f) => f <= u + 1e-6), t = s >= 5 ? 1 : (u - FIELD[s]) / (FIELD[s + 1] - FIELD[s]); return top(u, z) + (z === m ? .15 + 1.6 * t * (1 - t) : 0); };
        sheet('shell', x, w, a + gap / 2, m, lift, 1); sheet('shell', x, w, m, b - gap / 2, lift, 1); sheet('slot', x, w, p ? a - gap / 2 : a, a + gap / 2, (u, z) => top(u, z) - .12, 1); if (p === palms - 1) sheet('slot', x, w, b - gap / 2, b, (u, z) => top(u, z) - .12, 1);
      }
    }
    // Tray round the shells, its underside and the thin edge.
    const sx = [X0, ...xs, X1], zs = Array.from({ length: palms + 1 }, (_, i) => -ZF + i * dz);
    for (let i = 0; i < sx.length - 1; i++) for (const s of [-1, 1]) { sheet('shell', sx[i], sx[i + 1], s * ZF, s * ZR, top, 1); sheet('soffit', sx[i], sx[i + 1], s * ZF, s * ZR, under, -1); k.quad('shell', [sx[i], under(sx[i], s * ZR), s * ZR], [sx[i + 1], under(sx[i + 1], s * ZR), s * ZR], [sx[i + 1], top(sx[i + 1], s * ZR), s * ZR], [sx[i], top(sx[i], s * ZR), s * ZR], [0, 0, s]); }
    for (let j = 0; j < zs.length - 1; j++) { const a = zs[j], b = zs[j + 1]; for (const [x, w, e, s] of [[X0, FIELD[0], X0, -1], [FIELD[5], X1, X1, 1]]) { sheet('shell', x, w, a, b, top, 1); k.quad('shell', [e, under(e, a), a], [e, under(e, b), b], [e, top(e, b), b], [e, top(e, a), a], [s, 0, 0]); } for (let i = 0; i < sx.length - 1; i++) if (sx[i] >= 34 || sx[i] < -40 || near && a >= 20) sheet('soffit', sx[i], sx[i + 1], a, b, under, -1); }
    for (const s of [-1, 1]) for (const e of [X0, X1]) k.quad('shell', [e, under(e, s * ZF), s * ZF], [e, under(e, s * ZR), s * ZR], [e, top(e, s * ZR), s * ZR], [e, top(e, s * ZF), s * ZF], [Math.sign(e), 0, 0]);
    // Bright pinholes between the palms, seen from the forecourt under the last shell.
    if (near) for (let p = 1; p < palms; p++) for (let i = 0; i < 6; i++) { const z = -ZF + p * dz, x = 42.6 + i * 1.75, h = (u, q) => under(u, q) - .11; sheet('slot', x, x + 1, z - .2, z + .2, h, -1); }

    // Thin closing edge where the palms meet the tray at both ends.
    for (let j = 0; j < palms; j++) for (const [x, s] of [[FIELD[0], -1], [FIELD[5], 1]]) { const a = zs[j], b = zs[j + 1]; k.quad('shell', [x, top(x, a) - .4, a], [x, top(x, b) - .4, b], [x, top(x, b) + .1, b], [x, top(x, a) + .1, a], [s, 0, 0]); }
    /** Wall whose top follows the underside of the roof. */
    const hung = (mat, a, c, y0, n, post) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), at = (t) => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t], rim = Array.from({ length: n + 1 }, (_, i) => { const t = 1 - i / n; return [L * t, under(...at(t)) + .1]; }); k.wall(mat, a, c, y0, Math.min(...rim.map((r) => r[1])), [], { top: rim });
      const m = Math.round(L / post), r = Math.atan2(c[1] - a[1], c[0] - a[0]); for (let i = near ? 0 : 1; i <= (near ? m : m - 1); i++) { const p = at(i / m), y = under(...p); k.within({ x: p[0], z: p[1], r }, () => k.block('steel', [0, (y0 + y) / 2, -.1], [near ? .16 : .34, y - y0, .3], { skip: 'sbt' })); } if (near) for (const y of [y0 + 1.1, y0 + 3.4]) k.within({ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, r }, () => k.block('steel', [0, y, -.06], [L, .12, .2], { skip: 's' })); };
    const n = near ? 20 : 10;
    hung('glass', [41.8, -33.2], [41.8, 22.2], D, n, near ? 2.6 : 9); hung('glass', [41.8, 22.2], [-44, 22.2], D, near ? 30 : 20, near ? 2.6 : 12); hung('glass', [-44, -33.2], [41.8, -33.2], D, n, near ? 3.9 : 12); hung('glass', [-44, 22.2], [-44, -33.2], D, n, near ? 3.9 : 12);
    for (let i = 0; i < 40; i += near ? 1 : 3) { const x = -42.5 + i * 2.12; k.block('clad', [x, D + 1.9, -33.42], [.8, 3.6, .2], { skip: 'sb' }); }

    // Bridge deck carrying the hall over the tracks, on rows of piers, and the raised square beside it.
    const deck = (r, y0, y1) => { k.prism('deck', r, y0, y1, { bottom: true }); };
    deck(box(-56, 41.8, -33.6, 34.2), 5.9, D); deck(box(-56, 38, 34.2, 57.6), 5.9, D);
    for (const x of [-34, -17, -4, 11, 23]) for (let z = -28; z < 57; z += near ? 9.4 : 14.1) k.block('deck', [x, 2.95, z], [1.1, 5.9, near ? 2.2 : 3], { skip: 'bt' });
    const rail = (a, c, y) => { k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); for (const [z, s] of [[-.06, -1], [.06, 1]]) k.quad('slot', [0, y, z], [L, y, z], [L, y + 1.15, z], [0, y + 1.15, z], [0, 0, s]); k.block(near ? 'shell' : 'deck', [L / 2, y + 1.18, 0], [L, .09, .18]); }); };
    if (near) { rail([-56, 57.4], [38, 57.4], D); rail([37.8, 57.4], [37.8, 34.4], D); rail([-55.8, 34.4], [-55.8, 57.4], D); }
    // Glazed ground floor under the square at the forecourt end.
    k.walls('glass', box(25.5, 37.4, 34, 57), 0, 5.9); for (let i = 0; i < 20; i += near ? 1 : 3) k.block('clad', [37.5, 2.95, 34.8 + i * 1.15], [.25, 5.9, .4], { skip: 'wbt' });
    // Forecourt side: glazed entrance hall with pale fins, balcony, twin steel columns up to the roof.
    k.walls('glass', box(25.5, 42.6, -32.6, 33.4), 0, 5.9); if (near) for (let i = 0; i < 48; i++) if (i % 12 < 8) k.block('clad', [42.75, 2.95 - (i % 3 ? 0 : 1.2), -32 + i * 1.36], [.3, i % 3 ? 5.9 : 3.4, .42], { skip: 'wbt' }); else if (i % 12 === 9) k.block('void', [42.7, 1.35, -32 + i * 1.36], [.25, 2.7, 2.4], { skip: 'wb' });
    if (!near) for (let i = 0; i < 14; i++) k.block('clad', [42.8, 2.95, -31 + i * 4.9], [.4, 5.9, 1.2], { skip: 'wbt' });
    k.prism('shell', box(41.8, 55, -26, 22.5), 6.1, D, { cap: 'deck', bottom: true }); rail([54.8, -26], [54.8, 22.4], D); if (near) { rail([42, -25.9], [54.8, -25.9], D); rail([54.8, 22.3], [42, 22.3], D); }
    for (const z of [-28.5, -17, -5.5, 6, 17.5, 29.5]) { const y = under(53.6, z) + .1; for (const s of near ? [-.55, .55] : [0]) k.block('steel', [56, (y - .1) / 2, z + s], [near ? .55 : .8, y - .1, near ? .4 : 1.3], { skip: 'bt' }); if (near) for (let h = 1.8; h < y - 1; h += 2.6) k.block('steel', [56, h, z], [.3, .3, .8], { skip: 'ns' }); }
    for (const x of [-44, ...FIELD.slice(1, 5)]) { const y = under(x, 31.5); for (const s of near ? [-.5, .5] : [0]) k.block('steel', [x + s, (D + y) / 2, 31.5], [near ? .35 : .9, y - D, .5], { skip: 'bt' }); }

    // Service building at the motorway end: pale vertical cladding over dark window bands.
    const slab = (x0, x1, z0, z1, h) => { const L = z1 - z0; k.wall('clad', [x1, z0], [x1, z1], D, h); k.wall('clad', [x0, z0], [x1, z0], 0, h); k.wall('clad', [x1, z1], [x0, z1], D, h); k.wall('clad', [x0, z1], [x0, z0], 0, h, L > 20 ? [{ u: L * .36, w: L * .6, y0: 3.4, y1: 6.4, depth: .4, glass: 'glass' }, { u: L * .2, w: 3, y0: 8, y1: 10.6, depth: .4, glass: 'glass' }, { u: L * .62, w: 5, y0: 8, y1: 10.6, depth: .4, glass: 'glass' }] : [{ u: L / 2, w: 2.2, y0: 0, y1: 2.6, depth: .4, glass: 'void' }]); k.flat('deck', box(x0, x1, z0, z1), h); if (near) for (let z = z0 + 1; z < z1 - .5; z += 1.6) { const u = z1 - z, clear = L > 20 && (u > L * .05 && u < L * .67); if (!clear) k.block('shell', [x0 - .05, h / 2, z], [.2, h, .22], { skip: 'ebt' }); else k.block('shell', [x0 - .05, 1.7, z], [.2, 3.4, .22], { skip: 'ebt' }); } };
    slab(-57, -44.2, -25, 33.6, 11.4); slab(-57, -44.2, -33.2, -25.02, 8.6);
  });
  return k.finish();
}
