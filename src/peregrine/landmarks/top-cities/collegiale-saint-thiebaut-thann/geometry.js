import { masonry, rect, circle, bays, offset } from './collegiale-saint-thiebaut-thann-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X from the west portal to the choir, -Z is the north side with the bell tower. Heights over 338.31 m (LiDAR HD).
const AX = .4, HALF = 6.6, E = 24.2; // church axis, half width of nave and choir, eaves

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { chapelTiles: 'choirTiles', render: 'stone', door: 'sacristy', metal: 'dark' } }), { near } = k;
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: w * .95, pointed: true, depth: .5, glass: 'glass', mull: near && w > 1.4 ? (w > 2.6 ? 3 : 1) : 0, bar: .13, side: 'trim', steps: near ? 6 : 4, ...o });
  const frame = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const parapet = (a, c, y, h = 1.15) => frame(a, c, (L) => {
    k.block('trim', [L / 2, y + .05, -.2], [L, .3, .6], { skip: 's' }); if (!near) return void k.block('trim', [L / 2, y + h / 2 + .1, -.1], [L, h - .2, .25]);
    k.block('trim', [L / 2, y + h, -.2], [L, .2, .3], { skip: '' }); const n = Math.max(1, Math.round(L / 1.7)); for (let i = 0; i < n; i++) for (const s of [0, 1]) k.bar('trim', [L * (i + s) / n, y + .2, -.2], [L * (i + .5) / n, y + h - .08, -.2], .15, .15);
  });
  const pinnacle = (x, z, y, w, h, mat = 'trim') => { k.block(mat, [x, y + h * .2, z], [w, h * .4, w], { skip: 'bt' }); k.spire(mat, rect(w * 1.25, w * 1.25, x, z), y + h * .4, y + h); if (near) { k.flat(mat, rect(w * 1.25, w * 1.25, x, z), y + h * .4, false); k.block(mat, [x, y + h * .93, z], [w * .45, w * .3, w * .45], { skip: '' }); } };
  const eave = (a, c, y) => frame(a, c, (L) => k.block('trim', [L / 2, y, -.12], [L, .4, .3], { skip: 's' }));

  k.within({ x: 0, z: 0, r: 22 * Math.PI / 180 }, () => {
    const N = AX - HALF, S = AX + HALF, W = -23.6, J = 2.9, CE = 21.9;
    // Nave under brown patterned tiles.
    const cl = bays(4, .6, 25.4, lancet(0, 2.4, 16.6, 22.4));
    k.wall('stone', [W, N], [J, N], 10, E, cl); k.wall('stone', [J, S], [W, S], 10, E, cl.map((o) => ({ ...o, u: J - W - o.u })));
    const slope = (mat, dia, x0, x1, y) => { for (const [z, s] of [[N, -1], [S, 1]]) { k.quad(mat, [x0, E, z], [x1, E, z], [x1, y, AX], [x0, y, AX], [0, 1, s]); if (near) k.lozenges(dia, [[x0 + .3, E + .3, z + s * -.12], [x1 - .3, E + .3, z + s * -.12], [x1 - .3, y - .15, AX + s * .1], [x0 + .3, y - .15, AX + s * .1]], 3, .3); } };
    slope('naveTiles', 'diamondG', W + .8, J, 32.9); k.block('trim', [(W + J) / 2, 32.9, AX], [J - W - 1, .25, .35], { skip: 'b' });
    // Choir: higher green roof, tall two-tier lancets, five-sided end.
    const apse = [[CE, N], [26.3, AX - 3], [26.3, AX + 3], [CE, S]], tall = (L, w = 2.5) => [lancet(L / 2, w, 5.6, 21.8)], CR = 36.4;
    k.wall('stone', [J, N], [CE, N], 0, E, [lancet(12.2, 2.2, 5.6, 21.8), lancet(16.4, 2.2, 5.6, 21.8)]); k.wall('stone', [CE, S], [J, S], 0, E, [2.6, 6.9, 11.2].map((u) => lancet(u, 2.4, u > 3 ? 11.6 : 5.6, 21.8)));
    for (let i = 0; i < 3; i++) { const a = apse[i], c = apse[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, E, tall(L, i === 1 ? 2.6 : 2.4)); if (near) frame(a, c, (l) => k.block('trim', [l / 2, 12.4, .3], [2.5, .4, .25], { skip: 's' })); k.poly('choirTiles', [[a[0], E, a[1]], [c[0], E, c[1]], [20, CR, AX]], [1, 1, i - 1]); if (near) k.lozenges('diamondR', [[a[0], E + .1, a[1]], [c[0], E + .1, c[1]], [20, CR - .1, AX]], 3, .3); }
    slope('choirTiles', 'diamondR', J, 20, CR); if (near) for (const [z, s] of [[N, -1], [S, 1]]) k.lozenges('diamondR', [[20, E + .3, z], [CE, E + .3, z], [20.1, CR - .3, AX]], 3, .3);
    for (const [z, s] of [[N, -1], [S, 1]]) k.poly('choirTiles', [[20, E, z], [CE, E, z], [20, CR, AX]], [0, 1, s]);
    k.wall('stone', [J, S], [J, N], E, E + .01, [], { top: [[2 * HALF, E], [HALF, CR + .3], [0, E]] }); k.block('trim', [(J + 20) / 2, CR, AX], [20 - J, .25, .35], { skip: 'b' });
    k.tube('metal', [20, CR, AX], [20, CR + 3.2, AX], .09, .05, 5); if (near) { k.bar('metal', [20, CR + 2.4, AX - .8], [20, CR + 2.4, AX + .8], .1, .1); k.lathe('trim', 20, AX, [[.3, CR], [.4, CR + .4], [0, CR + .9]], 6); }
    for (const [a, c] of [[[W + 1, N], [1.4, N]], [[-1, S], [W + 1, S]], [[12, N], [CE, N]], [[CE, S], [8.5, S]], ...[0, 1, 2].map((i) => [apse[i], apse[i + 1]])]) parapet(a, c, E);
    for (const [x, z, r] of [[14.6, N, -Math.PI / 2], [19, N, -Math.PI / 2], [CE, N, -1.05], [26.3, AX - 3, -.35], [26.3, AX + 3, .35], [CE, S, 1.05], [17, S, Math.PI / 2], [12.7, S, Math.PI / 2]]) k.within({ x, z, r }, () => {
      const up = z > 0 && x < 20 ? 8 : 0; k.block('stone', [.95, (13 + up) / 2, 0], [2.1, 13 - up, 1.15], { skip: 'wb' }); k.block('stone', [.6, 17.2, 0], [1.3, 8.4, .95], { skip: 'wb' }); if (near) { k.quad('trim', [2.02, 13, -.6], [2.02, 13, .6], [1.25, 14.2, .6], [1.25, 14.2, -.6], [1, 1, 0]); k.block('trim', [2.05, 11.4, 0], [.3, 2.6, .5], { skip: 'w' }); } pinnacle(.75, 0, 21.3, .7, 5.6);
    });

    // Aisles, buttress towers with pinnacles, flying arches.
    const AN = -13, AS = 14.2, bx = [-22, -15.7, -9.6, -3.7];
    k.wall('stone', [W + 1, AN], [2, AN], 0, 11.2, [...(near ? [lancet(10.8, 3.4, 3, 10.2), lancet(17, 3.4, 3, 10.2), lancet(22, 2.4, 3, 10.2)] : [lancet(10.8, 3.4, 3, 10.2), lancet(17, 3.4, 3, 10.2)])]);
    k.quad('naveTiles', [W + 1, 11.2, AN], [2, 11.2, AN], [2, 16.2, N], [W + 1, 16.2, N], [0, 1, -1]); parapet([W + 1, AN], [2, AN], 11.2);
    k.wall('stone', [-1.4, AS], [W + 1, AS], 0, 10, [lancet(17, 2.6, 3, 9.2)]); k.quad('naveTiles', [W + 1, 10, AS], [-1.4, 10, AS], [-1.4, 15.4, S], [W + 1, 15.4, S], [0, 1, 1]); parapet([-16, AS], [W + 1, AS], 10);
    k.wall('stone', [W + 1, N], [W + 1, AN], 0, 11.2, [lancet(3.6, 3, 3.4, 9.8)], { top: [[AN - N, 0]].length ? [[Math.abs(AN - N), 11.2], [0, 16.2]] : undefined }); k.wall('stone', [W + 1, AS], [W + 1, S], 0, 10, [lancet(3.5, 2.2, 3.4, 8.8)], { top: [[AS - S, 15.4], [0, 10]] });
    for (const [side, z0, wall] of [[-1, AN, N], [1, AS, S]]) for (const x of bx) {
      if (side > 0 && x > -20 && x < -3) { if (near && x < -9) pinnacle(x, z0 - 3.2, 12.5, .8, 6.5); }
      const zz = z0 + side * .5, tall = side < 0 || x < -20; if (tall) { k.block('stone', [x, 7.4, zz], [1.5, 14.8, 3.4], { skip: 'b' }); k.block('stone', [x, 17, zz - side * .35], [1.35, 4.6, 2.2], { skip: 'b' }); if (near) for (const y of [5.2, 11.4, 14.8]) k.block('trim', [x, y, zz], [1.7, .25, 3.6], { skip: '' }); pinnacle(x, zz - side * .35, 19.2, 1.15, 7.4); if (near) for (const q of [-.8, .8]) pinnacle(x + q, zz + side * .5, 18.6, .4, 3.4); }
      const from = side < 0 ? zz + 1 : z0 - 3; const steps = near ? 5 : 2; for (let i = 0; i < steps; i++) { const at = (t, o) => [x, 14 + 5.4 * Math.sin(t * Math.PI / 2) + o, from + (wall - from) * t], t0 = i / steps, t1 = (i + 1) / steps; for (const q of [-.35, .35]) k.quad('stone', [x + q, at(t0, 0)[1], at(t0, 0)[2]], [x + q, at(t1, 0)[1], at(t1, 0)[2]], [x + q, 16.6 + 4 * t1, at(t1, 0)[2]], [x + q, 16.6 + 4 * t0, at(t0, 0)[2]], [q, 0, 0]); k.quad('stone', [x - .35, 16.6 + 4 * t0, at(t0, 0)[2]], [x + .35, 16.6 + 4 * t0, at(t0, 0)[2]], [x + .35, 16.6 + 4 * t1, at(t1, 0)[2]], [x - .35, 16.6 + 4 * t1, at(t1, 0)[2]], [0, 1, 0]); if (near) k.quad('stone', [x - .35, at(t0, 0)[1], at(t0, 0)[2]], [x + .35, at(t0, 0)[1], at(t0, 0)[2]], [x + .35, at(t1, 0)[1], at(t1, 0)[2]], [x - .35, at(t1, 0)[1], at(t1, 0)[2]], [0, -1, 0]); }
    }
    // North portal: deep arched porch with an ogee gable and two red doors.
    k.wall('stone', [-21.3, AN - 1.9], [-16.4, AN - 1.9], 0, 12.4, [{ u: 2.45, w: 3.9, y0: 0, y1: 9.6, arch: 3, pointed: true, depth: 1.7, glass: 'carved', side: 'trim' }]); k.flat('trim', [[-21.3, AN - 1.9], [-16.4, AN - 1.9], [-16.4, AN], [-21.3, AN]], 12.4); parapet([-21.3, AN - 1.9], [-16.4, AN - 1.9], 12.4);
    { const z = AN - 1.9; if (near) { k.archivolt('trim', [-21.3, z], [-16.4, z], 2.45, 6.6, 1.95, .35, .3, { rise: 3 }); for (const q of [-1, 1]) k.bar('trim', [-18.85 + q * 1.7, 9.6, z - .2], [-18.85, 13.6, z - .2], .3, .3); pinnacle(-18.85, z - .2, 13, .4, 2.4); } const d = near ? .12 : .6; for (const q of [-1, 1]) k.quad('door', [-18.85 + q * .95 - .8, .1, AN - .2 - d], [-18.85 + q * .95 + .8, .1, AN - .2 - d], [-18.85 + q * .95 + .8, 3.4, AN - .2 - d], [-18.85 + q * .95 - .8, 3.4, AN - .2 - d], [0, 0, -1]); if (near) for (let i = 0; i < 3; i++) k.block('trim', [-20.1 + i * 1.25, 5.6, AN - .4], [.14, 4, .25]); }

    // West front: great portal, rose, gallery and gable carrying an openwork turret.
    frame([W, S + .2], [W, N - .2], (L) => {
      const m = L / 2; k.wall('stone', [0, 0], [L, 0], 0, E, [{ u: m, w: 8.2, y0: 0, y1: 13.6, arch: 5.6, pointed: true, depth: 1.5, glass: 'carved', side: 'trim', steps: near ? 8 : 5 }]);
      k.wall('stone', [.9, .8], [L - .9, .8], E, E + .01, near ? [lancet(m - 2.5, 1.4, E + .9, E + 3.5), lancet(m - .1, 1.4, E + .9, E + 3.5)] : [], { top: [[L - 1.8, E], [m - .9, 34.6], [0, E]] }); k.flat('trim', [[0, 0], [L, 0], [L, .85], [0, .85]], E);
      const x2 = (u, y, d) => [u, y, d]; for (const q of [-1, 1]) { k.quad('trim', [m + q * (m - .6), E, .7], [m, 34.9, .7], [m, 34.9, 1.7], [m + q * (m - .6), E, 1.7], [q, 1, 0]); k.quad('trim', [m + q * (m - .6), E, .69], [m, 34.9, .69], [m, 34.3, .69], [m + q * (m - 1.05), E, .69], [0, 0, -1]); if (near) for (let i = 1; i < 7; i++) k.block('trim', [m + q * (m - .6) * (1 - i / 7), E + .25 + 10.7 * i / 7, 1], [.35, .6, .35], { skip: 'b' }); }
      // two doors under their own arches, pier between them, stepped jambs
      for (const q of [-1, 1]) { const f = near ? 1.24 : -1; k.poly('dark', [[m + q * 2 - 1.15, .1, f], [m + q * 2 + 1.15, .1, f], [m + q * 2 + 1.15, 3.2, f], [m + q * 2, 4.9, f], [m + q * 2 - 1.15, 3.2, f]], [0, 0, -1]); if (near) k.archivolt('trim', [0, 1.5], [L, 1.5], m + q * 2, 3.3, 1.35, .4, .55, { rise: 2.4 }); }
      if (near) { k.block('trim', [m, 2.6, 1.1], [.6, 5.2, .7], { skip: 'bs' }); for (const [r, d] of [[3.1, .9], [2.3, 1.2]]) k.archivolt('trim', [0, 1.5], [L, 1.5], m, 7, r, .28, 1.5 - d, { rise: r * 1.45 }); for (let i = 0; i < 3; i++) k.block('trim', [m, 6.3 + i * 1.75, 1.35], [6.6 - i * 1.7, .22, .35], { skip: 's' }); k.archivolt('trim', [0, 0], [L, 0], m, 8, 4.1, .5, .35, { rise: 5.7 }); }
      const R = near ? 14 : 8, disc = (r, z, mat) => k.poly(mat, Array.from({ length: R }, (_, i) => { const t = i / R * 2 * Math.PI; return [m + Math.cos(t) * r, 18.6 + Math.sin(t) * r, z]; }), [0, 0, -1]); disc(2.75, near ? -.12 : -.12, 'trim'); disc(1.75, near ? -.26 : -.7, 'glass'); if (near) for (let i = 0; i < 5; i++) { const t = i * Math.PI / 5; k.bar('trim', [m + Math.cos(t) * 1.75, 18.6 + Math.sin(t) * 1.75, -.42], [m - Math.cos(t) * 1.75, 18.6 - Math.sin(t) * 1.75, -.42], .13, .14); }
      if (near) { k.block('trim', [m, 14.6, -.3], [L - 2, .3, .6], { skip: 's' }); for (const u of [-5, -3.9, -1.2, 1.2, 3.9, 5]) k.block('trim', [m + u, 15.6, -.35], [.45, 1.7, .4], { skip: 's' }); }
      for (const u of [-.2, L + .2]) { k.block('stone', [u, 8, -.7], [1.7, 16, 2.6], { skip: 'b' }); k.block('stone', [u, 19.5, -.3], [1.4, 7, 1.8], { skip: 'b' }); if (near) for (const y of [7.4, 16, 23]) k.block('trim', [u, y, -.6], [1.95, .3, y > 20 ? 2 : 2.8], { skip: '' }); pinnacle(u, -.2, 23, .85, 5.6); }
      // open turret on the gable
      for (let i = 0; i < 4; i++) { const [a, c] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i]; k.bar('trim', [m + a * .75, 33.2, 1 + c * .75], [m + a * .62, 40, 1 + c * .62], .3, .3); if (near) pinnacle(m + a * .85, 1 + c * .85, 38.6, .26, 2.6); }
      for (const y of [36.4, 39.8]) k.block('trim', [m, y, 1], [1.7, .35, 1.7], { skip: '' }); k.spire('trim', circle(.75, 6, m, 1), 40, 45.6);
    });
    parapet([W, S], [W, N], E);

    // South side: rendered transept with its gable, the Virgin's chapel under green tiles, the red-roofed sacristy.
    { const x0 = -1.3, x1 = 8.3, z = 16, m = (x0 + x1) / 2, e = 16.6, r = 21.9; k.wall('render', [x1, z], [x0, z], 0, e, [lancet(6.4, .9, 1.2, 3), lancet(6.4, 1.1, 5.6, 9), lancet(6.4, 1.1, 11, 14.6)], { top: [[x1 - x0, e], [m - x0, r + .3], [0, e]] }); k.wall('render', [x1, S], [x1, z], 0, e, []); k.wall('render', [x0, z], [x0, S], 0, e, []);
      for (const [x, s] of [[x0, -1], [x1, 1]]) k.quad('naveTiles', [x + s * .2, e, z - .2], [x + s * .2, e, S], [m, r, S], [m, r, z - .2], [s, 1, 0]); for (const s of [-1, 1]) k.bar('trim', [m + s * 4.9, e, z + .05], [m, r + .4, z + .05], .35, .4); parapet([x1, S + .5], [x1, z], e); pinnacle(m, z, r + .1, .4, 2.2); for (const x of [x0 + .1, x1 - .1]) pinnacle(x, z, e - .2, .6, 3); if (near) { k.block('trim', [m, 10.2, z + .1], [x1 - x0, .25, .3], { skip: 'n' }); for (const q of [-2.4, -1.2, 1.2, 2.4]) k.block('trim', [m + q, e + 1.4 + (1.2 - Math.abs(q) / 2) , z + .1], [.2, 2.6, .25], { skip: 'n' }); k.block('trim', [m, e + 1.2, z + .1], [1.2, 1.8, .25], { skip: 'n' }); k.block('glass', [m, e + 1.2, z + .2], [.7, 1.3, .3], { skip: 'n' }); } }
    { const c = [[-16, AS], [-2.9, AS], [-2.9, 18], [-6.8, 21.8], [-12.3, 21.8], [-16, 18]], tip = [-9.4, 16.6]; k.walls('render', c, 0, 10, (i, L) => (i ? [lancet(L / 2, Math.min(2.2, L * .5), 3, 8.4)] : [])); k.spire('chapelTiles', offset(c, .15), 10.2, 18.9, tip); for (let i = 1; i < 6; i++) { const a = c[i], b = c[(i + 1) % 6]; parapet(b, a, 10); if (near) { k.lozenges('diamondR', [[a[0], 10.4, a[1]], [b[0], 10.4, b[1]], [tip[0], 18.7, tip[1]]], 2.4, .24); if (i > 1) { const r = Math.atan2(a[1] - 16, a[0] + 9.4); k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [.5, 4.2, 0], [1.2, 8.4, .8], { skip: 'wb' }); pinnacle(.2, 0, 10, .5, 3.2); }); } } } }
    { const s = [[8.3, S], [17.6, S], [17.6, 15.4], [8.3, 15.4]]; k.walls('stone', s, 0, 6.4, (i, L) => (i === 2 ? bays(3, .6, L - .6, lancet(0, 1, 2, 5)) : i === 1 ? [lancet(L / 2, 1, 2, 5)] : [])); k.quad('sacristy', [8.3, 6.3, 15.7], [18, 6.3, 15.7], [15.5, 11.4, 10.4], [8.3, 11.4, 10.4], [0, 1, 1]); k.poly('sacristy', [[18, 6.3, 15.7], [18, 6.3, S], [15.5, 11.4, 10.4]], [1, 1, 0]); k.poly('sacristy', [[8.3, 11.4, 10.4], [15.5, 11.4, 10.4], [18, 6.3, S], [8.3, 8.4, S]], [0, 1, -1]); if (near) for (const x of [11.4, 14.5, 17.4]) k.block('trim', [x, 2.6, 15.7], [.8, 5.2, .9], { skip: 'nb' }); }

    // Bell tower: square to 41.7 m, octagon to 57.5 m, openwork spire to 78 m.
    const T = [6.5, -9.8], h = 4.7, sq = rect(2 * h, 2 * h, ...T), Q = (r, turn = Math.PI / 8) => circle(r, 8, ...T, turn);
    k.walls('stone', sq, 0, 12, (i, L) => (near && i !== 2 ? bays(6, .8, L - .8, { w: .8, y0: 5, y1: 10.4, arch: .8, pointed: true, depth: .3, glass: 'dark', side: 'trim', steps: 4 }) : []));
    k.walls('stone', sq, 12, 29.6, (i, L) => bays(near ? 2 : 1, near ? 3 : 2.2, L - (near ? 3 : 2.2), { w: near ? 1.05 : 2.2, y0: 13.2, y1: 27.4, arch: 1.1, pointed: true, depth: .8, glass: 'dark', side: 'trim', steps: 4 })); k.walls('stone', sq, 29.6, 41.7, (i, L) => [lancet(L / 2, 1.8, 31, 39.4, { glass: 'dark', depth: .7, mull: 0 })]);
    for (const [y, by] of [[12, .3], [29.6, .25], [41.6, .5]]) k.band('trim', sq, y - .25, y + .25, by); k.flat('trim', sq, 41.85);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (const [p, q] of [[a, 0], [0, b]]) { const x = T[0] + a * (h - .7) + p * .95, z = T[1] + b * (h - .7) + q * .95; k.block('stone', [x, 14.8, z], p ? [.9, 29.6, 1.2] : [1.2, 29.6, .9], { skip: 'b' }); k.block('trim', [x - p * .2, 35.4, z - q * .2], p ? [.7, 11.6, .9] : [.9, 11.6, .7], { skip: 'b' }); if (near) { pinnacle(x + p * .15, z + q * .15, 20, .45, 6); } }
    if (near) for (let i = 0; i < 4; i++) { const a = sq[i], b = sq[(i + 1) % 4]; frame(a, b, (L) => { for (const [y, r] of [[27.6, 1.7], [39.2, 1.3]]) for (const q of [-1, 1]) k.bar('trim', [L / 2 + q * r, y - 1.4, -.12], [L / 2, y + 1.7, -.12], .24, .24); for (const u of [2.5, L / 2, L - 2.5]) k.block('trim', [u, 20.6, -.1], [.24, 15, .22], { skip: 's' }); }); }
    { const o = offset(sq, .3); for (let i = 0; i < 4; i++) parapet(o[i], o[(i + 1) % 4], 41.85, 1.3); for (const [x, z] of o) pinnacle(x, z, 42, .7, 6.4); }
    const oct = Q(4.1); k.walls('trim', oct, 41.85, 47.9, (i, L) => [lancet(L / 2, 1.5, 43.6, 47, { glass: 'dark', mull: 0 })]); k.walls('trim', oct, 47.9, 56.9, (i, L) => [lancet(L / 2, near ? 1.75 : 2, 48.6, 56, { glass: 'dark', depth: near ? 1 : .6, mull: near ? 1 : 0 })]);
    k.band('trim', oct, 47.7, 48.1, .2); k.band('trim', oct, 56.7, 57.2, .45); k.flat('trim', oct, 57.1);
    for (const [x, z] of oct) { const dx = (x - T[0]) / 4.1, dz = (z - T[1]) / 4.1; k.bar('trim', [x + dx * .35, 42, z + dz * .35], [x + dx * .35, 56.5, z + dz * .35], .6, .6); pinnacle(x + dx * .4, z + dz * .4, 56.6, near ? .42 : .6, 4.6); if (near) k.bar('trim', [x + dx * .5, 55.6, z + dz * .5], [x + dx * 1.7, 56, z + dz * 1.7], .28, .28); }
    if (near) for (let i = 0; i < 8; i++) parapet(oct[(i + 0) % 8], oct[(i + 1) % 8], 57.1, 1.05);
    // Spire: eight crocketed ribs with tracery between them; you see through it.
    const y0 = 57.2, y1 = 75.6, rad = (y) => 2.95 + (.3 - 2.95) * Math.pow((y - y0) / (y1 - y0), .92), P = (i, y, d = 0) => { const t = Math.PI / 8 + i * Math.PI / 4, r = rad(y) + d; return [T[0] + Math.cos(t) * r, y, T[1] + Math.sin(t) * r]; }, lv = [57.2, 60.6, 63.8, 66.8, 69.6, 72.2, 75.6];
    if (near) for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { const w = .34 - j * .025; k.bar('trim', P(i, lv[j]), P(i, lv[j + 1]), w, w); if (j) k.bar('trim', P(i, lv[j]), P(i + 1, lv[j]), .2, .2); if (j < 4) { k.bar('trim', P(i, lv[j]), P(i + 1, lv[j + 1]), .15, .15); k.bar('trim', P(i + 1, lv[j]), P(i, lv[j + 1]), .15, .15); } for (const f of [.3, .8]) { const y = lv[j] + (lv[j + 1] - lv[j]) * f, p = P(i, y, .3); k.block('trim', p, [.3, .34, .3], { skip: '', r: i * Math.PI / 4 + Math.PI / 8 }); } }
    else for (let j = 0; j < 3; j++) k.loft('trim', Q(rad(lv[j * 2])), lv[j * 2], Q(rad(lv[j * 2 + 2])), lv[j * 2 + 2]);
    k.lathe('trim', T[0], T[1], [[.25, 75.3], [.75, 76.1], [.3, 76.5], [.6, 77.1], [0, 78.1]], near ? 8 : 5);
    // Stair turret on the south-east corner, then an open stair cage beside the octagon.
    const st = [T[0] + h + .2, T[1] + h + .1], so = [T[0] + 3.9, T[1] + 3.6], ring = (r, p, n = 6) => circle(r, n, ...p, .3); k.walls('stone', ring(1.45, st), 0, 42.6); k.band('trim', ring(1.45, st), 42.4, 42.9, .25); k.loft('trim', ring(1.45, st), 42.9, ring(.5, st), 44.8); k.flat('trim', ring(.5, st), 44.8); if (near) { for (const [x, z] of ring(1.5, st)) k.bar('trim', [x, 12, z], [x, 42.4, z], .22, .22); for (const y of [12, 22, 32]) k.band('trim', ring(1.45, st), y, y + .3, .2); }
    for (const [x, z] of ring(1.05, so)) k.bar('trim', [x, 42, z], [x, 58.4, z], near ? .22 : .5, near ? .22 : .5); if (near) for (let i = 0; i < 9; i++) k.flat('trim', ring(1.05, so), 43.6 + i * 1.8, i % 2 === 0); k.spire('trim', ring(1.25, so), 58.3, 61.8);
  });
  return k.finish();
}
