import { masonry, rect, circle, bays, outward } from './palais-longchamp-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the water tower stands on (0, 0) and looks to -Z over the garden; the two museums lie at +X and -X.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', trim: 'stone', statue: 'stone' } }), { near } = k, FLOOR = 6.9;
  const arch = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .5, side: 'trim', ...o });
  const face = (a, c) => ({ L: Math.hypot(c[0] - a[0], c[1] - a[1]), r: Math.atan2(c[1] - a[1], c[0] - a[0]) });
  /** Moulded belt on a wall face. */
  const belt = (a, c, y, h, by, mat = 'trim') => { const { L, r } = face(a, c); k.within({ x: a[0], z: a[1], r }, () => k.block(mat, [L / 2, y + h / 2, -by / 2], [L + 2 * by, h, by], { skip: 's' })); };
  const cornice = (ring, y, h, by) => k.band('trim', ring, y - h, y, by, { under: true });
  /** Figure on a pedestal: stacked turned shapes, never a likeness. */
  const figure = (x, y, z, h) => { const s = near ? 7 : 4, q = Math.sin(x * 3.1 + z) > 0 ? 1 : -1; k.block('statue', [x, y + h * .06, z], [h * .4, h * .12, h * .34], { skip: 'b' }); k.lathe('statue', x, z, near ? [[h * .17, y + h * .12], [h * .13, y + h * .4], [h * .1, y + h * .55], [h * .15, y + h * .74], [h * .04, y + h * .83]] : [[h * .2, y + h * .12], [h * .09, y + h * .52], [h * .19, y + h * .72], [h * .04, y + h * .82]], s, { facet: true }); k.lathe('statue', x, z, [[h * .035, y + h * .82], [h * .07, y + h * .9], [0, y + h * .97]], s, { facet: true }); if (near) { const a = [x + q * h * .1, y + h * .7, z - h * .04], b = [x + q * h * .27, y + h * .95, z - h * .1], w = h * .035; for (const [ux, uz] of [[w, 0], [0, w]]) for (const f of [-1, 1]) k.quad('statue', [a[0] - ux, a[1], a[2] - uz], [a[0] + ux, a[1], a[2] + uz], [b[0] + ux, b[1], b[2] + uz], [b[0] - ux, b[1], b[2] - uz], [uz * f, 0, ux * f]); k.block('statue', [x - q * h * .16, y + h * .55, z], [h * .08, h * .34, h * .12], { skip: '' }); } };
  const balustrade = (a, c, y, h = .95) => { const { L, r } = face(a, c); k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [L / 2, y + h - .1, 0], [L, .2, .34], { skip: near ? 'ew' : 'ewb' }); if (near) { const n = Math.max(2, Math.round(L / .62)); for (let i = 0; i < n; i++) k.block('trim', [(i + .5) * L / n, y + (h - .2) / 2, 0], [.2, h - .2, .2], { skip: 'bt' }); } else k.block('trim', [L / 2, y + (h - .2) / 2, 0], [L, h - .2, .2], { skip: 'btew' }); }); };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Water tower: a triumphal arch on a rusticated base, attic, and a domed crown with scrolls.
    const X = 7.7, Zf = -4.1, Zb = 5.6, Y = 22.4, open = { u: X, w: 8.6, y0: FLOOR + .4, y1: 18.6, arch: true, steps: 12, depth: 2.1, glass: null, side: 'trim' };
    const R = outward(rect(2 * X, Zb - Zf, 0, (Zf + Zb) / 2));
    R.forEach((a, i) => { const c = R[(i + 1) % 4], { L } = face(a, c), long = L > 12; k.wall('stone', a, c, 0, Y, long ? [open] : [arch(L / 2, 2.6, FLOOR + .3, 12.6, { glass: 'void', depth: .8 })]); if (near) k.courses('joint', a, c, .4, 18, long ? [open] : [arch(L / 2, 2.6, FLOOR, 12.6)], { pitch: 1.3, h: .65, by: .09, rim: .8 }); if (long) k.archivolt('trim', a, c, X, 14.3, 4.32, .7, .4, { steps: near ? 12 : 6 }); belt(a, c, 18.9, .5, .3); });
    { const I = rect(2 * X - 4.2, Zb - Zf - 4.2, 0, (Zf + Zb) / 2), P = outward(I); P.forEach((a, i) => { const c = P[(i + 1) % 4], { L } = face(a, c); k.wall('stone', c, a, FLOOR, 20, L > 9 ? [{ ...open, u: L / 2, depth: .01 }] : []); }); k.flat('trim', I, FLOOR + .02); k.flat('void', I, 19.4, false); }
    for (const [z, s] of [[Zf, -1], [Zb, 1]]) for (const x of [-5.9, 5.9]) { k.block('trim', [x, FLOOR / 2 + .3, z + s * .8], [2, FLOOR + .6, 1.6], { skip: 'b' }); k.column('trim', x, z + s * .8, .62, FLOOR + .6, 18.6, { seg: 10, keep: true }); k.block('trim', [x, 19.1, z + s * .75], [1.9, 1, 1.5], { skip: s < 0 ? 's' : 'n' }); figure(x, 19.6, z + s * .7, 2.7); }
    if (near) for (const [z, s] of [[Zf, -1], [Zb, 1]]) k.within({ x: 0, z, r: s > 0 ? Math.PI : 0 }, () => { for (const x of [-2.6, 0, 2.6]) k.block('joint', [x, 20.9, -.12], [2.2, 1.6, .24], { skip: 's' }); k.boss('trim', 0, 18.9, -.4, .7, .9, .5, 1); });
    cornice(R, Y + 1.2, 1.2, 1.25); if (near) { for (const [z, s] of [[Zf, -1], [Zb, 1]]) for (let i = 0; i < 21; i++) k.block('trim', [-7.2 + i * .72, Y - .3, z + s * .5], [.32, .5, 1], { skip: s < 0 ? 's' : 'n' }); }
    k.flat('trim', rect(2 * X, Zb - Zf, 0, .75), Y + 1.2); k.prism('stone', rect(12.4, 7.6, .2, .4), Y + 1.2, 25.2, { cap: 'trim' }); if (near) cornice(rect(12.4, 7.6, .2, .4), 25.2, .4, .3);
    // Crown: swelling pediment, urn-shaped top and corner acroters.
    const oval = (a, b) => circle(1, near ? 20 : 12, .2, .4, Math.PI / 20).map(([x, z]) => [.2 + (x - .2) * a, .4 + (z - .4) * b]);
    const prof = [[5.9, 3.7, 25.2], [5.8, 3.65, 26.5], [5.2, 3.4, 27.7], [4.3, 3, 28.5], [3.8, 2.8, 28.8]]; for (let i = 1; i < prof.length; i++) k.loft('stone', oval(prof[i - 1][0], prof[i - 1][1]), prof[i - 1][2], oval(prof[i][0], prof[i][1]), prof[i][2]);
    k.prism('trim', oval(4.1, 3), 28.8, 29.4, { bottom: true }); k.loft('stone', oval(3.6, 2.5), 29.4, oval(3.9, 2.7), 31.6); k.prism('trim', oval(4.3, 3.1), 31.6, 32.1, { bottom: true, cap: 'trim' });
    // Paired figures at the ends of the crown.
    for (const x of [-3.1, 3.5]) for (const z of [-1, 1.7]) { const s = near ? 6 : 4; k.lathe('statue', x, z, [[.75, 32.1], [.5, 32.7], [.75, 33.4], [.25, 33.8]], s, { facet: true }); k.lathe('statue', x, z, [[.2, 33.75], [.36, 34.1], [0, 34.6]], s, { facet: true }); }
    for (const [x, z] of [[-6, -3], [6.4, -3], [-6, 3.8], [6.4, 3.8]]) figure(x, 25.2, z, 2);
    for (const s of [-1, 1]) k.within({ x: .2, z: .4, r: s < 0 ? 0 : Math.PI }, () => { k.boss('trim', 0, 27.2, -3.5, 1.35, 1.6, .7, .6, near ? 9 : 6); if (near) { for (const x of [-2.6, 2.6]) k.boss('statue', x, 26.4, -3.2, 1.2, .8, .4, .6, 7); for (const x of [-2.4, -.8, .8, 2.4]) k.boss('statue', x, 30.5, -2.45, .7, .5, .3, .6, 6); } });

    for (const s of [-1, 1]) {
      const m = ([x, z]) => [s * x, z], put = (a, c) => (s > 0 ? [m(a), m(c)] : [m(c), m(a)]);
      const wall = (mat, a, c, y0, y1, list, o) => { const [p, q] = put(a, c); k.wall(mat, p, q, y0, y1, list, o); return [p, q]; };
      // Link with a statue niche beside the tower.
      const [p, q] = wall('stone', [7.7, -1.5], [14.5, -1.5], 0, 14.6, [arch(3.4, 2.3, FLOOR + .3, 12.4, { glass: 'void', depth: .8 })]); wall('stone', [14.5, 3.6], [7.7, 3.6], 0, 14.6, [arch(3.4, 2.3, FLOOR + .3, 12.4, { glass: 'void', depth: .8 })]);
      if (near) k.courses('joint', p, q, .4, 13.6, [arch(3.4, 2.3, FLOOR, 12.4)], { pitch: 1.3, h: .65, by: .09, rim: .5 });
      { const r = rect(6.8, 5.1, s * 11.1, 1.05); cornice(r, 15.2, .8, .5); k.flat('trim', r, 15.2); k.prism('stone', rect(3.4, 3, s * 10.6, -.2), 15.2, 16.9); figure(s * 10.6, 16.9, -.2, 2.2); }
      for (const d of [-2.2, 2.2]) k.column('trim', s * 11.1 + d, -2, .34, FLOOR + .7, 13.2, { seg: 6 }); figure(s * 11.1, FLOOR + .5, -2.6, 3);
      k.lathe('stone', s * 11.1, -2.4, [[2.7, 0], [2.6, 4.6], [3.1, 5.6], [3.1, FLOOR + .4]], near ? 14 : 8, { from: Math.PI, sweep: Math.PI, crisp: true }); k.flat('trim', [...circle(3.1, 28, s * 11.1, -2.4, Math.PI).slice(0, 15)], FLOOR + .4);

      // Quarter-circle colonnade on a rusticated podium.
      const cx = 14.5, cz = -16, r0 = 14.6, r1 = 19.5, n = near ? 12 : 6, A = (r, t) => [cx + r * Math.cos(t), cz + r * Math.sin(t)], T = (i) => Math.PI / 2 - i / n * (Math.PI / 2 - .04);
      for (let i = 0; i < n; i++) {
        const t0 = T(i), t1 = T(i + 1), a = A(r0, t0), b = A(r0, t1), c = A(r1, t1), d = A(r1, t0), up = (z, by) => [A(r0 - by, t0), A(r0 - by, t1), A(r1 + by, t1), A(r1 + by, t0)].map(m);
        const [f0, f1] = put(a, b), [g0, g1] = put(c, d);
        k.wall('stone', f0, f1, 0, FLOOR); k.wall('stone', g0, g1, 0, FLOOR); if (near) k.courses('joint', f0, f1, .4, FLOOR - .6, [], { pitch: 1.3, h: .65, by: .09 }); belt(f0, f1, FLOOR - .1, .35, .3);
        k.flat('trim', outward([a, b, c, d].map(m)), FLOOR); balustrade(f0, f1, FLOOR); balustrade(g0, g1, FLOOR);
        for (const y of [13.6]) { const e = up(0, .15), o = up(0, .5), [w0, w1] = put(...[0, 1].map((j) => m(e[j]))), [v0, v1] = put(...[2, 3].map((j) => m(e[j]))); k.wall('stone', w0, w1, y, 15.2); k.wall('stone', v0, v1, y, 15.2); k.flat('stone', outward(e), y, false); belt(w0, w1, 14.7, .5, .35); belt(v0, v1, 14.7, .5, .35); k.flat('trim', outward(o), 15.2); balustrade(w0, w1, 15.2); balustrade(v0, v1, 15.2); }
        for (const r of [r0 + .25, r1 - .25]) { const [x, z] = m(A(r, t0)); if (i) near ? k.column('trim', x, z, .36, FLOOR + .1, 13.6, { seg: 7 }) : k.lathe('trim', x, z, [[.46, FLOOR], [.4, 13.6]], 4, { crisp: true }); if (!near) { const [mx, mz] = m(A(r, (t0 + t1) / 2)); k.lathe('trim', mx, mz, [[.46, FLOOR], [.4, 13.6]], 4, { crisp: true }); } if (near && i % 2 === 0) { const [bx, bz] = m(A(r, t0)); k.lathe('statue', bx, bz, [[.22, 16.1], [.36, 16.5], [0, 17.1]], 5, { facet: true }); } }
      }

      // End pavilion with an open loggia and a crowned attic.
      const P = outward(rect(6.6, 10, s * 25.6, -20.8)), big = (L) => arch(L / 2, L > 8 ? 3.4 : 3, 9, 16.4, { glass: 'void', depth: 1.1 }), low = (L) => arch(L / 2, 2.4, .1, 5.6, { glass: 'void', depth: .8 });
      P.forEach((a, i) => { const c = P[(i + 1) % 4], { L } = face(a, c); k.wall('stone', a, c, 0, 20, [low(L), big(L)]); if (near) k.courses('joint', a, c, .4, 7.2, [low(L)], { pitch: 1.3, h: .65, by: .09, rim: .5 }); k.archivolt('trim', a, c, L / 2, 16.4 - big(L).w / 2, big(L).w / 2, .5, .28, { steps: near ? 10 : 5 }); belt(a, c, 7.6, .6, .35); const { r } = face(a, c); k.within({ x: a[0], z: a[1], r }, () => { for (const u of [.7, L - .7]) k.block('trim', [u, 13.6, -.22], [.9, 11, .44], { skip: 'sb' }); if (near) k.block('trim', [L / 2, 9.4, -.4], [big(L).w + 1, .9, .8], { skip: 's' }); }); });
      cornice(P, 21.2, 1.3, 1.1); k.flat('trim', P, 21.2); const at = rect(6, 9, s * 25.6, -20.8), sm = rect(3.6, 5.4, s * 25.6, -20.8); k.prism('stone', at, 21.2, 22.6, { cap: 'trim' }); k.loft('stone', outward(rect(5.4, 8.2, s * 25.6, -20.8)), 22.6, outward(sm), 24.6); k.prism('trim', rect(4.4, 6.2, s * 25.6, -20.8), 24.6, 25.2, { bottom: true });
      for (const [x, z] of [[-1.7, -2.6], [1.7, -2.6], [1.7, 2.6], [-1.7, 2.6]]) k.lathe('statue', s * 25.6 + x, -20.8 + z, [[.3, 25.2], [.5, 25.7], [0, 26.5]], near ? 6 : 4, { facet: true });

      // Museum: two end blocks and a long middle, two storeys of round-headed windows under low zinc roofs.
      const D = s < 0 ? 5 : 0, H = 19.4, block = (x0, x1, z0, z1, skip, hipEnds) => {
        const r = outward(rect(x1 - x0, z1 - z0, s * (x0 + x1) / 2, (z0 + z1) / 2 + D));
        r.forEach((a, i) => { const c = r[(i + 1) % 4], { L } = face(a, c), side = c[0] - a[0] > 1 ? 'n' : c[0] - a[0] < -1 ? 's' : (c[1] - a[1]) * s > 0 ? 'o' : 'i'; if (skip.includes(side)) return; const b = Math.max(2, Math.round((L - 2) / 4.4)), l1 = bays(b, 1.6, L - 1.6, arch(0, 1.7, 2, 6.2)), l2 = bays(b, 1.6, L - 1.6, arch(0, 1.9, 10, 15.2));
          k.wall('stone', a, c, 0, H, [...l1, ...l2]); belt(a, c, 7.7, .6, .3); belt(a, c, H - .6, .6, .75); if (near) { k.courses('joint', a, c, .4, 7.4, l1, { pitch: 1.3, h: .65, by: .09, rim: .4 }); k.surround('trim', a, c, l2, .34, .22, { jambs: true, steps: 5 }); belt(a, c, H - 2.2, .3, .2); const { r: t } = face(a, c); k.within({ x: a[0], z: a[1], r: t }, () => { for (const u of [.6, L - .6]) k.block('trim', [u, 12.8, -.18], [.9, 9.2, .36], { skip: 'sb' }); }); } });
        k.flat('trim', outward(rect(x1 - x0 + 1.5, z1 - z0 + 1.5, s * (x0 + x1) / 2, (z0 + z1) / 2 + D)), H); const wide = x1 - x0 > z1 - z0; k.within({ x: s * (x0 + x1) / 2, z: (z0 + z1) / 2 + D, r: wide ? 0 : Math.PI / 2 }, () => { const a = Math.max(x1 - x0, z1 - z0) - 1, b = Math.min(x1 - x0, z1 - z0) - 1; k.roof('zinc', a, b, H, 3.3, { hip: hipEnds ? b / 2 : -6.2 }); });
        for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) if (hipEnds) k.block('trim', [s * (x + (x < 50 ? .4 : -.4)), H + .5, z + D + (z === z0 ? .4 : -.4)], [1, 1, 1]);
      };
      block(39.2, 66, -53, -40.9, '', true); block(40, 60, -40.9, -4.4, 'ns', false); block(40.5, 68.6, -4.4, 9, '', true);
      if (near) for (let i = 0; i < 8; i++) for (const e of [-1, 1]) { const z = -35 + i * 3.4 + D; k.quad('glass', [s * 50 + e * 1.6, 22.7 - .5, z], [s * 50 + e * 1.6, 22.2, z + 2.2], [s * 50 + e * 5, 21.08, z + 2.2], [s * 50 + e * 5, 21.08, z], [e, 3, 0]); }
      else for (const e of [-1, 1]) k.quad('glass', [s * 50 + e * 1.6, 22.25, -35 + D], [s * 50 + e * 1.6, 22.25, -9 + D], [s * 50 + e * 5, 21.12, -9 + D], [s * 50 + e * 5, 21.12, -35 + D], [e, 3, 0]);
      const [j0, j1] = wall('stone', [28.9, -25.4], [40.2, -25.4], 0, 17.4, [arch(5.6, 1.9, 10, 14.6), arch(5.6, 1.7, 2, 6.2)]); belt(j0, j1, 16.8, .6, .4); wall('stone', [40.2, -15.8], [28.9, -15.8], 0, 17.4, [arch(5.6, 1.9, 10, 14.6)]); k.flat('zinc', rect(11.4, 9.6, s * 34.5, -20.6), 17.4);
    }

    // Rock cascade with the chariot group above a pool.
    // Broken rock face, with unbroken sheets of water widening as they fall.
    const cliff = [[7.8, 13.2, 0], [6.9, 11.6, 2.6], [5.9, 9.4, 2.9], [5.4, 8.4, 5.3], [4.6, 6.7, 5.6], [4.1, 5.4, 7.6], [3.7, 4.6, 8]], M = near ? 16 : 10, spot = (i, j, by = 0) => { const [rx, rz, y] = cliff[i], t = Math.PI + j / M * Math.PI, u = 32 * j / M, w = 1 + (i % 2 ? .035 : .05) * Math.sin(u * 1.15 + i * 1.7); return [(rx * w + by) * Math.cos(t), y + (i && i < 6 ? .14 * Math.sin(u * .95 + i * 2.1) : 0) + (i ? by * .7 : 0), -4.2 + (rz * w + by) * Math.sin(t)]; };
    const out = (j) => { const t = Math.PI + (j + .5) / M * Math.PI; return [Math.cos(t), .5, Math.sin(t)]; };
    for (let i = 0; i < 6; i++) for (let j = 0; j < M; j++) { k.poly('rock', [spot(i, j), spot(i, j + 1), spot(i + 1, j + 1)], out(j)); k.poly('rock', [spot(i, j), spot(i + 1, j + 1), spot(i + 1, j)], out(j)); }
    k.flat('rock', outward(Array.from({ length: M + 1 }, (_, j) => { const p = spot(6, j); return [p[0], p[2]]; })), 8);
    for (const f of [.2, .4, .56, .77]) for (let i = 0; i < 6; i++) { const j = f * M, e = near ? .42 : .26, w = e * (i < 2 ? 1.25 : .9); k.poly('foam', [spot(i, j, .3), spot(i, j + w, .3), spot(i + 1, j + w, .3)], out(j)); k.poly('foam', [spot(i, j, .3), spot(i + 1, j + w, .3), spot(i + 1, j, .3)], out(j)); }
    figure(0, 8, -6.2, 5.2); for (const x of [-1.9, 1.9]) figure(x, 8, -6, 3.8); if (near) for (const x of [-3, -1, 1, 3]) k.within({ x, y: 6.6, z: -8.6 }, () => { k.block('statue', [0, .9, 0], [.9, 1.1, 2.2], { skip: 'b' }); k.block('statue', [0, 1.7, -1.3], [.6, .8, .9], { skip: '' }); });
    const pool = circle(1, near ? 28 : 14).map(([x, z]) => [x * 13, -17.5 + z * 7.5]), rim = pool.map(([x, z]) => [x * 1.05, -17.5 + (z + 17.5) * 1.08]); k.flat('water', pool, .3); k.walls('stone', rim, 0, .6); k.flat('trim', outward(rim), .6, true, [[...outward(pool)].reverse()]); k.walls('stone', [...pool].reverse(), .3, .6, null, { keep: true });
  });
  return k.finish();
}
