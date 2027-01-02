import * as THREE from 'three';
import { masonry, circle, rect } from './eglise-du-val-de-grace-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the dome at (0, 0), v along the church axis towards the west front (the portico, v = 43), u across
// (positive to the right of someone facing the front). Heights above the datum of the parvis.
const WEST = 38.4, FLOOR = 3, TAU = Math.PI * 2, STEP = TAU / 16;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'stone', clock: 'trim', door: 'glass', iron: 'slate' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Walls by the side they face; openings carry x = the frame coordinate along the wall.
  const south = (mat, v, u0, u1, y0, y1, list = [], opt = {}) => k.wall(mat, [u1, v], [u0, v], y0, y1, list.map((o) => ({ ...o, u: o.x - u0 })), { left: true, ...opt });
  const north = (mat, v, u0, u1, y0, y1, list = [], opt = {}) => k.wall(mat, [u0, v], [u1, v], y0, y1, list.map((o) => ({ ...o, u: u1 - o.x })), { left: true, ...opt });
  const east = (mat, u, v0, v1, y0, y1, list = [], opt = {}) => k.wall(mat, [u, v0], [u, v1], y0, y1, list.map((o) => ({ ...o, u: v1 - o.x })), { left: true, ...opt });
  const west = (mat, u, v0, v1, y0, y1, list = [], opt = {}) => k.wall(mat, [u, v1], [u, v0], y0, y1, list.map((o) => ({ ...o, u: o.x - v0 })), { left: true, ...opt });
  const side = (s) => (s > 0 ? east : west);
  /** Extrude a (u, y) profile from v0 to v1. */
  const extrude = (mat, pts, v0, v1, back = false) => {
    const tris = THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(...p)), []);
    k.poly(mat, pts.map(([u, y]) => [u, y, v1]), [0, 0, 1], tris);
    if (back) k.poly(mat, pts.map(([u, y]) => [u, y, v0]), [0, 0, -1], tris);
    const ccw = THREE.ShapeUtils.area(pts.map((p) => new THREE.Vector2(...p))) > 0 ? 1 : -1;
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; k.quad(mat, [p[0], p[1], v0], [q[0], q[1], v0], [q[0], q[1], v1], [p[0], p[1], v1], [(q[1] - p[1]) * ccw, (p[0] - q[0]) * ccw, 0]); });
  };
  const figure = (x, y, z, h, mat = 'trim') => { const at = (r, t) => [r * h, y + t * h]; k.lathe(mat, x, z, near ? [at(.15, 0), at(.12, .3), at(.095, .55), at(.13, .76), at(.045, .84)] : [at(.14, 0), at(.12, .74), at(.045, .84)], near ? 7 : 4); k.lathe(mat, x, z, [at(.03, .83), at(.065, .91), at(0, 1)], near ? 6 : 4); if (near) for (const s of [-1, 1]) k.block(mat, [x + s * h * .125, y + h * .58, z], [h * .05, h * .3, h * .09], { skip: '' }); };
  const urn = (x, y, z, h, mat = 'trim') => k.lathe(mat, x, z, near ? [[h * .2, y], [h * .1, y + h * .18], [h * .25, y + h * .42], [h * .23, y + h * .52], [h * .08, y + h * .62], [h * .14, y + h * .76], [0, y + h]] : [[h * .2, y], [h * .24, y + h * .48], [0, y + h]], near ? 7 : 4);
  /** Round column with base and flaring Corinthian capital. */
  const column = (x, z, r, y0, y1) => {
    const cap = r * 2.3;
    if (!near) { k.lathe('trim', x, z, [[r, y0], [r * .88, y1 - cap], [r * 1.35, y1]], 5); return; }
    box('trim', x - r * 1.35, x + r * 1.35, z - r * 1.35, z + r * 1.35, y0, y0 + .35, '');
    k.lathe('trim', x, z, [[r * 1.22, y0 + .35], [r, y0 + .7], [r * .86, y1 - cap], [r * .98, y1 - cap + .12], [r * .92, y1 - cap + .2], [r * 1.12, y1 - cap * .55], [r * 1.05, y1 - cap * .45], [r * 1.42, y1 - .22]], 12);
    box('trim', x - r * 1.45, x + r * 1.45, z - r * 1.45, z + r * 1.45, y1 - .22, y1, '');
  };
  const pilaster = (x, v, w, y0, y1, by = .4) => { box('trim', x - w / 2, x + w / 2, v, v + by, y0, y1 - (near ? 1.3 : 0), 'nb'); if (near) { box('trim', x - w / 2 - .12, x + w / 2 + .12, v, v + by + .12, y0, y0 + .6, 'n'); k.loft('trim', rect(w, by, x, v + by / 2), y1 - 1.3, rect(w + .45, by + .3, x, v + by / 2 + .15), y1 - .2); box('trim', x - w / 2 - .25, x + w / 2 + .25, v, v + by + .34, y1 - .2, y1, 'n'); } };
  /** Raking cornices and tympanum of a pediment facing +v. */
  const pediment = (half, y0, y1, v0, v1, mat = 'stone', t = .55) => {
    k.poly(mat, [[-half + .3, y0, v1 - .5], [half - .3, y0, v1 - .5], [0, y1 - .25, v1 - .5]], [0, 0, 1]);
    for (const s of [-1, 1]) extrude('trim', [[s * half, y0], [0, y1 - t], [0, y1], [s * half, y0 + t]], v0, v1);
    if (near) { const L = Math.hypot(half, y1 - y0), n = Math.round(L / .65); for (const s of [-1, 1]) for (let i = 1; i < n; i++) { const f = i / n, x = s * half * (1 - f), y = y0 + (y1 - t - y0) * f; box('trim', x - .14, x + .14, v1 - .5, v1 - .1, y - .25, y + .08, 'nt'); } }
  };
  const dentils = (u0, u1, v, y, d = .35) => { if (!near) return; const n = Math.max(1, Math.round((u1 - u0) / .7)); for (let i = 0; i < n; i++) { const x = u0 + (i + .5) * (u1 - u0) / n; box('trim', x - .15, x + .15, v, v + d, y - .32, y, 'nt'); } };
  const disc = (mat, x, y, z, r, n = 16) => k.poly(mat, circle(r, n).map(([a, b]) => [x + a, y + b, z]), [0, 0, 1]);
  const garland = (x, y, z, w) => { if (!near) return; for (let i = 0; i <= 8; i++) { const t = i / 8 - .5; k.block('trim', [x + t * w, y + t * t * 2.4 - .3, z], [w / 9, .32, .14], { skip: 'n' }); } disc('trim', x, y + .25, z + .09, .34, 10); };

  k.within({ x: 12.1, z: -.3, r: 114 * Math.PI / 180 }, () => {
    // ------------------------------------------------------------------ Steps and podium.
    const risers = near ? 12 : 4;
    for (let i = 0; i < risers; i++) box('shade', -8.4, 8.4, 42.9 + (risers - 1 - i) * 4.8 / risers, 42.9 + (risers - i) * 4.8 / risers, .1 + i * 0, (i + 1) * FLOOR / risers, 'bn');
    for (const s of [-1, 1]) { box('stone', s * 8.4 - .0, s * 8.4 + 0, 42.9, 43, 0, .1); box('stone', Math.min(s * 8.4, s * 10.2), Math.max(s * 8.4, s * 10.2), WEST + .6, 44.6, 0, 2.1); box('trim', Math.min(s * 8.3, s * 10.4), Math.max(s * 8.3, s * 10.4), WEST + .6, 44.8, 2.1, 2.45, 'bn'); }
    box('stone', -8.4, 8.4, WEST, 42.9, 0, FLOOR, 'bn');
    // ------------------------------------------------------------------ Lower storey of the west front.
    const door = { x: 0, w: 3, y0: FLOOR, y1: 9, glass: 'door', depth: .7, keepDepth: false, mull: 1, side: 'door' };
    const niches = [-9.1, 9.1].map((x) => ({ x, w: 1.9, y0: 5.2, y1: 8.9, arch: true, depth: .75, glass: 'shade', keepDepth: true }));
    const wins = [-9.1, 9.1].map((x) => ({ x, w: 1.6, y0: 9.6, y1: 10.9, depth: .35, mull: 2 }));
    south('stone', WEST, -13.2, 13.2, 0, 17.3, [door, ...niches, ...wins]);
    for (const s of [-1, 1]) {
      side(s)('stone', s * 13.2, 35.3, WEST, 0, 17.3);
      box('stone', Math.min(s * 10.2, s * 13.45), Math.max(s * 10.2, s * 13.45), WEST, WEST + .6, 0, FLOOR, 'nb');
      pilaster(s * 11.6, WEST, 1.35, FLOOR, 13.9, .55);
      box('trim', s * 9.1 - 1.25, s * 9.1 + 1.25, WEST, WEST + .7, FLOOR + 1.2, 5.2, 'nb');
      figure(s * 9.1, 5.2, WEST - .2, 2.9);
      if (near) { for (const y of [9.35, 10.95]) box('trim', s * 9.1 - 1.15, s * 9.1 + 1.15, WEST, WEST + .25, y, y + .22, 'n'); garland(s * 9.1, 12.2, WEST + .22, 2.4); k.archivolt('trim', [13.2, WEST], [-13.2, WEST], 13.2 - s * 9.1, 7.95, .95, .28, .25, { steps: 10 }); }
    }
    // Engaged columns beside the portico, then the two pairs of the portico itself.
    for (const s of [-1, 1]) { column(s * 6.75, WEST + .98, .58, FLOOR, 13.9); for (const x of [2.65, 4.55]) { column(s * x, 41.8, .6, FLOOR, 13.9); if (near) pilaster(s * x, WEST, 1.1, FLOOR, 13.9, .3); } }
    if (near) {
      for (const x of [-1.75, 1.75]) box('trim', x - .22, x + .22, WEST, WEST + .25, FLOOR, 9.4, 'nb'); box('trim', -2.1, 2.1, WEST, WEST + .4, 9.4, 10, 'n');
      box('trim', -.09, .09, WEST + .05, WEST + .25, 10.5, 12.6, 'n'); box('trim', -.55, .55, WEST + .05, WEST + .25, 11.75, 11.95, 'n'); for (const s of [-1, 1]) figure(s * 1.05, 10.2, WEST + .25, 1.5);
    }
    // Portico entablature, inscription frieze (plain), pediment and its small lead roof.
    box('trim', -5.6, 5.6, WEST, 42.5, 13.9, 14.6, 'n'); box('stone', -5.45, 5.45, WEST, 42.35, 14.6, 15.55, 'nbt'); box('trim', -5.9, 5.9, WEST, 42.9, 15.55, 16.3, 'n'); dentils(-5.6, 5.6, 42.35, 15.55);
    if (near) for (let i = 0; i < 28; i++) box('shade', -4.7 + i * .34, -4.55 + i * .34, 42.35, 42.45, 14.82, 15.3, 'n');
    pediment(6.1, 16.3, 19, 42.3, 42.95);
    for (const s of [-1, 1]) k.quad('slate', [s * 6, 16.55, 42.4], [0, 18.9, 42.4], [0, 18.9, WEST], [s * 6, 16.55, WEST], [s, 2.4, 0]);
    if (near) { disc('trim', 0, 17.3, 42.52, .6, 10); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.block('trim', [s * (.9 + i * .55), 17.2 - i * .1, 42.5], [.45, .7 - i * .13, .14], { skip: 'n' }); }
    // Side entablature and attic with its garland panels.
    for (const s of [-1, 1]) {
      const a = Math.min(s * 5.6, s * 13.35), b = Math.max(s * 5.6, s * 13.35);
      box('trim', a, b, WEST, WEST + .55, 13.9, 14.55, 'nb'); box('trim', Math.min(s * 5.6, s * 13.8), Math.max(s * 5.6, s * 13.8), WEST - .05, WEST + 1.05, 14.55, 15.2, 'n'); dentils(a + .2, b - .2, WEST, 14.55, .75);
      box('trim', s * 6.75 - .85, s * 6.75 + .85, WEST, WEST + 1.6, 13.9, 15.25, 'nb');
      box('trim', Math.min(s * 7.6, s * 13.5), Math.max(s * 7.6, s * 13.5), WEST - .4, WEST + .4, 17.3, 17.65, '');
      box('trim', s * 12.3 - .65, s * 12.3 + .65, WEST, WEST + (near ? .35 : .55), 15.2, 17.3, 'nbt');
      garland(s * 9.6, 16.5, WEST + .22, 3);
      urn(s * 12.7, 17.65, WEST - .2, 1.9);
      // The great volutes flanking the upper storey.
      // From afar the volute reads by its pale curved edge and its round eye.
      if (!near) {
        const edge = [[10.75, 18.6], [10.7, 19.6], [10.1, 20.6], [9.1, 21.3], [8.5, 22.4], [8.4, 24.2]];
        for (let i = 0; i < edge.length - 1; i++) { const [p, q] = [edge[i], edge[i + 1]]; k.quad('trim', [s * p[0], p[1], WEST + .9], [s * q[0], q[1], WEST + .9], [s * (q[0] - .6), q[1] - .2, WEST + .9], [s * (p[0] - .6), p[1] - .2, WEST + .9], [0, 0, 1]); }
        disc('trim', s * 9.2, 19, WEST + .9, .75, 6);
      }
      const P = [[7.55, 17.55], [9.3, 17.55], ...Array.from({ length: near ? 11 : 5 }, (_, i) => { const t = -Math.PI / 2 + i * Math.PI * 1.15 / (near ? 10 : 4); return [9.25 + 1.45 * Math.cos(t), 19.15 + 1.5 * Math.sin(t)]; }), [9.1, 20.9], [8.45, 21.8], [8.15, 22.9], [8.35, 23.9], [8.2, 24.5], [7.55, 24.5]];
      extrude('stone', P.map(([u, y]) => [s * u, y]), WEST - 1.1, WEST + .35, true);
      if (near) {
        for (let i = 0; i < 2; i++) { const R = [1.15, .6][i]; k.lathe; const ring = circle(R, 18).map(([a2, b2]) => [s * 9.25 + a2, 19.1 + b2]), inner = circle(R - .24, 18).map(([a2, b2]) => [s * 9.25 + a2, 19.1 + b2]); ring.forEach((p, j) => { const q = ring[(j + 1) % 18], c = inner[(j + 1) % 18], d = inner[j]; k.quad('trim', [p[0], p[1], WEST + .48], [q[0], q[1], WEST + .48], [c[0], c[1], WEST + .48], [d[0], d[1], WEST + .48], [0, 0, 1]); }); }
        disc('trim', s * 9.25, 19.1, WEST + .5, .22, 8);
        const rim = [[10.7, 19.6], [10.15, 20.5], [9.1, 21.15], [8.45, 22.1], [8.35, 23.1], [8.5, 24.1]];
        for (let i = 0; i < rim.length - 1; i++) { const [p, q] = [rim[i], rim[i + 1]]; k.quad('trim', [s * p[0], p[1], WEST + .5], [s * q[0], q[1], WEST + .5], [s * (q[0] - .38), q[1] - .1, WEST + .5], [s * (p[0] - .38), p[1] - .1, WEST + .5], [0, 0, 1]); }
      }
    }
    // ------------------------------------------------------------------ Upper storey.
    const UP = WEST - .2;
    const upper = [{ x: 0, w: 2.2, y0: 18.6, y1: 21.4, arch: true, depth: .6, keepDepth: true, mull: 2 }, ...[-5.4, 5.4].map((x) => ({ x, w: 1.5, y0: 18.8, y1: 22.2, arch: true, depth: .6, glass: 'shade', keepDepth: true }))];
    south('stone', UP, -7.6, 7.6, 17.3, 27.2, upper);
    for (const s of [-1, 1]) side(s)('stone', s * 7.6, 35.3, UP, 17.3, 27.2);
    north('stone', 35.3, -7.6, 7.6, 17.3, 27.2);
    for (const s of [-1, 1]) {
      for (const x of [4.25, 6.65]) { box('trim', s * x - .72, s * x + .72, UP, WEST + 1.3, 15.2, 17.9, 'nb'); column(s * x, WEST + .55, .45, 17.9, 25.3); }
      if (near) { pilaster(s * 3.05, UP, .85, 17.6, 25.3, .25); disc('trim', s * 5.4, 23.35, UP + .22, .72, 14); disc('shade', s * 5.4, 23.35, UP + .44, .42, 10); k.archivolt('trim', [7.6, UP], [-7.6, UP], 7.6 - s * 5.4, 21.45, .75, .22, .15, { steps: 8 }); }
      box('trim', s * 1.55 - .2, s * 1.55 + .2, UP, UP + .55, 17.9, 22.2, 'nbt');
    }
    box('trim', -2, 2, UP, UP + .6, 22.2, 22.75, 'n'); extrude('trim', [[-2, 22.75], [2, 22.75], ...(near ? [[1.4, 23.35], [.7, 23.7], [0, 23.82], [-.7, 23.7], [-1.4, 23.35]] : [[0, 23.8]])], UP, UP + (near ? .4 : .55));
    if (near) { k.archivolt('trim', [7.6, UP], [-7.6, UP], 7.6, 20.3, 1.1, .25, .2, { steps: 10 }); disc('trim', 0, 24.45, UP + .1, .62, 14); disc('clock', 0, 24.45, UP + .2, .48, 14); box('iron', -.04, .04, UP + .2, UP + .25, 24.45, 24.8, 'n'); box('iron', 0, .3, UP + .2, UP + .26, 24.42, 24.5, 'n'); }
    box('trim', -7.75, 7.75, UP - .05, WEST + 1.15, 25.3, 26, ''); box('stone', -7.65, 7.65, UP, WEST + 1, 26, 26.55, 'nbt'); box('trim', -8.1, 8.1, UP - .1, WEST + 1.6, 26.55, 27.2, ''); dentils(-7.8, 7.8, WEST + 1, 26.55, .45);
    pediment(8.05, 27.2, 30.5, WEST + .7, WEST + 1.6, 'stone', .65);
    // Arms and two reclining figures in the tympanum.
    disc('trim', 0, 28.35, WEST + 1.2, .7, 12); if (near) { disc('shade', 0, 28.35, WEST + 1.3, .4, 10); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.block('trim', [s * (1 + i * .6), 28.2 - i * .14 + (i % 2) * .12, WEST + 1.2], [.6, .85 - i * .13, .22], { r: s * .2, skip: 'n' }); }
    // Back of the front's gable and its little roof down to the nave.
    k.poly('stone', [[-7.6, 27.2, 35.3], [7.6, 27.2, 35.3], [0, 30.2, 35.3]], [0, 0, -1]);
    for (const s of [-1, 1]) k.quad('slate', [s * 7.9, 27.4, 35.3], [0, 30.3, 35.3], [0, 30.3, WEST + .8], [s * 7.9, 27.4, WEST + .8], [s, 2.6, 0]);
    for (const s of [-1, 1]) k.flat('slate', [[s * 7.6, 35.3], [s * 13.2, 35.3], [s * 13.2, WEST - .1], [s * 7.6, WEST - .1]], 16.75);
    box('iron', -.07, .07, WEST + .9, WEST + 1.04, 30.3, 32); box('iron', -.45, .45, WEST + .9, WEST + 1.04, 31.3, 31.44, '');

    // ------------------------------------------------------------------ Nave, clerestory, aisles.
    const NV0 = 13.7, NV1 = 35.3;
    for (const s of [-1, 1]) {
      const bays = [17.3, 22.9, 28.5, 33.2];
      side(s)('stone', s * 6.8, NV0, NV1, 17.5, 23.6, (near ? bays : [20.1, 30.8]).map((x) => ({ x, w: near ? 2 : 3, y0: 19.2, y1: 22.8, arch: true, depth: .35 })));
      box('trim', Math.min(s * 6.8, s * 7.35), Math.max(s * 6.8, s * 7.35), NV0, NV1, 23.6, 24.1, '');
      k.quad('slate', [s * 7.15, 24.1, NV0], [s * 7.15, 24.1, NV1], [s * 4.7, 27.2, NV1], [s * 4.7, 27.2, NV0], [s, .8, 0]);
      k.quad('slate', [s * 4.7, 27.2, NV0], [s * 4.7, 27.2, NV1], [0, 28.5, NV1], [0, 28.5, NV0], [s * .3, 1, 0]);
      k.poly('stone', [[s * 7.15, 24.1, NV1 - .02], [s * 4.7, 27.2, NV1 - .02], [0, 28.5, NV1 - .02], [0, 24.1, NV1 - .02]], [0, 0, 1]);
      // Aisle wall, its windows, pilaster strips and lean-to roof.
      const aw = [17.2, 22.8, 28.4, 33].map((x) => ({ x, w: 2.2, y0: 6, y1: 12.4, arch: true, depth: .5, mull: 1 }));
      side(s)('stone', s * 13.3, NV0, NV1, 0, 16, aw);
      box('trim', Math.min(s * 13.3, s * 13.75), Math.max(s * 13.3, s * 13.75), NV0, NV1, 16, 16.6, '');
      if (near) for (const x of [14.5, 20, 25.6, 30.8]) box('trim', Math.min(s * 13.3, s * 13.6), Math.max(s * 13.3, s * 13.6), x - .55, x + .55, 0, 16, 'btw'.replace('w', s > 0 ? 'w' : 'e'));
      k.quad('slate', [s * 13.6, 16.6, NV0], [s * 13.6, 16.6, NV1], [s * 6.8, 19.2, NV1], [s * 6.8, 19.2, NV0], [s, 2.6, 0]);
      // Curved buttresses over the aisle roofs, each ending in a vase.
      for (const v of [14.6, 20, 25.6, 31]) {
        const P = [[6.8, 17], [13.3, 16.5], [13.3, 18.4], [12.5, 18.5], [11.2, 18.3], [9.7, 18.9], [8.4, 20.1], [7.6, 21.7], [6.8, 22.3]];
        extrude('trim', P.map(([u, y]) => [s * u, y]), v - .4, v + .4, true);
        if (near) k.within({ x: s * 12.7, z: v }, () => k.lathe('trim', 0, 0, [[.55, 18.45], [.55, 19], [.3, 19.1]], 8));
        urn(s * 12.7, near ? 19.05 : 18.45, v, 1.7);
      }
    }
    // ------------------------------------------------------------------ Crossing block.
    const Q = [[-12.1, -11.5], [-9.4, -11.6], [-9.4, -14], [7.8, -14], [7.8, -12], [11.5, -12], [11.5, -8.3], [13.6, -8.3], [13.6, 8.7], [11.8, 8.7], [11.8, 13.7], [-12.1, 13.7], [-12.1, 9.6], [-13.8, 9.6], [-13.8, -7.6], [-12.1, -7.6]];
    const big = (L, list) => list;
    k.walls('stone', Q, 0, 26.6, (i, L) => (L > 16 ? [-.3, 0, .3].map((f) => ({ u: L / 2 + f * L * (f ? 1 : 0), w: f ? 1.8 : 3, y0: f ? 19.5 : 18.5, y1: f ? 23 : 24.5, arch: true, depth: .5, mull: 1 })) : L > 3.4 ? [{ u: L / 2, w: 1.6, y0: 19.5, y1: 23, arch: true, depth: .4 }] : []));
    k.band('trim', Q, 26.6, 27.5, .55);
    if (near) k.band('trim', Q, 16.2, 16.7, .25);
    k.flat('slate', Q, 27.5);
    for (const s of [-1, 1]) k.within({ x: s * 13.6, z: 0, r: s > 0 ? -Math.PI / 2 : Math.PI / 2 }, () => { pediment(6, 27.5, 30.2, -.5, .55, 'stone', .5); for (const t of [-1, 1]) k.quad('slate', [t * 6, 27.6, -.5], [0, 29.7, -.5], [0, 29.7, -3], [t * 6, 27.6, -3], [t, 2.5, 0]); urn(0, 30.1, 0, 1.6); });
    // Lower corner blocks and low side annexes of the mapped outline.
    for (const [x0, x1, z0, z1] of [[-16.8, -13.8, -15.5, -7.6], [13.6, 16.1, -15.8, -8.3], [-16.7, -13.8, 7.3, 13.7], [13.6, 16.1, 8.7, 13.7]]) { box('stone', x0, x1, z0, z1, 0, 15, 'bt'); box('trim', x0 - .2, x1 + .2, z0 - .2, z1 + .2, 15, 15.6, 'b'); urn((x0 + x1) / 2, 15.6, (z0 + z1) / 2, 2); }
    // Annex with two pyramid roofs on the right of the nave; lean-to on the left.
    box('stone', 13.3, 23.3, 8.7, 27, 0, 7, 'bwtes');
    south('stone', 27, 13.3, 23.3, 0, 7, [15.3, 18.3, 21.3].map((x) => ({ x, w: 1.4, y0: 2, y1: 5, arch: true, depth: .3 })));
    for (const [z0, z1] of [[8.7, 18], [18, 27]]) k.spire('slate', rect(10, z1 - z0, 18.3, (z0 + z1) / 2), 7, 10);
    east('stone', 23.3, 8.7, 27, 0, 7, [11.5, 15.2, 18.9, 22.6].map((x) => ({ x, w: 1.3, y0: 2, y1: 5, arch: true, depth: .3 })));
    box('stone', -16.3, -13.3, 15.2, 23.8, 0, 3.8, 'bte'); k.quad('slate', [-16.4, 3.8, 15.2], [-16.4, 3.8, 23.8], [-13.3, 4.8, 23.8], [-13.3, 4.8, 15.2], [-1, 3, 0]);
    for (const z of [15.2, 23.8]) k.poly('stone', [[-16.3, 3.8, z], [-13.3, 3.8, z], [-13.3, 4.78, z]], [0, 0, z > 20 ? 1 : -1]);

    // ------------------------------------------------------------------ Side buildings with mansards.
    const wing = (x0, x1, z0, z1, eave, top, end) => {
      const xs = []; for (let x = x0 + 2.2; x < x1 - 1.2; x += near ? 3.4 : 5) xs.push(x);
      const rows = (list) => list.flatMap((x) => [{ x, w: near ? 1.7 : 2.3, y0: 2, y1: 6.4, arch: true, depth: .5, mull: 1 }, { x, w: near ? 1.5 : 2.2, y0: 8.2, y1: 11, depth: .5, mull: 1 }, { x, w: near ? 1.3 : 2, y0: 12.2, y1: 14, depth: .25 }]);
      south('stone', z1, x0, x1, 0, eave, rows(xs)); north('stone', z0, x0, x1, 0, eave, rows(xs));
      side(end)('stone', end > 0 ? x1 : x0, z0, z1, 0, eave, rows([(z0 + z1) / 2 - 3, (z0 + z1) / 2 + 3]));
      const cx = (x0 + x1) / 2, w = x1 - x0, cz = (z0 + z1) / 2, d = z1 - z0;
      box('trim', x0 - (end < 0 ? .35 : 0), x1 + (end > 0 ? .35 : 0), z0 - .35, z1 + .35, eave, eave + .5, '');
      const lo = rect(w, d, cx, cz), mid = rect(w - 2.4, d - 2.8, cx - end * -0, cz), mz = eave + .5 + (top - eave - .5) * .75;
      k.loft('slate', lo, eave + .5, mid, mz); k.roof('slate', w - 2.4, d - 2.8, mz, top - mz, { x: cx, z: cz, hip: 1.6 });
      if (near) for (const x of xs) for (const s of [-1, 1]) { const z = cz + s * (d / 2 - .55); box('trim', x - .6, x + .6, z - .35, z + .35, eave + .6, eave + 2.2, s > 0 ? 'bs' : 'bn'); (s > 0 ? south : north)('trim', z + s * .35, x - .6, x + .6, eave + .6, eave + 2.2, [{ x, w: .76, y0: eave + .9, y1: eave + 1.9, depth: .22 }]); }
      for (const x of [x0 + w * .3, x0 + w * .75]) box('stone', x - .5, x + .5, cz - 1.6, cz - .6, top - 1.2, top + 1.4, 'b');
    };
    wing(13.5, 33.1, -5.2, 6.8, 15, 20, 1);
    wing(-24.3, -13.7, -5.4, 7.2, 14.6, 19.2, -1);
    box('stone', 33.1, 35, -8.2, -5.2, 0, 16.6, 'b'); box('stone', 33.1, 35, 5.2, 8.3, 0, 16.6, 'b'); box('stone', 33.1, 35, -5.2, 5.2, 0, 15.5, 'b');
    for (const [a, b] of [[-6.7, 1], [6.75, 1]]) urn(34, 16.6, a, 1.8 * b);
    // Flat low strips beside the right-hand building.
    const arcade = (x0, x1) => { const list = []; for (let x = x0 + 2; x < x1 - 1.2; x += near ? 3.4 : 4.2) list.push({ x, w: near ? 1.7 : 2.1, y0: 1.2, y1: 5.3, arch: true, depth: .4 }); return list; };
    north('stone', -10.1, 16.1, 33, 0, 6.4, arcade(16.1, 33)); box('stone', 16.1, 33, -10.1, -5.2, 0, 6.4, 'bsn'); box('slate', 16.1, 33, -10.15, -5.2, 6.4, 6.75, 'bs');
    south('stone', 8.4, 23.3, 33, 0, 6.4, arcade(23.3, 33)); box('stone', 23.3, 33, 6.8, 8.4, 0, 6.4, 'bns'); box('slate', 23.3, 33, 6.8, 8.45, 6.4, 6.75, 'bn');

    // ------------------------------------------------------------------ Rear chapel of the Sacrament, under its own lead dome.
    const CV = -18.5, CU = -.7;
    north('stone', -24.6, -7.3, 5.9, 0, 15.4, [-4.6, -.7, 3.2].map((x) => ({ x, w: 1.9, y0: 5, y1: 11.5, arch: true, depth: .45, mull: 1 })));
    for (const [s, u] of [[-1, -7.3], [1, 5.9]]) side(s)('stone', u, -24.6, -14, 0, 15.4, [{ x: -19.3, w: 1.9, y0: 5, y1: 11.5, arch: true, depth: .45, mull: 1 }]);
    box('trim', -7.75, 6.35, -25.05, -14, 15.4, 16.4, 'b');
    if (near) for (const x of [-7, -2.65, 1.25, 5.6]) { box('trim', x - .45, x + .45, -24.95, -24.6, 0, 15.4, 'bs'); urn(x, 16.4, -24.6, 1.8); }
    const ring = circle(5.4, near ? 16 : 8, CU, CV);
    k.walls('stone', ring, 16.4, 19.3, (i) => (i % 2 ? [] : [{ u: 2.12 * (near ? .5 : 1), w: near ? 1 : 1.8, y0: 17, y1: 18.6, arch: true, depth: .3 }]));
    k.band('trim', ring, 19.3, 19.9, .35, { lid: true });
    k.lathe('lead', CU, CV, [[5.1, 19.9], [4.8, 21.6], [3.9, 23], [2.4, 24], [1.1, 24.4]], near ? 24 : 10);
    k.lathe('lead', CU, CV, [[1.1, 24.4], [1.1, 25.4], [.75, 25.9], [.25, 26.4], [0, 27]], near ? 10 : 6);

    // ------------------------------------------------------------------ Drum: sixteen bays between buttress pilasters.
    const R = 10.8, drum = circle(R, 16);
    k.prism('stone', circle(11.7, 16), 27.5, 29.1, { cap: 'trim' });
    k.walls('stone', drum, 29.1, 35.4, (i, L) => [{ u: L / 2, w: near ? 2 : 2.2, y0: 29.7, y1: 33.6, depth: .45, mull: near ? 1 : 0, keepDepth: false }]);
    k.band('trim', drum, 35.4, 36.1, .35, { lid: true }); k.band('trim', drum, 36.1, 36.6, .15); k.band('trim', drum, 36.6, 37.3, .8, { lid: true });
    k.prism('stone', circle(10.45, 16), 37.3, 40.4, { top: false });
    k.band('trim', circle(10.45, 16), 40.4, 41.1, .5, { lid: true });
    for (let i = 0; i < 16; i++) {
      const mid = (i + .5) * STEP, at = i * STEP;
      // On the window axis: pediment over the window, medallion on the attic.
      k.within({ r: mid - Math.PI / 2 }, () => {
        const f = R * Math.cos(STEP / 2);
        if (near) {
          box('trim', -1.35, 1.35, f, f + .35, 33.8, 34.15, 'n'); extrude('trim', i % 2 ? [[-1.35, 34.15], [1.35, 34.15], [0, 35]] : [[-1.35, 34.15], [1.35, 34.15], [.8, 34.7], [0, 34.92], [-.8, 34.7]], f - .02, f + .25);
          box('trim', -1.2, 1.2, f, f + .25, 29.35, 29.65, 'n');
          const a = 10.45 * Math.cos(STEP / 2) + .23; disc('trim', 0, 38.85, a, .95, 14); disc('shade', 0, 38.85, a + .22, .55, 10);
        }
      });
      // On the pier axis: paired-looking Corinthian buttress, broken entablature, console and flaming urn.
      k.within({ r: at - Math.PI / 2 }, () => {
        box('stone', -.95, .95, 10.5, 11.9, 29.1, 30.25, 'nb');
        box('trim', -.68, .68, 10.6, 11.75, 30.25, near ? 34.1 : 35.4, 'nb');
        if (near) { k.loft('trim', rect(1.36, 1.15, 0, 11.175), 34.1, rect(1.8, 1.5, 0, 11.28), 35.2); box('trim', -.98, .98, 10.6, 12.1, 35.2, 35.4, 'n'); box('stone', -1, -.75, 10.5, 11.25, 30.25, 35.2, 'nbt'); box('stone', .75, 1, 10.5, 11.25, 30.25, 35.2, 'nbt'); }
        box('trim', -.95, .95, 10.6, 12.05, 35.4, 36.55, 'nb'); box('trim', -1.2, 1.2, 10.6, 12.45, 36.55, 37.35, 'n');
        // Console against the attic.
        const P = [[10.3, 37.35], [12, 37.35], [11.95, 37.9], [11.3, 38.3], [10.95, 39.2], [11.05, 40.1], [10.75, 40.45], [10.3, 40.45]];
        if (near) k.within({ r: -Math.PI / 2 }, () => extrude('trim', P, -.35, .35, true)); else box('trim', -.35, .35, 10.3, 11.2, 37.35, 40.4, 'nb');
        urn(0, 41.1, 10.55, 3.1);
      });
    }
    // ------------------------------------------------------------------ Dome: lead shell, sixteen ribs, lucarnes.
    const PROF = [[10.2, 41.1], [10.15, 43], [9.8, 45], [9.05, 47.2], [7.95, 49.2], [6.5, 50.9], [4.9, 52.1], [3.3, 53]];
    k.lathe('lead', 0, 0, near ? PROF : PROF.filter((_, i) => i % 2 === 0 || i === 7), near ? 48 : 16);
    const radiusAt = (y) => { let i = 0; while (i < PROF.length - 2 && PROF[i + 1][1] < y) i++; const [r0, y0] = PROF[i], [r1, y1] = PROF[i + 1]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); };
    for (let i = 0; i < 16; i++) {
      k.within({ r: i * STEP - Math.PI / 2 }, () => {
        const w = (r) => near ? .1 + r * .026 : .16 + r * .034, up = near ? .22 : .4;
        for (let j = 0; j < PROF.length - 1; j++) {
          const [r0, y0] = PROF[j], [r1, y1] = PROF[j + 1], a = r0 + up, b = r1 + up;
          k.quad('rib', [-w(r0), y0, a], [w(r0), y0, a], [w(r1), y1 + .08, b], [-w(r1), y1 + .08, b], [0, .4, 1]);
          if (near) for (const s of [-1, 1]) k.quad('rib', [s * w(r0), y0, a], [s * w(r0), y0, r0 - .15], [s * w(r1), y1 + .08, r1 - .15], [s * w(r1), y1 + .08, b], [s, 0, 0]);
        }
      });
      k.within({ r: (i + .5) * STEP - Math.PI / 2 }, () => {
        const low = i % 2 === 0, y = low ? 46 : 50.2, z = radiusAt(y) * Math.cos(Math.PI / 48), h = low ? 1.5 : 1.05, hw = low ? .72 : .5;
        if (!near && !low) return;
        if (near) box('stone', -hw, hw, z - 1, z + .2, y, y + h, 'nb'); else box('glass', -hw, hw, z - 1, z + .3, y, y + h, 'nb');
        k.poly('trim', [[-hw - .18, y + h, z + .5], [hw + .18, y + h, z + .5], [0, y + h + .65, z + .5]], [0, 0, 1]);
        for (const s of [-1, 1]) k.quad('lead', [s * (hw + .18), y + h, z + .5], [0, y + h + .65, z + .5], [0, y + h + .65, z - 1.4], [s * (hw + .18), y + h, z - 1.4], [s, 1, 0]);
        if (near) disc('glass', 0, y + h * .52, z + .45, hw * .62, 10);
      });
    }
    // ------------------------------------------------------------------ Lantern, ball and cross.
    k.prism('trim', circle(3.6, near ? 16 : 8), 52.7, 53.5, { bottom: true, cap: 'lead' });
    if (near) { for (const [x, z] of circle(3.45, 24)) box('iron', x - .06, x + .06, z - .06, z + .06, 53.5, 54.7, 'b'); k.band('iron', circle(3.45, 24), 54.55, 54.72, .08, { lid: true }); }
    else k.walls('iron', circle(3.45, 8), 53.5, 54.2);
    const oct = circle(2.05, 8, 0, 0, TAU / 16);
    k.walls('stone', oct, 53.5, 57.2, (i, L) => [{ u: L / 2, w: .95, y0: 53.9, y1: 56.7, arch: true, depth: .4, glass: 'glass', keepDepth: true }]);
    for (let i = 0; i < 8; i++) { const a = TAU / 16 + i * TAU / 8, x = Math.cos(a) * 2.4, z = Math.sin(a) * 2.4; if (near) { k.column('rib', x, z, .22, 53.5, 57.2, { seg: 6 }); urn(Math.cos(a) * 2.45, 57.9, Math.sin(a) * 2.45, 1.3, 'lead'); } else box('rib', x - .24, x + .24, z - .24, z + .24, 53.5, 57.2); }
    k.prism('rib', circle(2.75, 8, 0, 0, TAU / 16), 57.2, 57.9, { bottom: true, cap: 'lead' });
    k.lathe('lead', 0, 0, [[2.05, 57.9], [1.75, 58.6], [1, 59.1], [.62, 59.8], [.42, 60.4], [.25, 60.6]], near ? 16 : 8);
    k.lathe('rib', 0, 0, [[.25, 60.55], [.45, 60.85], [.25, 61.1], [.08, 61.15]], near ? 10 : 6);
    box('iron', -.09, .09, -.09, .09, 61.1, 62, 'b'); box('iron', -.55, .55, -.08, .08, 61.55, 61.7, '');

    // ------------------------------------------------------------------ Four turrets round the foot of the dome.
    for (const [x, z] of [[-9.7, -10.1], [9.7, -10.1], [-9.9, 10.9], [9.5, 10.9]]) k.within({ x, z }, () => {
      k.prism('stone', circle(2.1, 8, 0, 0, TAU / 16), 27.5, 29.6, { top: false }); k.prism('trim', circle(2.3, 8, 0, 0, TAU / 16), 29.6, 30, { bottom: true });
      const t = circle(1.62, 8, 0, 0, TAU / 16);
      k.walls('stone', t, 30, 33.1, (i, L) => (i % 2 ? [{ u: L / 2, w: .8, y0: 30.6, y1: 32.7, arch: true, depth: .3, glass: 'glass', keepDepth: true }] : [{ u: L / 2, w: .8, y0: 30.6, y1: 32.7, arch: true, depth: .3, glass: 'glass', keepDepth: true }]));
      if (near) for (const [a, b] of circle(1.85, 8)) k.column('trim', a, b, .18, 30, 33.1, { seg: 5 });
      k.prism('trim', circle(2.1, 8, 0, 0, TAU / 16), 33.1, 33.7, { bottom: true });
      k.lathe('lead', 0, 0, [[1.65, 33.7], [1.98, 34.4], [1.8, 35.1], [1.2, 35.8], [.5, 36.3], [.22, 36.6]], near ? 16 : 6);
      k.lathe('rib', 0, 0, [[.22, 36.55], [.36, 37], [.1, 37.4], [0, 38.1]], near ? 8 : 4);
    });
  });
  return k.finish();
}
