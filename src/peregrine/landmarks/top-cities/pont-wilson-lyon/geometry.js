import { masonry } from './pont-wilson-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';
import { ENDS, deckY, toStreet } from './pont-wilson-lyon-profile.js';

// Frame: u from the Presqu'ile quay (0) to the left bank, z downstream (+). y = 0 is the level of the quay streets; the Rhone lies 7.8 m below.
export const PIERS = [43.25, 92.5, 147], BANK = [192.4, 197.6], ARCHES = [[13, 41], [45.5, 90], [95, 145], [149, 192.6]], LAST = [197.6, 210], HALF = 10.3, FACE = 9.6, ROAD = 5.3, WATER = -7.8;
const BED = -10, SPRING = -7.3, PLINTH = -4.9, TOP = -.45, WALL = FACE - .14;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { paint: 'kerb', mast: 'lamp' } }), { near } = k, [A, B] = ENDS;
  const at = (v, u) => (typeof v === 'function' ? v(u) : deckY(u) + v), us = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), grain = (a, b) => Math.max(1, Math.round((b - a) / (near ? 5 : 15)));
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = '') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Strips that follow the deck: level faces, side faces and closed bars. Heights are metres from the deck, or a function of u.
  const strip = (mat, a, b, z0, z1, h, up = 1, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(h, p), z0], [u, at(h, u), z0], [u, at(h, u), z1], [p, at(h, p), z1], [0, up, 0]); }); };
  const face = (mat, a, b, z, s, lo, hi, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(lo, p), z], [u, at(lo, u), z], [u, at(hi, u), z], [p, at(hi, p), z], [0, 0, s]); }); };
  const bar = (mat, a, b, z0, z1, lo, hi, skip = '', n = grain(a, b)) => { if (!skip.includes('t')) strip(mat, a, b, z0, z1, hi, 1, n); if (!skip.includes('b')) strip(mat, a, b, z0, z1, lo, -1, n); if (!skip.includes('n')) face(mat, a, b, z0, -1, lo, hi, n); if (!skip.includes('s')) face(mat, a, b, z1, 1, lo, hi, n); for (const [u, d] of [[a, -1], [b, 1]]) k.quad(mat, [u, at(lo, u), z0], [u, at(lo, u), z1], [u, at(hi, u), z1], [u, at(hi, u), z0], [d, 0, 0]); };
  /** One stone arch over the full width: soffit, voussoir ring on both faces, top of the ring. */
  const arch = ([a, b], spring, crownAt, t0, t1) => {
    const h = (b - a) / 2, m = (a + b) / 2, crown = deckY(m) - crownAt, f = crown - spring, R = (h * h + f * f) / (2 * f), n = near ? Math.round(h) + 8 : Math.round(h / 3) + 5;
    const low = (u) => crown - R + Math.sqrt(Math.max(0, R * R - (u - m) ** 2)), up = (u) => low(u) + t0 + t1 * ((u - m) / h) ** 2;
    strip('soffit', a, b, -FACE, FACE, low, -1, n); for (const s of [-1, 1]) face('ring', a, b, s * FACE, s, low, up, n);
    return { m, up, n };
  };
  k.within({ x: -94.8, z: -7.3, r: 4.2 * Math.PI / 180 }, () => {
    strip('asphalt', A, B, -ROAD, ROAD, -.14); strip('soffit', A, B, -FACE, FACE, TOP - .06, -1);
    for (const s of [-1, 1]) { strip('walk', A, B, Math.min(s * ROAD, s * 9.4), Math.max(s * ROAD, s * 9.4), 0); face('kerb', A, B, s * ROAD, -s, -.14, 0); }
    // Open spandrels: up to four small round arches beside every pier, over walls that run through the whole width.
    for (const span of ARCHES) {
      const { m, up } = arch(span, SPRING, 1.75, 1, 1.5), inner = [];
      for (const [end, d] of [[span[0], 1], [span[1], -1]]) {
        let e = end + d * .3;
        for (let j = 0; j < 4; j++) {
          const f = e + d * 1.8, g = f + d * .65; if (up(g) > deckY(g) - 1.55 && j) break;
          const c = (e + f) / 2, w = .9, crown = deckY(c) - 1.05, n = near ? 8 : 4, P = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n, u = c - w * Math.cos(t); return [u, Math.max(up(u) - .12, crown - w + w * Math.sin(t))]; });
          P.slice(1).forEach((q, i) => { const p = P[i]; for (const s of [-1, 1]) k.quad('stone', [p[0], p[1], s * WALL], [q[0], q[1], s * WALL], [q[0], deckY(q[0]) + TOP, s * WALL], [p[0], deckY(p[0]) + TOP, s * WALL], [0, 0, s]); k.quad('shade', [p[0], p[1], -WALL], [q[0], q[1], -WALL], [q[0], q[1], WALL], [p[0], p[1], WALL], [c - (p[0] + q[0]) / 2, -.6, 0]); });
          for (let i = 0; i < n; i++) { const q = (r, t) => [c - r * Math.cos(t), crown - w + r * Math.sin(t)], a0 = q(w, Math.PI * i / n), a1 = q(w, Math.PI * (i + 1) / n), b0 = q(w + .31, Math.PI * i / n), b1 = q(w + .31, Math.PI * (i + 1) / n); if (Math.min(a0[1] - up(a0[0]), a1[1] - up(a1[0]), b0[1] - up(b0[0]), b1[1] - up(b1[0])) > -.05) for (const s of [-1, 1]) { const z = s * (WALL + (near ? .13 : .2)); k.quad('ring', [...a0, z], [...a1, z], [...b1, z], [...b0, z], [0, 0, s]); } }
          strip('stone', Math.min(e, f), Math.max(e, f), -WALL, WALL, (u) => up(u) - .1, 1, 2);
          box('stone', Math.min(f, g), Math.max(f, g), Math.min(up(f), up(g)) - .1, Math.min(deckY(f), deckY(g)) + TOP, -WALL, WALL, 'tb'); if (near) for (const s of [-1, 1]) box('ring', Math.min(f, g) - .08, Math.max(f, g) + .08, deckY(f) - 2.02, deckY(f) - 1.86, Math.min(s * WALL, s * (WALL + .13)), Math.max(s * WALL, s * (WALL + .13)));
          e = g;
        }
        inner.push(e);
      }
      for (const s of [-1, 1]) face('stone', inner[0], inner[1], s * WALL, s, (u) => up(u) - .1, TOP, near ? 14 : 6);
      if (near) for (const s of [-1, 1]) box('ring', m - .55, m + .55, deckY(m) - 1.9, deckY(m) + TOP, Math.min(s * (FACE - .1), s * (FACE + .2)), Math.max(s * (FACE - .1), s * (FACE + .2)));
    }
    // Round arch over the bank road, with solid spandrels.
    { const [a, b] = LAST, { up, n } = arch(LAST, -4.9, 1.9, .95, .3); for (const s of [-1, 1]) { face('stone', a, b, s * WALL, s, (u) => up(u) - .1, TOP, n); } box('stone', b, B + .6, BED, deckY(b) + TOP, -WALL, WALL, 'tb'); box('stone', a - .2, a + .02, BED, -4.6, -WALL, WALL, 'tb'); }
    // River piers: rounded cutwater and plinth, then paired columns in front of a recessed wall.
    PIERS.forEach((p, i) => {
      const a = ARCHES[i][1], b = ARCHES[i + 1][0], y = deckY(p), w = (b - a) / 2;
      box('stone', a - .1, b + .1, BED, PLINTH, -FACE + .2, FACE - .2, 'b'); box('shade', a + .25, b - .25, PLINTH, y + TOP, -FACE + 1.7, FACE - 1.7, 'tb'); for (const u of [a - .025, b + .025]) box('stone', u - .275, u + .275, PLINTH - .1, y + TOP, -WALL, WALL, 'tb');
      for (const s of [-1, 1]) k.within({ x: p, z: s * FACE, r: s > 0 ? Math.PI : 0 }, () => {
        const half = { from: Math.PI, sweep: Math.PI, crisp: true }, seg = near ? 14 : 7; k.quad('stone', [-w - .45, BED, .1], [w + .45, BED, .1], [w + .3, PLINTH - .3, .1], [-w - .3, PLINTH - .3, .1], [0, 0, 1]); k.lathe('stone', 0, .1, [[w + .45, BED], [w + .3, PLINTH - .45]], seg, half); k.lathe('ring', 0, .1, [[w + .62, PLINTH - .45], [w + .62, PLINTH - .05], [w + .3, PLINTH + .1]], seg, half);
        k.poly('ring', Array.from({ length: seg + 1 }, (_, j) => { const t = Math.PI + Math.PI * j / seg; return [Math.cos(t) * (w + .3), PLINTH + .1, .1 + Math.sin(t) * (w + .3)]; }), [0, 1, 0]);
        box('ring', -w - .3, w + .3, PLINTH - .3, PLINTH + .1, 0, .6, 'b');
        k.wall('stone', [-w + .1, .85], [w - .1, .85], PLINTH + .1, y + TOP - .02, [{ u: w - .1, w: 1.7, y0: PLINTH + .3, y1: y - 1.4, arch: true, depth: .8, glass: 'shade', keepDepth: true, side: 'soffit' }]);
        for (const x of [-1.4, 1.4]) { box('ring', x - .58, x + .58, PLINTH + .1, PLINTH + .55, -.25, .86, 'b'); box('ring', x - .45, x + .45, PLINTH + .55, y - 1.8, -.1, .86, 'tb'); box('ring', x - .58, x + .58, y - 1.8, y - 1.35, -.22, .86, 't'); if (near) box('ring', x - .5, x + .5, y - 2, y - 1.9, -.16, .86, ''); }
        box('ring', -w - .35, w + .35, y - 1.35, y + TOP - .02, -.3, .8, '');
      });
    });
    // The massive pier that parts the river from the bank.
    { const [a, b] = BANK, p = (a + b) / 2, y = deckY(p); box('stone', a, b, BED, y + TOP, -FACE - .75, FACE + .75, 'b'); for (const s of [-1, 1]) { box('ring', a - .3, b + .3, BED, -5.9, Math.min(s * (FACE - .3), s * (FACE + 1.15)), Math.max(s * (FACE - .3), s * (FACE + 1.15)), 'b'); box('ring', a - .22, b + .22, y - 1.25, y - .8, Math.min(s * (FACE - .3), s * (FACE + 1)), Math.max(s * (FACE - .3), s * (FACE + 1)), ''); if (near) box('ring', a + .8, b - .8, -4.6, y - 2, Math.min(s * (FACE + .7), s * (FACE + .88)), Math.max(s * (FACE + .7), s * (FACE + .88))); } }
    // Cornice on corbels, balustrade between plain blocks, and long pedestals over the piers.
    const blocks = [[12.4, 16.2], ...PIERS.map((p) => [p - 2.3, p + 2.3]), [192, 198], [208.6, 211]];
    for (const s of [-1, 1]) {
      const z = (p, q) => [Math.min(s * p, s * q), Math.max(s * p, s * q)]; bar('ring', A, B, ...z(9.4, HALF), TOP, 0);
      if (near) for (let u = A + .8; u < B - .4; u += 1.05) { const y = deckY(u); box('ring', u - .19, u + .19, y - .98, y + TOP + .02, ...z(FACE - .15, HALF - .22), 't'); }
      for (const [a, b] of blocks) { const y = deckY((a + b) / 2), big = b - a > 4, out = big ? .35 : 0; box('ring', a, b, y - .12, y + (big ? 1.4 : 1.12), ...z(9.42 - out * .4, 10.05 + out), 'b'); box('ring', a - .16, b + .16, y + (big ? 1.4 : 1.12), y + (big ? 1.6 : 1.3), ...z(9.3 - out * .4, 10.17 + out), ''); if (big) box('ring', a - .1, b + .1, y - .72, y - .1, ...z(FACE - .1, HALF + .3), ''); }
      blocks.slice(1).forEach(([b], i) => {
        const a = blocks[i][1], L = b - a; bar('ring', a, b, ...z(9.5, 9.98), .86, 1.08); bar('ring', a, b, ...z(9.52, 9.96), 0, .16, 'b');
        const panels = Math.max(1, Math.round(L / (near ? 3.1 : 6.2))), P = L / panels;
        for (let q = 0; q < panels; q++) { const u0 = a + P * q; if (q) { const y = deckY(u0); box('ring', u0 - .4, u0 + .4, y + .1, y + .9, ...z(9.48, 10), 'tb'); } const m = near ? Math.round((P - .8) / .5) : 1, w = (P - .8) / 2; for (let j = 0; j < m; j++) { const u = u0 + .4 + (P - .8) * (j + .5) / m, y = deckY(u); if (near) box('ring', u - .12, u + .12, y + .14, y + .88, ...z(9.62, 9.86), 'tb'); else for (const f of [9.86, 9.62]) k.quad('ring', [u - w, deckY(u - w) + .14, s * f], [u + w, deckY(u + w) + .14, s * f], [u + w, deckY(u + w) + .88, s * f], [u - w, deckY(u - w) + .88, s * f], [0, 0, f > 9.7 ? s : -s]); } }
      });
      for (const u of near ? [24, 54, 68, 82, 103, 119, 135, 158, 172, 185, 204] : [24, 68, 119, 172]) { const y = deckY(u), z0 = s * 9.1; k.lathe('mast', u, z0, [[.14, y], [.07, y + 9]], near ? 6 : 3); box('mast', u - .05, u + .05, y + 8.92, y + 9.02, ...z(7.6, 9.1)); box('lamp', u - .15, u + .15, y + 8.78, y + 8.92, ...z(7.2, 8.1)); }
    }
    // Abutment on the Presqu'ile side.
    box('stone', A - .6, A + .75, BED, deckY(A) + TOP, -FACE - .3, FACE + .3, 'tb');
    if (near) for (const z of [-1.75, 1.75]) for (let u = A + 4; u < B - 6; u += 7) k.quad('paint', [u, deckY(u) - .035, z], [u + 3, deckY(u + 3) - .035, z], [u + 3, deckY(u + 3) - .035, z + .15], [u, deckY(u) - .035, z + .15], [0, 1, 0]);
  });
  return toStreet(k.finish());
}
