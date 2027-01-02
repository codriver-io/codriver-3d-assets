import { masonry, rect, circle, bays } from './basilique-saint-denis-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out on the crossing: X runs east along the vessel, -Z is the north side. y = 0 is the western parvis.
export const FRAME = { x: 16, z: 14.1, r: 18.1 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const EAVE = 28.4, RIDGE = 38.2, AISLE = 12.4, HALF = 6.7;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { gold: 'stone', trim: 'stone', dark: 'glass', lead: 'slate' } }), { near } = k;
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: Math.min(w * .9, (y1 - y0) * .5), pointed: true, depth: .7, glass: 'glass', mull: near ? o.mull ?? 2 : 0, bar: .1, steps: near ? 6 : 4, ...o });
  /** Rose on a -Z face centred on (x, y): dished rim, glass and wheel tracery. */
  const rose = (x, y, r, n, rim = 'trim') => { const seg = near ? 24 : 12, P = (R, i, d, m = seg) => { const t = (i / m) * Math.PI * 2; return [x + R * Math.cos(t), y + R * Math.sin(t), -d]; }; k.poly('glass', Array.from({ length: seg }, (_, i) => P(r, i, .12)), [0, 0, -1]); for (let i = 0; i < seg; i++) { k.quad(rim, P(r, i, .4), P(r, i + 1, .4), P(r * 1.13, i + 1, .4), P(r * 1.13, i, .4), [0, 0, -1]); if (near) { const m = [Math.cos((i + .5) / seg * 2 * Math.PI), Math.sin((i + .5) / seg * 2 * Math.PI), 0]; k.quad('trim', P(r, i, .12), P(r, i + 1, .12), P(r, i + 1, .4), P(r, i, .4), m.map((v) => -v)); k.quad('trim', P(r * 1.13, i, 0), P(r * 1.13, i + 1, 0), P(r * 1.13, i + 1, .4), P(r * 1.13, i, .4), m); k.quad('trim', P(r * .3, i, .27), P(r * .3, i + 1, .27), P(r * .37, i + 1, .27), P(r * .37, i, .27), [0, 0, -1]); if (r > 4) k.quad('trim', P(r * .74, i, .27), P(r * .74, i + 1, .27), P(r * .79, i + 1, .27), P(r * .79, i, .27), [0, 0, -1]); } } for (let i = 0; i < n; i++) { const t = (i + .5) / n * Math.PI * 2, w = near ? .1 : .16, c = [Math.cos(t), Math.sin(t)], q = (R, s) => [x + c[0] * R - c[1] * s, y + c[1] * R + c[0] * s, -.25]; k.quad('trim', q(r * .3, -w), q(r * .3, w), q(r, w), q(r, -w), [0, 0, -1]); } };
  const pinnacle = (x, z, w, y0, y1) => { k.block('stone', [x, y0 + (y1 - y0) * .18, z], [w, (y1 - y0) * .36, w], { skip: 'bt' }); k.spire('trim', rect(w * 1.25, w * 1.25, x, z), y0 + (y1 - y0) * .36, y1); };
  const crest = (a, b, y) => { if (!near) return; for (const s of [1, -1]) { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), n = [d[1] / l * s, 0, -d[0] / l * s]; k.quad('copper', [a[0], y - .1, a[1]], [b[0], y - .1, b[1]], [b[0], y + .7, b[1]], [a[0], y + .7, a[1]], n); } };

  k.within(FRAME, () => {
    // West block: crenellated front between four buttresses, twin to the lost north tower.
    const W0 = -69, W1 = -54.5, V0 = -15.6, V1 = 13.7, T = 24.6;
    const f = (v) => V1 - v; // wall distance on the front, which is walked south to north
    const SIDE = [-10.1, 8.1], MID = -1.05, round = { arch: true, pointed: false, mull: 0 };
    const portals = [...SIDE.map((v) => [v, 3.6, 5.6, 2, 3.5]), [MID, 4.9, 7.2, 3, 4.2]];
    const upper = SIDE.flatMap((v) => [lancet(f(v), 1.3, 7, 9.7, round), ...[-1, 1].map((s) => lancet(f(v + s * 1.32), 1.15, 12.4, 17.9, round)), ...(near ? [-1, 1].map((s) => lancet(f(v + s * 1.75), 1.3, 7, 9.4, { ...round, depth: .3, glass: 'trim' })) : []), ...(near ? [0, 1, 2, 3].map((i) => lancet(f(v + (i - 1.5) * 1.18), .85, 19.3, 21.5, { ...round, depth: .4, glass: 'trim' })) : [])]);
    k.wall('stone', [W0, V1], [W0, V0], -2.2, T, [...portals.map(([v, w, y1]) => ({ u: f(v), w, y0: 0, y1, arch: true, depth: 1.5, glass: 'trim' })), ...upper, lancet(f(MID), 2.5, 8.7, 14.2, { ...round, mull: 1 }), ...(near ? [-1, 1].map((s) => lancet(f(MID + s * 2.45), 1.35, 8.9, 13.4, { ...round, depth: .3, glass: 'trim' })) : [])], { side: 'trim' });
    for (const [v, , , w, h] of portals) k.block('door', [W0 + 1.35, h / 2, v], [.3, h, w], { skip: 'eb' });
    k.within({ x: W0, z: MID, r: -Math.PI / 2 }, () => rose(0, 18.6, 2.55, 12, 'gold'));
    if (near) { for (const [v, w, y1] of portals) for (let i = 0; i < 2; i++) k.archivolt('trim', [W0 + .02, V1], [W0 + .02, V0], f(v), y1 - w / 2, w / 2 + .1 + i * .5, .35, .5 - i * .22, { steps: 8 }); for (const v of SIDE) { k.block('trim', [W0 - .1, 11.5, v], [.3, .7, 5.6], { skip: 'e' }); k.block('trim', [W0 - .1, 22, v], [.3, .3, 5.6], { skip: 'e' }); } k.block('trim', [W0 - .1, 8, MID], [.3, .4, 7.3], { skip: 'e' }); k.block('trim', [W0 - .1, 15.4, MID], [.3, .3, 7.3], { skip: 'e' }); }
    // Buttresses: broad to mid height, thinner above, each ending in a round turret in the battlements.
    for (const v of [-14, -5.75, 3.7, 12.1]) { k.block('stone', [W0 - .85, 6.7, v], [1.7, 17.8, 2.6], { skip: 'eb' }); k.quad('trim', [W0 - 1.7, 15.6, v - 1.3], [W0 - 1.7, 15.6, v + 1.3], [W0 - 1.1, 16.1, v + 1.3], [W0 - 1.1, 16.1, v - 1.3], [-1, 1, 0]); if (near) k.quad('trim', [W0 - 1.1, 16.1, v - 1.3], [W0 - 1.1, 16.1, v + 1.3], [W0, 16.1, v + 1.3], [W0, 16.1, v - 1.3], [0, 1, 0]); k.block('stone', [W0 - .55, 19.6, v], [1.1, 8, 2], { skip: 'eb' }); k.lathe('stone', W0, v, [[1.35, 23], [1.35, 26.7], [0, 26.7]], near ? 12 : 6, { crisp: true }); if (near) k.lathe('trim', W0, v, [[1.5, 23.2], [1.5, 23.6], [1.35, 23.6]], 12, { crisp: true }); }
    for (const [z, d] of [[V0, -1], [V1, 1]]) { k.block('stone', [W0 + 1.6, 10.9, z + d * .5], [2.4, 26.2, 1], { skip: d < 0 ? 'sb' : 'nb' }); k.block('stone', [W1 - 2, 10.9, z + d * .5], [2.4, 26.2, 1], { skip: d < 0 ? 'sb' : 'nb' }); }
    k.wall('stone', [W0, V0], [W1, V0], -2.2, T, [lancet(7.2, 1.8, 10, 17, { mull: 0 })]); k.wall('stone', [W1, V1], [W0, V1], -2.2, T, [lancet(7.2, 1.8, 10, 17, { mull: 0 })]); k.wall('stone', [W1, V0], [W1, -HALF], AISLE, T); k.wall('stone', [W1, HALF], [W1, V1], AISLE, T);
    k.flat('lead', box(W0, W1, V0, V1), T);
    // Battlements, dark and light like the restored front.
    const merlon = (a, b, y) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / (near ? 1.5 : 3.2)), r = Math.atan2(b[1] - a[1], b[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [L / 2, y + .5, .3], [L, 1, .6]); for (let i = 0; i < n; i++) k.block(i % 2 ? 'stone' : 'trim', [(i + .5) * L / n, y + 1.55, .3], [L / n * .58, 1.1, .6]); }); };
    merlon([W0, V1], [W0, V0], T); merlon([W0, V0], [W1, V0], T);
    k.within({ x: -64.2, z: -10.9 }, () => { const s = rect(9.4, 9.4); k.walls('stone', s, T, 26.8); k.flat('lead', s, 26.8); });
    // South tower: two arcaded storeys under a slate pyramid.
    k.within({ x: -64.15, z: 8.2 }, () => {
      const s = rect(10.3, 10.3), s2 = rect(9.9, 9.9);
      k.walls('stone', s, T, 35.6, (i, L) => bays(2, 1.5, L - 1.5, { w: 2.1, y0: 27.4, y1: 34, arch: true, depth: 1.1, glass: 'dark', steps: near ? 8 : 4 })); k.band('trim', s, 35.3, 35.9, .3);
      k.walls('stone', s2, 35.6, 46, (i, L) => bays(3, 1.2, L - 1.2, { w: 1.75, y0: 37, y1: 44.6, arch: true, depth: 1.1, glass: 'dark', steps: near ? 8 : 4 })); k.band('trim', s2, 45.6, 46.9, .35, { lid: true });
      for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { k.lathe('stone', x * 5, z * 5, [[1.05, T], [1.05, 47.9], [0, 47.9]], near ? 10 : 5, { crisp: true }); }
      if (near) for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { for (const [n, y0, y1, w] of [[3, 27.2, 32.6, 3.65], [4, 36.8, 43.4, 2.5]]) for (let j = 0; j < n; j++) k.lathe('trim', (j - (n - 1) / 2) * w, -(n === 3 ? 5.2 : 5), [[.26, y0], [.26, y1]], 6); });
      k.lathe('stone', 5.3, -4.6, [[1.3, T], [1.3, 43.6], [0, 43.6]], near ? 10 : 5, { crisp: true });
      // Truncated slate roof carrying the clock bells in an open iron cage.
      const a = rect(8.4, 8.4), c = rect(2.5, 2.5); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; k.quad('slate', [a[i][0], 46.8, a[i][1]], [a[j][0], 46.8, a[j][1]], [c[j][0], 54, c[j][1]], [c[i][0], 54, c[i][1]], [a[i][0] + a[j][0], 6, a[i][1] + a[j][1]]); } k.flat('slate', c, 54);
      for (const x of near ? [-1, 1] : [0]) { k.bar('dark', [x * 1.1, 54, -.9], [x * .8, 57.4, 0], .22, .22); k.bar('dark', [x * 1.1, 54, .9], [x * .8, 57.4, 0], .22, .22); k.bar('dark', [x * .8, 57.2, 0], [x * .8, x < 0 ? 59.4 : 60.2, 0], .16, .16); } if (near) k.bar('dark', [-.9, 57, 0], [.9, 57, 0], .2, .3); k.lathe('dark', 0, 0, [[.75, 54.6], [.35, 56], [0, 56.2]], near ? 8 : 5);
    });
    // Nave, transept and choir: tall vessel walls glazed bay by bay.
    const NB = 8, N0 = W1, N1 = -7.3, bay = (N1 - N0) / NB, win = (n, L, w) => bays(n, 0, L, 0).map((o) => lancet(o.u, w, 16.4, 26.8, { mull: 3 }));
    for (const s of [-1, 1]) {
      const run = (x0, x1, z, y0, y1, open) => (s < 0 ? k.wall('stone', [x0, z], [x1, z], y0, y1, open) : k.wall('stone', [x1, z], [x0, z], y0, y1, open));
      run(N0, N1, s * HALF, AISLE, EAVE, win(NB, N1 - N0, 4.5)); run(8.2, 26.5, s * HALF, AISLE, EAVE, win(3, 18.3, 4.5));
      const v = s < 0 ? -20.6 : 14; k.flat('lead', s < 0 ? box(N0, N1, v, -HALF) : box(N0, N1, HALF, v), AISLE);
      const low = s < 0 ? bays(NB, 0, N1 - N0, 0).map((o) => lancet(o.u, 4.1, 3.4, 11, { mull: 3 })) : bays(NB, 0, N1 - N0, 0).map((o) => lancet(o.u, 3.5, 4.2, 10.8, { mull: 2 }));
      run(N0, N1, v, -2.2, AISLE, low); if (near) { k.quad('trim', [N0, AISLE, v], [N1, AISLE, v], [N1, AISLE + 1, v], [N0, AISLE + 1, v], [0, 0, s]); k.quad('trim', [N0, AISLE, v - s * .01], [N1, AISLE, v - s * .01], [N1, AISLE + 1, v - s * .01], [N0, AISLE + 1, v - s * .01], [0, 0, -s]); }
      if (s < 0) { k.wall('stone', [N0, V0], [N0, v], -2.2, AISLE); if (near) for (let i = 0; i < NB - 2; i++) { const x = N0 + (i + .5) * bay; k.poly('trim', [[x - 2.6, 9.6, v - .14], [x + 2.6, 9.6, v - .14], [x, 14.4, v - .14]], [0, 0, -1]); k.poly('stone', [[x - 1.9, 9.9, v - .28], [x + 1.9, 9.9, v - .28], [x, 13.4, v - .28]], [0, 0, -1]); k.poly('trim', [[x - 2.6, 9.6, v - .14], [x + 2.6, 9.6, v - .14], [x, 14.4, v - .14]], [0, 0, 1]); } }
      const c = 13.7; k.flat('lead', s < 0 ? box(8.2, 26.5, -c, -HALF) : box(8.2, 26.5, HALF, c), AISLE); run(8.2, 26.5, s * c, -2.2, AISLE, bays(3, 0, 18.3, 0).map((o) => lancet(o.u, 3.4, 4.2, 10.8)));
      // Buttress piers, flyers and pinnacles.
      const pier = (x, z0, z1, top) => { const zc = s * (z0 + z1) / 2; k.block('stone', [x, (top - 2.2) / 2, zc], [1.3, top + 2.2, z1 - z0], { skip: 'b' }); if (near) pinnacle(x, zc, 1.05, top, top + 3.4); for (const [ya, yb] of near ? [[20.6, 25.8], [15.8, 19.8]] : [[20.6, 25.8]]) k.bar('stone', [x, ya, s * (z0 + .3)], [x, yb, s * (HALF - .1)], .7, 1.1); };
      for (let i = 1; i < NB - 1; i++) { pier(N0 + i * bay, 12.4, s < 0 ? 14.6 : 16, 22.4); if (s < 0) { k.block('stone', [N0 + i * bay, 5.6, v - .55], [1.2, 15.6, 1.4], { skip: 'b' }); if (near) pinnacle(N0 + i * bay, v - .5, 1, 13.4, 17); } }
      pier(8.2 + 18.3 * .97, 12, 14.2, 20);
      // Blocks beside the transept arms, begun as towers and never raised.
      for (const [x0, x1, top] of [[-20.6, -7.6, 24], [8.4, s < 0 ? 21.4 : 23.4, 24.2]]) { const z1 = s < 0 ? 21.2 : x0 < 0 ? 21.3 : 23.8, b = s < 0 ? box(x0, x1, -z1, -8.4) : box(x0, x1, 8.4, z1); k.walls('stone', b, -2.2, top, (i, L) => (L > 8 ? [...bays(near ? 2 : 1, 1, L - 1, 0).map((o) => lancet(o.u, near ? 2.6 : 5, 14.6, 21.4, { mull: 1, glass: 'dark' })), lancet(L / 2, 4, 4, 11, { mull: 3 })] : [])); k.flat('lead', b, top); if (near) k.band('trim', b, top - .5, top + .9, .25); if (near) for (const [px, pz] of b) k.block('stone', [px, top / 2 - 1, pz], [1.7, top + 2.4, 1.7], { skip: 'b', cap: 'trim' }); k.spire('slate', box(x0 + 1.5, x1 - 1.5, b[0][1] < 0 ? -z1 + 1.5 : 9.9, b[0][1] < 0 ? -9.9 : z1 - 1.5), top + .02, top + 2.4); }
      // Transept arm, its rose and gable between spired turrets.
      const e = s < 0 ? 20.6 : 21.9, a = [s < 0 ? -7.3 : 7.8, s * e], b = [s < 0 ? 7.8 : -7.3, s * e], L = 15.1;
      k.wall('stone', a, b, -2.2, EAVE, [{ u: L / 2, w: 3.6, y0: 0, y1: 6.4, arch: 2.2, pointed: true, depth: 1.6, glass: 'door' }, ...bays(near ? 9 : 3, 1.8, L - 1.8, { w: near ? .85 : 2.6, y0: 12.3, y1: 15.2, depth: .4, glass: 'glass' })], { side: 'trim' });
      k.within({ x: .25, z: s * e, r: s < 0 ? 0 : Math.PI }, () => {
        rose(0, 21.8, 5.3, 16);
        const G = [[-6, EAVE], [6, EAVE], [0, 40]]; for (const h of [-1, 1]) k.poly('stone', G.map(([x, y]) => [x, y, h < 0 ? 0 : 1]), [0, 0, h]);
        for (const x of [-1, 1]) k.quad('trim', [x * 6, EAVE, -.2], [x * 6, EAVE, 1.1], [0, 40.2, 1.1], [0, 40.2, -.2], [x, .5, 0]);
        if (near) { rose(0, 32.2, 1.9, 8); if (s < 0) k.archivolt('trim', [-5, 0], [5, 0], 5, 4.3, 2.1, .9, .5, { rise: 2.8 }); k.block('trim', [0, EAVE - .1, -.25], [12.4, .5, .5]); k.block('trim', [0, 11.6, -.2], [13, .4, .4]); }
        for (const x of [-7.1, 7.1]) { k.block('stone', [x, 13.6, -.2], [2.5, 31.6, 3], { skip: 'b' }); k.lathe('stone', x, 0, [[1.1, 29.4], [1.1, 34]], near ? 8 : 5, { crisp: true, facet: true }); k.lathe('trim', x, 0, [[1.45, 34], [0, 41.6]], near ? 8 : 5, { crisp: true, facet: true }); if (near) for (const y of [8, 16, 23]) k.block('trim', [x, y, -.25], [2.8, .35, 3.2], { skip: 'b' }); }
      });
      const side = (x, d) => { const p = [x, s * HALF], q = [x, s * e]; (d * s > 0 ? k.wall('stone', q, p, 23, EAVE) : k.wall('stone', p, q, 23, EAVE)); }; side(-7.3, 1); side(7.8, -1);
    }
    // Steep copper roofs meeting over the crossing.
    const R = (pts, n) => k.poly('copper', pts, n), O = .5;
    for (const s of [-1, 1]) {
      const z = s * (HALF + O); R([[N0 - .2, EAVE, z], [-7.3 - O, EAVE, z], [.25, RIDGE, 0], [N0 - .2, RIDGE, 0]], [0, 1, s]); R([[7.8 + O, EAVE, z], [26.5, EAVE, z], [26.5, RIDGE, 0], [.25, RIDGE, 0]], [0, 1, s]);
      const e = s < 0 ? -19.7 : 21; R([[-7.3 - O, EAVE, z], [-7.3 - O, EAVE, e], [.25, RIDGE, e], [.25, RIDGE, 0]], [-1, .8, 0]); R([[7.8 + O, EAVE, z], [7.8 + O, EAVE, e], [.25, RIDGE, e], [.25, RIDGE, 0]], [1, .8, 0]); crest([.25, 0], [.25, e], RIDGE);
      if (near) { k.quad('trim', [N0, EAVE - .3, z], [N1, EAVE - .3, z], [N1, EAVE + .7, z], [N0, EAVE + .7, z], [0, 0, s]); k.quad('trim', [8.2, EAVE - .3, z], [26.5, EAVE - .3, z], [26.5, EAVE + .7, z], [8.2, EAVE + .7, z], [0, 0, s]); }
    }
    crest([N0, 0], [27.5, 0], RIDGE);
    k.wall('stone', [N0, HALF], [N0, -HALF], T, EAVE, [], { top: [[2 * HALF, EAVE], [HALF, RIDGE + .8], [0, EAVE]] });
    k.within({ x: N0, z: 0, r: -Math.PI / 2 }, () => rose(0, 28.6, 2.9, 12)); k.lathe('trim', N0 + .3, 0, [[.35, RIDGE + .6], [.3, RIDGE + 3], [0, RIDGE + 3.2]], 5);
    // Apse and the ring of radiating chapels.
    const n = 7, arc = (r) => Array.from({ length: n + 1 }, (_, i) => { const t = -Math.PI / 2 + (i / n) * Math.PI; return [26.5 + r * Math.cos(t), r * Math.sin(t)]; }), hi = arc(HALF), out = arc(12.6), eave = arc(HALF + O);
    for (let i = 0; i < n; i++) {
      k.wall('stone', hi[i], hi[i + 1], AISLE, EAVE, [lancet(Math.hypot(hi[i + 1][0] - hi[i][0], hi[i + 1][1] - hi[i][1]) / 2, 2, 16.4, 26.8, { mull: 1 })]); R([[eave[i][0], EAVE, eave[i][1]], [eave[i + 1][0], EAVE, eave[i + 1][1]], [26.5, RIDGE, 0]], [hi[i][0] + hi[i + 1][0] - 53, 6, hi[i][1] + hi[i + 1][1]]);
      const t = -Math.PI / 2 + ((i + .5) / n) * Math.PI, c = [26.5 + 11.6 * Math.cos(t), 11.6 * Math.sin(t)], m = near ? 5 : 3, ch = Array.from({ length: m + 1 }, (_, j) => { const a = t - 1.35 + (j / m) * 2.7; return [c[0] + 3 * Math.cos(a) + .6 * Math.cos(t), c[1] + 3 * Math.sin(a) + .6 * Math.sin(t)]; });
      for (let j = 0; j < m; j++) { const l = Math.hypot(ch[j + 1][0] - ch[j][0], ch[j + 1][1] - ch[j][1]); k.wall('stone', ch[j], ch[j + 1], -2.2, 11.4, j % 2 || !near ? [lancet(l / 2, l * .72, 4, 10.2, { mull: near ? 1 : 0, depth: .3 })] : []); }
      k.poly('lead', [...ch.map((p) => [p[0], 11.4, p[1]]), [26.5 + HALF * Math.cos(t + .22), AISLE, HALF * Math.sin(t + .22)], [26.5 + HALF * Math.cos(t - .22), AISLE, HALF * Math.sin(t - .22)]], [0, 1, 0]);
    }
    for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + (i / n) * Math.PI, C = Math.cos(t), S = Math.sin(t), q = (r, y) => [26.5 + r * C, y, r * S]; if (i && i < n) { k.within({ x: q(12.8, 0)[0], z: q(12.8, 0)[2], r: t }, () => { k.block('stone', [0, 7.6, 0], [2.6, 19.6, .9], { skip: 'b' }); if (near) pinnacle(0, 0, .8, 17.4, 20.4); }); k.bar('stone', q(12, 16.4), q(HALF - .1, 23.6), .6, 1); } }
  });
  return k.finish();
}
