import { masonry, outward, offset, rect } from './citadelle-de-quebec-parts.js';
import { SPEC, PALETTES } from './config.js';
import { foundationDepth } from './foundations.js';

// Wall lines: OpenStreetMap; heights and slopes: LiDAR sections (docs). Local metres, +X east, +Z south.
// Every chain is walked clockwise, so the ditch is on the left hand and the yard on the right.
// A section is a list of [metres in from the wall face, height]; the first point is the top of the stone face.
const BASTION = [[0, 8], [3.5, 9.6], [9, 9.2], [15, 8], [18, 4.2], [18, 0]];
const CURTAIN = [[0, 8.2], [3.5, 9.8], [9, 9.4], [14, 8], [17, 4], [17, 0]];
const SOUTH = [[0, 6.4], [3.5, 8.2], [8, 7.6], [13, 5.6], [18, 2], [19, 0]];
const NORTH = [[0, 6], [3.5, 8], [8, 7.4], [12, 5.6], [16, 2], [17, 0]];
const KING = [[0, 6.6], [2.5, 7], [5, 5.6], [8, 3], [12, .8], [13, 0]];
const LEFT = [ // from the cliff at the south, round the west front, to the gate
  [30.3, 150.7, SOUTH], [-4.1, 189.6, SOUTH], [-33.1, 128.7, SOUTH], [-12.5, 100.8, SOUTH], [-77.9, 31, SOUTH],
  [-104.6, 48.8, BASTION], [-163.5, 16.1, BASTION], [-124.1, -27.4, BASTION], [-101.1, -20.1, CURTAIN], [-81.2, -53.8, CURTAIN],
];
const RIGHT = [ // from the gate, round the north front, to the cliff at the east
  [-75.3, -63.7, CURTAIN], [-54.8, -97.8, CURTAIN], [-71.5, -117.3, BASTION], [-53.5, -168.2, BASTION], [7.8, -156, BASTION], [19.4, -130.4, NORTH],
  [109.6, -136.9, NORTH], [117.1, -163.9, KING], [127, -167.4, KING], [212.4, -193.5, KING], [217, -187, KING], [201.5, -140.9, KING],
];
const OUTWORK = [[0, 6], [3.5, 7.4], [9, 7], [13, 5], [16, 1.8], [17, 0]];
const CRESCENT = [[-123.1, 80], [-207.7, 22.1], [-141.8, -56.4]].map((p) => [...p, OUTWORK]);
const RAVELIN = [[0, 5], [2.5, 5.6], [5, 4.6], [8, 1.6], [9.5, .5], [10, 0]];
const RAVELINS = [[[-130.4, -48], [-144.9, -118.9], [-87.6, -119]], [[20.3, -173], [56.9, -218.9], [102.1, -178.7]]].map((c) => c.map((p) => [...p, RAVELIN]));
const PARAPET = [[0, 5.4], [1.1, 5.4], [1.2, 4], [3.5, 3.2], [7.5, .6], [8, 0]];
const MANN = [[121.8, 9.3], [129.2, 15.4], [117.2, 52.6], [104.7, 91.1], [87.7, 102.4], [73.9, 95.8]].map((p) => [...p, PARAPET]);

