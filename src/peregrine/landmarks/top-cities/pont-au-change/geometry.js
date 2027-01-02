import { masonry } from './pont-au-change-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x from the Ile de la Cite (-x) to the Place du Chatelet (+x), z downstream to upstream.
// y = 0 is the level of the quay streets; river, arches and piers hang below it.
export const HALF = 15.65, ENDS = [-68.5, 37], ARCHES = [[-65.7, -34.7], [-30.5, .5], [4.7, 35.7]], PIERS = [-32.6, 2.6], ROAD = [-8.2, 8.2];
export const deckY = (u) => { const t = (u - (ENDS[0] + ENDS[1]) / 2) / ((ENDS[1] - ENDS[0]) / 2); return .24 + .5 * Math.max(0, 1 - t * t); };
/** Top of the walling that lies below the streets; layer.js hides that part on the flat map. */
const low = (u) => Math.min(-.05, deckY(u) - .55);
const SPRING = -7, CROWN = -1.55, BED = -9.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { paint: 'walk', ring: 'masonry' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const boss = (mat, x, y, z, ...rest) => k.within({ x, z, r: Math.PI }, () => k.boss(mat, 0, y, 0, ...rest));
  const seg = near ? 24 : 10, curve = ([a, b], grow = 0) => Array.from({ length: seg + 1 }, (_, i) => { const t = Math.PI * (1 - i / seg); return [(a + b) / 2 + Math.cos(t) * ((b - a) / 2 + grow), SPRING + Math.sin(t) * (CROWN - SPRING + grow)]; });
  const us = (n, a = ENDS[0], b = ENDS[1]) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), N = near ? 20 : 8;
  const strip = (mat, z0, z1, dy, up = 1) => us(N).slice(1).forEach((u, i) => { const p = us(N)[i]; k.quad(mat, [p, deckY(p) + dy, z0], [u, deckY(u) + dy, z0], [u, deckY(u) + dy, z1], [p, deckY(p) + dy, z1], [0, up, 0]); });
  const face = (mat, z, s, d0, d1) => us(N).slice(1).forEach((u, i) => { const p = us(N)[i]; k.quad(mat, [p, deckY(p) + d0, z], [u, deckY(u) + d0, z], [u, deckY(u) + d1, z], [p, deckY(p) + d1, z], [0, 0, s]); });

  k.within({ x: 13, z: -14.4, r: -68 * Math.PI / 180 }, () => {
    // Barrels, abutments and pier shafts.
    ARCHES.forEach((arch) => { const c = curve(arch), m = [(arch[0] + arch[1]) / 2, SPRING]; c.slice(1).forEach((q, i) => { const p = c[i]; k.quad('soffit', [p[0], p[1], -HALF], [q[0], q[1], -HALF], [q[0], q[1], HALF], [p[0], p[1], HALF], [m[0] - (p[0] + q[0]) / 2, m[1] - (p[1] + q[1]) / 2 - .01, 0]); }); for (const [u, s] of [[arch[0], 1], [arch[1], -1]]) k.quad('soffit', [u, BED, -HALF], [u, SPRING, -HALF], [u, SPRING, HALF], [u, BED, HALF], [s, 0, 0]); });
    for (const s of [-1, 1]) {
      const z = s * HALF;
      // Spandrels between the extrados and the cornice, then the ring of voussoirs standing proud.
      ARCHES.forEach((arch) => {
        const c = curve(arch); c.slice(1).forEach((q, i) => { const p = c[i]; k.quad('masonry', [p[0], p[1], z], [q[0], q[1], z], [q[0], low(q[0]), z], [p[0], low(p[0]), z], [0, 0, s]); });
        const o = curve(arch, near ? 1.05 : 1.2), f = z + s * (near ? .16 : .5); c.slice(1).forEach((q, i) => { const p = c[i], P = o[i], Q = o[i + 1]; k.quad('ring', [p[0], p[1], f], [q[0], q[1], f], [Q[0], Q[1], f], [P[0], P[1], f], [0, 0, s]); k.quad('ring', [P[0], P[1], z], [Q[0], Q[1], z], [Q[0], Q[1], f], [P[0], P[1], f], [(P[0] + Q[0] - arch[0] - arch[1]) / 2, 3, 0]); k.quad('ring', [p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], f], [p[0], p[1], f], [0, -1, 0]); });
        if (near) k.block('ring', [(arch[0] + arch[1]) / 2, CROWN + .55, z + s * .2], [1, 1.35, .5], { skip: s > 0 ? 'n' : 's' });
      });
      for (const [a, b] of [[ENDS[0], ARCHES[0][0]], [ARCHES[0][1], ARCHES[1][0]], [ARCHES[1][1], ARCHES[2][0]], [ARCHES[2][1], ENDS[1]]]) k.quad('masonry', [a, BED, z], [b, BED, z], [b, low(b), z], [a, low(a), z], [0, 0, s]);
      // The strip of wall that stands above the streets over the hump: the only part of the face the flat map shows.
      us(N).slice(1).forEach((u, i) => { const p = us(N)[i]; if (deckY(p) - .55 > low(p) || deckY(u) - .55 > low(u)) k.quad('stone', [p, low(p), z], [u, low(u), z], [u, Math.max(low(u), deckY(u) - .55), z], [p, Math.max(low(p), deckY(p) - .55), z], [0, 0, s]); });
      // Rounded cutwaters with moulded caps and a wreath on the pier above.
      for (const p of PIERS) k.within({ x: p, z, r: s > 0 ? 0 : Math.PI }, () => {
        const n = near ? 10 : 6, half = (r, y) => Array.from({ length: n + 1 }, (_, i) => [Math.cos(i / n * Math.PI) * r, y, Math.sin(i / n * Math.PI) * r * 1.15]), shell = (mat, r0, y0, r1, y1) => { const a = half(r0, y0), b = half(r1, y1); for (let i = 0; i < n; i++) k.quad(mat, a[i], a[i + 1], b[i + 1], b[i], [Math.cos((i + .5) / n * Math.PI), r1 < r0 ? .6 : r1 > r0 ? -.6 : 0, Math.sin((i + .5) / n * Math.PI)]); };
        shell('masonry', 2.25, BED, 2.25, -6.2); if (near) { shell('ring', 2.25, -6.2, 2.6, -6); shell('ring', 2.6, -6, 2.6, -5.5); shell('ring', 2.6, -5.5, 2.2, -5.2); } shell('masonry', near ? 2.2 : 2.25, near ? -5.2 : -6.2, 1.3, -4.5); k.poly('masonry', half(1.3, -4.5), [0, 1, 0]);
        if (near) { const R = 1.35, m = 22; for (let i = 0; i < m; i++) { const t = i / m * Math.PI * 2; boss('ring', Math.cos(t) * R, -2.35 + Math.sin(t) * R * 1.12, .02, .27, .25, .24, .5, 6); } boss('ring', 0, -.72, .02, .75, .32, .32, .6, 9); boss('ring', 0, -2.35, .02, .92, 1.06, .2, .2, 12); boss('ring', 0, -2.35, .2, .4, .5, .16, .5, 8); } else for (let i = 0; i < 10; i++) { const q = (j, R) => { const t = j / 5 * Math.PI; return [Math.cos(t) * R, -2.35 + Math.sin(t) * R * 1.1, .52]; }; k.quad('ring', q(i, .85), q(i + 1, .85), q(i + 1, 1.5), q(i, 1.5), [0, 0, 1]); }
      });
      // Cornice on brackets and the stone balustrade.
      const c0 = z + s * .55; face('trim', c0, s, -.45, -.02); us(N).slice(1).forEach((u, i) => { const p = us(N)[i]; for (const [dy, up] of [[-.02, 1], [-.45, -1]]) k.quad('trim', [p, deckY(p) + dy, z], [u, deckY(u) + dy, z], [u, deckY(u) + dy, c0], [p, deckY(p) + dy, c0], [0, up, 0]); });
      if (near) for (let i = 0; i < 76; i++) { const u = ENDS[0] + .7 + i * 1.387; k.block('ring', [u, deckY(u) - .66, z + s * .22], [.5, .42, .44], { skip: s > 0 ? 'nt' : 'st' }); }
      const zi = z - s * .42, B = Math.min(z, zi), C = Math.max(z, zi), n = near ? 24 : 8, at = us(n);
      at.slice(1).forEach((u, i) => { const p = at[i], L = u - p, y = (deckY(p) + deckY(u)) / 2; k.block('stone', [(p + u) / 2, y + .16, (B + C) / 2], [L, .32, .5], { skip: 'bew' }); k.block('stone', [(p + u) / 2, y + 1.02, (B + C) / 2], [L, .2, .5], { skip: 'ew' }); k.block('stone', [p + .3, y + .62, (B + C) / 2], [.7, .62, .46], { skip: 'tb' }); if (near) for (let j = 0; j < 8; j++) k.lathe('stone', p + .95 + j * .46, (B + C) / 2, [[.1, y + .32], [.15, y + .5], [.07, y + .74], [.12, y + .92]], 5); else for (const [zz, f] of [[(B + C) / 2 + s * .02, s], [(B + C) / 2 - s * .02, -s]]) { k.quad('panel', [p + .6, y + .32, zz], [u, y + .32, zz], [u, y + .92, zz], [p + .6, y + .92, zz], [0, 0, f]); for (let j = 1; j < 6; j++) { const m = p + .65 + j * (L - .7) / 6; k.quad('stone', [m - .35, y + .32, zz + f * .23], [m + .35, y + .32, zz + f * .23], [m + .35, y + .92, zz + f * .23], [m - .35, y + .92, zz + f * .23], [0, 0, f]); } } });
      // Walks with their kerbs, open to the quay on both ends.
      const e = s < 0 ? ROAD[0] : ROAD[1], w0 = Math.min(e, z), w1 = Math.max(e, z); strip('walk', w0, w1, 0); us(N).slice(1).forEach((u, i) => { const p = us(N)[i]; k.quad('trim', [p, deckY(p) - .14, e], [u, deckY(u) - .14, e], [u, deckY(u), e], [p, deckY(p), e], [0, 0, -s]); });
      // Splayed corners where the parapets open towards the quays.
      for (const [u, d] of [[ENDS[0], -1], [ENDS[1], 1]]) { const y = deckY(u), a = [u, y, z], b = [u + d * 5, y, z + s * 5]; k.poly('walk', [a, b, [u + d * 5, y, e], [u, y, e]], [0, 1, 0]); const nx = -d * .707, nz = s * .707, off = (p, o, h) => [p[0] + nx * o, p[1] + h, p[2] + nz * o]; for (const [o, h] of [[0, [nx, 0, nz]], [-.45, [-nx, 0, -nz]]]) k.quad('stone', off(a, o, o ? 0 : -y - .05), off(b, o, o ? 0 : -y - .05), off(b, o, 1.12), off(a, o, 1.12), h); k.quad('masonry', off(a, 0, BED - y), off(b, 0, BED - y), off(b, 0, -y - .05), off(a, 0, -y - .05), [nx, 0, nz]); k.quad('stone', off(a, 0, 1.12), off(b, 0, 1.12), off(b, -.45, 1.12), off(a, -.45, 1.12), [0, 1, 0]); k.quad('stone', off(b, 0, 0), off(b, -.45, 0), off(b, -.45, 1.12), off(b, 0, 1.12), [d, 0, s]); }
      // Candelabra of the Paris bridges: a post with three lanterns.
      for (const u of [-58, -32.6, 2.6, 27]) { const y = deckY(u), zz = z - s * 1.1; k.lathe('iron', u, zz, near ? [[.42, y], [.42, y + .5], [.24, y + .8], [.15, y + 1.2], [.1, y + 3.4], [.18, y + 3.6], [.05, y + 4.4]] : [[.35, y], [.14, y + 1], [.12, y + 4.4]], near ? 8 : 4); if (near) for (const o of [-.62, .62]) k.block('iron', [u + o / 2, y + 3.55, zz], [.7, .09, .09], {}); for (const [o, h] of near ? [[-.62, 3.6], [.62, 3.6], [0, 4.4]] : [[0, 4.1]]) { k.lathe('lamp', u + o, zz, [[.13, y + h], [.25, y + h + .5]], near ? 6 : 4); k.lathe('iron', u + o, zz, [[.29, y + h + .5], [.12, y + h + .72], [0, y + h + .85]], near ? 6 : 4); } }
    }
    // Carriageway with its raised bus divider and lane marks.
    strip('asphalt', ROAD[0], ROAD[1], -.14); for (const z of [-4.4, .1]) { us(N).slice(1).forEach((u, i) => { const p = us(N)[i]; for (const [z0, z1, dy, h] of [[z - .3, z + .3, 0, [0, 1, 0]]]) k.quad('walk', [p, deckY(p) + dy, z0], [u, deckY(u) + dy, z0], [u, deckY(u) + dy, z1], [p, deckY(p) + dy, z1], h); for (const e of [-1, 1]) k.quad('walk', [p, deckY(p) - .14, z + e * .3], [u, deckY(u) - .14, z + e * .3], [u, deckY(u), z + e * .3], [p, deckY(p), z + e * .3], [0, 0, e]); }); }
    if (near) for (let i = 0; i < 17; i++) { const u = -66 + i * 6; k.quad('paint', [u, deckY(u) - .035, 4], [u + 3, deckY(u + 3) - .035, 4], [u + 3, deckY(u + 3) - .035, 4.15], [u, deckY(u) - .035, 4.15], [0, 1, 0]); }
    // Solid backs of both abutments.
    for (const [u, d] of [[ENDS[0], -1], [ENDS[1], 1]]) k.quad('masonry', [u, BED, -HALF], [u, BED, HALF], [u, deckY(u) - .14, HALF], [u, deckY(u) - .14, -HALF], [d, 0, 0]);
  });
  return k.finish();
}
