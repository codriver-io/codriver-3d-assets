// Édifice Price. Set-out frame: +X east, +Z south, turned to the mapped walls; the front (Rue Sainte-Anne) faces -Z.
import { masonry, rect, outward, offset } from './edifice-price-quebec-parts.js';
import { SPEC, PALETTES } from './config.js';

export const FRAME = { r: 1.75 * Math.PI / 180 };
const CX = -.2;
/** The mapped outline (w27336877) in the set-out frame. */
const PLAN = outward([[-11.55, -13.15], [11.3, -13.15], [11.25, 14], [-4.7, 14.05], [-11.9, 5.95]]);
const SHAFT = { w: 15.6, z0: -13.15, z1: 13.4 }, UPPER = { w: 12.8, z0: -11.2, z1: 12.6 }, CROWN = { w: 10.4, z0: -9.4, z1: 11 };
const box = (t) => rect(t.w, t.z1 - t.z0, CX, (t.z0 + t.z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail);
  const near = k.near;
  // Window openings in one wall: `at` are positions along it (metres from its first end), one row per [y0, y1].
  const rows = (at, ys, w, o = {}) => at.flatMap((u) => ys.map(([y0, y1]) => ({ u, w, y0, y1, depth: .32, ...o })));
  // The four faces of a tier: x positions on the front and rear, z positions on the flanks.
  const tier = (t, y0, y1, front, rear, side) => {
    const x0 = CX - t.w / 2, x1 = CX + t.w / 2;
    k.wall('stone', [x0, t.z0], [x1, t.z0], y0, y1, front(x0));
    k.wall('stone', [x1, t.z1], [x0, t.z1], y0, y1, rear(x1));
    k.wall('stone', [x1, t.z0], [x1, t.z1], y0, y1, side(t.z0, 1));
    k.wall('stone', [x0, t.z1], [x0, t.z0], y0, y1, side(t.z1, -1));
  };
  const spread = (n, a, b) => Array.from({ length: n }, (_, i) => a + i * (b - a) / (n - 1));
  // A pier standing proud of a face: axis 'x' = on the front or rear (face at z = face), 'z' = on a flank.
  const pier = (axis, at, face, out, y0, y1, w = .62, by = .3) => {
    if (axis === 'x') k.block('stone', [at, (y0 + y1) / 2, face + out * by / 2], [w, y1 - y0, by], { skip: out > 0 ? 'nb' : 'sb' });
    else k.block('stone', [face + out * by / 2, (y0 + y1) / 2, at], [by, y1 - y0, w], { skip: out > 0 ? 'wb' : 'eb' });
  };
  const pinnacle = (x, z, y, w = .9, h = 2.1) => { k.block('trim', [x, y + h * .28, z], [w, h * .56, w]); k.spire('trim', rect(w * .9, w * .9, x, z), y + h * .56, y + h); };

  k.within(FRAME, () => {
    // Base: the tall banking floor and three storeys filling the mapped outline.
    const COLS = [-9.2, -5.1, -2.55, 0, 2.55, 5.1, 9.2].map((x) => x + CX), UP = [[8.9, 11.2], [12.3, 14.6], [15.8, 18.1]];
    const GROUND = [-10.4, -8.4, -5.1, -2.8, 3.5, 5.7, 8.9, 10.55].map((x) => x + CX);
    const ground = [], upper = [];
    PLAN.forEach((a, i) => {
      const c = PLAN[(i + 1) % PLAN.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]), front = a[1] < -13 && c[1] < -13;
      if (front) {
        const x0 = a[0];
        ground[i] = [...rows(GROUND.map((x) => x - x0), [[1.1, 5.2]], 1.2, { glass: 'glass', mull: 1, bar: .05 }), { u: CX - x0, w: 3.4, y0: 0, y1: 6.5, arch: true, depth: 1.1, glass: 'bronze', keepDepth: true }, ...(near ? rows(GROUND.map((x) => x - x0), [[5.85, 6.8]], .28, { depth: .15 }) : [])];
        upper[i] = rows(COLS.map((x) => x - x0), UP, 1.35);
      } else {
        const n = Math.max(2, Math.floor(L / 3.2)), at = spread(n, 1.9, L - 1.9);
        ground[i] = rows(at, [[1.3, 5.2]], 1.35);
        upper[i] = rows(at, UP, 1.3);
      }
    });
    k.walls('stone', PLAN, 0, 8, (i) => ground[i], { keep: true });
    k.walls('stone', PLAN, 8, 19.5, (i) => upper[i], { keep: true });
    k.flat('roof', PLAN, 19.5);
    k.band('trim', PLAN, 7.6, 8.1, .25, { under: true });
    k.band('trim', PLAN, 0, .7, .1);
    // Arched entrance: voussoirs round the opening and the bronze doorway within.
    const F0 = [-11.55, -13.15], F1 = [11.3, -13.15], U = CX - F0[0];
    k.archivolt('trim', F0, F1, U, 4.8, 1.7, .75, .24, { steps: near ? 12 : 6 });
    for (const s of [-1, 1]) k.block('trim', [CX + s * 2.08, 2.4, -13.27], [.75, 4.8, .24], { skip: 'sb' });
    k.quad('trim', [CX - 1.7, 3.1, -12.2], [CX + 1.7, 3.1, -12.2], [CX + 1.7, 3.45, -12.2], [CX - 1.7, 3.45, -12.2], [0, 0, -1]);
    for (const d of [-.85, 0, .85]) k.quad('trim', [CX + d - .05, 3.45, -12.15], [CX + d + .05, 3.45, -12.15], [CX + d + .05, 6, -12.15], [CX + d - .05, 6, -12.15], [0, 0, -1]);
    // Parapet of the base, on its two front pavilions, sides and rear.
    const parapet = (x, z, w, d) => k.block('stone', [x, 20, z], [w, 1, d], { skip: '' });
    for (const s of [-1, 1]) {
      const x = CX + s * 9.55;
      parapet(x, -12.98, 3.55, .35);
      pinnacle(CX + s * 9.2, -13.05, 20.5, 1, 1.9);
      if (near) k.block('trim', [CX + s * 9.2, 19.75, -13.3], [1.7, 1.1, .2], { skip: 's' });
    }
    parapet(11.1, .4, .35, 26.4);
    parapet(-11.55, -3.6, .35, 18.6);
    parapet(3.2, 13.8, 15.4, .35);
    // Carved sills below the third storey.
    if (near) for (const x of COLS) k.block('trim', [x, 11.75, -13.4], [1.9, .75, .5], { skip: 's' });

    // Shaft: eight storeys, five bays between piers on the front and rear, eight on the flanks.
    const FIVE = [-5.1, -2.55, 0, 2.55, 5.1], MID = (SHAFT.z0 + SHAFT.z1) / 2, EIGHT = spread(8, MID - 10.9, MID + 10.9);
    const SH = spread(8, 20.6, 45.5).map((y) => [y, y + 2.2]);
    tier(SHAFT, 19.5, 48.4, (x0) => rows(FIVE.map((x) => x + CX - x0), SH, 1.3), (x1) => rows(FIVE.map((x) => x1 - CX - x), SH, 1.3), (z, s) => rows(EIGHT.map((q) => (q - z) * s), SH, 1.25));
    k.flat('roof', box(SHAFT), 48.4);
    const PX = [-6.4, -3.83, -1.28, 1.28, 3.83, 6.4];
    for (const x of PX) { pier('x', CX + x, SHAFT.z0, -1, 8.1, 49.3, Math.abs(x) > 6 ? 1.3 : .6); pier('x', CX + x, SHAFT.z1, 1, 19.5, 49.3, Math.abs(x) > 6 ? 1.3 : .6); }
    const PZ = [-12.6, ...EIGHT.slice(1).map((z, i) => (z + EIGHT[i]) / 2), 2 * MID + 12.6];
    for (const s of [-1, 1]) for (const z of PZ) pier('z', z, CX + s * SHAFT.w / 2, s, 19.5, 49.3, .65, .25);
    // Carved spandrel panels at two levels, as on the front.
    if (near) for (const y of [26.95, 30.5]) for (const x of FIVE) k.quad('trim', [CX + x - .65, y - .35, SHAFT.z0 - .12], [CX + x + .65, y - .35, SHAFT.z0 - .12], [CX + x + .65, y + .5, SHAFT.z0 - .12], [CX + x - .65, y + .5, SHAFT.z0 - .12], [0, 0, -1]);
    for (const [y] of [[48]]) k.band('trim', box(SHAFT), y, y + .55, .2, { under: true });
    for (const s of [-1, 1]) for (const z of [SHAFT.z0 + .3, SHAFT.z1 - .3]) pinnacle(CX + s * 7.3, z, 48.9, 1.25, 3.2);
    if (near) for (const x of FIVE.slice(1, 4)) k.block('trim', [CX + x, 48.2, SHAFT.z0 - .4], [1.8, .8, .4], { skip: 's' });

    // Arched storey.
    const ARCH = { arch: true }, sideU = spread(7, -8.4, 8.4), MU = (UPPER.z0 + UPPER.z1) / 2;
    const upperSide = (z, s) => [...rows(sideU.map((q) => (MU + q - z) * s), [[52.4, 56.2]], 1.25, ARCH), ...rows(sideU.map((q) => (MU + q - z) * s), [[49.3, 50.9]], 1.1)];
    const upperEnd = (at) => [...rows([-2.55, 0, 2.55].map(at), [[52.4, 56.2]], 1.45, ARCH), ...rows([-4.6, -2.55, 0, 2.55, 4.6].map(at), [[49.3, 50.9]], 1.15)];
    tier(UPPER, 48.4, 58.8, (x0) => upperEnd((x) => x + CX - x0), (x1) => upperEnd((x) => x1 - CX - x), upperSide);
    k.flat('roof', box(UPPER), 58.8);
    k.band('trim', box(UPPER), 57.9, 58.4, .18, { under: true });
    for (const x of [-5.9, -3.83, -1.28, 1.28, 3.83, 5.9]) for (const [z, o] of [[UPPER.z0, -1], [UPPER.z1, 1]]) { pier('x', CX + x, z, o, 48.4, 59.6, .6); pinnacle(CX + x, z + o * .05, 59.6, .6, 1.8); }
    for (const s of [-1, 1]) for (const q of [-11.3, -7, -4.2, -1.4, 1.4, 4.2, 7, 11.3]) { const z = MU + q; pier('z', z, CX + s * UPPER.w / 2, s, 48.4, 59.6, .6, .25); pinnacle(CX + s * (UPPER.w / 2 + .05), z, 59.6, .55, 1.7); }

    // Crown: small square windows under slender slits, then the pinnacled parapet.
    const MC = (CROWN.z0 + CROWN.z1) / 2, cz = spread(6, -7.2, 7.2);
    const crownEnd = (at) => [...rows([-2.55, 0, 2.55].map(at), [[60.7, 62]], 1), ...rows([-2.55, 0, 2.55].map(at), [[63.6, 66]], .7)];
    const crownSide = (z, s) => [...rows(cz.map((q) => (MC + q - z) * s), [[60.7, 62]], 1), ...rows(cz.map((q) => (MC + q - z) * s), [[63.6, 66]], .7)];
    tier(CROWN, 58.8, 68, (x0) => crownEnd((x) => x + CX - x0), (x1) => crownEnd((x) => x1 - CX - x), crownSide);
    k.flat('roof', box(CROWN), 67.2);
    const lip = offset(box(CROWN), -.35);
    k.walls('stone', [...lip].reverse(), 67.2, 68, null, { keep: true });
    lip.forEach((p, i) => { const o = box(CROWN), j = (i + 1) % lip.length; k.quad('trim', [o[i][0], 68, o[i][1]], [o[j][0], 68, o[j][1]], [lip[j][0], 68, lip[j][1]], [p[0], 68, p[1]], [0, 1, 0]); });
    for (const x of [-4.9, -1.28, 1.28, 4.9]) for (const [z, o] of [[CROWN.z0, -1], [CROWN.z1, 1]]) { pier('x', CX + x, z, o, 62.6, 68.4, .5, .22); pinnacle(CX + x, z + o * .02, 68.4, .5, 1.4); }
    for (const s of [-1, 1]) for (const q of [-9.9, -5.8, -2.9, 0, 2.9, 5.8, 9.9]) pinnacle(CX + s * 5.05, MC + q, 68, .5, 1.5);

    // Steep hipped copper roof, short ridge, lantern cap and finial.
    const foot = rect(9.4, 19.6, CX, MC), top = rect(1.9, 4.6, CX, MC);
    k.loft('copper', foot, 67.3, top, 79);
    k.flat('copper', top, 79);
    k.band('copper', top, 78.7, 79.2, .25, { under: true });
    k.walls('copper', rect(1.2, 3, CX, MC), 79, 80.3);
    k.spire('copper', rect(1.5, 3.3, CX, MC), 80.3, 82);
    for (let i = 0; i < 4; i++) k.beam('copper', [foot[i][0], 67.4, foot[i][1]], [top[i][0], 79.1, top[i][1]], .28);
    // Small dormers on the slopes.
    const dormer = (x, y, z, r) => k.within({ x, y, z, r }, () => { k.block('copper', [0, .55, 0], [1, 1.1, 1.3]); k.spire('copper', rect(1.2, 1.5), 1.1, 1.9); k.quad('bronze', [-.3, .2, -.76], [.3, .2, -.76], [.3, .85, -.76], [-.3, .85, -.76], [0, 0, -1]); });
    const slopeAt = (y, a, b) => a + (b - a) * (y - 67.3) / 11.7;
    for (const x of [-1.6, 1.6]) { dormer(CX + x * .8, 69, MC - slopeAt(69.6, 9.8, 2.3), 0); dormer(CX + x * .8, 69, MC + slopeAt(69.6, 9.8, 2.3), Math.PI); }
    for (const z of [-4.5, 0, 4.5]) { dormer(CX - slopeAt(69.6, 4.7, .95), 69, MC + z, -Math.PI / 2); dormer(CX + slopeAt(69.6, 4.7, .95), 69, MC + z, Math.PI / 2); }
    // Stone chimney stack beside the roof.
    k.walls('stone', rect(1.8, 1.8, CX + 3.4, MC + 6.2), 67.2, 73.5);
    k.flat('trim', rect(1.8, 1.8, CX + 3.4, MC + 6.2), 73.5);
  });
  return k.finish();
}
