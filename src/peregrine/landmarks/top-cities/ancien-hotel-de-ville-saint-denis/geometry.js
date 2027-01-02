import { masonry, rect, circle } from './ancien-hotel-de-ville-saint-denis-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -Z is the front on Rue de Paris, the clock tower stands on the axis x = 0.
const B = -1, G = .9, S = 6.2, E = 12.2, H = 18.2; // foot, ground floor, string course, eaves, half width

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { louvre: 'glass', door: 'glass' } }), { near } = k;
  const frame = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const arch = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .45, glass: 'glass', side: 'white', mull: near ? 1 : 0, bar: .1, steps: near ? 7 : 3, ...o }), sash = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .35, glass: 'glass', side: 'basalt', mull: near ? 1 : 0, bar: .14, ...o });
  // One storey pair on a wall: arches below, framed windows above, string course, entablature.
  const face = (a, c, us, o = {}) => frame(a, c, (L) => {
    const low = us.map((u) => arch(u, o.w || 1.6, o.foot ?? G + .9, o.head || 4.7, o.low)), up = us.map((u) => sash(u, 1.5, 7, 9.7)); k.wall('white', [0, 0], [L, 0], B, E, [...low, ...up]);
    k.block('basalt', [L / 2, B + (o.foot === G ? .75 : 1), -.12], [L + .2, o.foot === G ? 1.5 : 2, .24], { skip: 'sb' }); k.block('grey', [L / 2, S - .3, -.16], [L, .35, .32], { skip: 's' }); k.block('white', [L / 2, S + .15, -.3], [L + .5, .4, .6], { skip: 's' }); k.block('white', [L / 2, 11.1, -.14], [L, .35, .28], { skip: 's' }); k.block('white', [L / 2, 11.9, -.4], [L + .7, .5, .8], { skip: 's' });
    if (near) { for (const u of us) { k.archivolt('white', [0, 0], [L, 0], u, (o.head || 4.7) - (o.w || 1.6) / 2, (o.w || 1.6) / 2, .28, .2, { steps: 7 }); if (o.sill !== false) k.block('basalt', [u, G + .8, -.2], [2.1, .24, .4], { skip: 's' }); if (o.dark) { for (const q of [-1, 1]) k.block('basalt', [u + q * .88, 8.35, -.12], [.26, 3.1, .24], { skip: 's' }); k.block('basalt', [u, 9.88, -.12], [2.02, .36, .24], { skip: 's' }); k.block('basalt', [u, 10.45, -.28], [2.3, .2, .56], { skip: 's' }); } k.block('basalt', [u, 6.75, -.18], [2.2, .22, .36], { skip: 's' }); } }
    else if (o.dark) for (const u of us) k.block('basalt', [u, 10.3, -.25], [2.5, .5, .5], { skip: 's' });
  });

  k.within({ x: -46.9, z: -20.05, r: 72.3 * Math.PI / 180 }, () => {
    // Front: two wings of three windows, a projecting middle of five arches between half columns.
    const P = 8.75, Z = -H, F = Z - .8, W = [2.2, 4.95, 7.7], pil = (u, y0, y1) => { k.block('white', [u, (y0 + y1) / 2, -.15], [.45, y1 - y0, .3], { skip: 'sbt' }); if (near) k.block('white', [u, y1 - .12, -.22], [.8, .25, .44], { skip: 's' }); };
    for (const s of [-1, 1]) { const a = s < 0 ? [-H, Z] : [P, Z], c = s < 0 ? [-P, Z] : [H, Z], us = s < 0 ? W : W.map((u) => H - P - u); face(a, c, us, { dark: true }); frame(a, c, (L) => { for (const u of s < 0 ? [3.575, 6.325] : [L - 3.575, L - 6.325]) { pil(u, G + .5, 5.4); pil(u, S + .5, 10.9); } const e = s < 0 ? .5 : L - .5; k.block('basalt', [e, 3.1, -.14], [1.05, 5.1, .28], { skip: 'sb' }); k.block('basalt', [e, 8.7, -.14], [1.05, 4.5, .28], { skip: 'sb' }); }); }
    const mid = [-2, -1, 0, 1, 2].map((i) => P + i * 3.3); face([-P, F], [P, F], mid, { dark: true, w: 2.2, foot: G, head: 5.1, sill: false, low: { glass: 'door', depth: .7 } }); for (const q of [-1, 1]) k.wall('white', ...(q < 0 ? [[-P, Z], [-P, F]] : [[P, F], [P, Z]]), B, 13.6);
    frame([-P, F], [P, F], (L) => { for (let i = 0; i < 6; i++) { const u = P + (i - 2.5) * 3.3; k.column('white', u, -.35, .3, G, 5.6, { seg: 8 }); k.block('basalt', [u, S + .65, -.4], [.85, .6, .8], { skip: 's' }); k.column('white', u, -.35, .27, S + .9, 10.95, { seg: 8, base: .32 }); }
      k.block('white', [L / 2, 11.5, -.4], [L, .9, .8], { skip: 's' }); k.block('white', [L / 2, 12.3, -.5], [L + .9, .35, 1.4], { skip: '' });
      if (near) { k.block('white', [L / 2, 12.65, -.35], [L, .3, .5], { skip: 'b' }); k.block('white', [L / 2, 13.6, -.35], [L, .22, .55], { skip: '' }); for (const u of [.4, 3.8, 7.1, L - 7.1, L - 3.8, L - .4]) k.block('white', [u, 13.15, -.35], [.7, .95, .6], { skip: 'bt' }); for (let u = 1; u < L - .6; u += .42) if (Math.abs(u - P) > 1.7) k.block('white', [u, 13.15, -.35], [.2, .8, .2], { skip: 'bt' }); k.block('basalt', [P, 13.1, -.35], [3.2, .85, 1], { skip: 'b' }); for (let i = 0; i < 9; i++) k.block('white', [P + (i - 4) * .3, 13.1, -.97], [.16, .34, .24], { skip: 's' });
        for (let i = 0; i < 5; i++) k.block('grey', [L / 2, (G - B) / 2 + B - i * .08, -1.2 - i * .17 - .17 * 0], [L - 1 + i * .2, G - B - i * .16, 1.4 + i * .34], { skip: 'sb' }); for (const u of [P - 8, P + 8]) k.tube('metal', [u, 13.7, -.35], [u, 16, -.35], .05, .04, 4); }
      else { k.block('white', [L / 2, 13.05, -.35], [L, 1.2, .5], { skip: 'b' }); k.block('grey', [L / 2, (G + B) / 2 - .2, -1.4], [L, G - B - .4, 2.2], { skip: 'sb' }); } });
    // Sides and the two rear ends, plainer, nine and three bays.
    const run = (L, n) => Array.from({ length: n }, (_, i) => 2.3 + i * (L - 4.6) / (n - 1)); face([H, Z], [H, H], run(2 * H, 9)); face([-H, H], [-H, Z], run(2 * H, 9)); face([H, H], [5.3, H], run(H - 5.3, 3)); face([-3.8, H], [-H, H], run(H - 3.8, 3));
    k.wall('white', [5.3, H], [-3.8, H], B, 11, [arch(4.55, 2.6, 0, 4.4, { glass: 'door' })]); k.block('white', [.75, 11.05, H + .1], [9.1, .4, .6], { skip: '' });
    // Court with two storeys of arcades.
    const cz0 = -1.5, cz1 = 14.6, cx = [-3.8, 5.3], open = (L, n) => Array.from({ length: n }, (_, i) => (i + .5) * L / n).flatMap((u) => near ? [arch(u, 1.9, .3, 4.4, { glass: 'louvre', depth: 1.2, mull: 0 }), arch(u, 1.9, 6.9, 10, { glass: 'louvre', depth: 1.2, mull: 0 })] : [arch(u, 1.9, .3, 10, { glass: 'louvre', depth: .5 })]);
    k.wall('white', [cx[1], cz0], [cx[0], cz0], 0, 12.5, open(9.1, 3)); k.wall('white', [cx[0], cz0], [cx[0], cz1], 0, 12.5, open(16.1, 5)); k.wall('white', [cx[1], cz1], [cx[1], cz0], 0, 12.5, open(16.1, 5)); k.wall('white', [cx[0], cz1], [cx[1], cz1], 0, 11, open(9.1, 3)); k.flat('basalt', [[cx[0], cz0], [cx[1], cz0], [cx[1], cz1], [cx[0], cz1]], .2); k.flat('roof', [[cx[0], cz1], [cx[1], cz1], [cx[1], H], [cx[0], H]], 11.1); if (near) { k.lathe('metal', .7, 6, [[1.4, .2], [1.5, .7], [.3, .75], [.3, 2], [.9, 2.3], [.1, 2.4], [.05, 3.2]], 10); }
    // Hipped roofs round the court.
    const e = E - .1, r = 15.6, c = H - .3, rx = [-11.2, 11.8], rz = -9.2, re = 12.6, ci = 12.5, Q = (a, b, d, f, n) => k.quad('roof', a, b, d, f, n);
    Q([-c, e, -c], [c, e, -c], [rx[1], r, rz], [rx[0], r, rz], [0, 1, -1]); Q([rx[0], r, rz], [rx[1], r, rz], [cx[1], ci, cz0], [cx[0], ci, cz0], [0, 1, 1]); Q([-c, e, -c], [-c, e, c], [rx[0], r, re], [rx[0], r, rz], [-1, 1, 0]); Q([c, e, -c], [c, e, c], [rx[1], r, re], [rx[1], r, rz], [1, 1, 0]); Q([cx[0], ci, cz0], [cx[0], ci, c], [rx[0], r, re], [rx[0], r, rz], [1, 1, 0]); Q([cx[1], ci, cz0], [cx[1], ci, c], [rx[1], r, re], [rx[1], r, rz], [-1, 1, 0]);
    k.poly('roof', [[-c, e, c], [cx[0], ci, c], [rx[0], r, re]], [0, 1, 1]); k.poly('roof', [[cx[1], ci, c], [c, e, c], [rx[1], r, re]], [0, 1, 1]); for (const [x, q] of [[cx[0], 1], [cx[1], -1]]) k.quad('white', [x, 11, cz1], [x, 11, c], [x, ci, c], [x, ci, cz1], [q, 0, 0]); k.flat('white', [[-H, -H], [H, -H], [H, H], [cx[1], H], [cx[1], c], [c, c], [c, -c], [-c, -c], [-c, c], [cx[0], c], [cx[0], H], [-H, H]], E);
    if (near) for (const [a, b] of [[[rx[0], rz], [rx[1], rz]], [[rx[0], rz], [rx[0], re]], [[rx[1], rz], [rx[1], re]]]) frame(a, b, (L) => k.block('grey', [L / 2, r + .06, 0], [L, .24, .5], { skip: 'b' }));

    // Clock tower: basalt shaft with a white cornice, octagonal louvred lantern, brown dome.
    const tz = -16, t = rect(3.7, 3.7, 0, tz); k.walls('basalt', t, 11.8, 16.6); for (const [x, z] of t) k.block('white', [x * (near ? 1 : 1.05), 14.5, tz + (z - tz) * (near ? 1 : 1.05)], near ? [.5, 4.6, .5] : [.9, 4.6, .9], { skip: 'bt' }); k.block('white', [0, 16.85, tz], near ? [4.9, .5, 4.9] : [5.1, .5, 5.1], { skip: '' });
    for (let i = 0; i < 4; i++) { if (i % 2 && !near) continue; k.within({ z: tz, r: i * Math.PI / 2 }, () => { const n = near ? 16 : 8, disc = (m, R, d) => k.poly(m, Array.from({ length: n }, (_, j) => [Math.cos(j * 2 * Math.PI / n) * R, 14.9 + Math.sin(j * 2 * Math.PI / n) * R, -1.85 - d]), [0, 0, -1]); if (near) disc('basalt', 1.25, .22); disc('clock', near ? 1.02 : 1.2, near ? .46 : .5); if (near) { k.block('metal', [0, 15.2, -2.36], [.1, .65, .06], { skip: 's' }); k.block('metal', [.22, 14.9, -2.36], [.45, .1, .06], { skip: 's' }); } }); }
    const o = circle(1.65, 8, 0, tz, Math.PI / 8); k.walls('white', o, 17.1, 19.7, (i, L) => [arch(L / 2, .82, 17.45, 19.2, { glass: 'louvre', depth: .25, mull: 0, steps: 5 })]); k.band('white', o, 19.6, 19.95, .28, { lid: true, under: true }); k.dome('dome', 0, tz, 1.6, 19.95, 1.45, near ? 12 : 8, near ? 5 : 3); k.lathe('dome', 0, tz, [[.28, 21.3], [.2, 21.7], [.04, 21.9]], 6); k.tube('metal', [0, 21.8, tz], [0, 24, tz], .06, .04, 4);
  });
  return k.finish();
}
