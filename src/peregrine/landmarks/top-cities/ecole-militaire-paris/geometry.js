import { masonry, circle, rect, bays } from './ecole-militaire-paris-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the Champ-de-Mars front (viewer's right), v towards the Champ de Mars.
const FRONT = 32.5, REAR = 18, GAL = 12, END = 49.5, PAV = 36, COURT = 4, CENTRE = 9, DV = 23.2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { brick: 'slate', clock: 'trim' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list, { left: true, ...opt });
  const north = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x0, z], [x1, z], y0, y1, list, opt);
  const east = (mat, x, z0, z1, y0, y1, list = [], opt = {}) => k.wall(mat, [x, z0], [x, z1], y0, y1, list, opt);
  const west = (mat, x, z0, z1, y0, y1, list = [], opt = {}) => k.wall(mat, [x, z1], [x, z0], y0, y1, list, opt);
  const figure = (x, y, z, h, mat = 'trim') => { const at = (r, t) => [r * h, y + t * h]; k.lathe(mat, x, z, near ? [at(.2, 0), at(.17, .3), at(.11, .55), at(.14, .74), at(.045, .84)] : [at(.2, 0), at(.12, .7), at(.045, .84)], near ? 7 : 4); k.lathe(mat, x, z, [at(.04, .82), at(.08, .91), at(0, 1)], near ? 6 : 4); };
  const balustrade = (a, b, y, h = 1.2) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), r = Math.atan2(dz, dx); k.within({ x: a[0], z: a[1], r }, () => { if (!near) { box('trim', 0, L, -.2, .2, y, y + h, 'b'); return; } box('trim', 0, L, -.24, .24, y, y + .28, 'b'); box('trim', 0, L, -.22, .22, y + h - .2, y + h, ''); const n = Math.max(1, Math.round(L / .85)); for (let i = 0; i <= n; i++) { const big = i % 6 === 0, w = big ? .28 : .1, x = .28 + i * (L - .56) / n; box('trim', x - w, x + w, -.14, .14, y + .2, y + h - .15, 'bt'); } }); };

  /** Three storeys of the Gabriel front: tall ground floor, piano nobile, small attic-storey windows. */
  const storeys = (L, n, pad = 0) => near
    ? [...bays(n, pad, L - pad, { w: 2, y0: 1.3, y1: 5.3, arch: .35, depth: .35, mull: 1 }), ...bays(n, pad, L - pad, { w: 1.9, y0: 7.9, y1: 12.4, depth: .35, mull: 1 }), ...bays(n, pad, L - pad, { w: 1.5, y0: 14.3, y1: 15.8, depth: .25 })]
    : [...bays(n, pad, L - pad, { w: 2.2, y0: 1.3, y1: 5.3 }), ...bays(n, pad, L - pad, { w: 2.2, y0: 7.9, y1: 12.6 }), ...bays(n, pad, L - pad, { w: 1.8, y0: 14.2, y1: 15.9 })];
  /** Hoods (alternately pedimented and straight) and sills over a run of bays on a face v = z facing dir. */
  const dressing = (x0, x1, z, n, dir = 1) => { if (!near) return; for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (x1 - x0) / n, zz = (d) => dir > 0 ? [z, z + d] : [z - d, z];
    box('trim', x - 1.35, x + 1.35, ...zz(.34), 12.85, 13.15, dir > 0 ? 'n' : 's'); box('trim', x - 1.2, x + 1.2, ...zz(.24), 7.55, 7.85, dir > 0 ? 'n' : 's');
    if (i % 2 === 0) k.poly('trim', [[x - 1.35, 13.15, z + dir * .34], [x + 1.35, 13.15, z + dir * .34], [x, 13.95, z + dir * .34]], [0, 0, dir]); } };
  /** Base course, string courses and main cornice along a straight face, outwards by d. */
  const courses = (x0, x1, z0, z1) => { box('trim', x0, x1, z0, z1, 0, .9, 'b'); box('trim', x0, x1, z0, z1, 6.35, 6.85, ''); box('trim', x0, x1, z0, z1, 16.7, 17.2, ''); };
  const cornice = (x0, x1, z0, z1, y = 17.55) => box('trim', x0, x1, z0, z1, y, y + .55, '');

  k.within({ x: -9.52, z: -8.8, r: 134 * Math.PI / 180 }, () => {
    for (const s of [-1, 1]) {
      const X = (a, b) => s > 0 ? [a, b] : [-b, -a], out = s > 0 ? east : west, inn = s > 0 ? west : east;
      // ---- Champ-de-Mars front, one wing: eight bays between the central pavilion and the end.
      const [a, b] = X(CENTRE, END);
      south('stone', a, b, FRONT, 0, 18, storeys(b - a, 8, .3));
      dressing(a + .3, b - .3, FRONT, 8);
      courses(a, b, FRONT, FRONT + .25); cornice(a, b, FRONT, FRONT + .75);
      balustrade([a, FRONT + .2], [b, FRONT + .2], 18.1);
      if (near) for (let i = 0; i <= 8; i++) { const x = a + .3 + i * (b - a - .6) / 8; box('trim', x - .32, x + .32, FRONT, FRONT + .14, 6.85, 16.7, 'nbt'); }
      // ---- Outer end face (towards the side courts) and the courtyard pavilion.
      out('stone', s * END, COURT, FRONT, 0, 18, storeys(FRONT - COURT, 6, .5));
      inn('stone', s * PAV, COURT, GAL, 0, 18, storeys(GAL - COURT, 2));
      inn('stone', s * PAV, GAL, REAR, 14.4, 18);
      const [p0, p1] = X(PAV, END);
      north('stone', p0, p1, COURT, 0, 18, storeys(p1 - p0, 3, .3)); dressing(p0 + .3, p1 - .3, COURT, 3, -1);
      courses(p0, p1, COURT - .25, COURT); cornice(p0 - .5, p1 + .5, COURT - .7, COURT);
      { const [c0, c1] = X(END, END + .7); box('trim', c0, c1, COURT, FRONT + .75, 17.55, 18.1, ''); const [d0, d1] = X(END, END + .25); for (const [y0, y1] of [[6.35, 6.85], [0, .9]]) box('trim', d0, d1, COURT, FRONT, y0, y1, ''); }
      balustrade([p0, COURT - .2], [p1, COURT - .2], 18.1); balustrade([s * (END + .2), COURT], [s * (END + .2), FRONT], 18.1);
      // pavilion roof: ridge running from the courtyard to the main ridge
      {
        const c = s * 42.75, e = 6.3, y0 = 18, y1 = 22.8;
        k.flat('zinc', [[p0, COURT], [p1, COURT], [p1, REAR], [p0, REAR]], y0);
        for (const q of [-1, 1]) { k.quad('slate', [c + q * e, y0, COURT + .5], [c + q * e * .66, 21.2, COURT + 2], [c + q * e * .66, 21.2, 25], [c + q * e, y0, 25], [q, .4, 0]); k.quad('slate', [c + q * e * .66, 21.2, COURT + 2], [c, y1, COURT + 4.5], [c, y1, 25], [c + q * e * .66, 21.2, 25], [q * .3, 1, 0]); }
        k.quad('slate', [c - e, y0, COURT + .5], [c + e, y0, COURT + .5], [c + e * .66, 21.2, COURT + 2], [c - e * .66, 21.2, COURT + 2], [0, .5, -1]);
        k.poly('slate', [[c - e * .66, 21.2, COURT + 2], [c + e * .66, 21.2, COURT + 2], [c, y1, COURT + 4.5]], [0, 1, -.4]);
        for (const z of [8, 16]) box('brick', c - .7, c + .7, z - 1, z + 1, 21, 25, 'b');
        // bell turret on the pavilion
        const tx = s * 42.5, tz = 11.8;
        box('trim', tx - 2.1, tx + 2.1, tz - 2.1, tz + 2.1, 21.6, 23.2);
        const ring = circle(1.75, 8, tx, tz, Math.PI / 8);
        k.walls('trim', ring, 23.2, 26, () => near ? [{ u: .67, w: .75, y0: 23.6, y1: 25.4, arch: true, depth: .3 }] : []);
        k.band('trim', ring, 25.9, 26.3, .35);
        k.lathe('zinc', tx, tz, [[1.85, 26.3], [1.6, 27.3], [.9, 28.1], [.25, 28.4], [.12, 29.4], [0, 29.8]], near ? 10 : 6);
      }
      // ---- Main wing roof: steep lower slope with round dormers, low upper slope, hipped end.
      {
        const [i, o] = [s * (CENTRE - 1), s * (END - .2)], hi = s * (END - 2), h2 = s * (END - 4.5);
        k.flat('zinc', [[a, REAR], [b, REAR], [b, FRONT], [a, FRONT]], 18);
        for (const [z0, z1, z2, d] of [[FRONT - .7, 29.8, 25, 1], [REAR, 20.4, 25, -1]]) {
          k.quad('slate', [i, 18, z0], [o, 18, z0], [hi, 21.3, z1], [i, 21.3, z1], [0, .6, d]);
          k.quad('slate', [i, 21.3, z1], [hi, 21.3, z1], [h2, 22.8, z2], [i, 22.8, z2], [0, 1, d * .3]);
        }
        k.quad('slate', [o, 18, FRONT - .7], [o, 18, REAR], [hi, 21.3, 20.4], [hi, 21.3, 29.8], [s, .6, 0]);
        k.poly('slate', [[hi, 21.3, 29.8], [hi, 21.3, 20.4], [h2, 22.8, 25]], [s * .4, 1, 0]);
        k.quad('zinc', [i, 22.85, 24.8], [h2, 22.85, 24.8], [h2, 22.85, 25.2], [i, 22.85, 25.2], [0, 1, 0]);
        for (let j = 0; j < 8; j++) { const x = a + .3 + (j + .5) * (b - a - .6) / 8;
          if (near) { box('trim', x - .85, x + .85, 30.4, 31.9, 18.9, 20.3, 'bn'); k.poly('trim', circle(.85, 10).slice(0, 6).map(([p, q]) => [x + p, 20.3 + q, 31.9]), [0, 0, 1]); k.poly('glass', circle(.55, 10).map(([p, q]) => [x + p, 20.1 + q, 32.2]), [0, 0, 1]); for (let t = 0; t < 5; t++) { const P = (n) => [x + .95 * Math.cos(n * Math.PI / 5), 20.3 + .95 * Math.sin(n * Math.PI / 5)]; const [u0, y0] = P(t), [u1, y1] = P(t + 1); k.quad('zinc', [u0, y0, 32.05], [u1, y1, 32.05], [u1, y1, 30], [u0, y0, 30], [(u0 + u1) / 2 - x, (y0 + y1) / 2 - 20.3, 0]); } }
          else box('trim', x - .9, x + .9, 30.6, 31.9, 18.9, 20.8, 'bn');
        }
        for (const x of [15, 25.5, 34.5]) box('brick', s * x - 1.1, s * x + 1.1, 24.2, 25.8, 21.8, 25.6, 'b');
      }
      // ---- Courtyard gallery: two orders of coupled columns before the rear wall.
      const [g0, g1] = X(CENTRE, PAV);
      north('stone', g0, g1, REAR, 0, 18, [...bays(5, 0, g1 - g0, { w: 2.2, y0: .9, y1: 5.4, arch: true, depth: .3 }), ...bays(5, 0, g1 - g0, { w: 2, y0: 8.3, y1: 12.4, depth: .3 }), ...bays(5, 0, g1 - g0, { w: 1.4, y0: 15, y1: 16.6, depth: .25 })]);
      cornice(g0, g1, REAR - .6, REAR);
      for (const [y0, y1] of [[7, 7.9], [13.4, 14.4]]) { box('trim', g0, g1, GAL - .2, GAL + 1, y0, y1, y1 > 14 ? 't' : ''); if (y1 > 14) k.flat('zinc', [[g0, GAL - .2], [g1, GAL - .2], [g1, REAR], [g0, REAR]], y1); box('stone', g0, g1, GAL + 1, REAR, y0 + .1, y1 - .1, 'nst'); }
      balustrade([g0, GAL + .1], [g1, GAL + .1], 14.4, 1.1);
      for (let j = 0; j < 6; j++) { const x = g0 + 1.3 + j * (g1 - g0 - 2.6) / 5;
        for (const [y0, y1, r] of [[0, 7, .46], [7.9, 13.4, .38]]) { if (near) for (const q of [-.65, .65]) { k.column('trim', x + q, GAL + .4, r, y0 + .5, y1 - .4, { seg: 8 }); box('trim', x + q - r - .1, x + q + r + .1, GAL - .1, GAL + .9, y0, y0 + .5, 'b'); box('trim', x + q - r - .12, x + q + r + .12, GAL - .12, GAL + .92, y1 - .4, y1, ''); } else box('trim', x - .9, x + .9, GAL, GAL + .8, y0, y1, 'tb'); } }
      // ---- Low one-storey galleries closing the Cour d'honneur, with their square end pavilions.
      const [l0, l1] = X(44.3, 49.3), gw = (n) => bays(n, 0, 63, { w: near ? 2.3 : 3, y0: .9, y1: 4.6, arch: true, depth: .35 });
      inn('stone', s * 44.3, -59, COURT, 0, 6.2, gw(near ? 14 : 9));
      out('stone', s * 49.3, -59, COURT, 0, 6.2, gw(near ? 14 : 9));
      box('trim', ...X(43.9, 49.7), -59, COURT, 5.6, 6.2, 'nst'); k.flat('zinc', [[l0, -59], [l1, -59], [l1, COURT], [l0, COURT]], 6.25);
      for (const x of [44.3, 49.3]) balustrade([s * x, -59], [s * x, COURT - .5], 6.2, .8);
      const [e0, e1] = X(43.8, 50.2);
      for (const [f, z, o] of [[north, -64, 1], [south, -59, 1]]) f('stone', e0, e1, z, 0, 8.2, o ? [{ u: 3.2, w: 2.2, y0: .9, y1: 5.4, arch: true, depth: .35 }] : []);
      west('stone', e0, -64, -59, 0, 8.2); east('stone', e1, -64, -59, 0, 8.2);
      box('trim', e0 - .4, e1 + .4, -64.4, -58.6, 8.2, 8.7, '');
      k.spire('slate', rect(e1 - e0, 5, (e0 + e1) / 2, -61.5), 8.7, 11.4);
      const [r0, r1] = X(50.2, 81);
      north('stone', r0, r1, -64, 0, 6.2, bays(near ? 7 : 5, 0, r1 - r0, { w: 2.4, y0: .9, y1: 4.6, arch: true, depth: .35 }));
      south('stone', r0, r1, -59.8, 0, 6.2, bays(near ? 7 : 5, 0, r1 - r0, { w: 2.4, y0: .9, y1: 4.6, arch: true, depth: .35 }));
      (s > 0 ? east : west)('stone', s * 81, -64, -59.8, 0, 6.2);
      box('trim', r0, r1, -64.4, -59.4, 6.2, 6.8, '');
      // statues on the balustrade either side of the central pediment
      figure(s * 10, 19.3, FRONT + .2, 3); figure(s * 13.8, 19.3, FRONT + .2, 3);
    }

    // ---- Central pavilion: front and courtyard faces, attic storey, sides above the wings.
    south('stone', -CENTRE, CENTRE, 33, 0, 18, [{ u: 9, w: 3.2, y0: .1, y1: 5.8, arch: true, depth: .8, glass: 'glow' }, ...[4.3, 13.7].map((u) => ({ u, w: 2.2, y0: .9, y1: 5.4, arch: true, depth: .4 })), ...[4.3, 9, 13.7].flatMap((u) => [{ u, w: 2.2, y0: 7.6, y1: 12.6, arch: true, depth: .4, glass: 'glow' }, { u, w: 1.6, y0: 14.1, y1: 15.8, depth: .3 }])]);
    north('stone', -CENTRE, CENTRE, 13, 0, 18, [4.3, 9, 13.7].flatMap((u) => [{ u, w: 2.6, y0: .1, y1: 5.8, arch: true, depth: .7, glass: 'glow' }, { u, w: 2, y0: 8.3, y1: 12.6, arch: true, depth: .4 }]));
    for (const x of [-CENTRE, CENTRE]) { const w = x > 0 ? east : west; w('stone', x, 13, REAR, 0, 18); w('stone', x, FRONT, 33, 0, 18); }
    k.flat('zinc', [[-CENTRE, 13], [CENTRE, 13], [CENTRE, 33], [-CENTRE, 33]], 18);
    // attic storey under the dome
    for (const [f, z] of [[south, 32.2], [north, 14.2]]) f('stone', -8.4, 8.4, z, 18, 26.4, [3.4, 13.4].map((u) => ({ u, w: 1.8, y0: 22.4, y1: 25, depth: .35 })));
    west('stone', -8.4, 14.2, 32.2, 18, 26.4, bays(3, 0, 18, { w: 1.6, y0: 23, y1: 25, depth: .3 })); east('stone', 8.4, 14.2, 32.2, 18, 26.4, bays(3, 0, 18, { w: 1.6, y0: 23, y1: 25, depth: .3 }));
    k.band('trim', rect(16.8, 18, 0, DV), 26.1, 27, .55);
    if (near) for (const z of [32.2, 14.2]) { const d = z > DV ? 1 : -1; for (const x of [-8, -2.6, 2.6, 8]) box('trim', x - .4, x + .4, d > 0 ? z : z - .2, d > 0 ? z + .2 : z, 18, 26.1, 'bt'); }

    // Front portico: eight giant Corinthian columns, four of them under the pediment.
    const col = (x, z, r = .75) => { const seg = near ? 14 : 6; box('trim', x - r - .25, x + r + .25, z - r - .25, z + r + .25, 0, 1.2, 'b'); k.column('trim', x, z, r, 1.2, 14.3, { seg, cap: .02 }); k.lathe('trim', x, z, [[r * .9, 14.2], [r * 1.02, 14.7], [r * 1.4, 15.7]], seg); box('trim', x - r * 1.45, x + r * 1.45, z - r * 1.45, z + r * 1.45, 15.6, 15.95, ''); };
    for (const x of [-7.3, -2.7, 2.7, 7.3]) col(x, 35.4);
    for (const x of [-13.3, -10.2, 10.2, 13.3]) col(x, 33.7, .66);
    box('trim', -8.5, 8.5, 33, 36.6, 15.95, 18.1, '');
    for (const s of [-1, 1]) box('trim', ...(s > 0 ? [8.5, 14.4] : [-14.4, -8.5]), FRONT, 34.8, 15.95, 18.1, 'n');
    const pediment = (half, zf, zb, y, h, dir) => { const z = dir > 0 ? zf : zb;
      k.poly('stone', [[-half, y, zf - dir * .25], [half, y, zf - dir * .25], [0, y + h, zf - dir * .25]], [0, 0, dir]);
      for (const s of [-1, 1]) { k.quad('trim', [s * (half + .2), y, zf + dir * .2], [0, y + h + .2, zf + dir * .2], [0, y + h - .45, zf + dir * .2], [s * (half - 1.1), y, zf + dir * .2], [0, 0, dir]); k.quad('trim', [s * (half + .2), y, zf + dir * .2], [0, y + h + .2, zf + dir * .2], [0, y + h + .2, zb], [s * (half + .2), y, zb], [s * .4, 1, 0]); k.quad('trim', [s * (half - 1.1), y, zf + dir * .2], [0, y + h - .45, zf + dir * .2], [0, y + h - .45, zf - dir * .25], [s * (half - 1.1), y, zf - dir * .25], [-s * .4, -1, 0]); }
      if (near) { for (const [x, hh] of [[0, 2.2], [-1.8, 1.6], [1.8, 1.6], [-3.6, 1], [3.6, 1]]) figure(x, y + .1, zf - dir * .05, hh); } };
    pediment(9.2, 36.4, 32.2, 18.1, 4.3, 1);
    for (const x of [-7.6, 7.6]) figure(x, 20, 33.6, 2.6);

    // Courtyard porch: two orders of columns, pediment.
    for (const x of [-7.6, -2.7, 2.7, 7.6]) for (const [y0, y1, r] of [[0, 7, .55], [7.9, 13.4, .46]]) { k.column('trim', x, 11.3, r, y0 + .4, y1 - .4, { seg: near ? 10 : 5 }); box('trim', x - r - .12, x + r + .12, 10.6, 12, y0, y0 + .4, 'b'); box('trim', x - r - .15, x + r + .15, 10.55, 12.05, y1 - .4, y1, ''); }
    box('trim', -8.7, 8.7, 10.6, 13, 7, 7.9, ''); box('trim', -8.9, 8.9, 10.4, 13, 13.4, 15.4, '');
    pediment(8.7, 10.6, 14.2, 15.4, 3.8, -1);

    // ---- The square-based dome.
    const prof = [[8.6, 27], [8.2, 29.4], [7.3, 31.6], [5.9, 33.5], [4.3, 35], [2.9, 36.2]], ring = (h) => rect(2 * h, 2 * h * 1.08, 0, DV);
    for (let i = 0; i + 1 < prof.length; i++) k.loft('slate', ring(prof[i][0]), prof[i][1], ring(prof[i + 1][0]), prof[i + 1][1]);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i + 1 < prof.length; i++) {
      const at = ([h, y], a, b) => [sx * (h + a), y + .22, DV + sz * (h * 1.08 + b)], p = prof[i], q = prof[i + 1];
      k.quad('zinc', at(p, .2, -.55), at(p, .2, .2), at(q, .2, .2), at(q, .2, -.55), [sx, .7, 0]);
      k.quad('zinc', at(p, -.55, .2), at(p, .2, .2), at(q, .2, .2), at(q, -.55, .2), [0, .7, sz]);
    }
    // lantern platform with its railing, finial and flag
    box('trim', -3.3, 3.3, DV - 3.6, DV + 3.6, 36.1, 36.9, '');
    box('zinc', -2.5, 2.5, DV - 2.7, DV + 2.7, 36.9, 37.7);
    for (const [p, q] of [[[-3, DV - 3.3], [3, DV - 3.3]], [[3, DV - 3.3], [3, DV + 3.3]], [[3, DV + 3.3], [-3, DV + 3.3]], [[-3, DV + 3.3], [-3, DV - 3.3]]]) balustrade(p, q, 36.9, 1.3);
    k.spire('slate', rect(3, 3.4, 0, DV), 37.7, 39.4);
    k.lathe('zinc', 0, DV, [[.12, 39], [.09, 44.2], [0, 44.4]], 5);
    for (const [x0, x1, m] of [[.08, .9, 'flagblue'], [.9, 1.7, 'trim'], [1.7, 2.5, 'flagred']]) for (const d of [-1, 1]) k.quad(m, [x0, 42.4, DV + d * .03], [x1, 42.4, DV + d * .03], [x1, 44, DV + d * .03], [x0, 44, DV + d * .03], [0, 0, d]);
    // clock frontispiece and the two round dormers on each of the main faces
    for (const d of [1, -1]) {
      const Z = (o) => DV + d * o, zz = (a, b) => d > 0 ? [Z(a), Z(b)] : [Z(b), Z(a)], disc = (cx, cy, r, o, mat) => k.poly(mat, circle(r, near ? 16 : 8).map(([p, q]) => [cx + p, cy + q, Z(o)]), [0, 0, d]);
      box('trim', -2.3, 2.3, ...zz(6.6, 10), 27, 31.6, '');
      k.poly('trim', [[-2.6, 31.6, Z(10)], [2.6, 31.6, Z(10)], [1.2, 33.2, Z(10)], [-1.2, 33.2, Z(10)]], [0, 0, d]);
      for (const s of [-1, 1]) k.quad('slate', [s * 2.6, 31.6, Z(10)], [s * 1.2, 33.2, Z(10)], [s * 1.2, 33.2, Z(6)], [s * 2.6, 31.6, Z(6)], [s, 1, 0]);
      k.quad('slate', [-1.2, 33.2, Z(10)], [1.2, 33.2, Z(10)], [1.2, 33.2, Z(6)], [-1.2, 33.2, Z(6)], [0, 1, 0]);
      if (near) disc(0, 30.4, 1.45, 10.12, 'zinc'); if (near) disc(0, 30.4, 1.2, 10.3, 'clock'); else { disc(0, 30.4, 1.6, 10.6, 'slate'); box('trim', -.16, .16, ...zz(10.6, 11.15), 30.3, 31.7, 'b'); box('trim', 0, 1.2, ...zz(10.6, 11.15), 30.2, 30.52, ''); }
      if (near) { box('zinc', -.07, .07, ...zz(10.42, 10.52), 30.4, 31.35, ''); box('zinc', 0, .75, ...zz(10.42, 10.52), 30.34, 30.47, ''); }
      for (const s of [-1, 1]) {
        figure(s * 3.2, 27, Z(9.6), 3.2); figure(s * 4.4, 27, Z(9.4), 2);
        box('trim', s * 5.2 - 1.05, s * 5.2 + 1.05, ...zz(6.6, 9.2), 29, 30.8, 'b'); disc(s * 5.2, 30.8, 1.05, 9.2, 'trim'); disc(s * 5.2, 30.4, .68, 9.45, 'glass');
      }
    }
  });
  return k.finish();
}
