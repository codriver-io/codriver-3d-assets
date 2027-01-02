import { masonry } from './pont-bonaparte-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';
import { ENDS, deckY, toStreet } from './pont-bonaparte-lyon-profile.js';

// Frame: u from Saint-Jean (0) to Bellecour, z downstream (+). y = 0 is the level of the quay streets; the Saone lies 7.7 m below.
export const PIERS = [33.6, 101], ARCHES = [[11, 30.4, -2.4], [36.8, 97.8, -.65], [104.2, 123.4, -2.4]], ROAD = [-6.6, 6.4], WATER = -7.7;
/** Half width: the side spans are 3 m wider on each side than the middle one, the step hidden behind the pier heads. */
export const half = (u) => (u > PIERS[0] && u < PIERS[1] ? 11 : 14.2);
const BED = -9.8, SPRING = -7.1;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { paint: 'stone', shade: 'soffit' } }), { near } = k, [A, B] = ENDS, [P0, P1] = PIERS;
  const at = (v, u) => (typeof v === 'function' ? v(u) : deckY(u) + v), us = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), grain = (a, b) => Math.max(1, Math.round((b - a) / (near ? 5 : 15)));
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = '') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Strips that follow the deck: level faces, side faces and closed bars. Heights are metres from the deck, or a function of u.
  const strip = (mat, a, b, z0, z1, h, up = 1, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(h, p), z0], [u, at(h, u), z0], [u, at(h, u), z1], [p, at(h, p), z1], [0, up, 0]); }); };
  const face = (mat, a, b, z, s, lo, hi, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(lo, p), z], [u, at(lo, u), z], [u, at(hi, u), z], [p, at(hi, p), z], [0, 0, s]); }); };
  const bar = (mat, a, b, z0, z1, lo, hi, skip = '', n = grain(a, b)) => { if (!skip.includes('t')) strip(mat, a, b, z0, z1, hi, 1, n); if (!skip.includes('b')) strip(mat, a, b, z0, z1, lo, -1, n); if (!skip.includes('n')) face(mat, a, b, z0, -1, lo, hi, n); if (!skip.includes('s')) face(mat, a, b, z1, 1, lo, hi, n); for (const [u, d] of [[a, -1], [b, 1]]) k.quad(mat, [u, at(lo, u), z0], [u, at(lo, u), z1], [u, at(hi, u), z1], [u, at(hi, u), z0], [d, 0, 0]); };
  const curve = ([a, b, crown], grow = 0) => { const h = (b - a) / 2, f = crown - SPRING, R = (h * h + f * f) / (2 * f), c = crown - R, r = R + grow, t0 = Math.asin(h / R), n = near ? 26 : 10; return Array.from({ length: n + 1 }, (_, i) => { const t = -t0 + 2 * t0 * i / n; return [(a + b) / 2 + Math.sin(t) * r, c + Math.cos(t) * r]; }); };
  k.within({ x: -61.2, z: -26.1, r: 23.04 * Math.PI / 180 }, () => {
    const spans = [[A, P0], [P0, P1], [P1, B]];
    spans.forEach(([a, b], j) => {
      const H = half((a + b) / 2), arch = ARCHES[j], c = curve(arch), o = curve(arch, near ? .95 : 1.1), m = [(arch[0] + arch[1]) / 2, SPRING - 6];
      // Barrel, then the clad faces between the arch and the parapet.
      c.slice(1).forEach((q, i) => { const p = c[i]; k.quad('soffit', [p[0], p[1], -H], [q[0], q[1], -H], [q[0], q[1], H], [p[0], p[1], H], [m[0] - (p[0] + q[0]) / 2, m[1] - (p[1] + q[1]) / 2, 0]); });
      for (const [u, d] of [[arch[0], 1], [arch[1], -1]]) k.quad('soffit', [u, BED, -H], [u, SPRING, -H], [u, SPRING, H], [u, BED, H], [d, 0, 0]);
      for (const s of [-1, 1]) {
        const z = s * H, f = z + s * (near ? .16 : .56);
        c.slice(1).forEach((q, i) => { const p = c[i], P = o[i], Q = o[i + 1]; k.quad('stone', [p[0], p[1], z], [q[0], q[1], z], [q[0], deckY(q[0]) - .5, z], [p[0], deckY(p[0]) - .5, z], [0, 0, s]); k.quad('trim', [p[0], p[1], f], [q[0], q[1], f], [Q[0], Q[1], f], [P[0], P[1], f], [0, 0, s]); k.quad('trim', [P[0], P[1], z], [Q[0], Q[1], z], [Q[0], Q[1], f], [P[0], P[1], f], [(P[0] + Q[0]) / 2 - m[0], 4, 0]); k.quad('trim', [p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], f], [p[0], p[1], f], [m[0] - (p[0] + q[0]) / 2, -4, 0]); });
        for (const [u0, u1] of [[a, arch[0]], [arch[1], b]]) k.quad('stone', [u0, BED, z], [u1, BED, z], [u1, deckY(u1) - .5, z], [u0, deckY(u0) - .5, z], [0, 0, s]);
        // Parapet on a ledge carried by a close row of small arches.
        const z0 = Math.min(z + s * .3, z - s * .25), z1 = Math.max(z + s * .3, z - s * .25); bar('stone', a, b, z0, z1, -.5, .95, 't'); const c0 = Math.min(z + s * .42, z - s * .37), c1 = Math.max(z + s * .42, z - s * .37); bar('trim', a, b, c0, c1, .95, 1.15);
        if (near) { const n = Math.round((b - a) / 1.05), zz = z + s * .3; for (let i = 0; i < n; i++) { const u = a + (b - a) * (i + .5) / n, y = deckY(u); k.block('trim', [u, y - .1, zz + s * .11], [.42, .95, .22], { skip: s > 0 ? 'n' : 's' }); const v = u + (b - a) / n / 2, h = deckY(v), f = zz + s * .05; if (i < n - 1) k.poly('arcade', [[v - .24, h - .5, f], [v + .24, h - .5, f], [v + .24, h - .02, f], [v, h + .3, f], [v - .24, h - .02, f]], [0, 0, s]); } bar('trim', a, b, Math.min(zz, zz + s * .24), Math.max(zz, zz + s * .24), .36, .54); } else face('soffit', a, b, z + s * .5, s, -.36, .06);
        // Pavement and kerb.
        const e = s < 0 ? ROAD[0] : ROAD[1], w = z - s * .25; strip('walk', a, b, Math.min(e, w), Math.max(e, w), 0); face('kerb', a, b, e, -s, -.14, 0);
        if (near) for (let i = 0, n = Math.round((b - a) / 3); i < n; i++) { const u = a + (b - a) * (i + .5) / n; k.dome('kerb', u, e + s * .45, .21, deckY(u), .4, 6, 2); }
      }
      strip('asphalt', a, b, ROAD[0], ROAD[1], -.14);
    });
    // Pier heads: tall blunt towers of stone, pointed to the current, rising past the parapet.
    for (const p of PIERS) for (const s of [-1, 1]) {
      const top = deckY(p) + 1.35, ring = [[p - 3.1, s * 10.6], [p + 3.1, s * 10.6], [p + 3.1, s * 14.8], [p, s * 18], [p - 3.1, s * 14.8]]; k.prism('stone', ring, BED, top - .4, { top: false }); k.prism('stone', ring.map(([x, z]) => [p + (x - p) * 1.03, z + s * (Math.abs(z) > 12 ? .1 : 0)]), top - .4, top, { bottom: true, cap: 'stone' });
      // Lamp mast on each pier head.
      const y = top; k.lathe('mast', p, s * 13.8, near ? [[.34, y], [.3, y + .5], [.17, y + .6], [.11, y + 10.6]] : [[.24, y], [.13, y + 10.6]], near ? 8 : 4); box('mast', p - 1.1, p + 1.1, y + 10.45, y + 10.6, s * 13.8 - .07, s * 13.8 + .07); for (const d of [-1, 1]) box('lamp', p + d * 1.1 - .3, p + d * 1.1 + .3, y + 10.25, y + 10.45, s * 13.8 - .16, s * 13.8 + .16);
    }
    // End pedestals and the hidden backs of the abutments.
    for (const [u, d] of [[A, -1], [B, 1]]) { k.quad('stone', [u, BED, -14.2], [u, BED, 14.2], [u, deckY(u) - .14, 14.2], [u, deckY(u) - .14, -14.2], [d, 0, 0]); for (const s of [-1, 1]) { const x = u - d * .9; k.block('stone', [x, (BED + 1.5) / 2, s * 14.6], [2.2, 1.5 - BED, 1.9]); k.block('trim', [x, 1.62, s * 14.6], [2.5, .24, 2.2], { skip: '' }); } }
    // The wider side pavements end against the pier heads.
    for (const [p, d] of [[P0, 1], [P1, -1]]) for (const s of [-1, 1]) k.quad('stone', [p, BED, s * 11], [p, BED, s * 14.2], [p, deckY(p) + .95, s * 14.2], [p, deckY(p) + .95, s * 11], [d, 0, 0]);
    if (near) for (let u = A + 4; u < B - 6; u += 6) k.quad('paint', [u, deckY(u) - .035, -.1], [u + 3, deckY(u + 3) - .035, -.1], [u + 3, deckY(u + 3) - .035, .06], [u, deckY(u) - .035, .06], [0, 1, 0]);
  });
  return toStreet(k.finish());
}
