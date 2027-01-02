import { outward, masonry } from './pont-de-la-guillotiere-parts.js';
import { SPEC, PALETTES } from './config.js';
import { ENDS, deckY, toStreet } from './pont-de-la-guillotiere-profile.js';

// Frame: u from the Presqu'ile quay (0) to the left bank, z downstream (+) of the axis.
// y = 0 is the level of the quay streets; the haunched girders and two piers hang below it.
export const PIERS = [68.5, 156.5], HALF = 15.2, ROAD = [-10, 10.4], WATER = -9;
const BED = -11.2, depth = (u) => { const d = Math.min(1, Math.min(...PIERS.map((p) => Math.abs(u - p))) / 44); return 2 + 2.5 * (1 - d) ** 2; };
const soffit = (u) => deckY(u) - depth(u);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { paint: 'rail' } }), { near } = k, [A, B] = ENDS;
  const at = (v, u) => (typeof v === 'function' ? v(u) : deckY(u) + v), us = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), grain = (a, b) => Math.max(1, Math.round((b - a) / (near ? 5 : 15)));
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = '') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Strips that follow the deck: level faces, side faces and closed bars. Heights are metres from the deck, or a function of u.
  const strip = (mat, a, b, z0, z1, h, up = 1, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(h, p), z0], [u, at(h, u), z0], [u, at(h, u), z1], [p, at(h, p), z1], [0, up, 0]); }); };
  const face = (mat, a, b, z, s, lo, hi, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(lo, p), z], [u, at(lo, u), z], [u, at(hi, u), z], [p, at(hi, p), z], [0, 0, s]); }); };
  const bar = (mat, a, b, z0, z1, lo, hi, skip = '', n = grain(a, b)) => { if (!skip.includes('t')) strip(mat, a, b, z0, z1, hi, 1, n); if (!skip.includes('b')) strip(mat, a, b, z0, z1, lo, -1, n); if (!skip.includes('n')) face(mat, a, b, z0, -1, lo, hi, n); if (!skip.includes('s')) face(mat, a, b, z1, 1, lo, hi, n); for (const [u, d] of [[a, -1], [b, 1]]) k.quad(mat, [u, at(lo, u), z0], [u, at(lo, u), z1], [u, at(hi, u), z1], [u, at(hi, u), z0], [d, 0, 0]); };
  k.within({ x: -95, z: -54.9, r: 23.21 * Math.PI / 180 }, () => {
    // Deck slab with its cantilevered edges.
    strip('asphalt', A, B, ROAD[0], ROAD[1], -.14); strip('shade', A, B, -HALF, HALF, -.6, -1);
    for (const s of [-1, 1]) {
      const e = s < 0 ? ROAD[0] : ROAD[1], o = s * HALF; strip('walk', A, B, Math.min(e, o), Math.max(e, o), 0); face('kerb', A, B, e, -s, -.14, 0); face('girder', A, B, o, s, -.6, 0);
      // Steel railing on the edge.
      const z0 = o - s * .1, a = Math.min(z0, z0 - s * .12), b = Math.max(z0, z0 - s * .12); bar('rail', A, B, a, b, 1, 1.12); bar('rail', A, B, a, b, .16, .26);
      const n = near ? 205 : 34; for (let i = 0; i <= n; i++) { const u = A + (B - A) * i / n, w = near ? (i % 5 ? .025 : .06) : .1; box('rail', u - w, u + w, deckY(u) + (i % 5 ? .26 : 0), deckY(u) + 1, a, b, 'tb'); }
      // Lamp masts bracketed out from the edge, arm over the road.
      for (const u of near ? [17.5, 38, 58.5, 81.5, 102, 125.5, 146.5, 169.5, 190, 211] : [17.5, 58.5, 102, 146.5, 190]) { const y = deckY(u), z = o + s * .3; k.lathe('mast', u, z, [[.17, y - .6], [.07, y + 8.6]], near ? 6 : 3); box('mast', u - .16, u + .16, y - .62, y - .3, Math.min(o, z), Math.max(o, z)); box('mast', u - .06, u + .06, y + 8.5, y + 8.62, Math.min(z, z - s * 2.4), Math.max(z, z - s * 2.4)); box('lamp', u - .16, u + .16, y + 8.36, y + 8.5, Math.min(z - s * 1.6, z - s * 2.6), Math.max(z - s * 1.6, z - s * 2.6)); }
    }
    // Four haunched box girders, deepest over the piers.
    for (const [z0, z1] of near ? [[-14.9, -11.1], [-6.2, -2.4], [2.4, 6.2], [11.1, 14.9]] : [[-14.9, -6], [6, 14.9]]) { const n = near ? 50 : 24; face('girder', A, B, z0, -1, soffit, -.6, n); face('girder', A, B, z1, 1, soffit, -.6, n); strip('shade', A, B, z0, z1, soffit, -1, n); }
    if (near) for (const s of [-1, 1]) for (let i = 0; i <= 41; i++) { const u = A + .4 + i * 5, z = s * 14.9; k.poly('girder', [[u, deckY(u) - .6, s * HALF], [u, deckY(u) - .6, z], [u, deckY(u) - 1.5, z]], [1, 0, 0]); k.poly('girder', [[u, deckY(u) - .6, s * HALF], [u, deckY(u) - .6, z], [u, deckY(u) - 1.5, z]], [-1, 0, 0]); }
    // Stone piers: two blocks pointed towards the current, joined by a lintel over an opening.
    for (const p of PIERS) {
      const y = soffit(p) - .3, w = 2.5, ring = [[p - w, -16.4], [p, -20.2], [p + w, -16.4], [p + w, 16.4], [p, 20.2], [p - w, 16.4]]; for (const s of [-1, 1]) k.prism('pier', outward([[p - w, s * 4.5], [p + w, s * 4.5], [p + w, s * 16.4], [p, s * 20.2], [p - w, s * 16.4]]), BED, y - .7); box('pier', p - w, p + w, -6.4, y - .7, -4.5, 4.5, 'ns'); k.prism('pier', ring.map(([x, z]) => [p + (x - p) * .86, z * .84]), y - .7, y, { cap: 'pier' });
      for (const z of near ? [-13, -4.3, 4.3, 13] : [-10.5, 10.5]) box('shade', p - .8, p + .8, y, soffit(p) + .05, z - 1.3, z + 1.3, 'tb');
    }
    // Abutments, and the last bay over the left-bank promenade on its quay wall.
    for (const [u, d] of [[A, -1], [B, 1]]) { k.quad('pier', [u, BED, -HALF], [u, BED, HALF], [u, deckY(u) - .14, HALF], [u, deckY(u) - .14, -HALF], [d, 0, 0]); k.quad('pier', [u - d * .6, BED, -HALF], [u - d * .6, BED, HALF], [u - d * .6, deckY(u) - .6, HALF], [u - d * .6, deckY(u) - .6, -HALF], [-d, 0, 0]); for (const s of [-1, 1]) k.quad('pier', [u, BED, s * HALF], [u - d * .6, BED, s * HALF], [u - d * .6, deckY(u) - .6, s * HALF], [u, deckY(u) - .6, s * HALF], [0, 0, s]); }
    // Lane lines.
    if (near) for (const [z, dash] of [[-6.4, 3], [-.8, 3], [2.6, 0], [6.2, 3], [8.7, 3]]) for (let u = A + 4; u < B - 8; u += dash ? 8 : 5) k.quad('paint', [u, deckY(u) - .035, z], [u + (dash || 5), deckY(u + (dash || 5)) - .035, z], [u + (dash || 5), deckY(u + (dash || 5)) - .035, z + .15], [u, deckY(u) - .035, z + .15], [0, 1, 0]);
  });
  return toStreet(k.finish());
}
