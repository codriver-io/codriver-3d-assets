import { masonry } from './pont-lafayette-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';
import { ENDS, deckY, toStreet } from './pont-lafayette-lyon-profile.js';

// Frame: u from the Presqu'ile quay (0) to the left bank, z downstream (+). y = 0 is the level of the quay streets; the Rhone lies 7.6 m below.
export const PIERS = [61.5, 133], ARCHES = [[13.6, 58.6], [64.4, 130.1], [135.9, 197.4]], HALF = 10.6, ROAD = [-6.4, 6.6], WATER = -7.6;
const BED = -9.8, SPRING = -5.3;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { paint: 'rail', fig: 'stone', shade: 'steel' } }), { near } = k, [A, B] = ENDS;
  const at = (v, u) => (typeof v === 'function' ? v(u) : deckY(u) + v), us = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), grain = (a, b) => Math.max(1, Math.round((b - a) / (near ? 5 : 15)));
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = '') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Strips that follow the deck: level faces, side faces and closed bars. Heights are metres from the deck, or a function of u.
  const strip = (mat, a, b, z0, z1, h, up = 1, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(h, p), z0], [u, at(h, u), z0], [u, at(h, u), z1], [p, at(h, p), z1], [0, up, 0]); }); };
  const face = (mat, a, b, z, s, lo, hi, n = grain(a, b)) => { const r = us(a, b, n); r.slice(1).forEach((u, i) => { const p = r[i]; k.quad(mat, [p, at(lo, p), z], [u, at(lo, u), z], [u, at(hi, u), z], [p, at(hi, p), z], [0, 0, s]); }); };
  const bar = (mat, a, b, z0, z1, lo, hi, skip = '', n = grain(a, b)) => { if (!skip.includes('t')) strip(mat, a, b, z0, z1, hi, 1, n); if (!skip.includes('b')) strip(mat, a, b, z0, z1, lo, -1, n); if (!skip.includes('n')) face(mat, a, b, z0, -1, lo, hi, n); if (!skip.includes('s')) face(mat, a, b, z1, 1, lo, hi, n); for (const [u, d] of [[a, -1], [b, 1]]) k.quad(mat, [u, at(lo, u), z0], [u, at(lo, u), z1], [u, at(hi, u), z1], [u, at(hi, u), z0], [d, 0, 0]); };
  /** Lower edge of an arched rib. */
  const arc = ([a, b]) => { const h = (b - a) / 2, m = (a + b) / 2, crown = deckY(m) - 1.75, f = crown - SPRING, R = (h * h + f * f) / (2 * f); return (u) => crown - R + Math.sqrt(Math.max(0, R * R - (u - m) ** 2)); };
  k.within({ x: -100.1, z: 1.1, r: -.92 * Math.PI / 180 }, () => {
    strip('asphalt', A, B, ROAD[0], ROAD[1], -.14); strip('shade', A, B, -HALF, HALF, -.55, -1);
    for (const s of [-1, 1]) {
      const e = s < 0 ? ROAD[0] : ROAD[1], o = s * HALF; strip('walk', A, B, Math.min(e, o), Math.max(e, o), 0); face('kerb', A, B, e, -s, -.14, 0); face('steel', A, B, o, s, -.55, 0);
    }
    // Steel ribs: a curved lower member, a straight upper one under the deck, and close posts between them.
    ARCHES.forEach((span) => {
      const [a, b] = span, low = arc(span), n = near ? 30 : 12, top = (u) => deckY(u) - .55;
      for (const [r, z] of (near ? [-9.9, -5, 0, 5, 9.9] : [-9.9, 9.9]).entries()) {
        const outer = Math.abs(z) > 9, w = outer ? .3 : .2, z0 = z - w, z1 = z + w, up = (u) => low(u) + .95, mat = outer ? 'steel' : 'shade';
        face(mat, a, b, z0, -1, low, up, n); face(mat, a, b, z1, 1, low, up, n); strip(mat, a, b, z0, z1, low, -1, n); strip(mat, a, b, z0, z1, up, 1, n);
        bar(mat, a, b, z0, z1, (u) => Math.max(top(u) - .45, up(u) - .3), top, 't');
        const count = Math.round((b - a) / (outer ? (near ? 1.15 : 2.5) : 5)); for (let i = 1; i < count; i++) { const u = a + (b - a) * i / count, y0 = up(u) - .02, y1 = top(u) - .43; if (y1 - y0 < .15) continue; const big = i % 3 === 0, h = (near ? (big ? .24 : .1) : .3); box(outer && big && near ? 'post' : mat, u - h, u + h, y0, y1, z0 - (big && outer && near ? .12 : 0), z1 + (big && outer && near ? .12 : 0), 'tb'); }
      }
      if (near) for (let i = 1; i < 10; i++) { const u = a + (b - a) * i / 10, y = low(u) + .5; box('shade', u - .1, u + .1, y - .15, y + .15, -9.6, 9.6, 'ns'); }
    });
    // Cast-iron railing in square panels.
    for (const s of [-1, 1]) {
      const z = s * (HALF - .12), a = z - .07, b = z + .07; bar('rail', A, B, a, b, 1, 1.16); bar('rail', A, B, a, b, .1, .24); const n = near ? 116 : 38, L = (B - A) / n;
      for (let i = 0; i <= n; i++) { const u = A + L * i, y = deckY(u), h = near ? .13 : .16; box('rail', u - h, u + h, y, y + 1.18, a - .05, b + .05, 'b'); if (near && i < n) { const c = u + L / 2, m = y + .62; k.within({ x: c, y: m, z }, () => { for (const f of [-1, 1]) for (let q = 0; q < 4; q++) { const p = (t, R) => [Math.cos(t) * R * 1.5, Math.sin(t) * R, f * .03], t0 = q * Math.PI / 2, t1 = t0 + Math.PI / 2; k.quad('rail', p(t0, .24), p(t1, .24), p(t1, .37), p(t0, .37), [0, 0, f]); } }); } }
    }
    // Stone piers with rounded ends, each head carved into a niche with a reclining group, under a small balcony.
    for (const p of PIERS) {
      box('stone', p - 2.9, p + 2.9, BED, SPRING - .2, -HALF - 1, HALF + 1, 'b'); box('stone', p - 2.5, p + 2.5, SPRING - .2, deckY(p) - .55, -HALF, HALF, 'tb');
      for (const s of [-1, 1]) k.within({ x: p, z: s * HALF, r: s > 0 ? Math.PI : 0 }, () => {
        const y = deckY(p), seg = near ? 12 : 6, half = { from: Math.PI, sweep: Math.PI }; k.quad('stone', [-3.7, BED, -.6], [3.7, BED, -.6], [3.7, SPRING - .5, -.6], [-3.7, SPRING - .5, -.6], [0, 0, 1]); k.lathe('stone', 0, -.6, [[3.7, BED], [3.7, SPRING - .9]], seg, { ...half, crisp: true }); k.lathe('trim', 0, -.6, [[3.95, SPRING - .9], [3.95, SPRING - .5], [3.4, SPRING + .1]], seg, { ...half, crisp: true }); k.poly('trim', Array.from({ length: seg + 1 }, (_, i) => { const t = Math.PI + Math.PI * i / seg; return [Math.cos(t) * 3.4, SPRING + .1, -.6 + Math.sin(t) * 3.4]; }), [0, 1, 0]);
        // Head: a faceted tower whose front is one tall arched niche.
        const F = [[-3, .2], [-2.95, -1.7], [-2.6, -2.6], [2.6, -2.6], [2.95, -1.7], [3, .2]]; F.slice(1).forEach((q, i) => k.wall('stone', F[i], q, SPRING + .1, y - .35, i === 2 ? [{ u: 2.6, w: 4.5, y0: SPRING + .7, y1: y - .95, arch: true, depth: 1.1, glass: 'niche', keepDepth: true }] : []));
        const fy = SPRING + .6, zf = -2.35, limb = (x0, y0, x1, y1, r0, r1, dz0 = 0, dz1 = dz0) => { const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l, m = near ? 7 : 4, q = (x, yy, dz, r, i) => { const t = i * 2 * Math.PI / m; return [x + nx * Math.cos(t) * r, fy + yy + ny * Math.cos(t) * r, zf - dz + Math.sin(t) * r]; }; for (let i = 0; i < m; i++) { const t = (i + .5) * 2 * Math.PI / m; k.quad('fig', q(x0, y0, dz0, r0, i), q(x1, y1, dz1, r1, i), q(x1, y1, dz1, r1, i + 1), q(x0, y0, dz0, r0, i + 1), [nx * Math.cos(t), ny * Math.cos(t), Math.sin(t)]); } };
        // Garlanded base, a reclining woman leaning on one arm, and the lion at her side.
        k.block('trim', [0, fy + .45, -2.35], [4.4, .9, 1.3], { skip: 'b' }); if (near) for (let i = 0; i < 6; i++) k.boss('fig', -1.85 + i * .74, fy + .72, -3, .34, .26, .16, i, 6);
        limb(.35, 1.45, .75, 2.75, .46, .5, .1); limb(.75, 2.7, .85, 3.15, .42, .14, .1); limb(.3, 1.45, -.55, 1.85, .4, .3, .3); limb(-.55, 1.85, -1.95, 1.1, .3, .15, .3); k.lathe('fig', .85, zf - .15, [[.12, fy + 3], [.27, fy + 3.2], [.3, fy + 3.45], [.2, fy + 3.7], [0, fy + 3.78]], near ? 8 : 5);
        k.boss('fig', -1.45, fy + 2.25, zf, .62, .72, .75, .3, near ? 9 : 6); k.boss('fig', -1.4, fy + 1.45, zf, .75, .6, .6, .5, near ? 8 : 5);
        if (near) { limb(1.12, 2.85, 1.6, 2.3, .19, .15, .1); limb(1.6, 2.3, 1.75, 1.6, .15, .1, .1); limb(.4, 2.85, -.25, 2.5, .19, .15, .25); limb(-.25, 2.5, -.75, 2.85, .15, .09, .35); limb(.35, 1.4, .75, 1.2, .38, .3, .45); limb(.75, 1.2, 1.7, .95, .28, .14, .45); k.boss('fig', 1.35, fy + 1.45, zf, .7, .75, .35, .7, 8); k.boss('fig', -1.55, fy + 2.1, zf - .7, .25, .24, .22, .1, 6); }
        // Balcony slab and balustrade.
        const G = [[-3.5, .2], [-3.45, -1.9], [-2.9, -3.1], [2.9, -3.1], [3.45, -1.9], [3.5, .2]]; k.prism('trim', [...G], y - .35, y, { bottom: true, cap: 'walk' });
        G.slice(1).forEach((q, i) => { const a = G[i], L = Math.hypot(q[0] - a[0], q[1] - a[1]); k.within({ x: a[0], y, z: a[1], r: Math.atan2(q[1] - a[1], q[0] - a[0]) }, () => { k.block('trim', [L / 2, 1.05, .16], [L, .2, .32], { skip: '' }); k.block('trim', [L / 2, .1, .16], [L, .2, .3]); const m = Math.max(1, Math.round(L / (near ? .42 : 1.1))); for (let j = 0; j < m; j++) k.block('trim', [L * (j + .5) / m, .57, .16], [near ? .17 : .4, .76, .17], { skip: 'tb' }); }); });
        // Three leaning flagpoles, bare, and a lantern mast.
        for (const [dx, lean] of near ? [[-1, -1.7], [0, 0], [1, 1.7]] : [[0, 0]]) { const a = [dx * .5, y, -1.2], b = [dx * .5 + lean, y + 10.4, -2]; for (const t of [0, 1, 2]) { const c = (i) => { const w = (i % 3) * 2.094; return [Math.cos(w) * .07, Math.sin(w) * .07]; }, [x0, z0] = c(t), [x1, z1] = c(t + 1); k.quad('mast', [a[0] + x0, a[1], a[2] + z0], [a[0] + x1, a[1], a[2] + z1], [b[0] + x1, b[1], b[2] + z1], [b[0] + x0, b[1], b[2] + z0], [x0 + x1, 0, z0 + z1]); } }
      });
    }
    // Lamp masts along both pavements.
    for (const s of [-1, 1]) for (const u of near ? [24, 42, 80, 97.5, 115, 152, 170, 188] : [24, 80, 115, 170]) { const y = deckY(u), z = s * (HALF - .6); k.lathe('mast', u, z, [[.15, y], [.07, y + 8.4]], near ? 6 : 3); box('mast', u - .06, u + .06, y + 8.3, y + 8.42, Math.min(z, z - s * 1.8), Math.max(z, z - s * 1.8)); box('lamp', u - .16, u + .16, y + 8.16, y + 8.3, Math.min(z - s * 1.2, z - s * 2), Math.max(z - s * 1.2, z - s * 2)); }
    // Stone abutments with their end pedestals.
    for (const [u, d] of [[A, -1], [B, 1]]) { box('stone', Math.min(u, u - d * .7), Math.max(u, u - d * .7), BED, deckY(u) - .56, -HALF, HALF, 'b'); for (const s of [-1, 1]) { k.block('stone', [u + d * .9, (BED + 1.3) / 2, s * (HALF + .3)], [2.4, 1.3 - BED, 1.8]); k.block('trim', [u + d * .9, 1.42, s * (HALF + .3)], [2.7, .24, 2.1], { skip: '' }); } }
    if (near) for (const z of [-3.2, .1, 3.4]) for (let u = A + 4; u < B - 6; u += 7) k.quad('paint', [u, deckY(u) - .035, z], [u + 3, deckY(u + 3) - .035, z], [u + 3, deckY(u + 3) - .035, z + .15], [u, deckY(u) - .035, z + .15], [0, 1, 0]);
  });
  return toStreet(k.finish());
}
