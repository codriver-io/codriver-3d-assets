// Église Saint-Paul: a Gothic Revival church in pink sandstone with twin 76 m spires over a
// gabled west front, a broad transept with corner spirelets and a polygonal choir.
// The west front faces -Z; the axis runs along x = 0.
import { masonry, rect, circle, bays } from './eglise-saint-paul-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', dial: 'stone' } }), { near } = k, both = [-1, 1], N = (a, b) => (near ? a : b);
  const turn = (r, fn) => k.within({ r }, fn), H = Math.PI / 2;
  const butt = (x, z, w, d, y, r = 0) => k.within({ x, z, r }, () => { k.block('stone', [0, y * .3, 0], [w, y * .6, d], {}); k.block('stone', [0, y * .78, d * .14], [w * .9, y * .36, d * .72], { skip: 't' }); k.quad('trim', [-w / 2, y * .6, -d / 2], [w / 2, y * .6, -d / 2], [w / 2, y * .66, -d * .22], [-w / 2, y * .66, -d * .22], [0, 1, -1]); k.quad('trim', [-w * .45, y * .96, -d * .22], [w * .45, y * .96, -d * .22], [w * .45, y * 1.05, d / 2], [-w * .45, y * 1.05, d / 2], [0, 1, -1]); for (const t of both) k.poly('trim', [[t * w * .45, y * .96, -d * .22], [t * w * .45, y * .96, d / 2], [t * w * .45, y * 1.05, d / 2]], [t, 0, 0]); });
  // Traceried rose in a wall facing -Z, drawn just in front of plane z.
  function rose(y, z, r) {
    const n = N(24, 10), pt = (R, t, d) => [R * Math.cos(t), y + R * Math.sin(t), d];
    k.poly('glass', Array.from({ length: n }, (_, i) => pt(r, i / n * 2 * Math.PI, z - .12)), [0, 0, -1]);
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, m = (a + b) / 2; k.quad('trim', pt(r, a, z - .5), pt(r + .6, a, z - .5), pt(r + .6, b, z - .5), pt(r, b, z - .5), [0, 0, -1]); k.quad('trim', pt(r + .6, a, z), pt(r + .6, a, z - .5), pt(r + .6, b, z - .5), pt(r + .6, b, z), [Math.cos(m), Math.sin(m), 0]); if (near) k.quad('trim', pt(r, a, z - .12), pt(r, a, z - .5), pt(r, b, z - .5), pt(r, b, z - .12), [-Math.cos(m), -Math.sin(m), 0]); }
    if (!near) { for (let i = 0; i < 6; i++) { const t = (i + .5) / 6 * 2 * Math.PI, u = (i + 1.5) / 6 * 2 * Math.PI, R = r * .55; k.bar('trim', [R * Math.cos(t), y + R * Math.sin(t), z - .24], [R * Math.cos(u), y + R * Math.sin(u), z - .24], .4, .1); k.bar('trim', [0, y, z - .24], [r * Math.cos(t), y + r * Math.sin(t), z - .24], .3, .1); } return; }
    const loop = (cx, cy, R, m, w) => { for (let i = 0; i < m; i++) { const a = i / m * 2 * Math.PI, b = (i + 1) / m * 2 * Math.PI; k.bar('trim', [cx + R * Math.cos(a), cy + R * Math.sin(a), z - .24], [cx + R * Math.cos(b), cy + R * Math.sin(b), z - .24], w, .2); } };
    loop(0, y, r * .24, 10, .2); for (let i = 0; i < 6; i++) { const t = i / 6 * 2 * Math.PI; loop(r * .5 * Math.cos(t), y + r * .5 * Math.sin(t), r * .24, 8, .17); } for (let i = 0; i < 12; i++) { const t = (i + .5) / 12 * 2 * Math.PI; loop(r * .85 * Math.cos(t), y + r * .85 * Math.sin(t), r * .13, 6, .15); }
  }
  const tall = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, pointed: true, depth: .45, mull: 1, bar: .16, ...o });
  // Side wall of a vessel: bays with buttresses, tall two-light windows and a string.
  function flank(a, c, y1, n, y0w, y1w, opt = {}) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), us = bays(n, .5, L - .5, {}).map((o) => o.u); k.wall('stone', a, c, 0, y1, us.map((u) => tall(u, opt.w || 2.3, y0w, y1w)));
    k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { k.block('trim', [L / 2, 1, -.15], [L, .4, .3], { skip: 's' }); k.block('trim', [L / 2, y1 - .3, -.25], [L, .6, .5], { skip: 's' }); if (near) for (const u of us) k.archivolt('trim', [0, 0], [L, 0], u, y1w - 2.1, 1.25, .28, .16, { steps: 8, rise: 2 }); if (opt.butt !== false) for (let i = 1; i < n; i++) butt(i * L / n, -.7, 1, 1.4, y1 - 2); });
  }

  k.within({ r: (21.5 + 180) * Math.PI / 180 }, () => k.within({ x: .85 }, () => {
    // ================= twin towers =================
    for (const s of both) k.within({ x: s * 10.45, z: -19 }, () => {
      const w = 8.3, h = w / 2;
      for (let q = 0; q < 4; q++) turn(q * H, () => k.within({ x: -h, z: -h }, () => {
        const outer = q === 0 || q === (s > 0 ? 1 : 3), o = q === 0 ? [{ u: h, w: 2, y0: 0, y1: 4.2, arch: true, pointed: true, depth: .6, glass: 'door' }] : [];
        if (outer) o.push(tall(h, 2.3, 9.6, 17.4)); for (const u of [-1.5, 0, 1.5]) o.push({ u: h + u, w: .7, y0: 19.2, y1: 21, arch: true, pointed: true, depth: .3 });
        o.push(tall(h, 2.5, 27.4, 38.2, { depth: .7 })); k.wall('stone', [0, 0], [w, 0], 0, 41, o);
        for (const [y, t] of [[8.3, .4], [18.4, .35], [26, .45], [40.7, .6]]) k.block('trim', [h, y, -.14], [w + .28, t, .28], { skip: 's' });
        if (near) { k.archivolt('trim', [0, 0], [w, 0], h, 35.6, 1.4, .4, .3, { steps: 10, rise: 2.8 }); if (outer) k.archivolt('trim', [0, 0], [w, 0], h, 15.1, 1.3, .35, .22, { steps: 8, rise: 2.5 }); if (q === 0) k.archivolt('trim', [0, 0], [w, 0], h, 2.6, 1.15, .4, .3, { steps: 8, rise: 1.9 }); k.bar('trim', [h, 33, .3], [h, 36.6, .3], .5, .3); }
        const n = N(16, 6), f = Array.from({ length: n }, (_, i) => [h + 1.05 * Math.cos(i / n * 2 * Math.PI), 23.4 + 1.05 * Math.sin(i / n * 2 * Math.PI), -.16]); if (q !== 2 && near) { k.poly('dial', f, [0, 0, -1]); f.forEach((p, i) => k.bar('trim', p, f[(i + 1) % n], .26, .3)); for (const [a, l] of [[.9, .85], [3.4, .6]]) k.bar('trim', [h, 23.4, -.22], [h + l * Math.cos(a), 23.4 + l * Math.sin(a), -.22], .17, .06); }
        // Steep gable at the foot of the spire.
        k.poly('stone', [[h - 2.4, 41, .1], [h + 2.4, 41, .1], [h, 47, .1]], [0, 0, -1]); for (const t of both) k.quad('trim', [h + t * 2.4, 41, .1], [h, 47, .1], [h, 47, 2.4], [h + t * 2.4, 41, 1.1], [t, .5, 0]); if (near) { for (const t of both) k.bar('trim', [h + t * 2.4, 41.1, 0], [h, 47.1, 0], .3, .3); k.poly('glass', [[h - .5, 42, .02], [h + .5, 42, .02], [h, 44, .02]], [0, 0, -1]); }
        // Stepped corner buttresses.
        for (const u of [.65, w - .65]) { butt(u, -.65, 1.3, 1.3, 18.5); butt(u, -.32, 1.1, .64, 38.6); }
      }));
      for (const a of both) for (const b of both) k.pinnacle('stone', a * 3.4, b * 3.4, 1.35, 41, 51.5, { shaft: .3 });
      const oct = circle(3.95, 8, 0, 0, Math.PI / 8); k.flat('stone', rect(w, w), 41); k.spire('stone', oct, 41, 73.6);
      if (near) { for (const y of [49, 56, 63]) k.band('trim', circle(3.95 * (73.6 - y) / 32.6, 8, 0, 0, Math.PI / 8), y, y + .35, .1, { lid: true }); for (const [x, z] of oct) k.bar('trim', [x, 41, z], [x * .02, 73.4, z * .02], .22, .22); }
      k.lathe('trim', 0, 0, [[.15, 73], [.45, 73.6], [.12, 74.1]], N(6, 4)); k.bar('lead', [0, 74, 0], [0, 76.4, 0], .13); k.bar('lead', [-.6, 75.5, 0], [.6, 75.5, 0], .13);
      // Stair turret on the outer side.
      k.within({ x: s * 5.7, z: -.6 }, () => { const o = circle(2.4, 8, 0, 0, Math.PI / 8); k.walls('stone', o, 0, 8.6, (i, L) => (i % 2 && near ? [{ u: L / 2, w: .5, y0: 3, y1: 5.4, arch: true, depth: .25 }] : [])); k.band('trim', o, 8.2, 8.7, .2, { under: true }); k.spire('slate', circle(2.65, 8, 0, 0, Math.PI / 8), 8.7, 13.4); });
    });
    // ================= west gable between the towers =================
    const W = 12.7, Z = -22.4;
    k.wall('stone', [-W / 2, Z], [W / 2, Z], 0, 23.5, [2.35, 6.35, 10.35].map((u) => ({ u, w: 3, y0: 0, y1: 7, arch: true, pointed: true, depth: 2.2, glass: 'door' })), { top: [[W, 23.5], [W / 2, 34], [0, 23.5]] });
    for (const u of [-4, 0, 4]) k.within({ x: u, z: Z }, () => { k.archivolt('trim', [-3, 0], [3, 0], 3, 4.4, 1.6, .4, .5, { steps: N(8, 4), rise: 2.7 }); const g = (z) => [[-2, 6.6, z], [2, 6.6, z], [0, 12, z]]; for (const t of both) { k.quad('trim', [t * 2, 6.6, -.7], [0, 12, -.7], [0, 12, 0], [t * 2, 6.6, 0], [t, .5, 0]); k.quad('trim', [t * 2, 6.6, -.7], [0, 12, -.7], [0, 11.1, -.7], [t * 1.6, 6.6, -.7], [0, 0, -1]); } if (near) { k.poly('stone', g(-.35).map(([x, y, z]) => [x * .8, 6.9 + (y - 6.6) * .8, z]), [0, 0, -1]); k.lathe('trim', 0, -.35, [[.1, 11.9], [.35, 12.5], [.05, 13.1]], 6); for (const [r, d] of [[1.25, -.02], [.95, .5]]) k.archivolt('trim', [-3, d], [3, d], 3, 4.3, r + .28, .24, .3, { steps: 8, rise: 2.4 }); k.bar('trim', [0, 0, 1.9], [0, 5, 1.9], .35, .3); } });
    if (near) for (const u of [-6, -2, 2, 6]) k.lathe('trim', u, Z - .3, [[.42, 0], [.42, .8], [.27, 1], [.27, 4], [.45, 4.5]], 8);
    rose(18.2, Z, 4.1); k.archivolt('trim', [-W / 2, Z], [W / 2, Z], W / 2, 18.2, 5.1, .5, .55, { steps: N(14, 6), rise: 6 }); k.block('trim', [0, 12.9, Z - .2], [W, .45, .4], { skip: 's' });
    if (near) { for (const u of [-1.1, 0, 1.1]) k.poly('glass', [[u - .3, 26.2, Z - .06], [u + .3, 26.2, Z - .06], [u + .3, 28.4, Z - .06], [u, 29.1, Z - .06], [u - .3, 28.4, Z - .06]], [0, 0, -1]); for (const t of both) for (let i = 0; i < 8; i++) k.block('trim', [t * (W / 2 - .5 - i * .74), 23.6 + i * 1.23, Z - .12], [.8, .9, .24], { skip: 's' }); }
    for (const t of both) k.quad('trim', [t * W / 2, 23.7, Z - .3], [0, 34.4, Z - .3], [0, 34.4, Z + .8], [t * W / 2, 23.7, Z + .8], [t, 1, 0]); for (const t of both) k.quad('trim', [t * W / 2, 23.1, Z - .3], [t * W / 2, 23.7, Z - .3], [0, 34.4, Z - .3], [0, 33.7, Z - .3], [0, 0, -1]); k.pinnacle('trim', 0, Z + .25, .7, 34, 37, {});
    // ================= nave, aisles, transept, choir =================
    const RY = 31.4, roof = (z0, z1, x, y, h) => k.within({ z: (z0 + z1) / 2, r: H }, () => k.roof('slate', z1 - z0, x * 2, y, h, {}));
    roof(-21.7, 21, 6.9, 22, RY - 22); k.walls('stone', [[-6.4, -14.8], [6.4, -14.8], [6.4, 21], [-6.4, 21]], 19, 22.1);
    for (const s of both) {
      const X = 13.5, a = [s * X, s > 0 ? -14.8 : -.9], c = [s * X, s > 0 ? -.9 : -14.8];
      flank(a, c, 17.6, 3, 6, 15.6);
      // Each aisle bay carries its own steep cross gable.
      for (let i = 0; i < 3; i++) k.within({ x: s * 9.95, z: -12.5 + i * 4.63 }, () => { k.roof('slate', 7.3, 4.6, 17.6, 4.6, { gable: 'stone' }); if (near) for (const t of both) k.bar('trim', [s * 3.72, 17.6, t * 2.3], [s * 3.72, 22.4, 0], .3, .3); });
      k.flat('slate', rect(7.2, 14, s * 9.95, -7.85), 17.6);
      // Transept arm: gabled front with a rose, octagonal corner turrets and spirelets.
      k.within({ x: s * 18.7, z: 7.4, r: s * H }, () => {
        const w = 15.6; k.wall('stone', [-w / 2, 0], [w / 2, 0], 0, 21.5, bays(3, 1.6, w - 1.6, { w: 1.9, y0: 5, y1: 9.6, arch: true, pointed: true, depth: .4, mull: 1, bar: .14 }), { top: [[w, 21.5], [w / 2, 33.6], [0, 21.5]] });
        k.within({ x: 0 }, () => { rose(17, 0, 4.4); k.archivolt('trim', [-w / 2, 0], [w / 2, 0], w / 2, 17, 5.2, .5, .5, { steps: N(14, 6), rise: 6 }); k.block('trim', [0, 11.3, -.2], [w, .45, .4], { skip: 's' }); });
        for (const t of both) { k.quad('trim', [t * w / 2, 21.8, -.35], [0, 34, -.35], [0, 34, .8], [t * w / 2, 21.8, .8], [t, 1, 0]); k.quad('trim', [t * w / 2, 21.1, -.35], [t * w / 2, 21.8, -.35], [0, 34, -.35], [0, 33.2, -.35], [0, 0, -1]); }
        if (near) for (const u of [-1, 0, 1]) k.poly('glass', [[u - .28, 25.6, -.06], [u + .28, 25.6, -.06], [u + .28, 27.6, -.06], [u, 28.3, -.06], [u - .28, 27.6, -.06]], [0, 0, -1]);
        k.pinnacle('trim', 0, .3, .8, 33.6, 37.6, {});
        for (const t of both) { const o = circle(1.65, 8, t * 7.4, .4, Math.PI / 8); k.walls('stone', o, 0, 26.6, (i, L) => (near ? [{ u: L / 2, w: .5, y0: 23.2, y1: 25.6, arch: true, pointed: true, depth: .25 }] : [])); for (const y of [11.2, 22, 26.4]) k.band('trim', o, y, y + .4, .16, { under: true, lid: y > 26 }); k.spire('stone', circle(1.6, 8, t * 7.4, .4, Math.PI / 8), 26.8, 38.6); if (near) k.lathe('trim', t * 7.4, .4, [[.05, 38], [.25, 38.5], [.04, 39.2]], 6); butt(t * 6.2, -.8, 1, 1.6, 17); }
      });
      for (const [z, f] of [[-.9, -1], [15.7, 1]]) k.wall('stone', f * s > 0 ? [s * 18.7, z] : [s * 6.4, z], f * s > 0 ? [s * 6.4, z] : [s * 18.7, z], 0, 21.6, f > 0 ? [] : [tall(f * s > 0 ? 2.8 : 9.5, 2, 8, 17)]);
      // Choir aisles and the polygonal side chapels.
      flank(s > 0 ? [X, 15.7] : [-X, 20.8], s > 0 ? [X, 20.8] : [-X, 15.7], 18.6, 1, 6, 15.6, { butt: false }); k.within({ x: s * 9.95, z: 18.4 }, () => k.roof('slate', 7.4, 5.4, 18.6, 3.8, { gable: 'stone' }));
      const c2 = [[s * 6.4, 20.8], [s * 13.5, 20.8], [s * 14.3, 23.2], [s * 12.7, 25.6], [s * 9.9, 26.4], [s * 6.4, 25.8]]; k.walls('stone', c2, 0, 10.4, (i, L) => (L > 2.4 && L < 4 ? [tall(L / 2, 1.5, 3.6, 8.8)] : [])); k.wall('stone', s > 0 ? [13.5, 20.8] : [-6.4, 20.8], s > 0 ? [6.4, 20.8] : [-13.5, 20.8], 10.4, 18.6); k.band('trim', c2, 10, 10.5, .2, { under: true }); k.spire('slate', c2.map(([x, z]) => [x * 1.01, z]), 10.5, 15.4, [s * 9.4, 21.6]);
    }
    k.within({ z: 7.4 }, () => k.roof('slate', 37, 17.4, 21.6, 10.2, {}));
    // Polygonal apse with tall lancets, buttresses and a hipped roof.
    const ap = [[6.4, 20.8], [6.4, 25], [2.9, 27.9], [-2.9, 27.9], [-6.4, 25], [-6.4, 20.8]]; for (let i = 0; i < 5; i++) { const a = ap[i], c = ap[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, 22, [tall(L / 2, 2.1, 8, 19)]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { k.block('trim', [L / 2, 21.7, -.25], [L + .3, .6, .5], { skip: 's' }); if (i) butt(0, -.6, 1, 1.5, 19.5); }); }
    const e = ap.map(([x, z]) => [x * 1.08, z + (z > 21 ? .5 : 0)]); for (let i = 0; i < 5; i++) k.poly('slate', [[e[i][0], 22, e[i][1]], [e[i + 1][0], 22, e[i + 1][1]], [0, RY, 20.8]], [0, 1, 0]);
    const sac = [[3.6, 27.8], [3.6, 31.9], [-3.6, 31.9], [-3.6, 27.8]]; k.walls('stone', sac, 0, 6.2, (i, L) => (L > 5 && near ? bays(3, .5, L - .5, { w: 1, y0: 2, y1: 4.8, arch: true, pointed: true, depth: .3 }) : [])); k.spire('slate', sac, 6.2, 9, [0, 28.4]);
    // Slender lead flèche over the crossing.
    k.within({ z: 7.4 }, () => { k.walls('lead', circle(.95, 8), 30.6, 35, (i, L) => (near ? [{ u: L / 2, w: .4, y0: 32.4, y1: 34.4, arch: true, pointed: true, depth: .2, glass: 'door' }] : [])); k.band('lead', circle(.95, 8), 34.8, 35.2, .2, { under: true }); k.spire('lead', circle(1, 8), 35.2, 46); });
  }));
  return k.finish();
}
