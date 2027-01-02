import { masonry, rect, bays, outward, offset } from './cathedrale-de-toulon-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the baroque front on place de la Cathédrale, +X the clock tower. y = 0 is the square.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { iron: 'dark', dial: 'trim' } }), { near } = k;
  const X = 12.4, B = -26, F = 23.4, ENT = 14.6, TOP = 16.6, NAVE = 5;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Front: two paired giant columns, an octagonal window, side bays with aediculed windows.
    const L = 2 * X, m = L / 2, side = [m - 8.5, m + 8.5];
    k.wall('stone', [X, F], [-X, F], 0, TOP, [{ u: m, w: 3, y0: .05, y1: 5.8, depth: .7, glass: 'door' }, ...side.flatMap((u) => [{ u, w: 2.1, y0: .05, y1: 4.2, depth: .5, glass: 'door' }, { u, w: 1.7, y0: 7.6, y1: 11.2, arch: true, depth: .45, mull: 1, bar: .06 }])]);
    k.face([X, F], [-X, F], () => {
      k.disc('trim', m, 11.5, -.16, 2.35, 8); k.disc('glass', m, 11.5, -.3, 1.9, 8); if (near) for (const d of [-.95, 0, .95]) k.slab('iron', m + d - .03, m + d + .03, 9.75, 13.25, .04, 's', -.32);
      for (const u of side) { k.hood('trim', u, 3.2, 4.9, 'flat', .4, .45); if (near) { for (const s of [-1, 1]) { k.slab('trim', u + s * 1.25 - .2, u + s * 1.25 + .2, .1, 4.9, .16); k.slab('trim', u + s * 1.15 - .18, u + s * 1.15 + .18, 7.5, 11.2, .16); } k.slab('trim', u - 1.4, u + 1.4, 7.1, 7.5, .35); k.boss('trim', u, 12.05, -.42, .5, .42, .2, u, 7); } k.hood('trim', u, 3.1, 11.35, 'seg', 1.05, .45); }
      for (const s of [-1, 1]) if (near) k.slab('trim', m + s * 1.8 - .25, m + s * 1.8 + .25, .1, 6.2, .2); k.hood('trim', m, 5.4, 6.4, 'seg', 1.6, .75);
      for (const u of [m - 11.6, m + 11.6]) { k.slab('stone', u - .75, u + .75, 0, 4.2, .35); k.slab('trim', u - .65, u + .65, 4.2, 12.9, .22); k.slab('trim', u - .85, u + .85, 12.9, ENT, .4); }
      for (const s of [-1, 1]) { const c = m + s * 4.65; k.slab('stone', c - 2, c + 2, 0, 4.1, 1.35); k.slab('trim', c - 2.1, c + 2.1, 4.1, 4.4, 1.5); for (const d of [-1.05, 1.05]) { k.lathe('trim', c + d, -.75, near ? [[.62, 4.4], [.55, 5], [.47, 12.8]] : [[.62, 4.4], [.48, 12.8], [.72, 14.12]], near ? 12 : 6); if (near) k.lathe('trim', c + d, -.75, [[.48, 12.8], [.56, 13.6], [.78, 14.3]], 8); k.block('trim', [c + d, 14.35, -.75], [1.45, .5, 1.4], { skip: 't' }); } k.slab('trim', c - 2.1, c + 2.1, ENT, 15.9, 1.4); }
      k.slab('trim', 0, L, ENT, 15.9, .35); if (near) for (let u = .3; u < L; u += .62) k.slab('trim', u - .13, u + .13, 15.55, 15.9, Math.abs(Math.abs(u - m) - 4.65) < 2.3 ? 1.7 : .7); k.slab('cornice', -.2, L + .2, 15.9, TOP, .95); for (const s of [-1, 1]) k.slab('cornice', m + s * 4.65 - 2.5, m + s * 4.65 + 2.5, 15.9, TOP, 2.05);
      // Pediment broken over the columns, its middle set back.
      k.pediment('cornice', 'stone', m - 4.6, m + 4.6, TOP, 2.65, { t: .5, by: .7, over: 0, back: 1 }); for (const [d, y, r] of near ? [[0, 17.7, .8], [-1, 17.3, .55], [1, 17.3, .55]] : [[0, 17.6, 1]]) k.boss('trim', m + d, y, -.05, r, r, .3, d, 7);
      for (const s of [-1, 1]) { const at = (u) => m + s * u, y = [[7.4, TOP], [2.5, 19.5], [2.5, TOP]]; k.poly('trim', y.map(([u, h]) => [at(u), h, -1.75]), [0, 0, -1]); k.quad('cornice', [at(7.4), TOP, -1.75], [at(2.5), 19.5, -1.75], [at(2.5), 19.5, .6], [at(7.4), TOP, .6], [s * .5, 1, 0]); k.poly('trim', [[at(2.5), TOP, -1.75], [at(2.5), 19.5, -1.75], [at(2.5), 19.5, .6], [at(2.5), TOP, .6]], [-s, 0, 0]); k.poly('stone', y.map(([u, h]) => [at(u), h, .6]), [0, 0, 1]); }
      k.block('iron', [m, 20.6, .4], [.16, 1.9, .16], { skip: 'b' }); k.block('iron', [m, 20.9, .4], [.95, .16, .14]);
    });
    k.wall('stone', [-X, F - 1.1], [X, F - 1.1], 12, TOP); k.wall('stone', [-X, F], [-X, F - 1.1], 12.5, TOP); k.wall('stone', [X, F - 1.1], [X, F], 13, TOP); k.flat('trim', rect(L, 1.1, 0, F - .55), TOP);
    // Nave with low side aisles under stone-grey tiles.
    k.wall('stone', [X, B], [X, F], 0, 13.3); k.wall('stone', [-X, F], [-X, B], 0, 12.8); const e = F - 1.1, Q = (mat, a, ya, b, yb, z0 = B, z1 = e) => k.quad(mat, [a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], [0, 1, 0]);
    k.wall('stone', [-NAVE, e], [-NAVE, B], 14.9, 17); k.wall('stone', [NAVE, B], [NAVE, e], 15.2, 16.6); Q('tile', -X - .3, 12.75, -NAVE, 15); Q('tile', NAVE, 15.5, X + .3, 13.25); Q('tile', -NAVE - .3, 16.9, 0, 18.8); Q('tile', 0, 18.8, NAVE + .3, 16.5);
    k.wall('stone', [-X, B], [X, B], 0, 13, bays(3, 4, L - 4, { w: 2, y0: 5, y1: 11, arch: true, depth: .4, mull: 1, bar: .06 }), { top: [[L, 13.3], [X + NAVE, 15.5], [X + NAVE, 16.6], [X, 18.75], [X - NAVE, 17], [X - NAVE, 15], [0, 12.8]] });
    // Octagonal chapel dome on the west aisle.
    k.lathe('stone', -8.6, -10.4, [[3.7, 12.8], [3.7, 20.6], [4, 20.6], [4, 21]], 8, { crisp: true }); k.lathe('slate', -8.6, -10.4, [[3.9, 21], [3.5, 22.7], [2.3, 24.2], [.6, 25]], near ? 16 : 8); k.lathe('trim', -8.6, -10.4, [[.6, 24.9], [.6, 25.9], [0, 26.5]], near ? 8 : 5); for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4, R = 3.7 * Math.cos(Math.PI / 8); k.within({ x: -8.6 + R * Math.cos(a), z: -10.4 + R * Math.sin(a), r: a - Math.PI / 2 }, () => k.quad('glass', [-.55, 17.2, .12], [.55, 17.2, .12], [.55, 19.8, .12], [-.55, 19.8, .12], [0, 0, 1])); }
    // Chapels, sacristy and the houses built against the flanks: plain volumes on the mapped outline, at their measured heights.
    const side2 = (ring, y, rows, cap = 'tile') => { const r = outward(ring); k.walls('stone', r, 0, y, (i, l) => { const q = r[(i + 1) % r.length], mx = (r[i][0] + q[0]) / 2, mz = (r[i][1] + q[1]) / 2; return l < 3.4 || (Math.abs(mx) < 12.5 && mz > -26.2) ? [] : rows.flatMap((v) => bays(Math.round(l / 3.6), .5, l - .5, { w: 1.1, y0: v, y1: v + 1.8, depth: .2 })); }, { keep: true }); k.band('trim', r, y - .3, y, .25, { under: true }); k.flat(cap, offset(r, .25), y + .02); };
    side2([[12.4, -27.4], [15.5, -27.4], [17.1, -4.5], [19.1, -4.3], [20.2, 7.5], [20.5, 16.2], [12.4, 16.2]], 13.8, [2.4, 5.8, 9.2]); side2([[-12.7, -31.7], [-3.8, -30.4], [-3.8, -26], [-12.4, -26]], 17.9, [3, 7, 11]);
    side2([[-12.4, -16], [-16.8, -15.9], [-16.4, -12.1], [-15.5, 1.5], [-15.6, 10.3], [-12.4, 10.3]], 11.6, [4.5]); side2([[-15.5, 1.5], [-23.4, 1.9], [-23.1, 6.3], [-25.2, 6.3], [-25.6, 10.3], [-15.6, 10.3]], 8.6, [1.6, 5]);
    side2([[-12.4, 10.3], [-25.6, 10.3], [-24.6, 11.6], [-24.5, 15.5], [-19.1, 15.8], [-18.7, 23], [-12.4, 22.8]], 17.2, [1.4, 5, 8.4, 11.8]);
    // Clock tower of 1740.
    k.within({ x: 17, z: 19.9 }, () => {
      const W = 7.4, b = rect(W, W), s = rect(W - .5, W - .5), slits = (i, l) => [4, 7.4, 10.8].map((y) => ({ u: l * .3, w: .5, y0: y, y1: y + 1.1, depth: .3 }));
      k.walls('stone', b, 0, 17.4, slits); k.band('trim', b, 17, 17.8, .4, { lid: true, under: true }); k.walls('stone', s, 17.8, 32.6, (i, l) => [{ u: l / 2, w: 1.9, y0: 20.6, y1: 26.2, arch: true, depth: .8, glass: 'dark' }]); if (near) { k.band('trim', b, 9, 9.4, .2); k.band('trim', s, 27.4, 27.7, .2); k.band('trim', s, 19.6, 19.9, .2); }
      k.sides(s, (l) => { k.disc('iron', l / 2, 29.6, -.14, 1.15); k.disc('dial', l / 2, 29.6, -.26, .95); if (near) { k.block('iron', [l / 2, 29.95, -.29], [.09, .65, .04], { skip: 's' }); k.block('iron', [l / 2 + .22, 29.6, -.29], [.45, .09, .04], { skip: 's' }); k.archivolt('trim', [0, 0], [l, 0], l / 2, 25.25, .95, .3, .14); } k.balustrade('trim', -.4, l + .4, 33.5, 1.1, { z: -.3, pitch: .5, posts: 2 }); });
      k.band('trim', s, 32.2, 33.5, .8, { lid: true, under: true }); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.lathe('trim', x * 3.7, z * 3.7, [[.45, 33.5], [.45, 35], [.2, 35.3], [.42, 35.9], [0, 36.5]], near ? 8 : 5);
      const n = near ? 8 : 4; for (let i = 0; i < n; i++) k.within({ r: i / n * Math.PI * 2 }, () => { const w = near ? .06 : .12; for (const f of [-1, 1]) { k.quad('iron', [1.3, 33.5, -w], [1.3, 33.5, w], [1.1, 36.6, w], [1.1, 36.6, -w], [f, 0, 0]); k.quad('iron', [1.1, 36.6, -w], [1.1, 36.6, w], [.08, 38, w], [.08, 38, -w], [f, f, 0]); } }); k.lathe('iron', 0, 0, [[.75, 34.6], [.55, 35.6], [0, 36]], near ? 8 : 5); k.lathe('iron', 0, 0, [[.1, 37.9], [.04, 39.6], [0, 39.7]], 4);
    });
  });
  return k.finish();
}
