import { masonry, rect, circle, bays, offset } from './arc-de-triomphe-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs along the 18 m front (north end negative), Z across the 4.6 m depth.
// One facade is authored at -Z facing out and turned half a circle for the other.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const X = 9.05, Z = 2.31, W = 4.7, CROWN = 9, FRIEZE = 11.1, CORNICE = 12.3, EDGE = 13.3, ATTIC = 13.75, TOP = 17.6, NICHE = 5.75;
  const passage = { u: X, w: W, y0: 0, y1: CROWN, arch: true, glass: null, steps: near ? 16 : 8 };
  // A projecting block on the -Z face: only the faces that show.
  const slab = (mat, x0, x1, y0, y1, by, opt = {}) => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -Z - by / 2], [x1 - x0, y1 - y0, by], { skip: 's', ...opt });

  k.within({ r: SPEC.axisDeg * Math.PI / 180 }, () => {
    for (const turn of [0, Math.PI]) k.within({ r: turn }, () => {
      const niche = (s) => ({ u: X + s * NICHE, w: 3.1, y0: 1.5, y1: 8.4, arch: true, glass: 'ochre', depth: .3, keepDepth: true });
      k.wall('stone', [-X, -Z], [X, -Z], 0, FRIEZE, [passage, niche(-1), niche(1)], { depth: turn ? 0 : 2 * Z });
      // Ends: plain masonry with two slit windows.
      k.wall('stone', [X, -Z], [X, Z], 0, FRIEZE, [{ u: Z, w: .55, y0: 3.4, y1: 4.7, depth: .3 }, { u: Z, w: .55, y0: 8.2, y1: 9.5, depth: .3 }]);
      if (!near) k.archivolt('trim', [-X, -Z], [X, -Z], X, CROWN - W / 2, W / 2, 1.15, .16, { steps: 8 });
      else for (let i = 0, n = 13; i < n; i++) { // long and short voussoirs, open joints between them
        const r0 = W / 2, r1 = r0 + (i % 2 ? .95 : 1.35), by = i % 2 ? .12 : .2, gap = .018, a = i / n * Math.PI + gap, c = (i + 1) / n * Math.PI - gap, y = CROWN - W / 2, q = (r, t, d) => [Math.cos(t) * r, y + Math.sin(t) * r, -Z - d], m = (a + c) / 2, out = [Math.cos(m), Math.sin(m), 0];
        k.quad('trim', q(r0, a, by), q(r1, a, by), q(r1, c, by), q(r0, c, by), [0, 0, -1]); k.quad('trim', q(r1, a, 0), q(r1, c, 0), q(r1, c, by), q(r1, a, by), out); k.quad('trim', q(r0, a, 0), q(r0, c, 0), q(r0, c, by), q(r0, a, by), out.map((v) => -v));
        for (const [t, s] of [[a, 1], [c, -1]]) k.quad('trim', q(r0, t, 0), q(r1, t, 0), q(r1, t, by), q(r0, t, by), [Math.sin(t) * s, -Math.cos(t) * s, 0]);
      }
      // Impost under the arch and base course.
      for (const s of [-1, 1]) {
        const edge = s * (W / 2), wide = s * X, lo = Math.min(edge, wide), hi = Math.max(edge, wide);
        slab('trim', lo, hi, 0, 1.05, .22);
        const n = s * NICHE;
        if (near) {
          slab('trim', Math.min(edge, edge + s * 1.45), Math.max(edge, edge + s * 1.45), CROWN - W / 2 - .38, CROWN - W / 2, .24, { skip: 's' });
          // Rusticated quoins either side of the niche, long and short courses in turn.
          for (let i = 0; i < 12; i++) {
            const y0 = 1.12 + i * .83, y1 = y0 + .72, long = i % 2 ? .28 : 0;
            slab('trim', Math.min(wide, wide - s * (1.35 + long)), Math.max(wide, wide - s * (1.35 + long)), y0, y1, .12);
            if (y1 < CROWN - W / 2 - .45) slab('trim', Math.min(edge, edge + s * (1.25 + long)), Math.max(edge, edge + s * (1.25 + long)), y0, y1, .12);
          }
        }
        // Round medallion, marble plaque and the trophy relief above.
        const at = -Z + .3, disc = (mat, r, y, z0, z1) => { const ring = circle(r, near ? 18 : 10); for (let i = 0; i < ring.length; i++) { const a = ring[i], c = ring[(i + 1) % ring.length]; k.quad(mat, [n + a[0], y + a[1], z0], [n + c[0], y + c[1], z0], [n + c[0], y + c[1], z1], [n + a[0], y + a[1], z1], [a[0], a[1], 0]); } k.poly(mat, ring.map(([a, c]) => [n + a, y + c, z1]), [0, 0, -1]); };
        disc(near ? 'trim' : 'ochre', 1.35, 6.85, at, -Z - .02);
        if (near) { disc('ochre', 1.1, 6.85, -Z - .02, -Z - .14); for (const [dx, dy, w, h, r] of [[-.18, .22, .34, .62, .3], [.42, -.12, .36, .48, 1.1], [-.1, -.62, .7, .26, .2]]) k.boss('relief', n + dx, 6.85 + dy, -Z - .14, w, h, .16, r); }
        k.block('trim', [n, 4.35, -Z + .12], [2.4, 1.75, .36], { skip: 's' });
        k.block('white', [n, 4.38, -Z - .13], [1.75, 1.1, .14], { skip: 's' });
        k.block('trim', [n, 5.36, -Z + .06], [2.7, .26, .48], { skip: 's' });
        if (near) k.block('relief', [n, 3.12, -Z + .12], [1.5, .5, .36], { skip: 's' });
        slab('ochre', n - 1.4, n + 1.4, 8.72, 10.75, .16);
        if (near) for (const [dx, y, w, h, r] of [[0, 9.75, .3, .78, .2], [0, 10.5, .2, .2, .4], [-.52, 9.62, .27, .46, .2], [-.5, 10.24, .17, .19, .5], [-.95, 9.12, .4, .22, .1], [.52, 9.62, .27, .46, 2.9], [.5, 10.24, .17, .19, 1.1], [.95, 9.12, .4, .22, .3], [-1.02, 10.06, .28, .15, .5], [1.02, 10.06, .28, .15, 2.6]]) k.boss('relief', n + dx, y, -Z - .16, w, h, .24, r);
      }
      // Royal arms on the keystone: white mantling round a small blue oval.
      const shield = (mat, w, y0, y1, z) => { const p = [[-w * .62, y1], [w * .62, y1], [w, y1 - .55], [w * .8, y0 + .65], [0, y0], [-w * .8, y0 + .65], [-w, y1 - .55]]; k.poly(mat, p.map(([x, y]) => [x, y, z]), [0, 0, -1]); p.forEach((a, i) => { const c = p[(i + 1) % p.length]; k.quad(mat, [a[0], a[1], z], [c[0], c[1], z], [c[0], c[1], z + .3], [a[0], a[1], z + .3], [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2 - (y0 + y1) / 2, 0]); }); };
      shield('white', .92, 9.05, 11.5, -Z - .46); if (near) k.block('trim', [0, 10.25, -Z - .08], [1.1, 1.9, .16], { skip: 's' });
      k.poly('blue', circle(1, near ? 14 : 8).map(([a, c]) => [a * .36, 10.3 + c * .52, -Z - .52]), [0, 0, -1]);
      // Frieze: carved metopes between plain blocks.
      if (near) for (let i = 0; i < 15; i++) slab(i % 2 ? 'relief' : 'ochre', -8.4 + i * 1.2 - .42, -8.4 + i * 1.2 + .42, FRIEZE + .36, CORNICE - .2, .1);
      // Attic inscription field, framed; the Latin text itself is not modelled.
      k.wall('ochre', [-X + .35, -Z - .12], [X - .35, -Z - .12], ATTIC, TOP - .38, [{ u: X - .35, w: 14.6, y0: ATTIC + .8, y1: TOP - .8, depth: .14, glass: 'stone', keepDepth: true }]);
      k.wall('ochre', [X - .35, -Z - .12], [X - .35, Z + .12], ATTIC, TOP - .38);
    });
    const body = rect(2 * X, 2 * Z);
    k.band('trim', body, FRIEZE, FRIEZE + .28, .2);
    k.walls('ochre', body, FRIEZE + .28, CORNICE);
    // Cornice: bed mould, modillions, corona.
    k.band('trim', body, CORNICE, CORNICE + .3, .35);
    if (near) for (const [n, L, r, d] of [[24, 2 * X, 0, Z], [24, 2 * X, Math.PI, Z], [7, 2 * Z, Math.PI / 2, X], [7, 2 * Z, -Math.PI / 2, X]]) k.within({ r }, () => bays(n, -L / 2 - .3, L / 2 + .3, {}).forEach(({ u }) => k.block('trim', [u, CORNICE + .46, -d - .55], [.34, .3, .5], { skip: 'st' })));
    k.walls('stone', offset(body, .35), CORNICE + .3, CORNICE + .62);
    k.prism('trim', offset(body, 1), CORNICE + .62, EDGE, { bottom: true });
    k.loft('trim', offset(body, 1), EDGE, rect(2 * X - .6, 2 * Z + .34), ATTIC + .05); // weathered top, sloping back to the attic
    k.prism(near ? 'trim' : 'ochre', rect(2 * X - .2, 2 * Z + .7), TOP - .38, TOP, { bottom: true });
    // Flag on its pole, seen on both approaches.
    const mast = 5.2; k.lathe('metal', 0, 0, [[.07, TOP], [.05, TOP + mast], [0, TOP + mast + .1]], near ? 6 : 3);
    ['blue', 'white', 'red'].forEach((mat, i) => { for (const s of [-1, 1]) k.quad(mat, [.08 + i * .75, TOP + mast - 1.5, s * .02], [.83 + i * .75, TOP + mast - 1.5, s * .02], [.83 + i * .75, TOP + mast - .05, s * .02], [.08 + i * .75, TOP + mast - .05, s * .02], [0, 0, s]); });
  });
  return k.finish();
}
