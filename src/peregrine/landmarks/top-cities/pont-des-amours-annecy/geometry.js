import { masonry } from './pont-des-amours-annecy-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: u along the bridge from the north bank to the south bank, v towards the canal (the lake is at negative v). y = 0 is the level of the quay paths; the water lies 0.8 m below.
export const HALF = 11.75, SIDE = 2.85, LAND = 2.08, WATER = -.8, FOOT = -1.3;
export const deckY = (u) => LAND + .54 * Math.max(0, 1 - (u / HALF) ** 2);
const TREAD = 4.3, WING = 12.4, STEPS = 3.6, SPRING = -.35, DEPTH = .42;
/** Height of the ramps that leave each end of the bridge along the quay. */
const wingY = (v) => LAND + (.12 - LAND) * Math.min(1, Math.max(0, (Math.abs(v) - SIDE - .5) / (WING - SIDE - .5)));

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { ston2: 'stone', ston3: 'stone', step: 'path', joist: 'iron' } }), { near } = k;
  const at = (v, u) => (typeof v === 'function' ? v(u) : deckY(u) + v), us = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), grain = (a, b) => Math.max(1, Math.round((b - a) / (near ? 5 : 15)));
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = '') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Strips that follow the deck: level faces, side faces and closed bars. Heights are metres from the deck, or a function of u.
  const strip = (mat, a, b, z0, z1, h, up = 1, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(h, p), z0], [u, at(h, u), z0], [u, at(h, u), z1], [p, at(h, p), z1], [0, up, 0]); }); };
  const face = (mat, a, b, z, s, lo, hi, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(lo, p), z], [u, at(lo, u), z], [u, at(hi, u), z], [p, at(hi, p), z], [0, 0, s]); }); };
  const bar = (mat, a, b, z0, z1, lo, hi, skip = '', n = grain(a, b)) => { if (!skip.includes('t')) strip(mat, a, b, z0, z1, hi, 1, n); if (!skip.includes('b')) strip(mat, a, b, z0, z1, lo, -1, n); if (!skip.includes('n')) face(mat, a, b, z0, -1, lo, hi, n); if (!skip.includes('s')) face(mat, a, b, z1, 1, lo, hi, n); for (const [u, d] of [[a, -1], [b, 1]]) k.quad(mat, [u, at(lo, u), z0], [u, at(lo, u), z1], [u, at(hi, u), z1], [u, at(hi, u), z0], [d, 0, 0]); };
  /** Flat iron bar between two points in a plane of constant v, seen from both sides. */
  const stick = (mat, a, b, v, w, d = .05) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y), nx = -y / l * w / 2, ny = x / l * w / 2, P = [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]; for (const s of [-1, 1]) k.quad(mat, ...P.map(([u, h]) => [u, h, v + s * d / 2]), [0, 0, s]); };
  /** The same between two points anywhere, as a square bar. */
  const rod = (mat, a, b, w) => { const h = w / 2, flat = Math.hypot(b[0] - a[0], b[2] - a[2]), n = flat ? [-(b[2] - a[2]) / flat, 0, (b[0] - a[0]) / flat] : [1, 0, 0]; for (const s of [-1, 1]) k.quad(mat, [a[0] + n[0] * h * s, a[1] - h, a[2] + n[2] * h * s], [b[0] + n[0] * h * s, b[1] - h, b[2] + n[2] * h * s], [b[0] + n[0] * h * s, b[1] + h, b[2] + n[2] * h * s], [a[0] + n[0] * h * s, a[1] + h, a[2] + n[2] * h * s], [n[0] * s, 0, n[2] * s]); k.quad(mat, [a[0] + n[0] * h, a[1] + h, a[2] + n[2] * h], [b[0] + n[0] * h, b[1] + h, b[2] + n[2] * h], [b[0] - n[0] * h, b[1] + h, b[2] - n[2] * h], [a[0] - n[0] * h, a[1] + h, a[2] - n[2] * h], [0, 1, 0]); };
  const upright = (x, y0, y1, z, w) => k.block('iron', [x, (y0 + y1) / 2, z], [w, y1 - y0, w], { skip: 'b' });
  /** Railing along a line of [x, y, z]: rails, posts, and lozenges under a narrow frieze. */
  const railing = (at, L) => {
    const n = Math.max(1, Math.round(L / (near ? 1.3 : 2.6))); const p = (i, h) => { const q = at(i / n); return [q[0], q[1] + h, q[2]]; };
    for (let i = 0; i <= n; i++) { const q = p(i, 0); upright(q[0], q[1] - .1, q[1] + 1.1, q[2], near ? .06 : .12); }
    for (let i = 0; i < n; i++) { rod('iron', p(i, 1.08), p(i + 1, 1.08), near ? .07 : .14); if (!near) { rod('iron', p(i, .1), p(i + 1, .98), .06); rod('iron', p(i, .98), p(i + 1, .1), .06); continue; } rod('iron', p(i, .86), p(i + 1, .86), .045); rod('iron', p(i, .27), p(i + 1, .27), .045); rod('iron', p(i, .29), p(i + 1, .84), .035); rod('iron', p(i, .84), p(i + 1, .29), .035); const m = p(i + .5, 0); upright(m[0], m[1] + .86, m[1] + 1.05, m[2], .05); }
  };
  k.within({ x: -5.7, z: -3.75, r: Math.PI / 2 }, () => {
    // ---- Deck: boards on cross joists, a plate edge on both sides.
    strip('deck', -HALF, HALF, -SIDE, SIDE, 0, 1, near ? 24 : 12); strip('joist', -HALF, HALF, -SIDE, SIDE, -.1, -1, near ? 24 : 12);
    for (const s of [-1, 1]) { const z = s * SIDE; bar('iron', -HALF, HALF, Math.min(z, z + s * .1), Math.max(z, z + s * .1), -.26, -.07, '', near ? 24 : 12); bar('deck', -HALF, HALF, Math.min(z, z + s * .1), Math.max(z, z + s * .1), -.07, .05, 'b', near ? 24 : 12); }
    if (near) for (let i = 0; i < 20; i++) { const u = -HALF + (i + .5) * 2 * HALF / 20; k.block('joist', [u, deckY(u) - .19, 0], [.1, .16, 2 * SIDE], { skip: 'tns' }); }
    // ---- Five riveted arch ribs with posts, crossed by ties near the banks.
    const R = (HALF ** 2 + (deckY(0) - .3 - SPRING) ** 2) / (2 * (deckY(0) - .3 - SPRING)), arch = (u) => deckY(0) - .3 - R + Math.sqrt(R * R - u * u), ribs = near ? [-2.6, -1.3, 0, 1.3, 2.6] : [-2.6, 0, 2.6], n = near ? 28 : 14;
    for (const v of ribs) {
      bar('rib', -HALF, HALF, v - .06, v + .06, (u) => arch(u) - DEPTH, (u) => arch(u) - .02, 't', n); strip('rib', -HALF, HALF, v - .17, v + .17, arch, 1, n); strip('rib', -HALF, HALF, v - .17, v + .17, (u) => arch(u) - DEPTH - .02, -1, n);
      const out = Math.abs(v) > 2, m = near ? (out ? 20 : 10) : 8; for (let i = 0; i <= m; i++) { const u = -HALF + .15 + i * (2 * HALF - .3) / m, lo = arch(u), hi = deckY(u) - .24; if (hi - lo > .25) k.block('iron', [u, (lo + hi) / 2, v], [near ? .08 : .14, hi - lo, .08], { skip: 'tb' }); }
      if (near && out) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = s * (HALF - .15 - i * 2.33), b = s * (HALF - .15 - (i + 1) * 2.33); stick('iron', [a, deckY(a) - .3], [b, arch(b) + .05], v, .07); }
    }
    if (near) for (const u of [-9.4, -7, -4.6, 4.6, 7, 9.4]) for (let i = 1; i < ribs.length; i++) { const a = ribs[i - 1], b = ribs[i], y = arch(u) - .2; rod('iron', [u, y, a], [u, y, b], .08); if (Math.abs(u) > 6) { rod('iron', [u, y, a], [u, deckY(u) - .3, b], .06); rod('iron', [u, deckY(u) - .3, a], [u, y, b], .06); } }
    for (const s of [-1, 1]) railing((t) => { const u = -HALF + t * 2 * HALF; return [u, deckY(u), s * (SIDE - .08)]; }, 2 * HALF);
    // ---- Banks: a landing, ramps along the quay to both sides and steps down to the park. Squared pale stone.
    const tone = (i, j) => ['stone', 'ston2', 'stone', 'ston3', 'ston2', 'stone', 'stone', 'ston3'][(i * 5 + j * 3 + ((i * j) % 7)) % 8];
    /** Stone wall in a plane u = c between v = a and v = b under a sloping top, laid in courses of single blocks. */
    const wall = (c, dir, a, b, top) => {
      if (!near) { const m = [a, Math.sign(a) * (SIDE + .5), b].filter((v, i, q) => !i || Math.abs(v - q[i - 1]) > .1); for (let i = 1; i < m.length; i++) k.quad('stone', [c, FOOT, m[i - 1]], [c, FOOT, m[i]], [c, top(m[i]), m[i]], [c, top(m[i - 1]), m[i - 1]], [dir, 0, 0]); return; }
      const w = (b - a) / Math.max(1, Math.round(Math.abs(b - a) / .95)), nn = Math.round((b - a) / w); for (let j = 0, y = FOOT; y < LAND; j++, y += .38) for (let i = j % 2 ? -.5 : 0; i < nn; i++) { const p = a + Math.max(0, i) * w, q = a + Math.min(nn, i + 1) * w, tp = Math.min(y + .38, top(p)), tq = Math.min(y + .38, top(q)); if (Math.max(tp, tq) <= y + .01) continue; const y2 = Math.min(tp, tq) > y + .06 ? y + .03 : y; if (y2 > y) k.quad('step', [c, y, p], [c, y, q], [c, y2, q], [c, y2, p], [dir, 0, 0]); k.quad(tone(Math.floor(i + 1), j), [c, y2, p], [c, y2, q], [c, Math.max(y2, tq), q], [c, Math.max(y2, tp), p], [dir, 0, 0]); }
    };
    for (const e of [-1, 1]) {
      const u0 = e * HALF, u1 = e * (HALF + TREAD), lip = (v) => wingY(v) - .06; wall(u0, -e, 0, SIDE + .1, () => LAND - .28); wall(u0, -e, 0, -SIDE - .1, () => LAND - .28);
      k.quad('path', [u0, LAND, -SIDE - .5], [u1, LAND, -SIDE - .5], [u1, LAND, SIDE + .5], [u0, LAND, SIDE + .5], [0, 1, 0]);
      for (const s of [-1, 1]) {
        const a = s * (SIDE + .5), b = s * WING, lo = wingY(WING); wall(u0, -e, s * (SIDE + .1), b, lip); wall(u1, e, s * (SIDE - .4), b, lip);
        k.quad('path', [u0, LAND, a], [u1, LAND, a], [u1, lo, b], [u0, lo, b], [0, 1, 0]); k.quad('stone', [u0, FOOT, b], [u1, FOOT, b], [u1, lo, b], [u0, lo, b], [0, 0, s]);
        // Coping stones on both edges, raised over the path, and the railing on the water side.
        for (const [c, d] of [[u0, e], [u1, -e]]) { const f = c + d * .42, g = c - d * .06, h = .14, pts = [c === u0 ? s * (SIDE + .12) : s * (SIDE - .4), a, b]; for (let i = 1; i < 3; i++) { const [p, q] = [pts[i - 1], pts[i]], P = wingY(p) + h, Q = wingY(q) + h; k.quad('coping', [g, P, p], [f, P, p], [f, Q, q], [g, Q, q], [0, 1, 0]); k.quad('coping', [g, P - .2, p], [g, P, p], [g, Q, q], [g, Q - .2, q], [-d, 0, 0]); k.quad('coping', [f, P - .14, p], [f, P, p], [f, Q, q], [f, Q - .14, q], [d, 0, 0]); } k.quad('coping', [g, lo - .06, b], [f, lo - .06, b], [f, lo + h, b], [g, lo + h, b], [0, 0, s]); k.quad('coping', [g, LAND - .06, pts[0]], [f, LAND - .06, pts[0]], [f, LAND + h, pts[0]], [g, LAND + h, pts[0]], [0, 0, -s]);
          railing((t) => { const v = pts[0] + (b - pts[0]) * t; return [c + d * .18, wingY(v) + h, v]; }, Math.abs(b - pts[0])); }
        // Lamp post at each corner of the landing: fluted foot, shaft and a glazed lantern under a cap.
        const x = e * (HALF + .62), z = s * (SIDE + .75), y = wingY(z); k.lathe('iron', x, z, [[.22, y - .1], [.22, y + .5], [.13, y + .75], [.08, y + 1], [.06, y + 3.2], [.14, y + 3.3]], near ? 10 : 5); k.lathe('glow', x, z, [[.13, y + 3.3], [.23, y + 3.85]], near ? 6 : 4); k.lathe('iron', x, z, [[.29, y + 3.85], [.2, y + 4.02], [.07, y + 4.12], [.03, y + 4.3]], near ? 6 : 4);
      }
      // Steps towards the park.
      const m = near ? 11 : 4; for (let i = 0; i < m; i++) { const y = LAND * (1 - (i + 1) / (m + 1)) + .02, c = u1 + e * STEPS * (i + .5) / m; k.block('step', [c, y / 2, 0], [STEPS / m, y, 2 * SIDE - .9], { skip: 'b' + (e > 0 ? 'w' : 'e') }); k.quad('step', [u1 + e * STEPS * i / m, y, -SIDE + .45], [u1 + e * STEPS * i / m, y, SIDE - .45], [u1 + e * STEPS * i / m, y + LAND / (m + 1), SIDE - .45], [u1 + e * STEPS * i / m, y + LAND / (m + 1), -SIDE + .45], [e, 0, 0]); }
    }
  });
  return k.finish();
}
