import { masonry, rect } from './grue-titan-jaune-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: +u is the long arm of the jib, y = 0 the slipway slab. The travelling base keeps the direction of its rails.
const DEG = Math.PI / 180, TURN = 107 * DEG, RAILS = -16 * DEG;
const RING = 20.4, TOP = 38, GAUGE = 3.3, WHEELS = 4.1;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'dark', glass: 'dark' } }), { near } = k;
  const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  // Straight member: w across, d deep; w2, d2 at the far end when it tapers. Ends are closed only where they show.
  const bar = (mat, a, b, w, d, { w2 = w, d2 = d, ends = false, side = null } = {}) => {
    const t = unit(sub(b, a)), s = side || (Math.abs(t[1]) > .97 ? [0, 0, 1] : unit(cross([0, 1, 0], t))), n = unit(cross(t, s)), p = (o, i, j, W, D) => o.map((v, c) => v + s[c] * i * W / 2 + n[c] * j * D / 2), c4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    c4.forEach(([i, j], q) => { const [i2, j2] = c4[(q + 1) % 4], h = s.map((v, c) => v * (i + i2) + n[c] * (j + j2)); k.quad(mat, p(a, i, j, w, d), p(a, i2, j2, w, d), p(b, i2, j2, w2, d2), p(b, i, j, w2, d2), h); });
    if (ends) { k.quad(mat, ...c4.map(([i, j]) => p(a, i, j, w, d)), t.map((v) => -v)); k.quad(mat, ...c4.map(([i, j]) => p(b, i, j, w2, d2)), t); }
  };
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });

  k.within({ x: 1.2, z: -1.4 }, () => {
    // ---- Travelling base: a plated hood on four splayed legs, standing on two long bogies.
    k.within({ r: RAILS }, () => {
      const hood = [[1.62, 1.62, 12.7], [3.0, 2.75, 10.3], [3.35, 2.95, 8.5]].map(([a, b, y]) => [rect(a * 2, b * 2), y]);
      for (let i = 1; i < hood.length; i++) k.loft('yellow', hood[i][0], hood[i][1], hood[i - 1][0], hood[i - 1][1]);
      k.flat('shade', hood[2][0], 8.5, false); k.flat('yellow', hood[0][0], 12.7, true);
      for (const a of [-1, 1]) for (const b of [-1, 1]) {
        const p = (t, y) => [a * (2.45 + (WHEELS - 2.45) * t), y, b * (2.1 + (GAUGE - 2.1) * t)];
        bar('yellow', p(0, 9.6), p(.82, 5.4), 2.6, 2.4, { w2: 2.1, d2: 1.95, side: [1, 0, 0] }); bar('yellow', p(.82, 5.4), p(1, 1.4), 2.1, 1.95, { w2: 1.35, d2: 1.25, side: [1, 0, 0] });
        // Rib plates down the outer corner of each leg.
        if (near) { const o = (v, r) => [v[0] + a * r, v[1], v[2] + b * r]; bar('shade', o(p(0, 9.4), 1.12), o(p(.82, 5.6), .94), .24, .24); }
        if (near) box('dark', a * WHEELS - .5, a * WHEELS + .5, b * GAUGE - .42, b * GAUGE + .42, 1.35, 1.6, '');
      }
      for (const b of [-1, 1]) {
        bar('yellow', [-3.7, 5.3, b * 3.05], [3.7, 5.3, b * 3.05], .55, .75); for (const a of [-1, 1]) bar('yellow', [a * .15, 5.05, b * 3.05], [a * 3.75, 2.5, b * 3.2], near ? .3 : .45, .34);
        // Bogie: long low girder with sloping ends, wheels underneath.
        const z = b * GAUGE, pts = [[-6.3, .35], [6.3, .35], [6.3, .8], [4.9, 1.45], [2.7, 1.45], [1.9, .95], [-1.9, .95], [-2.7, 1.45], [-4.9, 1.45], [-6.3, .8]], zz = [z - .5, z + .5], P = pts.map(([u, y]) => [u, y]);
        const tris = [[0, 1, 2], [0, 2, 9], [9, 2, 6], [2, 5, 6], [2, 3, 5], [3, 4, 5], [6, 7, 9], [7, 8, 9]];
        for (const [i, zi] of zz.entries()) k.poly('yellow', P.map(([u, y]) => [u, y, zi]), [0, 0, i ? 1 : -1], tris);
        for (let i = 1; i < P.length; i++) { const q = P[i], w = P[(i + 1) % P.length]; k.quad(i === 0 ? 'shade' : 'yellow', [q[0], q[1], zz[0]], [w[0], w[1], zz[0]], [w[0], w[1], zz[1]], [q[0], q[1], zz[1]], [w[1] - q[1], q[0] - w[0], 0].map((v) => v)); }
        if (near) for (const u of [-5.4, -4.1, -2.8, 2.8, 4.1, 5.4]) k.within({ x: u, z }, () => box('dark', -.42, .42, -.3, .3, .02, .35, 't'));
        else box('dark', -5.8, 5.8, z - .3, z + .3, 0, .35, 't');
        if (near) box('steel', -9.5, 9.5, z - .09, z + .09, -.05, .06);
      }
      for (const a of [-1, 1]) bar('yellow', [a * 3.75, 5.3, -2.6], [a * 3.75, 5.3, 2.6], .55, .7);
      box('yellow', -1.35, 1.35, -1.2, 1.2, 5.7, 8.6, 't'); k.flat('shade', rect(2.7, 2.4), 5.7, false);
      if (near) { k.lathe('yellow', 1.9, -2.2, [[.55, .1], [.55, 8.5]], 8); box('shade', -.25, 1.1, -3.9, -3.15, 8, 10, ''); }
    });

    // ---- Shaft with the turning ring and its gallery.
    const seg = near ? 20 : 10;
    k.lathe('yellow', 0, 0, [[1.85, 12.6], [1.85, RING - .5], [2.55, RING]], seg);
    if (near) { for (const y of [15.2, 17.9]) k.lathe('shade', 0, 0, [[1.86, y - .06], [1.93, y - .05], [1.93, y + .05], [1.86, y + .06]], seg); for (const t of [.6, 3.7]) k.within({ r: t }, () => { box('yellow', 1.7, 2.9, -.5, .5, RING - 1.9, RING - 1.75, ''); for (const z of [-.45, .45]) box('dark', 2.8, 2.88, z - .04, z + .04, RING - 1.75, RING - .75); }); }
    k.within({ r: TURN }, () => {
      const oct = (r) => Array.from({ length: 8 }, (_, i) => { const t = (i + .5) * Math.PI / 4; return [Math.cos(t) * r, Math.sin(t) * r]; });
      k.prism('yellow', oct(3.05), RING, RING + .62, { bottom: true });
      if (near) { const o = oct(3.0).map(([x, z]) => [x, z]); for (let i = 0; i < 8; i++) { const a = oct(3.08)[i], b = oct(3.08)[(i + 1) % 8], m = (t, y) => [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t]; for (const [s, e] of [[.12, .45], [.55, .88]]) k.quad('dark', m(s, RING + .16), m(e, RING + .16), m(e, RING + .46), m(s, RING + .46), [a[0] + b[0], 0, a[1] + b[1]]); for (const y of [1.15, 1.65]) bar('shade', [o[i][0], RING + y, o[i][1]], [o[(i + 1) % 8][0], RING + y, o[(i + 1) % 8][1]], .06, .06); bar('shade', [o[i][0], RING + .6, o[i][1]], [o[i][0], RING + 1.65, o[i][1]], .07, .07); } }

      // ---- Turning tower: a plated box that narrows to the ring, open in front round the inner cone.
      const Y0 = RING + .62, KNEE = 24.6, hu = (y) => y >= KNEE ? 2.95 : 2.3 + (y - Y0) / (KNEE - Y0) * .65, hv = (y) => y >= KNEE ? 2.7 : 2.05 + (y - Y0) / (KNEE - Y0) * .65;
      const side = (y0, y1) => { for (const s of [-1, 1]) k.quad('yellow', [-hu(y0), y0, s * hv(y0)], [hu(y0), y0, s * hv(y0)], [hu(y1), y1, s * hv(y1)], [-hu(y1), y1, s * hv(y1)], [0, 0, s]); k.quad('yellow', [-hu(y0), y0, -hv(y0)], [-hu(y0), y0, hv(y0)], [-hu(y1), y1, hv(y1)], [-hu(y1), y1, -hv(y1)], [-1, 0, 0]); };
      side(Y0, KNEE); side(KNEE, TOP); k.flat('shade', rect(5.9, 5.4), TOP, true);
      const slot = near ? [[Y0, 1.75], [KNEE, 1.5], [28, 1.15], [29.8, 1.02], [30.5, .72], [30.85, .02]] : [[Y0, 1.75], [KNEE, 1.5], [29.8, 1.02], [30.85, .02]];
      for (let i = 1; i < slot.length; i++) { const [ya, a] = slot[i - 1], [yb, b] = slot[i]; for (const s of [-1, 1]) { k.quad('yellow', [hu(ya), ya, s * hv(ya)], [hu(ya), ya, s * a], [hu(yb), yb, s * b], [hu(yb), yb, s * hv(yb)], [1, 0, 0]); k.quad('shade', [hu(ya), ya, s * a], [hu(yb), yb, s * b], [-1.2, yb, s * b], [-1.2, ya, s * a], [0, -.2, -s]); } }
      k.quad('yellow', [2.95, 30.85, -2.7], [2.95, 30.85, 2.7], [2.95, TOP, 2.7], [2.95, TOP, -2.7], [1, 0, 0]);
      k.poly('dark', [...slot.map(([y, a]) => [-1.2, y, a]), ...[...slot].reverse().map(([y, a]) => [-1.2, y, -a])], [1, 0, 0]);
      k.lathe('yellow', .55, 0, [[1.62, Y0], [1.5, 23], [.62, 28.6]], near ? 14 : 6, { from: -Math.PI / 2, sweep: Math.PI });
      if (near) {
        for (const y of [26.6, 27.7, 28.8]) bar('shade', [2.7, y, -1.15], [2.7, y, 1.15], .09, .09); // access rungs across the opening
        for (const s of [-1, 1]) { for (const y of [KNEE, 27.6, 30.8, 34.2]) bar('shade', [-2.98, y, s * 2.74], [2.98, y, s * 2.74], .12, .14); for (const u of [-.95, 1.05]) bar('shade', [u, KNEE, s * 2.74], [u, TOP - .1, s * 2.74], .12, .1); }
        for (const y of [31.9, 34.2]) bar('shade', [2.99, y, -2.7], [2.99, y, 2.7], .1, .14);
        for (const s of [-1, 1]) for (const u of [-2, .4]) k.quad('glass', [u, 35, s * 2.82], [u + .8, 35, s * 2.82], [u + .8, 36.2, s * 2.82], [u, 36.2, s * 2.82], [0, 0, s]);
      }
      // Machine room on the counterweight side, with a sloping floor.
      { const A = [-6.7, 32.1], B = [-2.95, 30.9], T = 36.6, z = 2.35; for (const s of [-1, 1]) { k.poly('yellow', [[A[0], A[1], s * z], [B[0], B[1], s * z], [B[0], T, s * z], [A[0], T, s * z]], [0, 0, s]); if (near) for (const u of [-6, -4.7]) k.quad('glass', [u, 34.1, s * (z + .11)], [u + .75, 34.1, s * (z + .11)], [u + .75, 35.3, s * (z + .11)], [u, 35.3, s * (z + .11)], [0, 0, s]); }
        k.quad('yellow', [A[0], A[1], -z], [A[0], A[1], z], [A[0], T, z], [A[0], T, -z], [-1, 0, 0]); k.quad('shade', [A[0], A[1], -z], [A[0], A[1], z], [B[0], B[1], z], [B[0], B[1], -z], [-.2, -1, 0]); k.quad('shade', [A[0], T, -z], [A[0], T, z], [B[0], T, z], [B[0], T, -z], [0, 1, 0]);
        if (near) for (const v of [-1.5, .7]) k.quad('glass', [A[0] - .11, 34.1, v], [A[0] - .11, 34.1, v + .8], [A[0] - .11, 35.3, v + .8], [A[0] - .11, 35.3, v], [-1, 0, 0]); }
      // Round driver's cab hung on the front corner.
      k.within({ x: 3.25, z: 1.5 }, () => { const cab = (w) => [[-1, -w], [w - .45, -w], [w, -w + .45], [w, w - .45], [w - .45, w], [-1, w]]; k.flat('shade', cab(.8), 32.5, false); k.loft('yellow', cab(.8), 32.5, cab(1.1), 33.7); k.loft('glass', cab(1.1), 33.7, cab(1.22), 35); k.prism('yellow', cab(1.3), 35, 35.35, { bottom: true }); });

      // ---- Jib: two lattice girders 3 m apart, long arm level, short arm falling to the counterweight.
      const Z = 1.5, lo = (u) => u > 2.7 ? 38.35 + (u - 2.7) * .032 : u < -2.7 ? 38.35 + (u + 2.7) * .2 : 38.35, hi = (u) => u > 2.7 ? 42.75 - (u - 2.7) * .024 : u < -2.7 ? 42.75 + (u + 2.7) * .3 : 42.75;
      const ch = near ? .3 : .42, th = near ? .15 : .26, arm = near ? [2.7, 5.9, 9.1, 12.3, 15.5, 18.7, 21.9, 25.1, 28.3, 31.4, 34.4] : [2.7, 9.1, 15.5, 21.9, 28.3, 34.4], back = near ? [-2.7, -5.6, -8.5, -11.4, -14.3, -17.2, -19.6] : [-2.7, -8.5, -14.3, -19.6];
      const zig = (us) => { for (let i = 1; i < us.length; i++) { const a = us[i - 1], b = us[i]; for (const s of [-1, 1]) { const z = s * Z; bar('yellow', [a, hi(a), z], [b, hi(b), z], ch, ch); bar('yellow', [a, lo(a), z], [b, lo(b), z], ch, near ? .4 : .5); bar('yellow', [b, lo(b), z], [b, hi(b), z], near ? .2 : .3, near ? .2 : .3); bar('shade', i % 2 ? [a, lo(a), z] : [a, hi(a), z], i % 2 ? [b, hi(b), z] : [b, lo(b), z], th, th); }
        bar('yellow', [b, hi(b), -Z], [b, hi(b), Z], th, th); bar('yellow', [b, lo(b), -Z], [b, lo(b), Z], near ? .22 : .34, near ? .22 : .34); if (near) { bar('shade', [a, lo(a), i % 2 ? -Z : Z], [b, lo(b), i % 2 ? Z : -Z], .13, .13); bar('shade', [a, hi(a), i % 2 ? Z : -Z], [b, hi(b), i % 2 ? -Z : Z], .12, .12); } } };
      zig(arm); zig(back);
      // Portal over the tower: posts, chords and the rounded bracing.
      for (const s of [-1, 1]) { const z = s * Z; for (const u of [-2.7, 2.7]) bar('yellow', [u, TOP, z], [u, 42.75, z], .34, .34); for (const y of [38.35, 42.75]) bar('yellow', [-2.7, y, z], [2.7, y, z], ch, ch); for (const e of [-1, 1]) { bar('shade', [e * 2.5, 38.4, z], [e * 1.05, 42.6, z], near ? .24 : .32, .24); bar('shade', [e * 2.2, 39.4, z], [-e * 1.35, 41.7, z], near ? .16 : .26, .16); } if (near) bar('shade', [-1.8, 40.5, z], [1.8, 40.5, z], .16, .16); }
      for (const u of [-2.7, 2.7]) for (const y of near ? [42.75, 40.4] : [42.75]) bar('yellow', [u, y, -Z], [u, y, Z], .24, .24); if (near) box('shade', -1, 1, -1, 1, 42.8, 43, '');
      // Counterweight box and the platform at the tip.
      box('yellow', -23, -19.6, -1.95, 1.95, 34.4, 37.2, ''); if (near) for (const s of [-1, 1]) bar('shade', [-22.9, 35.8, s * 2.02], [-19.7, 35.8, s * 2.02], .1, .14);
      box('yellow', 34.4, 37.2, -1.9, 1.9, 39.1, 39.45, ''); for (const s of [-1, 1]) { bar('yellow', [34.4, 42, s * Z], [36.9, 41.9, s * Z], ch, ch); bar('yellow', [36.9, 39.4, s * Z], [36.9, 41.9, s * Z], ch, ch); } bar('yellow', [36.9, 41.9, -Z], [36.9, 41.9, Z], ch, ch); if (near) { box('shade', 35, 36.6, -1, 1, 39.45, 40.5); for (const s of [-1, 1]) bar('shade', [34.5, 39.5, s * Z], [36.9, 41.8, s * Z], .15, .15); }
      // Trolley, ropes and the hook block near the tower.
      box('shade', 4.2, 7.4, -1.15, 1.15, 37.55, 38.1, ''); if (near) { for (const s of [-1, 1]) { k.within({ x: 5.8, z: s * .28 }, () => box('dark', -.04, .04, -.04, .04, 35.9, 37.6, 'tb')); } }
      k.within({ x: 5.8, z: 0 }, () => { box('yellow', -.6, .6, -.4, .4, 34.7, 35.9, ''); k.lathe('dark', 0, 0, [[.05, 33.4], [.3, 33.7], [.18, 34.1], [.14, 34.75]], near ? 6 : 4); });
    });
  });
  return k.finish();
}
