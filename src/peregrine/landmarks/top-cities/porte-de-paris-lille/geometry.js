import { masonry, rect, circle } from './porte-de-paris-lille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the gate (east end turned 19.2° towards north), v towards the ornate south face.
// Plan from OSM relation 11372135, heights from IGN LiDAR HD and the front photograph.
const TURN = -19.2 * Math.PI / 180;
const W = 14.8, VN = -5.2, VS = 4.3;       // half length, north and south wall planes
const EAVE = 14.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', blue: 'gilt', dark: 'glass' } }), { near } = k;
  /** Carved relief facing the avenue (+Z); boss itself faces -Z. */
  const south = (mat, x, y, z, ...o) => k.within({ x, z, r: Math.PI }, () => k.boss(mat, 0, y, 0, ...o));
  /** Dense sculpture group: the silhouette pts around x = c, standing on y0, solid from z0 to z1. */
  const massif = (pts, c, y0, z0, z1) => {
    for (const [z, n] of [[z0, -1], [z1, 1]]) for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]]; k.quad('sculpt', [c + a[0], y0, z], [c + b[0], y0, z], [c + b[0], b[1], z], [c + a[0], a[1], z], [0, 0, n]); }
    pts.forEach((a, i) => { const b = pts[i + 1]; if (b) k.quad('sculpt', [c + a[0], a[1], z0], [c + b[0], b[1], z0], [c + b[0], b[1], z1], [c + a[0], a[1], z1], [a[1] - b[1], b[0] - a[0], 0]); });
    for (const [q, n] of [[pts[0], -1], [pts[pts.length - 1], 1]]) k.quad('sculpt', [c + q[0], y0, z0], [c + q[0], y0, z1], [c + q[0], q[1], z1], [c + q[0], q[1], z0], [n, 0, 0]);
  };
  k.within({ r: TURN }, () => {
    const box = (mat, u, y, v, w, h, d, skip = 'b') => k.block(mat, [u, y, v], [w, h, d], { skip });
    const courses = (a, b, y0, y1, list) => { if (near) k.courses('joint', a, b, y0, y1, list, { pitch: .8, h: .09, by: .1, rim: .25 }); };
    // ------------------------------------------------ south face: door, great niche
    const niche = { u: W, w: 8.2, y0: .1, y1: 15.2, arch: true, steps: near ? 16 : 10, depth: 0, glass: null };
    k.wall('stone', [W, VS], [-W, VS], 0, 16.6, [niche], {});
    courses([W, VS], [-W, VS], 3.1, 12.9, [{ ...niche, w: 13 , y1: 17.5 }]);
    // splayed niche: a deep arched reveal back to the inner wall
    const arch = (cv, r, spring, seg) => Array.from({ length: seg + 1 }, (_, i) => { const t = Math.PI * i / seg; return [Math.cos(t) * r, spring + Math.sin(t) * r, cv]; });
    /** Reveal from a wide arch at v0 to a narrower one at v1. */
    function reveal(v0, r0, v1, r1, spring, foot, mat = 'stone') {
      const n = near ? 16 : 10, A = arch(v0, r0, spring, n), B = arch(v1, r1, spring, n);
      for (let i = 0; i < n; i++) { const t = Math.PI * (i + .5) / n; k.quad(mat, A[i], A[i + 1], B[i + 1], B[i], [-Math.cos(t), -Math.sin(t), 0]); }
      for (const s of [-1, 1]) k.quad(mat, [s * r0, foot, v0], [s * r0, spring, v0], [s * r1, spring, v1], [s * r1, foot, v1], [-s, 0, 0]);
    }
    const BACK = 2.6;
    reveal(VS, 4.1, BACK, 3.2, 11.1, 0);
    // inner wall with the gate door
    const door = { u: 3.2, w: 3.3, y0: .05, y1: 3.9, arch: true, depth: 0, glass: null };
    k.wall('stone', [3.2, BACK], [-3.2, BACK], 0, 11.1, [door]);
    k.poly('stone', arch(BACK, 3.2, 11.1, near ? 16 : 8), [0, 0, 1]);
    // passage through the gate
    { const n = near ? 8 : 4, r = 1.65, spring = 2.25;
      reveal(BACK, r, -3.7, r, spring, 0, 'dark'); }
    // voussoirs round the niche
    const ring = (mat, cv, r0, r1, spring, n, by, gap) => { for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n + gap, t1 = Math.PI * (i + 1) / n - gap, q = (r, t) => [Math.cos(t) * r, spring + Math.sin(t) * r, cv + by]; k.quad(mat, q(r0, t0), q(r1, t0), q(r1, t1), q(r0, t1), [0, 0, 1]); } };
    ring('joint', VS, 4.1, 4.3, 11.1, near ? 16 : 8, .14, 0);
    if (near) ring('joint', VS, 4.45, 6.1, 11.1, 33, .11, Math.PI / 33 * .42);
    for (const s of [-1, 1]) box('stone', s * 5.1, 10.95, VS + .15, 2, .4, .3);
    // carved arms above the door
    box('gilt', 0, 11.3, BACK + .12, 4.6, .35, .24);
    k.within({ z: BACK - .1, r: Math.PI }, () => {
      k.boss('gilt', 0, 13, 0, 1.7, 1.5, .35, .3, near ? 11 : 6);
      for (const s of [-1, 1]) k.boss('gilt', s * 1.9, 12.4, 0, .8, 1, .3, s, 7);
    });
    box('blue', 0, 13.1, BACK + .5, 1.1, 1.5, .24);
    box('stone', 0, 7.6, BACK + .2, 3.4, 5.2, .4);
    box('gilt', 0, 8.3, BACK + .52, 2.2, 2.4, .2); box('dark', 0, 8.3, BACK + .72, 1, 1.2, .14);
    box('joint', 0, 5.8, BACK + .5, 2.6, .9, .2);
    for (const s of [-1, 1]) { box('stone', s * 2.15, 7.6, BACK + .35, .5, 5.2, .7); box('joint', s * 2.05, 2.1, BACK + .15, .5, 4.2, .3); }
    ring('joint', BACK, 1.65, 2.2, 2.25, near ? 9 : 5, .16, near ? .015 : 0);
    // ------------------------------------------------ side pavilions of the triumphal front
    for (const s of [-1, 1]) {
      const c = s * 10.6;
      box('stone', c, 1.4, VS + .8, 8.2, 2.8, 1.6); box('stone', c, 2.95, VS + .85, 8.5, .3, 1.7);
      for (const du of [-2.2, 2.2]) {
        const x = c + du, z = VS + .85;
        box('stone', x, 3.35, z, 1.6, .5, 1.5);
        k.lathe('stone', x, z, [[.74, 3.6], [.72, 6], [.6, 12.5]], near ? 14 : 7);
        k.lathe('stone', x, z, [[.6, 12.5], [.85, 13]], near ? 14 : 7); box('stone', x, 13.15, z, 1.75, .3, 1.7, '');
        box('stone', x, 8.2, VS + .12, 1.5, 9.8, .24);
      }
      // entablature, cornice and attic over the pair of columns
      box('stone', c, 14.2, VS + .75, 6.6, 1.8, 1.7, '');
      box('stone', c, 15.45, VS + .95, 7.6, .7, 2.3, '');
      box('stone', c, 16.15, VS + .9, 8.1, .7, 2.6, '');
      if (near) { for (let du = -3; du <= 3.01; du += 1) box('joint', c + du, 14.55, VS + 1.66, .4, .8, .12); box('gilt', c, 13.7, VS + 1.66, 6.2, .45, .12); for (let du = -3.6; du <= 3.61; du += .8) box('stone', c + du, 15.6, VS + 2.2, .35, .35, .3, ''); }
      // trophy of arms and flags
      box('stone', c, 17, VS + .5, 5, 1, 1.6); box('stone', c, 17.65, VS + .5, 3.6, .35, 1.5);
      massif([[-2.3, 18], [-1.8, 18.7], [-1, 19.5], [0, 20.1], [1, 19.5], [1.8, 18.7], [2.3, 18]], c, 17.6, VS + .1, VS + .75);
      south('sculpt', c, 18.7, VS + .75, 1.3, 1.2, .7, s + .2, near ? 11 : 6);
      for (const e of [-1, 1]) { south('sculpt', c + e * 1.5, 18.2, VS + .75, .95, .55, .55, e * 2, near ? 9 : 5); if (near) k.tube('sculpt', [[c + e * .5, 18.3, VS + .6], [c + e * 2.3, 20.1, VS + .6]], .12, 4); }
      k.dome('sculpt', c, VS + .55, .55, 19.6, .8, near ? 8 : 5, 3);
      // carved drop between the columns and the statue on its pedestal
      box('gilt', c, 9.6, VS + .14, 1.7, 5.4, .28);
      if (near) k.within({ z: VS + .28, r: Math.PI }, () => { for (const [y, rx] of [[11.4, .65], [9.8, .75], [8.1, .55]]) k.boss('gilt', -c, y, 0, rx, .75, .25, y, 9); });
      box('stone', c, 3.55, VS + .9, 1.5, .9, 1.3);
      k.lathe('sculpt', c, VS + .9, [[.55, 4], [.42, 5], [.5, 5.7], [.3, 6.1], [0, 6.2]], near ? 8 : 5);
      k.dome('sculpt', c, VS + .9, .27, 6.2, .35, near ? 8 : 5, 2); k.lathe('sculpt', c, VS + .9, [[.27, 6.2], [0, 6]], near ? 8 : 5);
      if (near) k.tube('sculpt', [[c - s * .75, 4, VS + 1.3], [c - s * .75, 7.2, VS + 1.3]], .07, 4);
    }
    // ------------------------------------------------ central attic and crowning group
    box('stone', 0, 17.7, 2.9, 12.6, 2.4, 2.8);
    box('stone', 0, 19.15, 3.05, 13.4, .5, 3.5, ''); box('stone', 0, 19.75, 3.1, 14, .7, 3.9, '');
    box('joint', 0, 17.9, VS + .12, 7.4, 1.5, .24);
    for (const s of [-1, 1]) box('gilt', s * 5.2, 18.4, VS + .12, 1.4, .8, .24);
    if (near) for (let u = -6.4; u <= 6.41; u += .8) box('stone', u, 19.25, 4.95, .35, .35, .3, '');
    box('stone', 0, 20.6, 3, 10.6, 1, 2.6); box('stone', 0, 21.4, 3, 6, .6, 2.2);
    massif([[-5.8, 21.4], [-5, 22.2], [-3.9, 22.6], [-2.9, 23.3], [-2.1, 23.5], [-1.3, 24.3], [0, 24.7], [1.3, 24.3], [2.1, 23.5], [2.9, 23.3], [3.9, 22.6], [5, 22.2], [5.8, 21.4]], 0, 21, 2.6, 3.4);
    south('sculpt', 0, 22.7, 3.4, 1.9, 1.35, .85, .1, near ? 13 : 7);
    k.lathe('sculpt', 0, 3.4, [[.85, 22.8], [.45, 24], [.6, 24.6], [.3, 25.1], [0, 25.2]], near ? 8 : 5);
    k.dome('sculpt', 0, 3.4, .36, 25.2, .65, near ? 8 : 5, 2);
    for (const s of [-1, 1]) {
      south('sculpt', s * 4.3, 21.75, 3.4, 1.3, .6, .75, s * 1.3, near ? 9 : 5);
      k.lathe('sculpt', s * 3.5, 3.4, [[.7, 21.6], [.4, 22.8], [.45, 23.2], [0, 23.5]], near ? 8 : 5); k.dome('sculpt', s * 3.5, 3.4, .3, 23.4, .5, near ? 8 : 5, 2);
      k.bar('gilt', [s * 3.7, 23.3, 3.9], [s * 5.9, 23.7, 4.3], .12, .12, { caps: true });
      south('sculpt', s * 2.2, 22.6, 3.4, .8, .8, .6, s, 7); if (near) { south('sculpt', s * 3.2, 21.6, 3.5, .9, .5, .7, s * 2, 7); south('sculpt', s * 1.3, 23.8, 3.4, .55, .5, .45, s * 3, 7); }
    }
    // ------------------------------------------------ north face, towards the town
    const big = { u: W, w: 7.4, y0: .1, y1: 12.6, arch: true, depth: 0, glass: null };
    const sides = [-11.9, -8.8, -5.7, 5.7, 8.8, 11.9].map((u) => u + W);
    const ground = sides.map((u) => ({ u, w: 2.1, y0: .2, y1: 4.4, arch: true, depth: .7, glass: 'dark', side: 'stone' }));
    const upper = [[6, 8.8], [9.8, 12.2]].flatMap(([y0, y1]) => sides.map((u) => ({ u, w: 1.4, y0, y1, depth: .4, mull: 1, side: 'stone' })));
    const north = [big, ...ground, ...upper];
    k.wall('stone', [-W, VN], [W, VN], 0, 16.6 - 2, north);
    courses([-W, VN], [W, VN], .8, 5, [{ ...big, w: 8.6, y1: 13.2 }, ...ground]);
    reveal(VN, 3.7, -3.7, 3.7, 8.9, 0);
    k.wall('stone', [-3.7, -3.7], [3.7, -3.7], 0, 8.9, [{ ...door, u: 3.7 }]);
    k.poly('stone', arch(-3.7, 3.7, 8.9, near ? 16 : 8), [0, 0, -1]);
    k.within({ z: -3.7 }, () => { k.boss('stone', 0, 9.8, 0, 1.6, 1.2, .3, .5, near ? 11 : 6); });
    { const n = near ? 16 : 8; for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n, q = (r, t) => [Math.cos(t) * r, 8.9 + Math.sin(t) * r, VN - .14]; k.quad('joint', q(3.7, t0), q(4.3, t0), q(4.3, t1), q(3.7, t1), [0, 0, -1]); } }
    for (const [y, h, out] of [[5.3, .45, .3], [13.5, .7, .55]]) for (const s of [-1, 1]) box('stone', s * (y > 9 ? 9.9 : 9.3), y, VN - out / 2, y > 9 ? 9.8 : 11, h, out + .1, '');
    for (const u of [-13.6, -10.35, -7.25, -4.4, 4.4, 7.25, 10.35, 13.6]) box('stone', u, 9.2, VN - .15, .55, 7.3, .3);
    if (near) for (const u of sides) { box('stone', u - W, 9.1, VN - .2, 2, .35, .4); box('stone', u - W, 12.55, VN - .2, 2, .35, .4); }
    // balustrade
    for (const s of [-1, 1]) { box('stone', s * 9.8, 15.55, VN + .1, 9.6, .25, .5, ''); if (near) for (let u = 5.3; u <= 14.4; u += .6) box('stone', s * u, 14.95, VN + .1, .22, .95, .22, 'b'); else box('stone', s * 9.8, 15, VN + .15, 9.6, .85, .2); }
    // segmental pediment over the great arch, with its curved slate roof
    { const n = near ? 14 : 7, R = 6.2, a = Math.asin(4.9 / R), cy = 18.2 - R, pt = (t, r, v) => [Math.sin(t) * r, cy + Math.cos(t) * r, v];
      const base = cy + Math.cos(a) * R, face = Array.from({ length: n + 1 }, (_, i) => pt(-a + 2 * a * i / n, R, VN - .35));
      k.poly('stone', face, [0, 0, -1]);
      for (let i = 0; i < n; i++) { const t0 = -a + 2 * a * i / n, t1 = -a + 2 * a * (i + 1) / n;
        k.quad('stone', pt(t0, R, VN - .6), pt(t0, R + .5, VN - .6), pt(t1, R + .5, VN - .6), pt(t1, R, VN - .6), [0, 0, -1]);
        k.quad('stone', pt(t0, R, VN - .6), pt(t1, R, VN - .6), pt(t1, R, VN - .35), pt(t0, R, VN - .35), [0, -1, 0]);
        k.quad('stone', pt(t0, R + .5, VN - .6), pt(t1, R + .5, VN - .6), pt(t1, R + .5, VN + .3), pt(t0, R + .5, VN + .3), [0, 1, 0]);
        k.quad('slate', pt(t0, R + .25, VN + .3), pt(t1, R + .25, VN + .3), pt(t1, R + .25, 0), pt(t0, R + .25, 0), [0, 1, 0]); }
      for (const s of [-1, 1]) { const t = s * a; k.quad('stone', pt(t, R, VN - .6), pt(t, R + .5, VN - .6), pt(t, R + .5, VN + .3), pt(t, R, VN + .3), [s, -.5, 0]); }
      k.quad('stone', [-4.9, base - 1.6, VN - .2], [4.9, base - 1.6, VN - .2], [4.9, base, VN - .2], [-4.9, base, VN - .2], [0, 0, -1]);
      box('stone', 0, base - .05, VN - .25, 10.4, .4, .6, '');
      k.within({ z: VN - .35 }, () => k.boss('sculpt', 0, 16.3, 0, 2.6, 1, .35, .2, near ? 13 : 7));
    }
    // ------------------------------------------------ ends
    for (const s of [-1, 1]) {
      k.wall('stone', [s * W, s > 0 ? VN : VS], [s * W, s > 0 ? VS : VN], 0, s > 0 ? 14.6 : 14.6, []);
      courses([s * W, s > 0 ? VN : VS], [s * W, s > 0 ? VS : VN], .8, 12.9, []);
      const x = s * 14.9, z = .2, seg = near ? 20 : 9;
      k.lathe('stone', x, z, [[1.75, 0], [1.75, 2.8], [1.55, 3], [1.55, 12.8], [1.95, 13.3], [1.95, 13.9], [1.5, 14], [1.5, 15.4], [1.75, 15.6], [1.75, 15.9]], seg);
      k.lathe('slate', x, z, [[1.75, 15.9], [1.5, 16.9], [.9, 17.6], [.3, 17.9], [0, 18]], seg);
      if (near) for (let y = 4; y < 12.5; y += .8) k.lathe('joint', x, z, [[1.58, y], [1.65, y + .05], [1.58, y + .1]], seg);
      box('stone', s * (W + .05), 14.25, -.45, .5, .7, VS - VN - .6, '');
    }
    // ------------------------------------------------ roofs
    const ringU = (u, vn, vs, y) => [[-u, y, vs], [u, y, vs], [u, y, vn], [-u, y, vn]];
    const mansard = (lo, hi) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; k.quad('slate', lo[i], lo[j], hi[j], hi[i], [0, 1, 0]); } k.quad('slate', ...hi, [0, 1, 0]); };
    k.flat('stone', rect(2 * W, VS - VN, 0, (VS + VN) / 2), EAVE);
    for (const s of [-1, 1]) {
      const u0 = s * 6, u1 = s * 14.2, lo = [[u0, EAVE, 3.9], [u1, EAVE, 3.9], [u1, EAVE, -4.5], [u0, EAVE, -4.5]], hi = [[s * 6.6, 19.6, 1.2], [s * 12, 19.6, 1.2], [s * 12, 19.6, -1.8], [s * 6.6, 19.6, -1.8]];
      mansard(lo, hi);
      // dormer on the town side and chimney
      box('stone', s * 10, 16.6, -4, 2, 2.4, 1.4); k.quad('glass', [s * 10 - .6, 15.8, -4.81], [s * 10 + .6, 15.8, -4.81], [s * 10 + .6, 17.5, -4.81], [s * 10 - .6, 17.5, -4.81], [0, 0, -1]);
      k.roof('slate', 2.4, 1.8, 17.8, 1, { x: s * 10, z: -3.8, hip: 1 });
      box('stone', s * 12.3, 18.6, -.3, .9, 3, 1.4);
      if (near) k.boss('sculpt', s * 13.8, 16.3, VN + .2, .5, .8, .3, s, 7);
    }
    mansard(ringU(6.6, -3.8, 1.6, EAVE), ringU(3.4, -2, .2, 22.5));
  });
  return k.finish();
}
