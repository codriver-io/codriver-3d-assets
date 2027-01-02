// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, rect } from './gare-de-trouville-deauville-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { post: 'timber', door: 'glass' } }), { near } = k, q = classic(k, { wall: 'brick', trim: 'white', roof: 'slate', lead: 'timber' });
  // The front looks north-north-west: X runs along it, -Z faces the forecourt.
  k.within({ r: -24 * DEG }, () => {
    const F = -18.9, B = -.6, RZ = -9.4, RY = 13.4, EF = -21.3, EB = 1.7, EY = 4.1, W = -46, E = 36.5;
    const slopeF = (z) => EY + (RY - EY) * (z - EF) / (RZ - EF), slopeB = (z) => EY + (RY - EY) * (EB - z) / (EB - RZ);
    // Brick plinth, white panelled windows, dark timbers under the eaves.
    const ground = (a, c, n, o = {}) => {
      q.front(a, c, 0, 4.4, { n, e: .5, rows: [{ y0: 1.25, y1: 2.95, w: 3, depth: .2, mull: 4, skip: o.doors }, ...(o.doors ? [{ y0: 0, y1: 3, w: 2.6, depth: .7, glass: 'door', only: o.doors }] : [])] });
      q.along(a, c, (L) => { const cut = o.cut || []; const spans = []; let u0 = .15; for (const [p, r] of cut) { spans.push([u0, p]); u0 = r; } spans.push([u0, L - .15]); k.block('plaster', [L / 2, 3.72, -.2], [L - .3, 1, .2], { skip: near ? 's' : 'sb' }); if (near) { const m = Math.round(L / .9); for (let i = 0; i <= m; i++) k.block('timber', [.2 + i * (L - .4) / m, 3.72, -.52], [.18, 1, .3], { skip: 'sbt' }); k.block('timber', [L / 2, 3.14, -.5], [L, .2, .5], { skip: 's' }); const P = (L - 1) / n; for (let i = 0; i < n; i++) if (!o.doors?.includes(i)) k.block('white', [.5 + (i + .5) * P, 1.12, -.14], [Math.min(P - .3, 3), .2, .28], { skip: 's' }); } });
    };
    ground([W, F], [27, F], 17, { doors: [5, 8, 11] }); ground([W, 3.3], [W, F], 5); ground([26.6, B], [-35, B], 15, { doors: [2, 5, 8, 11] });
    // Main roof, hipped at both ends, running down over an open porch along the front and the platform side.
    const w0 = -48.4, e0 = 38.8, r0 = -37, r1 = 23.4, zr = (EF + EB) / 2, cx = 29, cz = -16, at = (x, z, y = EY) => [x, y, z];
    k.poly('slate', [at(w0, EF), at(cx, EF), at(r1, zr, RY), at(r0, zr, RY)], [0, 1, -1]); k.poly('slate', [at(cx, EF), at(e0, cz), at(r1, zr, RY)], [.5, 1, -1]); k.poly('slate', [at(e0, cz), at(e0, EB), at(r1, zr, RY)], [1, 1, 0]); k.poly('slate', [at(w0, EB), at(e0, EB), at(r1, zr, RY), at(r0, zr, RY)], [0, 1, 1]); k.poly('slate', [at(w0, EF), at(w0, EB), at(r0, zr, RY)], [-1, 1, 0]);
    k.flat('timber', outward([[w0, EF], [cx, EF], [e0, cz], [e0, EB], [w0, EB]]), EY, false); ground([27, F], [36.5, -14], 2);
    if (near) { for (const [z, d] of [[EF, -1], [EB, 1]]) k.block('timber', [d < 0 ? -9.7 : -4.8, EY + .02, z], [d < 0 ? 77.2 : 87, .22, .22], { skip: '' }); for (let x = -44; x < 26; x += 4.7) for (const [z, w, d] of [[EF + .4, F, -1], [EB - .3, B, 1]]) q.beam('timber', [x, 2.9, w], [x, 4.05, z], .2, .22); k.block('timber', [-6.4, RY + .05, RZ], [42, .24, .5], { skip: 'b' }); }
    // Gables: three tall brick ones over the forecourt with white half-timbered shoulders, three behind.
    const gables = (z0, d, slope, peak, xs, half, outer) => {
      const n = xs.length, base = slope(z0) - .5, g = (peak - 8.5) / half, X0 = xs[0] - outer, X1 = xs[n - 1] + outer;
      // One convex wall per gable, meeting in the valleys. In front it stops where the brick starts:
      // white behind the brick showed through it from further away.
      xs.forEach((x, i) => { const l = i ? (xs[i - 1] + x) / 2 : X0, r = i < n - 1 ? (x + xs[i + 1]) / 2 : X1; const top = d < 0 ? 8.7 : peak, c = (peak - top) / g, pts = [[l, base, z0], [r, base, z0]], yr = peak - (r - x) * g, yl = peak - (x - l) * g; if (yr < top) pts.push([r, yr, z0], [x + c, top, z0]); else pts.push([r, top, z0]); if (yl < top) { if (c) pts.push([x - c, top, z0]); pts.push([l, yl, z0]); } else pts.push([l, top, z0]); k.poly('plaster', pts, [0, 0, d]); });
      xs.forEach((x) => {
        const f = z0 + d * (near ? .3 : .6); if (d < 0) { const h = 8.6, w = (peak - .1 - h) / g; k.poly('brick', [[x - w, h, f], [x + w, h, f], [x, peak - .1, f]], [0, 0, d]); }
        k.block('timber', [x, 7.2, z0 + d * .16], [5.7, 2.5, .32], { skip: d < 0 ? 's' : 'n' }); for (let i = 0; i < (near ? 6 : 3); i++) k.block('glass', [x - 2.3 + i * (near ? .92 : 1.84) + (near ? 0 : .46), 7.25, z0 + d * (near ? .36 : .62)], [near ? .72 : 1.5, 1.9, .1], { skip: d < 0 ? 's' : 'n' });
        if (near) { k.block('timber', [x, 8.62, z0 + d * .28], [2 * half - .6, .24, .56], { skip: d < 0 ? 's' : 'n' }); for (const u of [-4.1, -3.5, 3.5, 4.1]) k.block('timber', [x + u, (base + 8.5) / 2, z0 + d * .12], [.2, 8.5 - base, .24], { skip: d < 0 ? 'sbt' : 'nbt' }); if (d > 0) for (const u of [-2.4, -1.6, -.8, 0, .8, 1.6, 2.4]) k.block('timber', [x + u, 8.6 + (peak - 8.9 - Math.abs(u) * g) / 2, z0 + d * .12], [.18, peak - 8.9 - Math.abs(u) * g, .24], { skip: 'nbt' }); }
        const zi = RZ + d * -.4, fz = z0 + d * .75; for (const s of [-1, 1]) { const first = (x === xs[0] && s < 0) || (x === xs[n - 1] && s > 0), w = first ? outer : half, yy = peak - w * g; k.quad('slate', [x + s * w, yy + .25, fz], [x, peak + .25, fz], [x, peak + .25, zi], [x + s * w, yy + .25, zi], [s, 1, 0]); k.quad('white', [x + s * w, yy - .2, fz], [x, peak - .2, fz], [x, peak + .25, fz], [x + s * w, yy + .25, fz], [0, 0, d]); k.quad('timber', [x + s * w, yy - .2, fz], [x, peak - .2, fz], [x, peak - .2, z0], [x + s * w, yy - .2, z0], [-s * .2, -1, 0]); }
      });
      // Raking half-timbered shoulders either side.
      if (near) for (const s of [-1, 1]) for (const u of [5, 5.8, 6.6]) { const x = (s < 0 ? xs[0] : xs[n - 1]) + s * u, y1 = peak - u * g - .3; if (y1 > base + .4) k.block('timber', [x, (base + y1) / 2, z0 + d * .12], [.2, y1 - base, .24], { skip: d < 0 ? 'sbt' : 'nbt' }); }
    };
    gables(F, -1, slopeF, 13.8, [-14, -4.65, 4.7], 4.67, 7.9); gables(-2.2, 1, slopeB, 11.7, [-14, -4.65, 4.7], 4.67, 6);
    q.along([20, F], [-30, F], () => {}); k.within({ x: -4.65, z: F - .3 }, () => { q.clock(0, 11, .95, near ? .1 : .82, { face: 'white', rim: near ? 'timber' : 'white' }); for (const x of [-9.35, 9.35]) { if (near) k.boss('white', x, 10.8, 0, .6, .95, .25); } });
    // Wings running back beside the tracks, with gabled ends and small cross gables towards the street.
    const wing = (x, z0, z1, h, hw) => {
      const wl = x - hw + 1, wr = x + hw - 1, n = Math.round((z1 - z0) / 4.6); ground([wl, z1], [wl, Math.max(z0, x < 0 ? 3.3 : -3)], n); ground([wr, Math.max(z0, B)], [wr, z1], n, { doors: [1, 4] });
      q.front([wr, z1], [wl, z1], 0, 4.2, { n: 3, rows: [{ y0: 1.25, y1: 2.95, w: 1.8, mull: 2 }] }); const P = [[hw * 2 - 2, 4.2], [hw - 1, h - .2], [0, 4.2]]; k.wall('plaster', [wr, z1], [wl, z1], 4.2, 4.2, [], { top: P });
      q.along([wr, z1], [wl, z1], (L) => { k.block('timber', [L / 2, 4.3, -.15], [L, .24, .3], { skip: 's' }); if (near) for (let i = -3; i <= 3; i++) { const u = i * 1.2, y1 = h - .5 - Math.abs(u) * (h - 4.2) / (hw - 1); if (y1 > 4.7) k.block('timber', [L / 2 + u, (4.4 + y1) / 2, -.12], [.2, y1 - 4.4, .24], { skip: 'sbt' }); } });
      k.within({ x, z: (z0 + z1 + 1) / 2, r: Math.PI / 2 }, () => k.roof('slate', z1 + 1 - z0, 2 * hw, 3.7, h - 3.7)); for (const s of [-1, 1]) q.beam('white', [x + s * hw, 3.9, z1 + 1], [x, h + .2, z1 + 1], .22, .5); k.flat('timber', rect(2 * hw, z1 + 1 - Math.max(z0, 1.8), x, (z1 + 1 + Math.max(z0, 1.8)) / 2), 3.68, false);
    };
    wing(-40, -8, 62, 8.7, 6); wing(31.6, -12, 42, 9.1, 6);
    const bay = (x, z, w, d, h) => k.within({ x, z, r: d * Math.PI / 2 }, () => { k.wall('brick', [-w / 2, -3.4], [w / 2, -3.4], 0, 4, [{ u: w / 2, w: 3, y0: 1.25, y1: 2.95, depth: .2, mull: 3 }], { side: 'white' }); k.wall('plaster', [-w / 2, -3.4], [w / 2, -3.4], 4, 4, [], { top: [[w, 4], [w / 2, h - .2], [0, 4]] }); for (const s of [-1, 1]) k.wall('brick', ...(s < 0 ? [[-w / 2, 2], [-w / 2, -3.4]] : [[w / 2, -3.4], [w / 2, 2]]), 0, 4); k.within({ r: Math.PI / 2 }, () => k.roof('slate', 8.4, w + 1.2, 3.7, h - 3.7, { x: .2 })); for (const s of [-1, 1]) q.beam('white', [s * (w / 2 + .6), 3.9, -4], [0, h + .2, -4], .22, .5); if (near) for (const u of [-1.6, -.8, 0, .8, 1.6]) { const y1 = h - .5 - Math.abs(u) * (h - 4) / (w / 2); k.block('timber', [u, (4 + y1) / 2, -3.52], [.18, y1 - 4, .24], { skip: 'sbt' }); } });
    bay(-45.6, -8, 6.8, 3, 7); bay(36.1, -6.8, 7.4, 1, 6.8); bay(36.1, 7.4, 7, 1, 6.8);
    // Chimneys and weathervane.
    q.chimney(14.6, -7.6, 1.2, .9, 11, 16.2, 'brick'); q.chimney(-24, -7.4, 1.2, .9, 11, 15.4, 'brick'); if (near) k.spire('timber', rect(.25, .25, 21, RZ), 13, 16.4);
    if (near) for (const x of [13, 17.4, 21.8]) k.within({ x, z: -3, r: Math.PI }, () => q.dormer(0, 7.4, -.6, 1.8, .7, 1.2, { style: 'flat', glass: 'glass', mat: 'timber', cap: 'slate' }));
    // Two platform canopies on single rows of posts.
    for (const [x, ze, ex, y] of [[-12.6, 3.4, 3.4, 5.2], [2.3, 4, 3.5, 5.6]]) { const z0 = 2.4, z1 = 88; k.within({ x, z: (z0 + z1) / 2, r: Math.PI / 2 }, () => k.roof('slate', z1 - z0, 2 * ex, y - 1.4, 1.4)); k.flat('timber', rect(2 * ex, z1 - z0, x, (z0 + z1) / 2), y - 1.42, false); for (const s of [-1, 1]) k.poly('plaster', [[x - ex, y - 1.42, s < 0 ? z0 : z1], [x + ex, y - 1.42, s < 0 ? z0 : z1], [x, y, s < 0 ? z0 : z1]], [0, 0, s]); const m = near ? 11 : 6; for (let i = 0; i < m; i++) { const z = mix(z0 + 4, z1 - 4, i / (m - 1)); k.block('post', [x, (y - 1.4) / 2, z], [near ? .34 : .6, y - 1.4, near ? .34 : .6], { skip: 'bt' }); if (near) for (const s of [-1, 1]) q.beam('post', [x, y - 2.8, z], [x + s * 2, y - 1.5, z], .18, .2); } }
  });
  return k.finish();
}
