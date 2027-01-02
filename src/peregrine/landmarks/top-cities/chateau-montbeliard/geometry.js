import { masonry, rect, circle, bays, outward, offset } from './chateau-montbeliard-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs west-south-west along the long wing, -Z faces south-south-east over the town.
// y = 0 is the street at the foot of the rock; the south terrace is at 14 m, the north court at 16.5 m.
const TERRACE = 14, COURT = 16.5, EAVES = 31.5, RIDGE = 38.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { frame: 'render', copper: 'slate', rock: 'rampart' } }), { near } = k;
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    // Rampart walls carrying the terraces (battered), with a red stone coping.
    const south = [[29, -19], [-18, -19], [-19, -12], [-19, 6], [29, 6]];
    const rampart = (ring, top) => { const r = outward(ring), lo = offset(r, .9); k.loft('rampart', lo, 0, r, top); k.flat('rampart', r, top); k.band(near ? 'frame' : 'rampart', r, top - .35, top + .05, .3); };
    rampart([[29, -19], [-19, -19], [-19, -10], [29, -10]], TERRACE);
    rampart([[29, 5.2], [-6, 5.2], [-6, 18], [29, 18]], COURT);
    // Buttresses against the south rampart.
    for (const x of [-9, 6, 21]) k.loft('rampart', rect(2.2, 3.4, x, -19.8), 0, rect(1.6, .9, x, -19.4), 11);
    if (near) for (const x of [-3, 2, 12, 17, 26]) k.block('window', [x, 8.2, -19.55], [.9, 1.1, .2], { skip: 's' });
    // Balustrade on the south terrace.
    if (near) { for (let x = -18; x <= 28; x += 1.15) k.block('frame', [x, TERRACE + .55, -18.6], [.3, 1, .3]); }
    k.block('frame', [5, TERRACE + 1.2, -18.6], [47, .3, .45], { skip: '' });

    // The long wing: three storeys of red-framed windows over the terrace, pediment in the middle.
    const rows = [[15.6, 19], [20.9, 24.3], [26.1, 29.2]];
    const facade = (a, b, n, mat = 'render', y0 = TERRACE, y1 = EAVES, floors = rows, w = 1.55) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), list = floors.flatMap(([p, q]) => bays(n, .5, L - .5, { w: near ? w : w * 1.15, y0: p, y1: q, depth: .3, glass: 'window', mull: near ? 1 : 0, bar: .06 }));
      k.wall(mat, a, b, y0, y1, list);
      if (near) k.surround('frame', a, b, list, .22, .12, { jambs: true });
    };
    facade([9, -10.4], [25.3, -10.4], 5);
    facade([-4.6, -11.8], [9, -11.8], 4);
    facade([-19.5, -10.4], [-4.6, -10.4], 4);
    for (const x of [-4.6, 9]) k.wall('render', x < 0 ? [x, -10.4] : [x, -11.8], x < 0 ? [x, -11.8] : [x, -10.4], TERRACE, EAVES);
    facade([25.3, -10.4], [25.3, 5.2], 4);
    facade([25.3, 5.2], [-6, 5.2], 9, 'render', TERRACE, EAVES, [[18, 20.8], [22.4, 25], [26.6, 29.2]]);
    k.wall('render', [-6, 5.2], [-19.5, 5.2], COURT, EAVES);
    k.wall('rampart', [-6, 5.2], [-19.5, 5.2], 0, COURT);
    for (const y of [20.1, 25.3]) { k.block('frame', [17, y, -10.55], [16.4, .3, .3], { skip: 's' }); k.block('frame', [-12, y, -10.55], [14.8, .3, .3], { skip: 's' }); k.block('frame', [2.2, y, -11.95], [13.6, .3, .3], { skip: 's' }); }
    const eaveRing = [[25.3, -10.4], [-19.5, -10.4], [-19.5, 5.2], [25.3, 5.2]];
    k.band('frame', eaveRing, EAVES - .45, EAVES + .1, .45);
    // Tiled roof: hipped at the western end, the eastern end closed by the scrolled gable.
    k.roof('tile', 46, 16.8, EAVES + .1, RIDGE - EAVES, { x: 3.2, z: -2.6, hipE: 8 });
    // Pediment over the central bays.
    k.wall('render', [-4.6, -11.8], [9, -11.8], EAVES, EAVES + .1, [], { top: [[13.6, EAVES + .1], [6.8, EAVES + 4.3], [0, EAVES + .1]] });
    for (const [p, q] of [[[-5, EAVES + .2], [2.2, EAVES + 4.6]], [[2.2, EAVES + 4.6], [9.4, EAVES + .2]]]) k.bar('frame', [p[0], p[1], -12], [q[0], q[1], -12], .35, .5, true);
    k.quad('tile', [-4.8, EAVES + .1, -12], [2.2, EAVES + 4.6, -12], [2.2, EAVES + 4.6, -6.5], [-4.8, EAVES + .1, -9], [-.5, 1, 0]);
    k.quad('tile', [9.2, EAVES + .1, -12], [2.2, EAVES + 4.6, -12], [2.2, EAVES + 4.6, -6.5], [9.2, EAVES + .1, -9], [.5, 1, 0]);
    if (near) k.boss('frame', 2.2, EAVES + 1.9, -11.9, .9, .9, .2);
    // Dormers and chimneys.
    const yAt = (z) => EAVES + .1 + (RIDGE - EAVES) * (1 - Math.abs(z + 2.6) / 8.4);
    for (const x of [-15, -9, 13, 18]) for (const s of [-1, 1]) { const z = -2.6 + s * 6.2, y = yAt(z); k.block('render', [x, y + .3, z + s * .1], [1.7, 1.5, 1.4], { skip: 'b' }); k.quad('window', [x - .55, y - .05, z + s * 1.07], [x + .55, y - .05, z + s * 1.07], [x + .55, y + .85, z + s * 1.07], [x - .55, y + .85, z + s * 1.07], [0, 0, s]); k.roof('tile', 2.1, 2, y + 1.05, .9, { x, z, hip: 1 }); }
    for (const x of [-12, 4, 16]) k.block('rampart', [x, RIDGE + .2, -1.2], [1.6, 2.4, 1], { skip: 'b' });
    k.lathe('copper', 18.4, -2.6, [[.16, RIDGE - .2], [.35, RIDGE + .7], [.08, RIDGE + 1.1], [0, RIDGE + 2]], 5);

    // Eastern gable between the towers: stepped, with scrolls and finials.
    const G = [[15.6, EAVES], [15.6, 33], [13.4, 33.6], [12.6, 35.8], [10.6, 36.3], [9.6, 38.6], [7.8, 40.2], [6, 38.6], [5, 36.3], [3, 35.8], [2.2, 33.6], [0, 33], [0, EAVES]];
    const gl = bays(3, 1.5, 14.1, { w: 1.3, y0: 32.2, y1: 34.3, depth: .25, glass: 'window' });
    k.wall('tan', [-19.5, 5.2], [-19.5, -10.4], 20, EAVES, [[22.8, 25.4], [27.3, 29.9]].flatMap(([p, q]) => bays(4, 1, 14.6, { w: 1.5, y0: p, y1: q, depth: .3, glass: 'window' })));
    k.poly('tan', G.map(([u, y]) => [-19.5, y, 5.2 - u]), [-1, 0, 0]);
    k.poly('tan', G.map(([u, y]) => [-19.1, y, 5.2 - u]), [1, 0, 0]);
    for (let i = 1; i < G.length - 2; i++) k.bar('frame', [-19.3, G[i][1], 5.2 - G[i][0]], [-19.3, G[i + 1][1], 5.2 - G[i + 1][0]], .7, .35, true);
    for (const [u, y] of [[1, 33.3], [3.8, 36], [7.8, 40.4], [11.8, 36], [14.6, 33.3]]) k.lathe('frame', -19.3, 5.2 - u, [[.22, y], [.34, y + .6], [.08, y + 1], [0, y + 1.7]], 5);
    for (const g of gl) { const z = 5.2 - g.u; k.block('window', [-19.55, (g.y0 + g.y1) / 2, z], [.1, g.y1 - g.y0, g.w], { skip: 'e' }); }
    if (near) for (const y of [21.3, 26.2, EAVES]) k.block('frame', [-19.6, y, -2.6], [.35, .35, 15.6], { skip: 'e' });

    // Plain crenellated terrace between the towers, on the rock.
    const bast = [[-33, -4], [-19.5, -4], [-19.5, 3], [-33, 3]];
    k.loft('rampart', offset(outward(bast), .5), 8, outward(bast), 21.5); k.flat('rampart', outward(bast), 21.5);
    k.band('rampart', bast, 21.5, 22.3, .15);
    if (near) k.quad('window', [-33.45, 17.5, -.2], [-33.45, 17.5, 1], [-33.45, 19, 1], [-33.45, 19, -.2], [-1, 0, 0]);
    // Rock under the terrace and along the foot of the towers.
    const rock = (cx, cz, rx, rz, h, seed) => { const j = (u, v) => 1 + .16 * Math.sin(u * 37.7 + seed + v * 9) + .1 * Math.sin(u * 81 + v * 23); const P = (u, v) => { const t = u * Math.PI * 2, s = (1 - v ** 2.2 * .55) * (v > 0 && v < 1 ? j(u % 1, v) : j(u % 1, 0)); return [cx + Math.cos(t) * rx * s, v * h * (v === 1 ? 1 : j(u % 1, v * .5) * .95), cz + Math.sin(t) * rz * s]; }; const n = near ? 18 : 9; for (let i = 0; i < n; i++) for (let j = 0, m = near ? 4 : 2; j < m; j++) { const Q = (a, b) => P(a / n, b / m), out = [Math.cos((i + .5) / n * Math.PI * 2), .6, Math.sin((i + .5) / n * Math.PI * 2)]; k.poly('rock', [Q(i, j), Q(i + 1, j), Q(i + 1, j + 1)], out); k.poly('rock', [Q(i, j), Q(i + 1, j + 1), Q(i, j + 1)], out); } k.poly('rock', Array.from({ length: n }, (_, i) => P(i / n, 1)), [0, 1, 0]); };
    rock(-31, -.5, 8.5, 6.5, 11, 1); rock(-22, 13, 9, 9, 8, 4); rock(-21, -13.5, 6, 6, 6, 2);

    // The two great towers.
    const tower = (x, z, r, mat, { baseR, baseTop, eaves, rows: floors, lantern, top, turn }) => {
      const n = near ? 20 : 12, ring = (rr) => circle(rr, n, x, z, turn);
      k.loft(baseTop > 18 ? 'rampart' : 'rampart', ring(baseR + .8), 0, ring(baseR), baseTop - 8); k.walls('rampart', ring(baseR), baseTop - 8, baseTop); k.band(mat === 'white' ? 'rampart' : 'tan', ring(baseR), baseTop - .2, baseTop + .5, .35, { lid: true });
      k.walls(mat, ring(r), baseTop + .5, eaves, (i) => (i % (near ? 4 : 3) === 1 ? floors.map(([a, b]) => ({ u: Math.PI * r / n, w: Math.min(1.25, 1.7 * Math.PI * r / n), y0: a, y1: b, depth: .25, glass: 'window' })) : []));
      for (const [a] of floors.slice(1)) k.band(near ? 'frame' : mat, ring(r), a - 1.2, a - .85, .2);
      k.band(mat, ring(r), eaves - .6, eaves + .15, .45);
      const H = lantern - eaves, lr = r * .36;
      k.lathe('slate', x, z, [[r + .8, eaves + .1], [r * .88, eaves + H * .2], [r * .66, eaves + H * .48], [r * .48, eaves + H * .75], [lr + .25, lantern]], near ? 24 : 12);
      k.walls('slate', circle(lr, 8, x, z, turn), lantern - .1, lantern + 2.5, (i, L) => [{ u: L / 2, w: L * .55, y0: lantern + .4, y1: lantern + 2, arch: true, depth: .2, glass: 'window' }]);
      k.lathe('copper', x, z, [[lr + .55, lantern + 2.4], [lr + .65, lantern + 3], [lr * .8, lantern + 3.9], [.3, lantern + 4.5], [.55, lantern + 5.1], [.12, lantern + 5.6], [.08, top - .5], [0, top]], near ? 12 : 8);
    };
    tower(-26.5, -9.5, 5.1, 'tan', { baseR: 6.9, baseTop: 17.5, eaves: 36.5, lantern: 42.8, top: 50, turn: .07, rows: [[19.4, 21.4], [23.8, 25.8], [28.2, 30.2], [32.4, 34.4]] });
    tower(-24.5, 6.8, 5.3, 'white', { baseR: 6.4, baseTop: 22, eaves: 35.5, lantern: 41.2, top: 47.6, turn: .2, rows: [[24.3, 26.2], [28, 29.9], [31.8, 33.7]] });
    // Stair turrets.
    const turret = (x, z, r, y0, eaves, tip, mat) => { const ring = circle(r, near ? 12 : 8, x, z, .2); k.walls(mat, ring, y0, eaves, (i) => (i % 3 === 0 ? [[eaves - 3.4, eaves - 1.8], [eaves - 8, eaves - 6.4]].map(([a, b]) => ({ u: Math.PI * r / ring.length, w: .7, y0: a, y1: b, depth: .2, glass: 'window' })) : [])); k.band(mat, ring, eaves - .4, eaves + .1, .25); k.lathe('slate', x, z, [[r + .4, eaves], [r * .55, eaves + (tip - eaves) * .45], [.1, tip - .8], [0, tip]], near ? 12 : 8); };
    turret(-24.6, -3.6, 2.2, 21.5, 38, 43.8, 'tan');
    turret(-21.2, 2.4, 1.35, 21.5, 37, 41.5, 'tan');

    // Square north-eastern tower with its steep dark roof.
    const sq = [[-17.5, 6], [-17.5, 21], [-11.8, 25.5], [-6, 21], [-6, 6]];
    const sqr = outward(sq);
    k.loft('rampart', offset(sqr, 1), 0, sqr, 9);
    k.walls('rampart', sqr, 9, 28.5, (i, L) => (L > 7 ? bays(2, 1.5, L - 1.5, { w: 1.1, y0: 23, y1: 24.8, depth: .3, glass: 'window' }) : []));
    k.band('rampart', sqr, 28.2, 28.8, .4);
    k.mansard('slate', offset(sqr, .5), 28.8, 33.2, 4.6);
  });
  return k.finish();
}
