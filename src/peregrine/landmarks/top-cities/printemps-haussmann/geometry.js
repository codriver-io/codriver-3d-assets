import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: between the two stores at grade, the fronts on boulevard Haussmann face -Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', iron: 'glass', mosaic: 'pale', rail: 'pale', gilt: 'gold', lit: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const H = 23;
    // Shopfront arches, a giant order over iron-framed glazing, an arcaded top floor and a balustrade.
    const front = (a, c, arches) => k.edge(a, c, (L) => {
      const n = Math.max(2, Math.round(L / 5.6)), p = L / n, X = Array.from({ length: n + 1 }, (_, i) => -L / 2 + i * p), list = [];
      for (let i = 0; i < n; i++) { const u = (i + .5) * p; list.push({ u, w: p - 1.5, y0: 0, y1: 7.2, arch: arches ? true : 0, depth: .6, glass: 'glass' }, { u, w: p - 1.7, y0: 9.4, y1: 17.6, depth: .55, glass: i % 4 === 1 ? 'lit' : 'glass', mull: near ? 2 : 0, bar: .09, side: 'iron' }); for (const s of near ? [-1.3, 0, 1.3] : [0]) list.push({ u: u + s * p / 5.6, w: near ? .95 : p - 1.8, y0: 19.5, y1: 21.9, depth: .35, glass: 'glass' }); }
      k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, H, list); k.pilasters('trim', X.slice(1, -1), .95, 9, 18, .35, {}); if (near) k.pilasters('stone', X.slice(1, -1), 1.15, 0, 7.8, .3, { plain: true });
      if (near) for (let i = 0; i < n; i++) for (const y of [12, 14.8]) k.block('iron', [(X[i] + X[i + 1]) / 2, y, .2], [p - 1.7, .45, .3], { skip: 's' });
      k.course('trim', 0, L, 8, 8.8, near ? .4 : .55); k.course('trim', 0, L, 18, 18.9, near ? .5 : .6); k.course('trim', 0, L, H - .5, H + .1, .75); k.balustrade('trim', -L / 2, L / 2, H, .1, { h: 1.1, t: .35, pitch: p, gap: .8 });
      if (!arches) { k.quad('rail', [-L / 2, 5.4, 0], [L / 2, 5.4, 0], [L / 2, 5, -2.8], [-L / 2, 5, -2.8], [0, 1, -.1]); k.quad('rail', [-L / 2, 4.9, 0], [L / 2, 4.9, 0], [L / 2, 4.9, -2.8], [-L / 2, 4.9, -2.8], [0, -1, 0]); }
      if (near && arches) for (let i = 0; i < n; i++) k.archivolt('trim', [-L / 2, 0], [L / 2, 0], (i + .5) * p, 7.2 - (p - 1.5) / 2, (p - 1.5) / 2, .4, .22, {});
    });
    // Corner rotunda: round tower, sign band in mosaic, slate dome with round dormers, gilt lantern.
    const turret = (x, z, R, big = 1) => k.within({ x, z }, () => {
      const seg = near ? 20 : 10, m = near ? 10 : 5, ring = circle(R, seg, 0, 0, Math.PI / seg); outward(ring).forEach((a, i, r) => { const c = r[(i + 1) % seg], l = Math.hypot(c[0] - a[0], c[1] - a[1]), w = l * .62, on = i % (seg / m) === 0; k.wall('stone', a, c, 0, H + .2, on ? [{ u: l / 2, w, y0: .4, y1: 3.6, depth: .3 }, { u: l / 2, w, y0: 9.7, y1: 12.6, depth: .3 }, { u: l / 2, w, y0: 13.8, y1: 16.6, depth: .3 }] : []); });
      const at = (y0, y1, by, mat = 'trim') => k.band(mat, ring, y0, y1, by, { under: true }); at(4.4, 4.9, near ? .3 : .55); at(8, 8.8, near ? .4 : .6); at(17.2, 17.7, near ? .3 : .55); at(20.6, 21.2, near ? .4 : .6); at(H - .3, H + .5, .7); k.flat('trim', offset(outward(ring), .1), H + .5);
      k.lathe('mosaic', 0, 0, [[R + (near ? .22 : .52), 17.8], [R + (near ? .22 : .52), 20.5]], seg);
      if (near) for (let i = 0; i < 10; i++) k.within({ r: i / 10 * Math.PI * 2 }, () => k.block('trim', [0, 13, -R - .1], [.55, 7.4, .3], { skip: 's' }));
      const y = H + .5, r = R - .15, h = 5.4 * big; k.lathe('zinc', 0, 0, [[r, y], [r * .97, y + h * .3], [r * .82, y + h * .6], [r * .58, y + h * .85], [r * .34, y + h]], seg); if (near) for (let i = 0; i < 6; i++) k.within({ r: (i + .5) / 6 * Math.PI * 2 }, () => { k.block('gold', [0, y + h * .36, -r * .97], [1.5, 1.7, .5], { skip: 's' }); k.quad('glass', [-.5, y + h * .36 - .5, -r * .97 - .3], [.5, y + h * .36 - .5, -r * .97 - .3], [.5, y + h * .36 + .5, -r * .97 - .3], [-.5, y + h * .36 + .5, -r * .97 - .3], [0, 0, -1]); });
      const q = r * .34, t = y + h; k.lathe('gold', 0, 0, [[q, t], [q + .45, t + .3], [q + .45, t + .8], [q * .7, t + .8]], near ? 12 : 6, { crisp: true }); if (near) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; k.limb('gold', [q * .75 * Math.cos(a), t + .8, q * .75 * Math.sin(a)], [q * .75 * Math.cos(a), t + 3, q * .75 * Math.sin(a)], .11, .11, 4); } else k.lathe('gold', 0, 0, [[q * .7, t + .8], [q * .7, t + 3]], 5);
      k.lathe('gold', 0, 0, [[q, t + 3], [q * .95, t + 3.4], [q * .5, t + 4.1], [.12, t + 4.5], [.05, t + 6.6], [0, t + 6.7]], near ? 10 : 5);
    });
    // Western store (1880s): rue du Havre front between two rotundas.
    front([15.4, -18.8], [81.6, -3.9], false); front([82.4, -1], [91.7, 19], true); front([88.2, 24.6], [12, 24.7], false); front([8.1, 20.5], [10.6, -15.3], false);
    for (const [x, z, R] of [[14.5, -15, 4.2], [80.8, -.2, 4.2], [88.2, 20.7, 4.2], [12, 20.8, 4.2]]) turret(x, z, R);
    // Eastern store (1900s): longer, with larger rotundas and two glass cupolas on the roof.
    front([-81.8, -39.5], [-3.4, -22.7], false); front([0.3, -18.6], [-1.5, 20.3], false); front([-6.1, 24.6], [-86.9, 24.6], false); front([-91.5, 19.7], [-87.5, -35.3], false);
    for (const [x, z] of [[-82.9, -35], [-4.3, -18.9], [-86.9, 20], [-6.1, 20]]) turret(x, z, 5, 1.1);
    const w = outward([[10.3, -18.6], [81, -3.7], [91, 22], [90, 24.6], [8.3, 24.6]]), e = outward([[-87, -40], [-78, -40.2], [-4.6, -23.3], [.6, -19], [-1.3, 24.8], [-91.6, 24.8]]);
    k.flat('roof', offset(w, -.4), H - .1); k.flat('roof', offset(e, -.4), H - .1);
    // Modern floors stepped back behind the balustrade.
    const tier = (r, y0, y1) => { r.forEach((a, i) => { const c = r[(i + 1) % r.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > .5) k.wall('pale', a, c, y0, y1, L > 5 ? bays(Math.round(L / (near ? 3.4 : 6)), .4, L - .4, { w: near ? 2.7 : 5, y0: y0 + .8, y1: y1 - .7, depth: .3, glass: 'glass' }) : []); }); k.band('pale', r, y1 - .3, y1 + .1, .4, { under: true }); k.flat('roof', r, y1); };
    const w0 = outward([[13, -13.6], [77, 1], [85.6, 20.4], [13, 20.4]]); tier(w0, H, 27.4); tier(offset(w0, -2), 27.4, 31); tier(offset(w0, -4.4), 31, 34.2); k.prism('pale', rect(11, 21, 24, 2.4), 34.2, 36.6, { cap: 'zinc' });
    const e0 = outward([[-86, -29], [-76, -33.6], [-9.6, -17.6], [-6.4, 13.6], [-12, 19.8], [-80, 19.8], [-86, 13]]); tier(e0, H, 26.8); tier(offset(e0, -4.4), 26.8, 30.6);
    // Two octagonal glass cupolas with a pitched skylight between them.
    for (const x of [-66.5, -26.4]) k.within({ x, z: -2.6 }, () => { const o = (r) => circle(r, 8, 0, 0, Math.PI / 8); k.walls('pale', o(12.6), 30.6, 34.6, (i, l) => [{ u: l / 2, w: l - 1.4, y0: 31.6, y1: 34, depth: .3 }]); k.band('pale', o(12.6), 34.4, 34.9, .4, { under: true, lid: true }); k.spire('dome', o(12), 34.9, 41); if (near) for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; k.limb('pale', [12 * Math.cos(a), 35.05, 12 * Math.sin(a)], [1 * Math.cos(a), 40.8, 1 * Math.sin(a)], .16, .16, 4); } k.lathe('pale', 0, 0, [[1.5, 40], [1.5, 41.6], [0, 42.6]], near ? 8 : 5, { crisp: true }); });
    k.within({ x: -46.4, z: -2.6 }, () => { k.walls('pale', rect(17, 23), 30.6, 36); k.roof('dome', 17, 23, 36, 3.6, { hip: 6 }); });
    // Glazed footbridge over the side street, and one behind.
    k.walls('pale', rect(8.6, 5.4, 4.8, 0), 13, 16.6, (i, L) => (i % 2 ? [] : [{ u: L / 2, w: L - 1, y0: 13.8, y1: 15.9, depth: .2 }]), { skip: [1, 3] }); k.flat('zinc', rect(8.6, 5.4, 4.8, 0), 16.6); k.flat('pale', rect(8.6, 5.4, 4.8, 0), 13, false);
  });
  return k.finish();
}