const RAD = Math.PI / 180;
// Buildings: [x, z, length, depth, turn, eaves, ridge, hip run, roof, storeys, bay, chimneys along the ridge]
const HOUSES = [
  [-52.4, 7.1, 47.3, 16.8, 45, 7.4, 11.8, 8, 'copper', 2, 3.6, 3],      // men's quarters
  [-16.8, 39.1, 39.9, 11.5, 46, 6.8, 10, 5.5, 'copper', 2, 3.8, 2],     // old store
  [25.8, 71.1, 55.2, 11.1, 29, 6.4, 9.4, 5.3, 'copper', 2, 3.8, 2],     // barracks
  [45.4, 114.9, 70.7, 13.6, -45, 7, 11, 6.5, 'slate', 2, 4, 4],         // officers' quarters on the cliff
  [23.9, 103.1, 21.2, 10.8, 107, 4.4, 8, 0, 'copper', 1, 4.4, 0],       // museum, the old powder magazine
  [88, 56.2, 38.2, 12.8, -63, 9.4, 13, 6, 'pale', 3, 3.5, 2],           // the former hospital, now headquarters
  [139.3, -39.6, 102, 15.2, -62.8, 8.3, 12, 7, 'seam', 2, 3.9, 8],      // the residence and officers' mess
  [171.2, -104.4, 42, 11.8, -60.6, 7.4, 10.8, 5.6, 'pale', 2, 4.2, 0],  // its north wing
  [145.8, -119.6, 29.8, 8.5, 53, 6.2, 9.2, 4, 'pale', 2, 3.6, 2],       // the old prison
  [27.8, -103.4, 12.4, 7.2, 90, 3.4, 5.4, 3.4, 'pale', 1, 4, 0],
  [14.9, 87.5, 7.1, 6.8, 18, 4, 6, 3.3, 'copper', 1, 3, 0],
  [102.4, 77.6, 7, 4.8, 1, 4.6, 7, 0, 'pale', 1, 3, 0],
  [170.3, -137.7, 9.2, 5.5, -62, 3.2, 5.2, 2.6, 'pale', 1, 3.2, 0],
  [163.3, -141.8, 4.5, 4, 25, 2.8, 4.4, 1.9, 'pale', 1, 0, 0],
  [-81.9, 8.7, 7.8, 7.5, -36, 3.4, 5.4, 0, 'slate', 1, 3.4, 0],
  [-31.9, 47.6, 6.2, 5.5, 46, 3.2, 5.2, 2.6, 'copper', 1, 3, 0],
];
// Flat-roofed ones: [x, z, length, depth, turn, height]
const FLATS = [[-23.3, 46.5, 22.8, 8.3, 46, 4.6], [111.3, 13.1, 17.9, 10.7, -65, 3.2], [96.1, 60.6, 8.6, 5.9, -65, 4], [26.3, 80.4, 8.1, 4.8, 28, 3.6], [20.5, 114.8, 9.4, 3.1, 17, 5.6], [29.4, 92.4, 6.6, 2.6, 16, 3], [-110.8, 24.9, 5.7, 5.3, 27, 9.4], [-80.8, 42.4, 9.3, 5, 56, 9.6]];

