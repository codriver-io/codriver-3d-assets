import * as THREE from 'three';
import { masonry, bays, circle, rect } from './chateau-des-ducs-de-bretagne-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the asset frame itself (x east, z south), metres from the origin; y=0 = street at the entrance bridge.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { cream: 'tufa', wood: 'glass', iron: 'slate' } }), { near } = k;
  const hyp = Math.hypot;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  /** Open polyline moved `by` to its outside (the left hand, walking the points). */
  const shift = (pts, by) => pts.map((p, i) => {
    const nrm = (a, b) => { const l = hyp(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
    const a = i ? nrm(pts[i - 1], p) : nrm(p, pts[i + 1]), b = i < pts.length - 1 ? nrm(p, pts[i + 1]) : a, s = Math.max(.45, 1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] + (a[0] + b[0]) * by / s, p[1] + (a[1] + b[1]) * by / s];
  });
  const strip = (mat, A, ya, B, yb, hint) => { for (let i = 0; i < A.length - 1; i++) { const d = [A[i + 1][0] - A[i][0], A[i + 1][1] - A[i][1]], l = hyp(...d), n = [d[1] / l, -d[0] / l]; k.quad(mat, [A[i][0], ya, A[i][1]], [A[i + 1][0], ya, A[i + 1][1]], [B[i + 1][0], yb, B[i + 1][1]], [B[i][0], yb, B[i][1]], hint(n)); } };
  const out = (n) => [n[0], .05, n[1]], inn = (n) => [-n[0], .05, -n[1]], up = () => [0, 1, 0], dn = () => [0, -1, 0];
  /** Curtain wall: battered foot, corbelled parapet, walkway behind. */
  function curtain(pts, h, { t = 3, ends = true } = {}) {
    const O = shift(pts, 0), F = shift(pts, .7), P = shift(pts, .5), Q = shift(pts, -.25), I = shift(pts, -t), top = h + 1.2;
    strip('granite', F, 0, O, 2.4, out); strip('quoin', shift(pts, near ? .24 : .55), 2.4, shift(pts, near ? .24 : .55), 2.8, out); strip('quoin', shift(pts, near ? .24 : .55), 2.8, O, 2.8, up); strip('granite', O, 2.4, O, h - .7, out);
    strip('quoin', O, h - .7, P, h - .7, dn); strip('granite', P, h - .7, P, top, out); strip('quoin', P, top, Q, top, up); strip('granite', Q, h, Q, top, inn);
    strip('quoin', Q, h, I, h, up); strip('granite', I, 0, I, h, inn);
    if (ends) for (const [i, j] of [[0, 1], [pts.length - 1, pts.length - 2]]) { const e = [pts[i][0] - pts[j][0], 0, pts[i][1] - pts[j][1]]; k.quad('granite', [O[i][0], 0, O[i][1]], [I[i][0], 0, I[i][1]], [I[i][0], h, I[i][1]], [O[i][0], h, O[i][1]], e); }
    for (let i = 0; i < pts.length - 1; i++) {
      const a = O[i], b = O[i + 1], l = hyp(b[0] - a[0], b[1] - a[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]);
      k.within({ x: a[0], z: a[1], r }, () => {
        const cb = near ? .25 : .55; for (let u = 1; u < l - .6; u += near ? 1.3 : 3) box('quoin', u - cb, u + cb, near ? -.46 : -.52, 0, h - 1.5, h - .7, 's t');
        const n = Math.floor(l / (near ? 4 : 8)); for (let j = 0; j < n; j++) { const u = (j + .5) * l / n; box('glass', u - .35, u + .35, -.75, -.5, h + .15, h + .7, 'sb'); }
      });
    }
  }
  /** Round tower with a corbelled, crenellated or plain crown and an open terrace. */
  function tower(x, z, r, h, { crenel = false, slits = 2 } = {}) {
    const seg = near ? 28 : 14, top = h + (crenel ? .5 : 1.2);
    k.lathe('granite', x, z, [[r + .8, 0], [r, 2.6], [r, h - 1]], seg, { crisp: true });
    k.lathe('quoin', x, z, [[r, h - 1], [r + .6, h - .35]], seg, { crisp: true });
    k.lathe('granite', x, z, [[r + .6, h - .35], [r + .6, top]], seg, { crisp: true });
    const ring = (rr) => circle(rr, seg, x, z);
    for (let i = 0; i < seg; i++) { const a = ring(r + .6), b = ring(r - .4), j = (i + 1) % seg; k.quad('quoin', [a[i][0], top, a[i][1]], [a[j][0], top, a[j][1]], [b[j][0], top, b[j][1]], [b[i][0], top, b[i][1]], [0, 1, 0]); k.quad('granite', [b[i][0], h, b[i][1]], [b[j][0], h, b[j][1]], [b[j][0], top, b[j][1]], [b[i][0], top, b[i][1]], [x - b[i][0], 0, z - b[i][1]]); }
    k.flat('quoin', ring(r - .4), h);
    if (crenel) for (let i = 0; i < 14; i++) { const t = i / 14 * Math.PI * 2; k.block('granite', [x + Math.cos(t) * (r + .1), top + .7, z + Math.sin(t) * (r + .1)], [.95, 1.4, r * .26], { r: t }); }
    const nc = near ? 40 : 16; for (let i = 0; i < nc; i++) { const t = i / nc * Math.PI * 2; k.block('quoin', [x + Math.cos(t) * (r + .2), h - 1.35, z + Math.sin(t) * (r + .2)], near ? [.45, .7, .4] : [.9, .9, 1.1], { r: t, skip: 'wt' }); }
    if (near) for (let j = 0; j < slits; j++) for (let i = 0; i < 8; i++) { const t = i / 8 * Math.PI * 2 + j * .4; k.block('glass', [x + Math.cos(t) * (r + .14), 4 + j * (h - 7) / Math.max(1, slits), z + Math.sin(t) * (r + .05)], [.16, 1.1, .5], { r: t, skip: 'wb' }); }
  }
  /** Slab cut to the profile [[u, y]...] between two planes across axis x. */
  function slab(mat, x0, x1, pts) {
    const tris = THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(...p)), []);
    k.poly(mat, pts.map(([u, y]) => [x0, y, u]), [-1, 0, 0], tris); k.poly(mat, pts.map(([u, y]) => [x1, y, u]), [1, 0, 0], tris);
    const area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], s = area > 0 ? 1 : -1, hint = [0, -(q[0] - p[0]) * s, (q[1] - p[1]) * s]; k.quad(mat, [x0, p[1], p[0]], [x1, p[1], p[0]], [x1, q[1], q[0]], [x0, q[1], q[0]], hint); });
  }
  /** Stepped gable profile over u0..u1. */
  const stepped = (u0, u1, base, eave, peak, n = 4) => { const c = (u0 + u1) / 2, half = (u1 - u0) / 2, du = (half - .5) / n, dy = (peak - eave) / n, L = [[u0, base]]; for (let i = 0; i < n; i++) L.push([u0 + i * du, eave + (i + 1) * dy], [u0 + (i + 1) * du, eave + (i + 1) * dy]); const R = L.slice(1).reverse().map(([u, y]) => [2 * c - u, y]); return [...L, ...R, [u1, base]]; };
  const chimney = (x, z, y0, y1, w = 1.6, d = 1) => { box('brick', x - w / 2, x + w / 2, z - d / 2, z + d / 2, y0, y1); if (near) box('quoin', x - w / 2 - .15, x + w / 2 + .15, z - d / 2 - .15, z + d / 2 + .15, y1, y1 + .3, ''); };
  const pinnacle = (mat, x, z, y, h, r = .22) => k.lathe(mat, x, z, [[r, y], [r * .8, y + h * .45], [r * 1.4, y + h * .5], [0, y + h]], near ? 5 : 3, { facet: true });
  const roofX = (x0, x1, d, eave, ridge, hw = 0, he = 0, over = .35) => { const A = [x0, eave, -over], B = [x1, eave, -over], C = [x1, eave, d + over], D = [x0, eave, d + over], r0 = [x0 + hw, ridge, d / 2], r1 = [x1 - he, ridge, d / 2]; k.quad('slate', A, B, r1, r0, [0, 1, -1]); k.quad('slate', D, C, r1, r0, [0, 1, 1]); if (hw) k.poly('slate', [A, D, r0], [-1, .5, 0]); if (he) k.poly('slate', [B, C, r1], [1, .5, 0]); if (near) box('iron', x0 + hw, x1 - he, d / 2 - .12, d / 2 + .12, ridge - .05, ridge + .25, ''); };
  /** Tall stone dormer standing on the eaves (front toward -z): window, sharp gable, pinnacles. */
  function dormer(x, eave, w, h, mat = 'tufa', ornate = true) {
    const z0 = -.55, z1 = 2.6, sp = eave + h * .56;
    k.wall(mat, [x - w / 2, z0], [x + w / 2, z0], eave, sp, [{ u: w / 2, w: w * .62, y0: eave + .5, y1: sp - .35, depth: .3, mull: 1 }], { keepDepth: true });
    k.wall(mat, [x - w / 2, z1], [x - w / 2, z0], eave, sp); k.wall(mat, [x + w / 2, z0], [x + w / 2, z1], eave, sp);
    const tip = eave + h; k.poly(mat, [[x - w / 2, sp, z0], [x + w / 2, sp, z0], [x, tip, z0]], [0, 0, -1]);
    k.quad('slate', [x - w / 2, sp, z0], [x, tip, z0], [x, tip, z1 + 1.2], [x - w / 2, sp, z1], [-1, 1, 0]); k.quad('slate', [x + w / 2, sp, z0], [x, tip, z0], [x, tip, z1 + 1.2], [x + w / 2, sp, z1], [1, 1, 0]);
    if (ornate) { for (const s of [-1, 1]) pinnacle(mat, x + s * (w / 2 + .22), z0 + .1, eave, h * .86, .24); pinnacle(mat, x, z0 + .15, tip - .35, 1.6, .18);
      if (near) for (const s of [-1, 1]) for (let i = 1; i < 4; i++) k.block(mat, [x + s * w / 2 * (1 - i / 4), sp + (tip - sp) * i / 4 + .12, z0 + .1], [.26, .4, .26], { skip: 'b' }); }
  }
  /** A range in a local frame: front (z=0, facing -z) from a to b, depth d behind. */
  function range(a, b, d, eave, ridge, o, extra) {
    const L = hyp(b[0] - a[0], b[1] - a[1]);
    k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => {
      const mat = o.mat || 'tufa', win = [];
      for (const [y0, y1, big, small] of o.floors) o.bays.forEach(([p, wide]) => win.push({ u: p * L, w: wide ? big : small, y0, y1, depth: .45, mull: wide ? 1 : 0, keepDepth: false, glass: y0 < .2 ? 'wood' : 'glass' }));
      const faces = [[[0, 0], [L, 0], win], [[L, d], [0, d], o.back === false ? [] : bays(o.bays.length, 0, L, { w: 1.3, y0: eave - 3.4, y1: eave - 1.2, depth: .25 })]];
      for (const [p, q, list] of faces) k.wall(mat, p, q, 0, eave, list);
      if (near) for (const w of win) if (w.y0 > .5) { box(mat, w.u - w.w / 2 - .18, w.u + w.w / 2 + .18, -.24, 0, w.y1, w.y1 + .22, 's'); box(mat, w.u - w.w / 2 - .18, w.u + w.w / 2 + .18, -.26, 0, w.y0 - .2, w.y0, 's'); if (o.accolade && w.y1 < eave - 3) pinnacle(mat, w.u, -.14, w.y1 + .2, .8, .16); }
      const ends = (x, p, q) => { if (o.hip) k.wall(mat, p, q, 0, eave, []); else k.wall(mat, p, q, 0, eave, near ? [{ u: d / 2, w: 1.4, y0: eave - 3, y1: eave - 1, depth: .25 }] : [], { top: [[d, eave], [d / 2, ridge], [0, eave]] }); };
      ends(0, [0, d], [0, 0]); ends(L, [L, 0], [L, d]);
      roofX(0, L, d, eave, ridge, o.hip || 0, o.hip || 0, o.hip ? .35 : 0);
      box('quoin', o.hip ? -.3 : 0, o.hip ? L + .3 : L, near ? -.5 : -.65, 0, eave - .45, eave, 's'); if (o.hip) box('quoin', -.3, L + .3, d, d + (near ? .45 : .65), eave - .45, eave, 'n');
      extra?.(L, d);
    });
  }

  // ---- Courtyard.
  k.flat('sand', [[-60, -31], [-52, -46], [-40, -54], [-16, -54], [1, -54], [50, -51], [52, -34], [40, 12], [35, 22], [10, 34], [-30, 58], [-44, 62], [-55, 40], [-65, 14], [-66, -2], [-63, -22]], .12);

  // ---- Curtain walls, clockwise from the north-west, and their towers.
  curtain([[-55, -45], [-57, -54], [-55, -61]], 7);
  tower(-50, -58, 7, 7, { slits: 1 });
  curtain([[-43.5, -59], [-30, -58], [-16, -57]], 8.2);
  curtain([[-16, -55], [-19.5, -62], [-21, -69], [0, -76], [-1, -62], [0, -56]], 8.8, { t: 2.4 });
  k.flat('quoin', [[-17, -56], [-19, -66], [-2, -72], [-2.5, -56]], 8.75);
  curtain([[0, -56], [28, -55], [52, -53]], 9.4);
  curtain([[52, -53], [70, -55], [76, -55], [80.5, -53], [83.5, -49], [85, -44], [84, -37], [80, -33], [73, -31.5], [55, -32]], 10.5);
  k.flat('quoin', [[52, -51], [70, -53], [79, -51], [83, -45], [81, -37], [73, -33.5], [54, -34]], 10.45);
  curtain([[55, -32], [49, -9], [43, 13.5]], 9.8);
  tower(39.5, 21, 7.2, 11.2, { slits: 1 });
  curtain([[33, 25.5], [10, 37], [-14, 51], [-31, 61], [-39, 65]], 8.4);
  tower(-45.5, 68, 7.2, 9, { slits: 1 });
  curtain([[-52, 63], [-53.5, 53], [-58, 40], [-63, 28.5]], 11.5);
  tower(-76.5, 22, 9.3, 14.4, { crenel: true });
  curtain([[-61, -32], [-55.5, -41], [-55, -45]], 11);

  // ---- Grand Gouvernement moat side between the middle drum and the terrace tower: machicolation, white storey.
  const moat = [[-73, 13], [-73.5, 5], [-73, -3]];
  curtain(moat, 13.6, { t: 3 });
  { const A = shift(moat, -.3), I = shift(moat, -3); strip('tufa', A, 13.6, A, 17.4, out); strip('tufa', I, 13.6, I, 17.4, inn);
    strip('slate', shift(moat, 0), 17.3, shift(moat, -2.2), 21, up); strip('slate', shift(moat, -2.2), 21, shift(moat, -5), 17.4, up);
    for (const [z, x] of [[1.5, -73.2], [8.5, -73.2]]) { box('glass', x + .16, x + .3, z - .5, z + .5, 15.2, 16.6, 'e'); box('tufa', x - .4, x + .5, z - .8, z + .8, 16.9, 18.6); k.spire('slate', rect(1.2, 1.9, x + .05, z), 18.6, 20.2); } }

  // ---- The two entrance drum towers (Boulangerie, Pied-de-Biche) with white upper storey, slate skirt, gables.
  for (const [x, z, r, peak] of [[-64, -27.5, 6.8, 28.4], [-69.5, -8.5, 6.8, 29]]) {
    const seg = near ? 28 : 14;
    k.lathe('granite', x, z, [[r + .9, 0], [r + .1, 3], [r, 13.6]], seg, { crisp: true });
    k.lathe('quoin', x, z, [[r, 13.6], [r + .75, 14.9], [r + .75, 16]], seg, { crisp: true });
    k.lathe('tufa', x, z, [[r + .35, 16], [r + .35, 18.3]], seg, { crisp: true });
    for (let i = 0; i < seg; i++) { const a = circle(r + .75, seg, x, z), b = circle(r + .35, seg, x, z), j = (i + 1) % seg; k.quad('quoin', [a[i][0], 16, a[i][1]], [a[j][0], 16, a[j][1]], [b[j][0], 16, b[j][1]], [b[i][0], 16, b[i][1]], [0, 1, 0]); }
    k.lathe('slate', x, z, [[r + .8, 18.2], [1.6, 23.6], [0, 23.7]], near ? 16 : 10, { facet: true, crisp: true });
    const nm = near ? 34 : 16; for (let i = 0; i < nm; i++) { const t = i / nm * Math.PI * 2; k.block(near ? 'quoin' : 'glass', [x + Math.cos(t) * (r + .3), 13.9, z + Math.sin(t) * (r + .3)], near ? [.55, 1.1, .42] : [1.1, 1.3, 1], { r: t, skip: 'wt' }); }
    for (let i = 0; i < 10; i++) { const t = i / 10 * Math.PI * 2; k.block('glass', [x + Math.cos(t) * (r + .36), 17.1, z + Math.sin(t) * (r + .36)], [.12, 1, .9], { r: t, skip: 'wb' }); }
    // Ducal arms carved on the moat face (a white panel).
    k.within({ x, z, r: z < -20 ? .25 : -.1 }, () => { if (!near) { box('quoin', -r - .55, -r + .3, -1.35, 1.35, 9.2, 12.8, 'e'); box('slate', -r - 1.05, -r - .55, -.75, .75, 9.9, 12.1, 'e'); } else box('tufa', -r - .22, -r + .3, -1.5, 1.5, 9, 13, 'e'); if (near) { box('quoin', -r - .48, -r - .22, -.9, .9, 9.8, 12, 'eb'); box('granite', -r - .72, -r - .48, -.5, .5, 10.3, 11.6, 'e'); pinnacle('tufa', -r - .25, 0, 13, 1.2, .35); } });
    // Stepped white gable over the drum and the steep roof running back into the range.
    const gx = x - 1.8, back = -54;
    slab('tufa', gx, gx + .8, stepped(z - 4.4, z + 4.4, 18.4, 21.8, peak, near ? 4 : 5));
    for (const s of [-1, 1]) { k.quad('slate', [gx + .8, 21.4, z + s * 4.5], [back, 21.4, z + s * 4.5], [back, peak - .8, z], [gx + .8, peak - .8, z], [0, 1, s]); k.wall('tufa', s < 0 ? [gx + .8, z - 4.3] : [back, z + 4.3], s < 0 ? [back, z - 4.3] : [gx + .8, z + 4.3], 17, 21.5); }
    k.poly('tufa', [[back, 21.4, z - 4.5], [back, 21.4, z + 4.5], [back, peak - .8, z]], [1, 0, 0]);
    for (const zz of [z - 1.5, z + 1.5]) box('glass', gx - (near ? .26 : .55), gx, zz - (near ? .45 : .65), zz + (near ? .45 : .65), near ? 21 : 20.6, 22.8, 'e'); if (!near) box('glass', gx - .55, gx, z - .5, z + .5, 24, 25.6, 'e');
    chimney(gx + .5, z, peak - .3, peak + 2.6, .9, 1.1); chimney(x + 5.5, z + (z < -20 ? 3 : -3), 22, 29, 1.2, 1.7);
  }
  // Gate between the drums: arched passage, white armorial panel, machicolation, gatehouse and lantern.
  { const a = [-65, -14.6], b = [-66, -21.6];
    k.wall('granite', a, b, 0, 14.6, [{ u: 3.5, w: 3.8, y0: 0, y1: 6, arch: true, pointed: false, glass: 'wood', depth: 1.4, keepDepth: true }]);
    k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { if (!near) { box('quoin', 1.7, 5.3, -.55, 0, 7.4, 12.2, 's'); box('slate', 2.5, 4.5, -1.05, -.55, 8.3, 11.3, 's'); } else box('tufa', 1.5, 5.5, -.35, 0, 7.2, 12.4, 's'); if (near) { box('quoin', 2.3, 4.7, -.62, -.35, 8.2, 11, 's'); box('granite', 2.9, 4.1, -.86, -.62, 8.8, 10.5, 's'); for (const u of [1.5, 3.5, 5.5]) pinnacle('tufa', u, -.3, 12.4, u === 3.5 ? 1.7 : 1.1, .25); } box('quoin', 0, 7.1, -.8, 0, 14.6, 15.8, 's'); });
    k.wall('tufa', a, b, 15.8, 20.5, bays(2, 0, 7.1, { w: 1.1, y0: 17.2, y1: 19.2, depth: .25 }));
    for (const s of [-1, 1]) k.quad('slate', [-65.9 + (s > 0 ? 1.8 : 0), s > 0 ? 24 : 20.4, -21.6], [-65 + (s > 0 ? 1.8 : 0), s > 0 ? 24 : 20.4, -14.6], [-58, s > 0 ? 22 : 24, -14.6], [-58, s > 0 ? 22 : 24, -21.6], [s * .2 - .5, 1, 0]);
    k.lathe('tufa', -63, -18, [[1.3, 20], [1.3, 25.4]], 8, { facet: true }); k.lathe('slate', -63, -18, [[1.7, 25.4], [1.2, 26.6], [.35, 27], [.35, 28], [.9, 28.3], [0, 30]], 8, { facet: true }); if (near) for (let i = 0; i < 4; i++) k.block('glass', [-63 + Math.cos(i * Math.PI / 2) * 1.22, 24.2, -18 + Math.sin(i * Math.PI / 2) * 1.22], [.14, 1.4, .7], { r: i * Math.PI / 2, skip: 'wb' });
  }

  // ---- Footbridge with three small arches, a low hump so they show above the flat ground.
  k.within({ x: -99, z: -25, r: Math.atan2(6.5, 33) }, () => {
    const L = 33.6, deck = 2, prof = [[0, .15], [5, deck], [L - 4, deck], [L, .15]];
    for (let i = 0; i < 3; i++) { const [x0, y0] = prof[i], [x1, y1] = prof[i + 1]; k.quad('quoin', [x0, y0, -2], [x1, y1, -2], [x1, y1, 2], [x0, y0, 2], [0, 1, 0]); }
    for (const s of [-1, 1]) {
      const z = s * 2, side = (u0, u1, y0a, y1a, list = []) => s < 0 ? k.wall('granite', [u0, z], [u1, z], 0, y0a, list, { top: [[u1 - u0, y1a], [0, y0a]] }) : k.wall('granite', [u1, z], [u0, z], 0, y1a, list, { top: [[u1 - u0, y0a], [0, y1a]] });
      side(0, 5, .15, deck); side(5, L - 4, deck, deck, bays(3, 0, L - 9, { w: 6, y0: 0, y1: 1.65, arch: 1.6, depth: .9, glass: 'wood', keepDepth: true })); side(L - 4, L, deck, .15);
      for (let i = 0; i < 3; i++) { const [x0, y0] = prof[i], [x1, y1] = prof[i + 1]; for (const [zz, f] of [[z, s], [z - s * .35, -s]]) k.quad('granite', [x0, y0, zz], [x1, y1, zz], [x1, y1 + .9, zz], [x0, y0 + .9, zz], [0, 0, f]); k.quad('quoin', [x0, y0 + .9, z], [x1, y1 + .9, z], [x1, y1 + .9, z - s * .35], [x0, y0 + .9, z - s * .35], [0, 1, 0]); }
    }
  });

  // ---- Grand Logis: white tufa, four floors, five tall ornate dormers over a pierced balustrade.
  const logisBays = [[.12, 1], [.31, 0], [.5, 0], [.69, 0], [.86, 1]];
  range([-54, 14.5], [-40.5, 48.5], 11.4, 18.6, 27, { bays: logisBays, accolade: true, floors: [[0, 2.4, 1.7, 1.2], [5, 7.9, 2.1, 1.2], [9.8, 12.8, 2.1, 1.2], [15.1, 17.4, 1.8, 1.2]] }, (L) => {
    for (const [p] of logisBays) dormer(p * L, 18.6, 2.7, 7.2);
    if (near) { for (let u = .4; u < L - .3; u += .75) if (!logisBays.some(([p]) => Math.abs(u - p * L) < 2)) box('tufa', u - .12, u + .12, -.42, -.28, 18.6, 19.6); }
    for (let i = 0; i < 5; i++) { const a = i ? logisBays[i - 1][0] * L + 1.9 : 0, b = logisBays[i][0] * L - 1.9; if (b - a > .4) box('tufa', a, b, -.46, -.24, 19.6, 19.9, ''); }
    if (near) for (let y = 1; y < 17; y += .8) box('quoin', L - 1.3 - (Math.round(y / .8) % 2) * .25, L - .3, -.22, 0, y, y + .55, 's');
    for (const [x, z] of [[.6, 5.7], [10, 8], [19, 8], [27.5, 4]]) chimney(x + .4, z, 22, 30.6);
    chimney(L - .9, 5.7, 25, 31, 1.4, 1.6);
  });

  // ---- Grand Gouvernement, with its double stair and canopy.
  range([-47, -27], [-56.8, 10], 13.5, 15.4, 23.4, { bays: [[.09, 1], [.25, 0], [.39, 1], [.53, 1], [.68, 0], [.82, 1], [.94, 0]], accolade: true, floors: [[0, 2.3, 1.6, 1.1], [4.9, 7.6, 1.9, 1.1], [9.6, 12.6, 1.9, 1.1]] }, (L) => {
    for (const p of [.12, .39, .66, .88]) dormer(p * L, 15.4, 2.2, 5.6);
    for (const [x, z] of [[2, 9], [13, 4.5], [24, 9], [34, 5]]) chimney(x, z, 19, 27.2);
    const c = .53 * L; box('tufa', c - 2, c + 2, -3.4, 0, 0, 4.4);
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) box('tufa', c + s * (2 + i * .75) - (s < 0 ? .75 : 0), c + s * (2 + i * .75) + (s > 0 ? .75 : 0), -3.4, -1.2, 0, 4.4 - (i + 1) * .55, s < 0 ? 'eb' : 'wb');
    for (const s of [-1, 1]) k.column('tufa', c + s * 1.6, -3, .28, 4.4, 8.2, { seg: 6, keep: true });
    k.within({ x: c, z: -1.65, r: 0 }, () => { box('tufa', -2.2, 2.2, -1.75, 1.65, 8.2, 8.7, ''); k.spire('slate', rect(4.4, 3.4), 8.7, 11.2); });
  });

  // ---- Tour de la Couronne d'Or: octagonal stair tower, loggias, balustrade, slate spire with a gilt tip.
  { const x = -54.3, z = 12.6, r = 4.1, turn = Math.PI / 8;
    const ring = circle(r, 8, x, z, turn);
    k.walls('tufa', ring, 0, 27, (i, L) => [3.4, 8.6, 13.8, 19, 23.4].map((y, j) => ({ u: L / 2, w: L * (j % 2 ? .42 : .52), y0: y, y1: y + (j === 4 ? 2.2 : 3), arch: .6, depth: .45, keepDepth: true })));
    k.band('quoin', ring, 17.9, 18.4, near ? .3 : .6); k.band('quoin', ring, 26.6, 27.2, near ? .5 : .6, { lid: true });
    for (const [px, pz] of circle(r + .25, 8, x, z, turn)) { pinnacle('tufa', px, pz, 0 + 27.2, 3.2, .3); if (near) box('quoin', px - .2, px + .2, pz - .2, pz + .2, 0, 26.6); }
    if (near) k.walls('tufa', circle(r + .2, 8, x, z, turn), 27.2, 28.4, (i, L) => bays(4, 0, L, { w: .4, y0: 27.45, y1: 28.1, depth: .1, glass: 'quoin' }));
    k.walls('tufa', circle(2.8, 8, x, z, turn), 27.2, 30.2, (i, L) => (i % 2 ? [{ u: L / 2, w: 1.1, y0: 28, y1: 29.6, depth: .25 }] : []));
    k.lathe('slate', x, z, [[3.2, 30.2], [1.9, 33.2], [.45, 37.4]], 8, { from: turn, facet: true });
    k.lathe('gold', x, z, [[.7, 36.6], [.3, 37.4], [.55, 38], [.18, 38.6], [0, 41]], 8, { facet: true });
    // The smaller turret hung beside it.
    k.lathe('tufa', x - .9, z + 4.3, [[1.9, 0], [1.9, 28.2]], near ? 10 : 6, { facet: true }); k.lathe('slate', x - .9, z + 4.3, [[2.2, 28.2], [0, 35.4]], near ? 10 : 6, { facet: true }); pinnacle('gold', x - .9, z + 4.3, 35, 1.5, .16);
  }
  // The well under its wrought-iron crown.
  k.lathe('quoin', -47.5, 16.4, [[1.5, 0], [1.5, 1.1], [1.1, 1.1]], 8, { facet: true, crisp: true }); k.flat('glass', circle(1.1, 8, -47.5, 16.4), 1.1);
  for (let i = 0; i < 3; i++) { const t = i * 2.1, px = -47.5 + Math.cos(t) * 1.3, pz = 16.4 + Math.sin(t) * 1.3, e = .1; for (const [ux, uz] of [[e, 0], [0, e]]) { for (const f of [1, -1]) k.quad('iron', [px - ux, 1.1, pz - uz], [px + ux, 1.1, pz + uz], [-47.5 + ux, 4.4, 16.4 + uz], [-47.5 - ux, 4.4, 16.4 - uz], [uz * f, 0, -ux * f]); } } pinnacle('gold', -47.5, 16.4, 4.2, 1, .2);

  // ---- Harnachement: long classical store with hipped roof, dormers and a middle pediment.
  range([13.2, 6], [25.2, -39], 17, 14.4, 23.6, { mat: 'cream', hip: 7, bays: Array.from({ length: near ? 11 : 7 }, (_, i) => [(i + .5) / (near ? 11 : 7), 1]), floors: [[0, 3, 1.5, 1.5], [5, 8, 1.5, 1.5], [10, 12.8, 1.5, 1.5]] }, (L, d) => {
    for (const p of [.12, .25, .36, .64, .75, .88]) dormer(p * L, 14.4, 1.8, 3.6, 'cream', false);
    const c = L / 2; k.wall('cream', [c - 3.6, -.5], [c + 3.6, -.5], 14.4, 17.6, bays(2, 0, 7.2, { w: 1.3, y0: 14.9, y1: 16.9, depth: .25 })); k.poly('cream', [[c - 3.9, 17.6, -.5], [c + 3.9, 17.6, -.5], [c, 20.4, -.5]], [0, 0, -1]);
    for (const s of [-1, 1]) { k.quad('slate', [c + s * 3.9, 17.6, -.5], [c, 20.4, -.5], [c, 20.4, 5.6], [c + s * 3.9, 17.6, 3], [s, 1, 0]); k.wall('cream', s < 0 ? [c - 3.6, 3] : [c + 3.6, -.5], s < 0 ? [c - 3.6, -.5] : [c + 3.6, 3], 14.4, 17.7); }
    for (const x of [9, 17, 30, 38]) chimney(x, d / 2, 21, 26.4, 2, 1);
  });

  // ---- Petit Gouvernement on the south wall: small stone house, two tall gabled dormers.
  range([3.4, 30.2], [25.6, 19.4], 8, 11.6, 17.6, { mat: 'cream', back: true, bays: [[.14, 1], [.38, 0], [.62, 1], [.86, 0]], floors: [[0, 2.4, 1.3, 1.1], [4.4, 6.8, 1.6, 1.1], [8.4, 10.4, 1.6, 1.1]] }, (L) => {
    dormer(L * .24, 11.6, 3.2, 6.8, 'cream'); dormer(L * .74, 11.6, 3.2, 6.8, 'cream');
    chimney(.9, 4, 14, 20.4); chimney(L - .9, 4, 14, 20.4); chimney(L / 2, 4, 15, 20, 1.2, 1);
  });
  k.lathe('cream', 27, 21.5, [[2.6, 0], [2.6, 15]], 8, { facet: true }); k.lathe('slate', 27, 21.5, [[3, 15], [0, 21]], 8, { facet: true });

  // ---- Old Keep (Vieux Donjon) and the Conciergerie against it.
  { const x = -8, z = -48.5, seg = circle(6.1, 8, x, z, Math.PI / 8);
    k.walls('granite', seg, 0, 17.6, (i, L) => [{ u: L / 2, w: 1.2, y0: 12, y1: 14.6, depth: .35 }, { u: L / 2, w: .9, y0: 6, y1: 8, depth: .35 }]);
    k.band('quoin', seg, 17.2, 18.2, .5, { lid: true });
    k.lathe('slate', x, z, [[6.3, 18.2], [3.2, 23.4], [.2, 28]], 8, { from: Math.PI / 8, facet: true }); pinnacle('iron', x, z, 27.6, 2, .2);
    k.lathe('tufa', x + 4.6, z + 5, [[1.7, 0], [1.7, 19.4]], 8, { facet: true }); k.lathe('slate', x + 4.6, z + 5, [[2.1, 19.4], [0, 25.5]], 8, { facet: true });
  }
  range([-3.4, -36.4], [-13.8, -33], 8.6, 13.6, 20, { bays: [[.2, 0], [.52, 1], [.82, 0]], floors: [[0, 2.5, 1.5, 1.1], [4.6, 7.1, 1.5, 1.1], [9, 11.6, 1.5, 1.1]], back: false }, (L) => { dormer(L * .5, 13.6, 2.4, 5); chimney(.95, 4.3, 16, 22.6); chimney(L - .95, 4.3, 16, 22.6); });

  // ---- Tour du Fer à Cheval: the steep house on the terrace, stepped gable to the courtyard.
  { k.within({ x: 57, z: -46.6 }, () => {
      const L = 20, d = 10.4, eave = 17.4, ridge = 26.6;
      k.wall('granite', [0, 0], [L, 0], 10.4, eave, bays(5, 0, L, { w: 1.2, y0: 13, y1: 15.4, depth: .3 })); k.wall('granite', [L, d], [0, d], 10.4, eave, bays(5, 0, L, { w: 1.2, y0: 13, y1: 15.4, depth: .3 }));
      k.wall('granite', [L, 0], [L, d], 10.4, eave, []); k.wall('granite', [0, d], [0, 0], 10.4, eave, bays(2, 0, d, { w: 1.2, y0: 13, y1: 15.4, depth: .3 }));
      roofX(.4, L, d, eave, ridge, 0, 7);
      slab('tufa', -.4, .5, stepped(-.2, d + .2, eave - .2, eave + 1.4, ridge + .6, 5)); chimney(.2, d / 2, ridge + .4, ridge + 3, 1, 1.4);
      for (const x of [6, 11.5]) { box('tufa', x - .9, x + .9, -.3, 1.8, eave, eave + 2.6); k.spire('slate', rect(2.2, 2.4, x, .75), eave + 2.6, eave + 4.8); box('glass', x - .45, x + .45, -.58, -.3, eave + .6, eave + 2, 's'); }
      chimney(9, d * .72, 21, 28);
    });
    k.lathe('tufa', 56, -35.6, [[1.5, 10.4], [1.5, 19]], 8, { facet: true }); k.lathe('slate', 56, -35.6, [[1.9, 19], [0, 24.4]], 8, { facet: true });
  }
  return k.finish();
}
