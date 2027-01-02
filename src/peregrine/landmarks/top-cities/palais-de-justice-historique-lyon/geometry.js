import { masonry, rect, bays, outward } from './palais-de-justice-historique-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the colonnade, -Z towards the Saone, centred on the colonnade. y = 0 is the quay in front.
const PODIUM = 4.2, HEAD = 16.4, CORNICE = 19.5, ATTIC = 23.1, HALF = 36.7, WING = 42.9, FRONT = -27, WALL = -21.3, STEP = 3.06;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', grille: 'bronze' } }), { near } = k;
  // Facade work in the frame of one wall: x runs along it, -Z is outside.
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const slab = (mat, x0, x1, y0, y1, by, skip = 's') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip });
  const pilaster = (mat, x, w, y0, y1, by = .16) => { slab(mat, x - w / 2, x + w / 2, y0, y1, by, 'sbt'); if (near) { slab(mat, x - w / 2 - .09, x + w / 2 + .09, y0, y0 + .4, by + .1); slab(mat, x - w / 2 - .11, x + w / 2 + .11, y1 - .55, y1, by + .13); } };
  /** Window hood: a cornice, with a triangular or a segmental pediment on it. */
  const hood = (mat, x, w, y, kind = 'flat', by = .34) => {
    slab(mat, x - w / 2, x + w / 2, y, y + .2, by); if (kind === 'flat') return; const h = w * .2, n = kind === 'seg' ? 5 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 2 * t - 1; return [x + s * w / 2, y + .2 + (kind === 'seg' ? h * (1 - s * s) : h * (1 - Math.abs(s)))]; });
    k.poly(mat, P.map(([u, v]) => [u, v, -by]), [0, 0, -1]); P.slice(1).forEach((q, i) => { const p = P[i]; k.quad(mat, [p[0], p[1], -by], [q[0], q[1], -by], [q[0], q[1], 0], [p[0], p[1], 0], [0, 1, 0]); });
  };
  /** Balustrade along x at depth z. */
  const rail = (mat, x0, x1, y, h = 1, z = 0, step = .5) => {
    const c = (x0 + x1) / 2, L = x1 - x0; k.block(mat, [c, y + h - .1, z], [L, .2, .34], { skip: '' }); k.block(mat, [c, y + .1, z], [L, .2, .3]);
    if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) k.block(mat, [x0 + L * (i + .5) / n, y + h / 2, z], [step * .38, h - .4, .18], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [x0, y + .2, z + s * .08], [x1, y + .2, z + s * .08], [x1, y + h - .2, z + s * .08], [x0, y + h - .2, z + s * .08], [0, 0, s]);
  };
  /** Stone dormer facing -Z: front at z, foot at y, running back into the slope by d. */
  const dormer = (mat, roofMat, x, y, z, w, h, d, kind = 'tri') => {
    k.within({ x, z }, () => { k.block(mat, [0, y + h / 2, d / 2], [w, h, d], { skip: 'bst' }); const g = w * .52, t = y + .35, H = h - .7; k.poly('glass', kind === 'round' ? circle(Math.min(g, H) / 2, near ? 10 : 6, 0, y + h * .5).map(([a, b]) => [a, b, -.04]) : [[-g / 2, t, -.04], [g / 2, t, -.04], [g / 2, t + H, -.04], [-g / 2, t + H, -.04]], [0, 0, -1]);
      k.within({ y: 0 }, () => hood(mat, 0, w + .3, y + h - .02, kind === 'round' ? 'seg' : kind, .2)); const p = w * .22 + .2; for (const s of [-1, 1]) k.quad(roofMat, [s * (w / 2 + .1), y + h, 0], [0, y + h + p, 0], [0, y + h + p, d * 1.5], [s * (w / 2 + .1), y + h, d], [s, 1, 0]); });
  };
  /** A plain wing: closed walls, windows on the listed sides, and either a flat roof or a tiled ridge along x or z. */
  const wing = (x0, x1, z0, z1, y, o = {}) => {
    const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), sides = o.sides || []; k.walls('wall', ring, 0, y, (i, L) => sides.includes(i) ? (o.rows || [[2, 4.6], [7.2, 9.6], [12.2, 14.4]]).flatMap(([a, b]) => bays(Math.max(1, Math.round(L / 3.7)), .8, L - .8, { w: 1.3, y0: a, y1: b, depth: .3 })) : []);
    if (!o.rise) return k.flat('zinc', ring, y);
    if (near) k.band('trim', ring, y - .4, y, .3, { under: true });
    k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: o.along === 'z' ? Math.PI / 2 : 0 }, () => { const w = o.along === 'z' ? z1 - z0 : x1 - x0, d = o.along === 'z' ? x1 - x0 : z1 - z0; k.roof('tile', w + (o.hip ? .7 : 0), d + .7, y, o.rise, { hip: o.hip || 0, gable: 'wall' }); });
  };
  k.within({ x: 0, z: 4, r: 107.4 * Math.PI / 180 }, () => k.within({ x: 2.9 }, () => {
    // Podium with its base and capping course, and the monumental stairs down to the quay.
    k.block('stone', [0, PODIUM / 2, (FRONT + .3 + WALL) / 2], [2 * HALF, PODIUM, WALL - FRONT - .3], { skip: 'bs' });
    for (const s of [-1, 1]) { const a = 8.6, w = HALF + .2 - a; k.block('trim', [s * (a + w / 2), .45, FRONT + .25], [w, .9, .4], { skip: 'bs' }); k.block('trim', [s * (a + w / 2), PODIUM - .22, FRONT + .2], [w, .48, .5], { skip: 's' }); if (near) for (let j = 1; j < 9; j++) k.block('trim', [s * (a + w * j / 9), 2.3, FRONT + .24], [.1, 2.6, .2], { skip: 'bts' }); }
    const steps = near ? [[4, -28.1], [3.6, -28.7], [3.05, -30.6], [2.6, -31.2], [2.1, -32], [1.65, -34.3], [1.2, -35.2], [.75, -36], [.35, -36.8]] : [[3.05, -30.6], [1.65, -34.3], [.6, -36.8]];
    let back = FRONT + .3; for (const [y, z] of steps) { k.block('step', [-.6, y / 2, (back + z) / 2], [z < -32 ? 20.5 : 17, y, back - z], { skip: 'bs' }); back = z; }
    for (const s of [-1, 1]) { k.block('stone', [-.6 + s * 9.4, 1.55, -30.3], [1.8, 3.1, 7.2]); k.block('stone', [-.6 + s * 9.4, 2.3, -33.5], [2.2, 4.6, 2.2]); k.block('trim', [-.6 + s * 9.4, 4.75, -33.5], [2.6, .3, 2.6], { skip: '' }); if (near) { k.lathe('bronze', -.6 + s * 9.4, -33.5, [[.45, 4.9], [.2, 5.4], [.1, 6], [.08, 9.2]], 6); for (const [dx, dy] of [[0, 9.9], [-.75, 9.2], [.75, 9.2]]) k.lathe('lamp', -.6 + s * 9.4 + dx, -33.5, [[.1, dy - .4], [.24, dy], [0, dy + .3]], 6); k.block('bronze', [-.6 + s * 9.4, 8.7, -33.5], [1.7, .09, .09], { skip: '' }); } }
    if (near) { k.block('grille', [-.6, 4.1, -30.2], [17, .1, .1], { skip: '' }); k.block('grille', [-.6, 3.25, -30.2], [17, .1, .1], { skip: '' }); for (let x = -9; x <= 7.8; x += .42) k.block('grille', [x, 3.65, -30.2], [.06, .9, .06], { skip: 'bt' }); }
    // Colonnade of twenty-four columns.
    for (let i = 0; i < 24; i++) {
      const x = (i - 11.5) * STEP, z = -25.4; k.lathe('stone', x, z, near ? [[.72, PODIUM + .3], [.6, PODIUM + .75], [.62, 8.5], [.53, 14.85]] : [[.62, PODIUM], [.53, 14.85]], near ? 12 : 5); k.lathe('trim', x, z, [[.54, 14.85], [.6, 15.5], [.9, 16.15]], near ? 8 : 4, { from: Math.PI / 4 }); k.block('trim', [x, 16.28, z], [1.7, .28, 1.7], { skip: 't' }); if (near) { k.block('stone', [x, PODIUM + .15, z], [1.65, .3, 1.65]); k.lathe('trim', x, z, [[.62, 15.1], [.82, 15.55], [.66, 15.62]], 8); }
      if (near && i < 23 && (i < 10 || i > 12)) { const c = x + STEP / 2; for (const y of [PODIUM + .25, PODIUM + 1.05]) k.block('grille', [c, y, z], [STEP - 1.5, .08, .08], { skip: '' }); for (const s of [-1, 1]) k.poly('grille', [[c - .75, PODIUM + .28 + (s < 0 ? 0 : .74), z - .03], [c - .68, PODIUM + .28 + (s < 0 ? 0 : .74), z - .03], [c + .75, PODIUM + 1.02 - (s < 0 ? 0 : .74), z - .03], [c + .68, PODIUM + 1.02 - (s < 0 ? 0 : .74), z - .03]], [0, 0, -1]); }
    }
    // Wall of the hall behind the columns, with three tall grilles in the middle and a window in every other bay.
    const mid = Array.from({ length: 23 }, (_, i) => HALF + (i - 11) * STEP), list = mid.map((u, i) => i > 9 && i < 13 ? { u, w: 2.4, y0: PODIUM, y1: 13, depth: .7, glass: 'bronze', side: 'trim', keepDepth: true } : { u, w: 1.15, y0: 6.1, y1: 8.4, depth: .35, side: 'trim' });
    k.wall('stone', [-HALF, WALL], [HALF, WALL], PODIUM, HEAD, list); if (near) { k.within({ x: -HALF, z: WALL }, () => { slab('trim', 0, 2 * HALF, 9.6, 9.9, .16); for (const o of list) if (o.w < 2) hood('trim', o.u, 1.7, 8.7, 'flat', .2); }); for (let i = 0; i < 24; i++) k.block('trim', [(i - 11.5) * STEP, (PODIUM + HEAD) / 2, WALL - .08], [.9, HEAD - PODIUM, .16], { skip: 'bts' }); }
    k.flat('trim', rect(2 * HALF, 4.4, 0, WALL - 2.2), HEAD, false);
    // Entablature, cornice and the panelled attic with its row of palmettes.
    k.block('trim', [0, (HEAD + CORNICE - .7) / 2, (-26.2 + WALL) / 2], [2 * HALF - .6, CORNICE - .7 - HEAD, 26.2 + WALL], { skip: 's' }); if (near) { k.block('stone', [0, HEAD + 1.15, -26.32], [2 * HALF - .4, .14, .3], { skip: 's' }); for (let x = -HALF + .5; x < HALF; x += .72) k.block('trim', [x, CORNICE - .83, -26.4], [.36, .26, .5], { skip: 's' }); }
    k.block('trim', [0, CORNICE - .35, (FRONT + WALL) / 2], [2 * HALF + .5, .7, WALL - FRONT], { skip: 's' });
    const A = HALF - .9, az = -25.3; k.block('stone', [0, (CORNICE + ATTIC - .35) / 2, az + 1], [2 * A, ATTIC - .35 - CORNICE, 2], { skip: 'bs' }); k.block('trim', [0, CORNICE + .25, az - .1], [2 * A + .4, .5, .5], { skip: 'bs' }); k.block('trim', [0, ATTIC - .2, az + .2], [2 * A + .5, .4, .9], { skip: '' });
    for (let i = 0; i < (near ? 24 : 12); i++) k.block('trim', [near ? (i - 11.5) * (2 * A - .8) / 23 : (i - 5.5) * (2 * A - .8) / 11, 21.35, az - .1], [near ? .7 : 1, 2.8, .24], { skip: 'bts' });
    if (near) for (let i = 0; i <= 70; i++) { const x = -A + 2 * A * i / 70, big = i % 3 === 0; k.poly('trim', [[x - (big ? .34 : .2), ATTIC, az], [x + (big ? .34 : .2), ATTIC, az], [x, ATTIC + (big ? .62 : .32), az]], [0, 0, -1]); k.poly('trim', [[x - (big ? .34 : .2), ATTIC, az + .1], [x + (big ? .34 : .2), ATTIC, az + .1], [x, ATTIC + (big ? .62 : .32), az + .1]], [0, 0, 1]); }
    // The hall under the attic: side and back walls, and a shallow metal roof.
    for (const s of [-1, 1]) { k.wall('stone', s > 0 ? [A, az + 2] : [-A, -13.6], s > 0 ? [A, -13.6] : [-A, az + 2], 15, ATTIC - .4, []); k.wall('stone', s > 0 ? [HALF, WALL] : [-HALF, -21.2], s > 0 ? [HALF, -21.2] : [-HALF, WALL], PODIUM, CORNICE - .7, []); }
    k.wall('wall', [A, -13.6], [-A, -13.6], 15, 22.4, bays(22, .6, 2 * A - .6, { w: 1.3, y0: 19.3, y1: 21, depth: .25 })); k.quad('zinc', [-A, ATTIC - .4, az + 1.2], [A, ATTIC - .4, az + 1.2], [A, 22.4, -13.3], [-A, 22.4, -13.3], [0, 1, 0]);
    if (near) for (let x = -A + 2; x < A; x += 4.6) k.quad('trim', [x - .1, ATTIC - .28, az + 1.3], [x + .1, ATTIC - .28, az + 1.3], [x + .1, 22.52, -13.4], [x - .1, 22.52, -13.4], [0, 1, 0]);
    // End pavilions: plain ashlar with one pedimented window, then the side wings along the lanes.
    for (const s of [-1, 1]) {
      const a = s > 0 ? HALF - .1 : -WING, b = s > 0 ? WING : -HALF + .1; k.wall('stone', [a, -21], [b, -21], 0, 17.5, [{ u: (b - a) / 2, w: 1.7, y0: 6.1, y1: 9.3, depth: .4, side: 'trim' }]); k.within({ x: a, z: -21 }, () => { const c = (b - a) / 2; hood('trim', c, 3, 9.7, 'tri', .4); if (near) { slab('trim', c - 1.25, c + 1.25, 5.7, 6.1, .3); for (const e of [-1, 1]) slab('trim', c + e * 1.05 - .17, c + e * 1.05 + .17, 6.1, 9.7, .18); slab('trim', 0, b - a, 3.75, PODIUM, .22); } slab('trim', -.1, b - a + .1, 17, 17.5, .4); });
      k.wall('stone', s > 0 ? [WING, -21] : [-WING, -20.5], s > 0 ? [WING, -20.5] : [-WING, -21], 0, 17.5); k.flat('stone', rect(b - a, .52, (a + b) / 2, -20.75), 17.5); wing(s > 0 ? 36 : -WING, s > 0 ? WING : -36, -20.5, 23, 17.5, { sides: [s > 0 ? 1 : 3], rise: 1.5, along: 'z' });
      wing(s > 0 ? 32.6 : -36.05, s > 0 ? 36.05 : -32.6, -13.7, 17.2, 15.5); wing(s > 0 ? 7 : -17.7, s > 0 ? 17.7 : -7, -13.7, 17.2, 15.6);
      wing(s > 0 ? 17.6 : -32.7, s > 0 ? 32.7 : -17.6, -4, 6, 15.4, { sides: [0, 2], rise: 2, along: 'x' });
      wing(s > 0 ? 30 : -40, s > 0 ? 40 : -30, 22.9, 35.6, 19.4, { sides: [s > 0 ? 1 : 3, s > 0 ? 3 : 1], rise: 1.2, along: 'z' });
    }
    wing(-36.1, 36.1, 16.3, 22.8, 17.2, { sides: [2], rise: 1.6, along: 'x' }); wing(-19, 20.5, 43.5, 46.7, 20, { sides: [1, 2, 3] }); wing(-40, 40, 35.5, 43.6, 19.5, { sides: [1, 2, 3], rise: 1.2, along: 'x', hip: 4 });
    // Central axis: a tiled hall at the back, and the lost-steps hall under three shallow green domes.
    wing(-5.7, 6.9, 16.9, 44.2, 20.7, { rise: 1.8, along: 'z', sides: [2], rows: [[2, 4.6], [7.2, 9.6], [12.2, 16.5]] });
    const hall = rect(15.6, 31, .6, 1.9); k.walls('wall', hall, 15, 20.1, (i, L) => i % 2 ? bays(3, 0, L, { w: 7, y0: 16.2, y1: 19.2, arch: 2.75, depth: .4 }) : []); k.band('trim', hall, 20.1, 20.4, .3, { under: true, lid: true });
    k.loft('green', rect(15.8, 31.2, .6, 1.9), 20.4, rect(9.2, 29.4, .6, 1.9), 21.2); k.flat('green', rect(9.2, 29.4, .6, 1.9), 21.2);
    for (const z of [-8.6, 1.6, 11.8]) { k.lathe('green', .6, z, [[4.5, 21.2], [4.4, 21.5]], near ? 20 : 10); k.dome('green', .6, z, 4.4, 21.5, 1.55, near ? 20 : 10, near ? 4 : 2); if (near) { for (let j = 0; j < 10; j++) k.within({ x: .6, z, r: j * Math.PI / 5 }, () => k.poly('zinc', [[4.2, 21.98, -.07], [4.2, 21.98, .07], [.3, 23.14, .07], [.3, 23.14, -.07]], [.3, 1, 0])); k.lathe('green', .6, z, [[.7, 23], [.6, 23.3], [0, 23.4]], 8); } }
  }));
  return k.finish();
}
