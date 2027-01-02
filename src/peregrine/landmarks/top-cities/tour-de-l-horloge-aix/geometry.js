import { masonry, rect, bays, outward } from './tour-de-l-horloge-aix-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local metres, +X east and +Z south, unturned: the town hall is a skewed block. y = 0 is the place de l'Hôtel-de-Ville.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shell: 'stone', dial: 'door' } }), { near } = k;
  const NE = [15.4, -28.4], SE = [16.2, 8.6], SW = [-30.6, 17.6], W = [-34.9, -13.6], NW = [-30.8, -18.2], CORN = 15.85, TOP = 17.5;
  const lev = [[2, 5], [7.6, 10.8], [13, 15.2]], grid = (n, L, m = 1.6, w = 1.35) => lev.flatMap(([y0, y1]) => bays(n, m, L - m, { w, y0, y1, depth: .35, mull: 1, bar: .05 })), len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]);
  // Front on the square: rusticated corner piers, two bays either side of the door bay.
  { const L = len(NE, SE), m = L / 2, us = [7.2, 12.6, L - 12.6, L - 7.2]; k.wall('stone', NE, SE, 0, TOP, [...us.flatMap((u) => lev.map(([y0, y1]) => ({ u, w: 1.75, y0, y1, depth: .4, mull: 1, bar: .06 }))), { u: m, w: 2.3, y0: .05, y1: 4.7, arch: true, depth: .6, glass: 'door' }, { u: m, w: 1.9, y0: 6.6, y1: 11, depth: .4, mull: 1, bar: .06 }]);
    k.face(NE, SE, () => { for (const u0 of [0, L - 3.4]) { if (near) for (let y = .98; y < CORN - .6; y += .8) k.slab('stone', u0, u0 + 3.4, y, y + .58, .42); else k.slab('stone', u0, u0 + 3.4, 0, CORN - .5, .42); }
      k.slab('trim', 3.4, L - 3.4, 5.9, 6.4, .3); k.slab('trim', 3.4, L - 3.4, 11.4, 12.4, .3);
      for (const u of us) { const n = near ? 8 : 5, half = Array.from({ length: n + 1 }, (_, i) => [u + 1.32 * Math.cos(i / n * Math.PI), 15.3 + 1.32 * Math.sin(i / n * Math.PI), -1]); k.archivolt('trim', [0, 0], [L, 0], u, 15.3, 1.3, .45, 1.05, { steps: n }); k.poly('shell', half, [0, 0, -1]); k.quad('shell', [u - 1.3, 15.3, 0], [u + 1.3, 15.3, 0], [u + 1.3, 15.3, -1], [u - 1.3, 15.3, -1], [0, -1, 0]); if (near) { k.hood('trim', u, 2.6, 11.05, 'flat', .3, .3); for (const s of [-1, 1]) for (const [y0, y1] of lev) k.slab('trim', u + s * 1.08 - .15, u + s * 1.08 + .15, y0 - .1, y1 + .1, .12); for (const [y0] of lev) k.slab('trim', u - 1.3, u + 1.3, y0 - .3, y0 - .1, .2); } }
      if (near) for (const u of [4.6, 9.9, 15.2, L - 15.2, L - 9.9, L - 4.6]) for (const [y0, y1] of [[.8, 5.9], [6.4, 11.4]]) k.slab('trim', u - .42, u + .42, y0, y1, .16);
      // Door bay: paired columns, iron balcony, lunette with a bust, small pediment.
      for (const s of [-1, 1]) for (const d of [1.75, 2.75]) { k.lathe('trim', m + s * d, -.75, [[.34, .7], [.29, 5.1]], near ? 8 : 5); k.block('trim', [m + s * d, .35, -.75], [.9, .7, .9]); } k.slab('trim', m - 3.5, m + 3.5, 5.1, 6.3, 1.35); k.balustrade('iron', m - 3.4, m + 3.4, 6.3, 1, { z: -1.25, t: .1, w: .05, pitch: .28 });
      k.archivolt('trim', [0, 0], [L, 0], m, 11.9, 1.7, .5, .45); k.figure('trim', m, 11.9, -.2, 1.5); k.boss('trim', m, 14.9, 0, .55, .8, .35, .4, 7); k.pediment('trim', 'stone', m - 2.6, m + 2.6, CORN + .1, 1.2, { t: .35, by: .75, over: .3 }); });
  }
  for (const [a, c, n] of [[SE, SW, 11], [SW, W, 7], [W, NW, 1], [NW, NE, 11]]) k.wall('stone', a, c, 0, TOP, grid(n, len(a, c)));
  const plan = [NE, SE, SW, W, NW]; k.band('trim', plan, CORN - .35, CORN + .25, .7, { under: true }); k.band('trim', plan, 11.6, 12.1, .2); k.band('trim', plan, 5.9, 6.1, .2); k.band('trim', plan, TOP - .22, TOP + .02, .14); if (near) k.band('trim', plan, .02, .9, .22);
  // Tile roofs falling to the courtyard, whose walls are real.
  const yard = [[8.2, -15.8], [10, -.8], [-4.6, 3], [-7.6, -12]], out = [NE, SE, SW, W, NW], rid = [[12.6, -23.4], [13.5, 4.6], [-26.2, 11.6], [-28.2, -13.4]], P = ([x, z], y) => [x, y, z];
  k.walls('stone', [...outward(plan)].reverse(), TOP - .5, TOP, null, { keep: true });
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, o0 = out[i === 3 ? 4 : i], o1 = out[j]; k.quad('tile', P(o0, TOP - .5), P(o1, TOP - .5), P(rid[j], 18.6), P(rid[i], 18.6), [0, 1, 0]); k.quad('tile', P(rid[i], 18.6), P(rid[j], 18.6), P(yard[j], 15.9), P(yard[i], 15.9), [0, 1, 0]); const L = len(yard[j], yard[i]); k.wall('stone', yard[j], yard[i], 0, 15.9, grid(4, L, 1)); } k.poly('tile', [P(W, TOP - .5), P(NW, TOP - .5), P(rid[3], 18.6)], [0, 1, 0]); k.flat('pave', yard, .24);
  // Clock tower of 1510 astride the street, with the iron cage of its bell.
  k.within({ x: SPEC.tower[0], z: SPEC.tower[1], r: SPEC.towerDeg * Math.PI / 180 }, () => {
    const A = 3.6, B = 2.9, arch = { u: A, w: 3.6, y0: 0, y1: 5.3, arch: true, glass: null, keepDepth: true }, BAL = 18.6, UP = 27.4;
    k.wall('stone', [A, B], [-A, B], 0, BAL, [{ ...arch, depth: 2 * B }, { u: A, w: 1.2, y0: 12.4, y1: 14, depth: .5, glass: 'door' }]); k.wall('stone', [-A, -B], [A, -B], 0, BAL, [{ ...arch, depth: 0 }, { u: A, w: 1, y0: 12, y1: 14, depth: .4 }]); k.wall('stone', [A, -B], [A, B], 0, BAL, [{ u: B, w: .9, y0: 9, y1: 10.6, depth: .4 }]); k.wall('stone', [-A, B], [-A, -B], 0, BAL);
    const lo = rect(2 * A, 2 * B), hi = rect(2 * A + 1.7, 2 * B + 1.7), up = rect(6.4, 5.2); k.loft('trim', lo, BAL - 1, hi, BAL); k.walls('trim', hi, BAL, BAL + .35); k.flat('trim', hi, BAL + .35);
    const rail = (ring, y, h) => k.sides(ring, (L) => k.balustrade('iron', 0, L, y, h, { z: .12, t: .08, w: .045, pitch: .32 })); rail(hi, BAL + .35, 1.05);
    k.walls('stone', up, BAL + .35, UP, (i, L) => [{ u: L / 2, w: .9, y0: BAL + .4, y1: 20.6, depth: .35, glass: 'door' }]); k.band('trim', up, UP - .3, UP, .25, { lid: true }); rail(offsetRing(up, .15), UP, .95);
    // Dials on the square side: the clock above, the astronomical dial and the season figure below.
    k.face([3.2, 2.6], [-3.2, 2.6], (L) => { const u = L / 2; k.slab('trim', u - 1.35, u + 1.35, 21.3, 24.8, .18); k.disc('dial', u, 23.4, -.3, 1.12); k.disc('cream', u, 23.4, -.42, .96); if (near) { k.block('iron', [u, 23.8, -.46], [.09, .8, .05], { skip: 's' }); k.block('iron', [u + .28, 23.4, -.46], [.55, .09, .05], { skip: 's' }); } for (const s of [-1, 1]) { k.figure('trim', u + s * 1.75, 21.8, -.25, 2.3); k.disc('door', u + s * 1.1, 26, -.12, .38, near ? 8 : 5); } });
    k.face([A, B], [-A, B], (L) => { const u = L / 2; k.disc('trim', u, 15.3, -.14, 1.3); k.disc('dial', u, 15.3, -.26, 1.05); k.disc('cream', u, 15.3, -.38, .9); if (near) k.disc('dial', u, 15.3, -.5, .3, 10); k.slab('trim', u - .95, u + .95, 12, 12.35, .4); k.slab('trim', u - 1.2, u + 1.2, 8.6, 11.4, .2); k.figure('trim', u, 9, -.35, 2); k.archivolt('trim', [0, 0], [L, 0], u, 3.5, 1.8, .45, .2); });
    // Wrought-iron campanile: legs meeting in a crown round the bell.
    const n = near ? 8 : 4; k.lathe('iron', 0, 0, [[.75, 27.7], [.6, 28.6], [.3, 28.9], [0, 29]], near ? 8 : 5); for (let i = 0; i < n; i++) { const t = (i + .5) / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), g = near ? .1 : .15, leg = (r0, y0, r1, y1) => { for (const [dx, dz] of [[s * g, -c * g], [-s * g, c * g]]) k.quad('iron', [r0 * c - dx, y0, r0 * s - dz], [r0 * c + dx, y0, r0 * s + dz], [r1 * c + dx, y1, r1 * s + dz], [r1 * c - dx, y1, r1 * s - dz], [dz, 0, -dx].map((v) => v + 0).map((v, q) => (q === 0 ? (dx > 0 === s > 0 ? c : -c) : q === 2 ? (dx > 0 === s > 0 ? s : -s) : 0))); }; leg(1.4, 27.4, 1.08, 29.8); leg(1.08, 29.8, .15, 31.4); }
    for (const [r, y] of [[1.24, 28.6], [1.08, 29.8]]) k.lathe('iron', 0, 0, [[r, y - .12], [r + .12, y], [r, y + .12]], near ? 12 : 6); k.lathe('iron', 0, 0, [[.12, 31.2], [.05, 32.4], [0, 33]], 5);
  });
  return k.finish();
}
const offsetRing = (r, by) => { const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]); return rect(Math.max(...xs) * 2 + 2 * by, Math.max(...zs) * 2 + 2 * by); };