export function create({ detail = 'near' } = {}) {
  const near = detail === 'near';
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'wall', iron: 'slate', seam: 'slate', paving: 'wall' } });

  // ---- ramparts: a stone face, grass over it, and the earth falling to the yard ------------
  /** Point `d` metres in from the wall at vertex i, square to both faces. */
  const inward = (chain, i, d) => {
    const normal = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const m = i > 0 ? normal(chain[i - 1], chain[i]) : normal(chain[i], chain[i + 1]), n = i < chain.length - 1 ? normal(chain[i], chain[i + 1]) : m;
    const s = d / (1 + m[0] * n[0] + m[1] * n[1]);
    return [chain[i][0] + (m[0] + n[0]) * s, chain[i][1] + (m[1] + n[1]) * s];
  };
  function rampart(chain, { slits = 0, crenels = -1, caps = [false, false] } = {}) {
    const rows = chain.map((v, i) => v[2].map(([d, h]) => { const p = inward(chain, i, d); return [p[0], h, p[1]]; }));
    for (let i = 0; i < chain.length - 1; i++) {
      const a = chain[i], c = chain[i + 1], A = rows[i], C = rows[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L;
      const ha = a[2][0][1], hc = c[2][0][1], open = [], pitch = near ? slits : slits * 2;
      if (slits && L > 14) for (let u = pitch / 2 + 1; u < L - 2; u += pitch) open.push({ u, w: near ? 1 : 1.9, y0: 1.6, y1: 3.2, depth: .4, glass: 'glass' });
      k.wall('wall', a, c, 0, ha, open, { top: [[L, hc], [0, ha]] });
      k.beam('trim', [a[0] - uz * -.1, ha - .25, a[1] + ux * -.1], [c[0] - uz * -.1, hc - .25, c[1] + ux * -.1], .5, .5, { caps: true }); // coping
      for (let j = 0; j < A.length - 1; j++) {
        const [p, q, r, s] = [A[j], C[j], C[j + 1], A[j + 1]], drop = Math.max(p[1] - s[1], q[1] - r[1]), run = a[2][j + 1][0] - a[2][j][0], stone = run < .7 && drop > 1.2;
        const hint = stone ? [-uz, .02, ux] : [-uz * .2, 1, ux * .2];
        k.poly(stone ? 'wall' : 'turf', [p, q, r], hint); k.poly(stone ? 'wall' : 'turf', [p, r, s], hint);
      }
      if (near && crenels === i) for (let u = 4; u < L - 2; u += 5.2) { // stone cheeks of the gun embrasures
        const x = a[0] + ux * u - uz * 1.3, z = a[1] + uz * u + ux * 1.3, y = ha + (hc - ha) * u / L;
        k.within({ x, z, r: Math.atan2(uz, ux) }, () => k.block('trim', [0, y + .35, 0], [1.5, 1.5, 2.6]));
      }
    }
    caps.forEach((on, e) => {
      if (!on) return;
      const i = e ? chain.length - 1 : 0, a = chain[e ? i - 1 : 0], c = chain[e ? i : 1], s = e ? 1 : -1, r = rows[i];
      const foot = r[r.length - 1], pts = [[chain[i][0], 0, chain[i][1]], ...r.slice(0, -1), [foot[0], 0, foot[2]]];
      for (let j = 1; j < pts.length - 1; j++) k.poly('wall', [pts[0], pts[j], pts[j + 1]], [(c[0] - a[0]) * s, 0, (c[1] - a[1]) * s]);
    });
  }
  rampart(LEFT, { slits: 7, crenels: 7, caps: [true, true] });
  rampart(RIGHT, { slits: 7, caps: [true, true] });
  rampart(CRESCENT, { caps: [true, true] });
  for (const c of RAVELINS) rampart(c, { caps: [true, true] });
  rampart(MANN, { caps: [true, true] });

  /** An earth-filled outwork: stone faces all round and a grass top. */
  const mound = (points, hw, hc, by) => {
    const ring = outward(points), top = offset(ring, -by);
    k.walls('wall', ring, 0, hw, (i, L) => (L > 20 ? Array.from({ length: Math.floor(L / (near ? 8 : 16)) }, (_, j) => ({ u: (j + .6) * (near ? 8 : 16), w: near ? 1 : 1.9, y0: 1.6, y1: 3.2, depth: .4, glass: 'glass' })) : []));
    k.band('trim', ring, hw - .5, hw, .2);
    k.loft('turf', ring, hw, top, hc); k.flat('turf', top, hc);
  };
  mound([[-126.3, 133.2], [-111.4, 70.5], [-104.9, 74.4], [-84, 88], [-67, 106], [-57, 122], [-50.2, 136.9]], 5.6, 6.8, 3);
  mound([[-62.1, 145.5], [-43.2, 146.1], [-20.2, 188.4], [-12.4, 205.2], [-22.3, 217.27]], 7, 8.2, 3);

  // ---- the gate through the west curtain: an arch between paired pilasters ------------------
  const gx = -78.25, gz = -58.75, turn = Math.atan2(-9.9, 5.9); // along the wall, clockwise
  k.within({ x: gx, z: gz, r: turn }, () => { // local -z looks out over the ditch, +z into the yard
    const W = 5.77, D = 17.6, H = 9.4, arch = { u: W, w: 4.4, y0: 0, y1: 5.2, arch: true, glass: null };
    k.wall('wall', [-W, 0], [W, 0], 0, H, [{ ...arch, depth: D }]);
    k.wall('wall', [W, D], [-W, D], 0, H, [{ ...arch, depth: 0, keepDepth: true }]);
    k.wall('wall', [W, 0], [W, D], 0, H); k.wall('wall', [-W, D], [-W, 0], 0, H);
    k.flat('turf', outward([[-W, 0], [W, 0], [W, D], [-W, D]]), H);
    for (const x of [-4.6, -3.1, 3.1, 4.6]) k.block('trim', [x, 3.1, -.3], [.8, 6.2, .6]);
    k.block('trim', [0, 6.75, -.35], [11, 1.1, .8]);
    k.block('trim', [0, H + .2, -.1], [11.9, .5, .8], { skip: '' });
    k.block('trim', [0, 7.9, -.2], [6.4, 1.2, .5]);
    for (const x of [-3.2, 3.2]) k.block('trim', [x, 3.1, D + .25], [.8, 6.2, .5]);
    k.block('trim', [0, 6.6, D + .3], [8.4, .9, .7]);
  });

  // ---- houses of the garrison ---------------------------------------------------------------
  const panes = (L, storeys, eaves, bay, door) => {
    if (!bay) return [];
    const step = near ? bay : bay * 2, n = Math.max(1, Math.floor((L - 1.4) / step)), s = (L - 1.4) / n, H = eaves / storeys, out = [];
    for (let i = 0; i < n; i++) for (let f = 0; f < storeys; f++) {
      const u = .7 + (i + .5) * s, y = f * H + H * .3;
      if (door && !f && i === Math.floor(n / 2)) out.push({ u, w: 1.7, y0: .05, y1: 2.7, depth: .4, glass: 'glass' }); // over a threshold: the wall below it is whole
      else out.push({ u, w: near ? 1.35 : 2.9, y0: y, y1: y + Math.min(1.9, H * .52), depth: .25, glass: 'glass' });
    }
    return out;
  };
  /** A gable roof flush with its end walls; returns the wall top that follows the roof line. */
  const gabled = (mat, w, d, eaves, ridge) => {
    const over = .45, half = d / 2, y = eaves + ((ridge - eaves) * over) / (half + over);
    k.roof(mat, w, d + 2 * over, eaves, ridge - eaves, { eave: true });
    for (const s of [-1, 1]) for (const e of [-1, 1]) k.poly('house', [[e * w / 2, eaves, s * half], [e * w / 2, eaves, s * (half + over)], [e * w / 2, y, s * half]], [e, 0, 0]);
    return { top: [[d, y], [half, ridge], [0, y]] };
  };
  for (const [x, z, w, d, deg, eaves, ridge, hip, roof, storeys, bay, chimneys] of HOUSES) k.within({ x, z, r: deg * RAD }, () => {
    const X = w / 2, Z = d / 2, gable = hip ? undefined : gabled(roof, w, d, eaves, ridge);
    k.wall('house', [-X, -Z], [X, -Z], 0, eaves, panes(w, storeys, eaves, bay, true));
    k.wall('house', [X, Z], [-X, Z], 0, eaves, panes(w, storeys, eaves, bay, true));
    k.wall('house', [X, -Z], [X, Z], 0, eaves, panes(d, storeys, eaves, bay, false), gable);
    k.wall('house', [-X, Z], [-X, -Z], 0, eaves, panes(d, storeys, eaves, bay, false), gable);
    if (hip) k.roof(roof, w + .9, d + .9, eaves, ridge - eaves, { hip: hip + .3, eave: true });
    if (near && storeys > 1) k.band('trim', rect(w, d), eaves - .45, eaves - .05, .18);
    for (let i = 0; i < chimneys; i++) { const run = w - 2 * hip; k.block('house', [-run / 2 + (run * (i + .5)) / chimneys, ridge + .6, near ? (i % 2 ? 1.1 : -1.1) : 0], [1.5, 3.2, 1.9]); }
  });
  for (const [x, z, w, d, deg, h] of FLATS) k.within({ x, z, r: deg * RAD }, () => k.prism('house', rect(w, d), 0, h, { cap: 'slate' }));

  // drill hall: brick, one tall arched window a bay between full-height piers, flat roof
  k.within({ x: -52.7, z: 86.3, r: 46 * RAD }, () => {
    const W = 51.2, D = 26.9, ring = rect(W, D), bays = (L) => (L > 40 ? 10 : 5);
    k.walls('brick', ring, 0, 10.4, (i, L) => { const n = bays(L); return Array.from({ length: n }, (_, j) => ({ u: (L * (j + .5)) / n, w: near ? 1.7 : 2.1, y0: 1.8, y1: 8.3, arch: true, depth: .45, glass: 'glass' })); });
    for (const e of [-1, 1]) { for (let j = 0; j <= 10; j++) k.block('brick', [-W / 2 + W * j / 10, 4.95, e * (D / 2 + .25)], [1.1, 9.9, .5], { skip: 'bt' }); for (let j = 0; j <= 5; j++) k.block('brick', [e * (W / 2 + .25), 4.95, -D / 2 + D * j / 5], [.5, 9.9, 1.1], { skip: 'bt' }); }
    k.band('trim', ring, 9.9, 10.5, .55, { under: true });
    k.flat('slate', ring, 10.5);
    k.block('house', [16, 11.2, 4], [7, 1.7, 5], { cap: 'slate' });
  });

  // chapel, the old powder magazine: low walls, a big green gable roof, and the stone pyramid of the memorial
  k.within({ x: 12.8, z: -89.6, r: Math.PI / 2 }, () => {
    const X = 15.5, Z = 9.1, E = 2.9, R = 10.6;
    const end = gabled('pale', 2 * X, 2 * Z, E, R);
    const front = [{ u: 9.1, w: 1.3, y0: 5.2, y1: 7.6, arch: true, depth: .35, glass: 'glass' }, { u: 5.6, w: 1.1, y0: 2, y1: 3.9, arch: true, depth: .35, glass: 'glass' }, { u: 12.6, w: 1.1, y0: 2, y1: 3.9, arch: true, depth: .35, glass: 'glass' }, { u: 9.1, w: 1.6, y0: 0, y1: 2.9, arch: true, depth: .35, glass: 'glass' }];
    k.wall('house', [-X, -Z], [X, -Z], 0, E); k.wall('house', [X, Z], [-X, Z], 0, E);
    k.wall('house', [X, -Z], [X, Z], 0, E, front, end);
    k.wall('house', [-X, Z], [-X, -Z], 0, E, front, end);
    k.block('house', [2, R + .5, 1.4], [1.1, 2, 1.1]);
    k.beam('iron', [X, R, 0], [X, R + 2.6, 0], .16, .16, { caps: true }); k.beam('iron', [X, R + 1.9, -.7], [X, R + 1.9, .7], .16, .16, { caps: true });
  });
  k.within({ x: 27.2, z: -73.1, r: 88 * RAD }, () => {
    k.prism('trim', rect(6.6, 5.8), 0, 2.6, { top: false });
    const n = near ? 5 : 2; for (let i = 0; i < n; i++) { const a = 1 - i / n * .86, b = 1 - (i + 1) / n * .86; k.loft('trim', rect(7.2 * a, 6.4 * a), 2.6 + 3.6 * i / n, rect(7.2 * b, 6.4 * b), 2.6 + 3.6 * (i + 1) / n); }
    k.flat('trim', rect(7.2 * .14, 6.4 * .14), 6.2); k.flat('trim', rect(7.2, 6.4), 2.6, false);
  });

  // redoubts: thick walls round an open court
  const redoubt = (points, h, wall, cap) => {
    const ring = outward(points), inner = offset(ring, -wall);
    k.walls('wall', ring, 0, h, (i, L) => (L > 7 ? Array.from({ length: Math.max(1, Math.floor(L / 4.4)) }, (_, j, a) => ({ u: (L * (j + .5)) / Math.max(1, Math.floor(L / 4.4)), w: 1.1, y0: h * .5, y1: h * .5 + 1.7, depth: .35, glass: 'glass' })) : []));
    k.band('trim', ring, h - .5, h, .2);
    k.flat('slate', ring, h, true, [inner.slice().reverse()]);
    k.walls('wall', inner.slice().reverse(), h - 2.4, h, null, { keep: true }); k.flat('turf', inner, h - 2.4);
    if (cap) k.block('house', cap, [6, 2.2, 4]);
  };
  redoubt([[49, -165], [74, -166], [74, -172], [60, -185], [49, -171]], 9.4, 5);
  redoubt([[181, -156], [179, -146], [165, -154], [168, -162], [173, -169], [184, -165]], 6.6, 4.4);
  redoubt([[104, -189], [105, -191], [115, -193], [123, -187], [123, -185], [113, -182]], 8, 3);

  // terrace of the residence over the cliff, with its two solaria
  const deck = outward([[190, -148], [176, -126], [190, -118], [168, -81], [177, -77], [212, -136], [201, -141], [202, -143]]);
  k.prism('wall', deck, 0, 2.8, { cap: 'paving' });
  k.walls('trim', offset(deck, -.1), 2.8, 3.8, null, { keep: true, skip: [] }); k.walls('trim', offset(deck, -.5).reverse(), 2.8, 3.8, null, { keep: true }); k.flat('trim', offset(deck, -.1), 3.8, true, [offset(deck, -.5).reverse()]);
  for (const ring of [[[177.5, -126.5], [181, -132.5], [192, -126.6], [189, -120]], [[181, -98.5], [185, -96], [181, -86.5], [175, -88.5]]]) {
    const r = outward(ring);
    k.walls('house', r, 2.8, 7.6, (i, L) => (L > 5 ? Array.from({ length: Math.floor(L / 2.6) }, (_, j, a) => ({ u: (L * (j + .5)) / Math.floor(L / 2.6), w: 1.9, y0: 3.6, y1: 6.8, depth: .2, glass: 'glass' })) : []));
    k.flat('slate', r, 7.7); k.band('trim', r, 7.2, 7.7, .25, { under: true });
  }

  // guns of the King's Bastion looking over the river
  if (near) for (let i = 0; i < 9; i++) {
    const t = i / 8, x = 211.5 - t * 13, z = -180 + t * 36;
    k.within({ x: x - 1.6, z, r: 17 * RAD }, () => { k.beam('iron', [-1.6, 6.9, 0], [1.9, 7.4, 0], .5, .5, { caps: true }); k.block('iron', [-.6, 5.9, 0], [2.4, 1.6, 1]); });
  }
  const root = k.finish();
  // Full 3D world only: the building layer adds these runs [first vertex, count, metres] while terrain is on, so the same
  // plain wall goes on down to its foundation, and puts the flat model back in Cityscape.
  for (const mesh of root.children) {
    const p = mesh.geometry.attributes.position, runs = [];
    for (let i = 0; i < p.count; i++) {
      const down = p.getY(i) < .001 ? -foundationDepth(p.getX(i), p.getZ(i)) : 0, last = runs[runs.length - 1];
      if (!down) continue;
      if (last && last[0] + last[1] === i && last[2] === down) last[1]++; else runs.push([i, 1, down]);
    }
    if (runs.length) mesh.userData.terrainOffsets = runs;
  }
  return root;
}
