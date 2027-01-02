import { masonry, rect, circle, bays, outward, offset } from './cathedrale-saints-michel-et-gudule-parts.js';
import { SPEC, PALETTES } from './config.js';

const oct = (r, x = 0, z = 0) => outward(circle(r / Math.cos(Math.PI / 8), 8, x, z, Math.PI / 8));

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', carved: 'stone', door: 'void', lead: 'slate' } }), { near } = k;
  const each = (ring, fn) => ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => fn(L, i)); });
  /** Openwork parapet on a line along +X of the current frame, outside towards -Z. */
  const rail = (x0, x1, y, h, z = 0) => {
    const L = x1 - x0, t = .26;
    if (!near) { k.block('trim', [(x0 + x1) / 2, y + h / 2, z + t / 2], [L, h, t]); return; }
    k.block('trim', [(x0 + x1) / 2, y + h - .12, z + t / 2], [L, .24, t], { skip: '' }); k.block('trim', [(x0 + x1) / 2, y + .1, z + t / 2], [L, .2, t]);
    const n = Math.max(1, Math.round(L / .72)); for (let i = 0; i < n; i++) k.block('trim', [x0 + (i + .5) * L / n, y + h / 2, z + t / 2], [.2, h - .44, .16], { skip: 'bt' });
  };
  /** Crocketed pinnacle: square shaft with a small gable band and a spirelet. */
  const pinnacle = (x, z, y, w, shaft, tip) => {
    k.prism('trim', rect(w, w, x, z), y, y + shaft); if (near) k.band('trim', rect(w, w, x, z), y + shaft - .3, y + shaft, .14);
    k.spire('trim', rect(w * .86, w * .86, x, z), y + shaft, y + shaft + tip);
    if (near) for (let j = 1; j < 4; j++) { const s = w * .86 * (1 - j / 4.2) + .22, h = y + shaft + tip * j / 4.2; k.block('trim', [x, h, z], [s, .2, s], { skip: '' }); }
  };
  const lancet = (u, w, y0, y1, m = 2) => ({ u, w, y0, y1, arch: w * .8, pointed: true, mull: m, bar: .07, depth: .5, side: 'trim' });
  /** Tracery in the head of a great window on a wall facing -Z at `z`: rings and sub-arches. */
  const tracery = (u, z, w, y1) => {
    if (!near) return; const ring = (x, y, r) => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, b = a + Math.PI / 5, q = (R, t) => [x + Math.cos(t) * R, y + Math.sin(t) * R, z + .2]; k.quad('trim', q(r, a), q(r - .17, a), q(r - .17, b), q(r, b), [0, 0, -1]); } };
    const sp = y1 - w * .8; ring(u, sp + w * .4, w * .19); for (const s of [-1, 1]) { ring(u + s * w * .25, sp + w * .05, w * .15); }
  };
  const arch = (u, z, y0, w, by = .3, ww = .4) => { if (near) k.archivolt('trim', [u - 50, z], [u + 50, z], 50, y0, w / 2, ww, by, { rise: w * .8 }); };
  /** Statue on a bracket under a canopy. */
  const saint = (x, y, z) => { if (!near) return; k.block('carved', [x, y + .15, z - .3], [.6, .3, .6], { skip: 's' }); k.lathe('trim', x, z - .32, [[.3, y + .3], [.25, y + 1.6], [.11, y + 1.95], [.16, y + 2.15], [0, y + 2.4]], 6); };
  /** Side of the church: outside at -Z; x is still counted eastward through `X`. */
  const side = (s, fn) => k.within({ r: s < 0 ? 0 : Math.PI }, () => fn((x) => (s < 0 ? x : -x), (a, b) => (s < 0 ? [a, b] : [-b, -a])));
  const { eave: E, ridge: R } = SPEC, N = 6.6, W0 = -70.6, T0 = -18, T1 = -4.5, C1 = 16.2;

  k.within({ z: SPEC.axis.z, r: SPEC.axis.turn * Math.PI / 180 }, () => {
    // ---- Nave: seven gabled chapels a side, buttress piers, flyers and the high wall.
    const A0 = -60.5, n = 7, p = (T0 - A0) / n, AZ = -16.7;
    for (const s of [-1, 1]) side(s, (X, span) => {
      const [a, c] = span(A0, T0); k.wall('stone', [a, AZ], [c, AZ], 0, 11.6, bays(n, 0, c - a, lancet(0, 3.7, 3, 10.9, 3)));
      const [h0, h1] = span(-67, T0), hb = span(A0, T0)[0] - h0; k.wall('stone', [h0, -N], [h1, -N], 11, E, bays(n, hb, hb + n * p, lancet(0, 3.3, 19.8, 28.4, 3))); rail(h0, h1, E, 1.5, -N - .15); k.block('trim', [(h0 + h1) / 2, E - .2, -N - .15], [h1 - h0, .4, .5], { skip: 's' });
      for (let i = 0; i < n; i++) {
        const x = a + (i + .5) * p, g0 = x - p / 2 + .55, g1 = x + p / 2 - .55; if (near) { k.block('trim', [x, 2.8, AZ - .15], [p - 1.2, .3, .3], { skip: 's' }); tracery(x, AZ, 3.7, 10.9); arch(x, AZ, 10.9 - 3.7 * .8, 3.7, .22, .3); }
        // gable with its blind trefoils, and the little saddle roof behind it
        k.wall('stone', [g0, AZ - .1], [g1, AZ - .1], 11.6, 12, [], { top: [[g1 - g0, 12], [(g1 - g0) / 2, 18.8], [0, 12]] });
        for (const d of [-1, 1]) { k.quad('trim', [x + d * (p / 2 - .5), 11.9, AZ - .45], [x, 19.2, AZ - .45], [x, 19.2, AZ + .3], [x + d * (p / 2 - .5), 11.9, AZ + .3], [d, .4, 0]); if (near) { k.quad('trim', [x + d * (p / 2 - .5), 11.9, AZ - .45], [x, 19.2, AZ - .45], [x, 18.3, AZ - .45], [x + d * (p / 2 - .95), 11.9, AZ - .45], [0, 0, -1]); for (let j = 1; j < 6; j++) k.block('trim', [x + d * (p / 2 - .5) * (1 - j / 6), 12.05 + 7.3 * j / 6, AZ - .1], [.32, .34, .34], { skip: '' }); }
          k.quad('slate', [x + d * p / 2, 12, AZ + .2], [x, 17.9, AZ + .2], [x, 17.9, -N], [x + d * p / 2, 12, -N], [d, .6, 0]); }
        if (near) { for (const [dx, y, r] of [[0, 16, .42], [-.8, 13.4, .62], [.8, 13.4, .62]]) k.poly('carved', circle(r, 8).map(([u, v]) => [x + dx + u, y + v, AZ - .32]), [0, 0, -1]); k.block('trim', [x, 19.7, AZ - .1], [.3, 1, .3]); }
      }
      for (let i = 0; i <= n; i++) {
        const x = Math.min(c - .55, Math.max(a + .55, a + i * p)); k.block('stone', [x, 5.8, AZ - .7], [1.1, 11.6, 1.5], { skip: 'bs' }); pinnacle(x, AZ - .8, 11.6, .9, 2.6, near ? 3.4 : 3.4);
        if (i === (s < 0 ? n : 0)) continue; const inner = i > 0 && i < n; if (!inner) continue;
        k.block('stone', [x, 15.4, AZ + 2.4], [1.05, 7.8, 1.9]); pinnacle(x, AZ + 2.3, 19.3, .85, 1.3, 3.2);
        // flyer: raking top and soffit
        const z0 = AZ + 3.3, z1 = -N, lo = [16.9, 24.4], hi = [18.6, 26.6], w = .38; k.quad('trim', [x - w, hi[0], z0], [x + w, hi[0], z0], [x + w, hi[1], z1], [x - w, hi[1], z1], [0, 1, -.5]); k.quad('stone', [x - w, lo[0], z0], [x + w, lo[0], z0], [x + w, lo[1], z1], [x - w, lo[1], z1], [0, -1, .5]); for (const d of [-1, 1]) k.quad('stone', [x + d * w, lo[0], z0], [x + d * w, hi[0], z0], [x + d * w, hi[1], z1], [x + d * w, lo[1], z1], [d, 0, 0]);
        pinnacle(x, -N - .2, 26, .7, 6.4, 2.6);
      }
    });
    k.within({ x: (-67 + T0) / 2 - 1.5 + 1.5 }, () => k.roof('slate', T0 + 67 + 6, 2 * N - .5, E + .1, R - E));

    // ---- Transept with its two show fronts and porches.
    const TZ = 20.8, tm = (T0 + T1) / 2, tw = T1 - T0;
    for (const s of [-1, 1]) side(s, (X, span) => {
      const [a, c] = span(T0, T1), m = (a + c) / 2, L = c - a; k.wall('stone', [a, -TZ], [c, -TZ], 0, E, [lancet(L / 2, 8.4, 12.6, 28.4, 5)], { top: [[L, E], [L / 2, R + 1.2], [0, E]] }); tracery(m, -TZ, 8.4, 28.4); arch(m, -TZ, 28.4 - 8.4 * .8, 8.4, .35, .6);
      rail(a + 1.6, c - 1.6, 29.6, 1.3, -TZ - .55); k.block('trim', [m, 29.5, -TZ - .3], [L - 3, .3, .6], { skip: 's' });
      if (near) { for (const [dx, h] of [[-3, 2.2], [-1.5, 3.6], [0, 5], [1.5, 3.6], [3, 2.2]]) k.poly('carved', [[m + dx - .45, 31.6, -TZ - .12], [m + dx + .45, 31.6, -TZ - .12], [m + dx + .45, 31 + h, -TZ - .12], [m + dx, 31.6 + h, -TZ - .12], [m + dx - .45, 31 + h, -TZ - .12]], [0, 0, -1]); }
      for (const d of [-1, 1]) { k.quad('trim', [m + d * L / 2, E - .1, -TZ - .3], [m, R + 1.7, -TZ - .3], [m, R + 1.7, -TZ + .5], [m + d * L / 2, E - .1, -TZ + .5], [d, .6, 0]); k.quad('trim', [m + d * L / 2, E - .1, -TZ - .3], [m, R + 1.7, -TZ - .3], [m, R + .9, -TZ - .3], [m + d * (L / 2 - .7), E - .1, -TZ - .3], [0, 0, -1]); if (near) for (let j = 1; j < 9; j++) k.block('trim', [m + d * L / 2 * (1 - j / 9), E + .2 + (R + 1.5 - E) * j / 9, -TZ], [.36, .4, .36], { skip: '' });
        // corner buttress towers
        const x = m + d * (L / 2 - .2); k.block('stone', [x, 10, -TZ - .4], [2.5, 20, 3], { skip: 'b' }); k.block('stone', [x, 26, -TZ - .1], [2.1, 12, 2.4]); if (near) for (const h of [10, 20]) k.block('trim', [x, h, -TZ - .4], [2.8, .3, 3.3], { skip: '' }); pinnacle(x, -TZ - .1, 32, 1.7, 3.4, 6.2); }
      k.block('trim', [m, R + 2.4, -TZ], [.4, 1.6, .4]);
      // side walls of the arm
      const e = [[a, -TZ + 1.2], [a, -N], [c, -N], [c, -TZ + 1.2]]; k.wall('stone', e[1], e[0], 0, E, [lancet((TZ - 1.2 - N) / 2, 5, 17.5, 28.4, 3)]); k.wall('stone', e[3], e[2], 0, E, [lancet((TZ - 1.2 - N) / 2, 5, 17.5, 28.4, 3)]);
      for (const [q0, q1] of [[e[1], e[0]], [e[3], e[2]]]) k.within({ x: q0[0], z: q0[1], r: Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) }, () => { rail(0, TZ - 1.2 - N, E, 1.5, -.15); });
      // porch
      const P = -TZ - (s < 0 ? 7 : 5.6), pw = L - 1.4; k.wall('stone', [m - pw / 2, P], [m + pw / 2, P], 0, 9.6, [{ u: pw / 2, w: 5.4, y0: 0, y1: 8.4, arch: 4, pointed: true, depth: 1.3, glass: 'door', side: 'trim', keepDepth: true }, lancet(1.9, 1.7, 2.4, 6.6, 1), lancet(pw - 1.9, 1.7, 2.4, 6.6, 1)]); arch(m, P, 4.4, 5.4, .35, .6);
      k.wall('stone', [m - pw / 2, -TZ - 1.5], [m - pw / 2, P], 0, 9.6, [lancet((-TZ - 1.5 - P) / 2, 2, 2.4, 7.4, 1)]); k.wall('stone', [m + pw / 2, P], [m + pw / 2, -TZ - 1.5], 0, 9.6, [lancet((-TZ - 1.5 - P) / 2, 2, 2.4, 7.4, 1)]); k.flat('slate', [[m - pw / 2, P], [m + pw / 2, P], [m + pw / 2, -TZ], [m - pw / 2, -TZ]], 9.6); rail(m - pw / 2, m + pw / 2, 9.6, 1.4, P);
      for (const x of [-pw / 2, -3.7, 3.7, pw / 2]) { k.block('stone', [m + x, 4.9, P - .45], [.95, 9.8, 1.1], { skip: 'b' }); pinnacle(m + x, P - .45, 9.8, .8, 2, 3.4); }
      saint(m, 10.9, P - .1); if (near) { k.block('trim', [m, 9.9, P - .3], [.9, 2, .8], { skip: 's' }); for (const x of [-1.35, 1.35]) k.block('void', [m + x, 2.4, P + 1.2], [.12, 4.8, .1], { skip: 's' }); }
    });
    k.within({ x: tm, r: Math.PI / 2 }, () => k.roof('slate', 2 * TZ - .8, tw - .6, E + .1, R - E));

    // ---- Choir and its five-sided apse.
    const CR = R - 1.1, ap = circle(N, 8, C1, 0, -Math.PI / 2 - 0).slice(0, 5); // from north, round by the east, to south
    for (const s of [-1, 1]) side(s, (X, span) => { const [a, c] = span(T1, C1), L = c - a; k.wall('stone', [a, -N], [c, -N], 12, E, bays(3, 0, L, lancet(0, 3.4, 17, 28.2, 2))); rail(a, c, E, 1.5, -N - .15);
      for (let i = 1; i < 3; i++) { const x = a + i * L / 3; pinnacle(x, -N - .2, 25, .75, 7.2, 2.8); } });
    for (let i = 0; i < 4; i++) { const q0 = ap[i], q1 = ap[i + 1], L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]); k.wall('stone', q0, q1, 12, E, [lancet(L / 2, 2.7, 16.5, 28.2, 2)]); k.within({ x: q0[0], z: q0[1], r: Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) }, () => rail(0, L, E, 1.5, -.15)); k.poly('slate', [[q0[0] - .2, E + .1, q0[1]], [q1[0] - .2, E + .1, q1[1]], [C1 - 3, CR, 0]], [q0[0] + q1[0] - 2 * C1, 6, q0[1] + q1[1]]); pinnacle(...q0, 25.5, .85, 6.8, 3); }
    pinnacle(...ap[4], 25.5, .85, 6.8, 3); for (const s of [-1, 1]) k.quad('slate', [T1 - 4, E + .1, s * N], [C1 - .2, E + .1, s * N], [C1 - 3, CR, 0], [T1 - 4, CR, 0], [0, 1, s * .7]);

    // ---- Ambulatory with its ring of piers and flyers, and the domed eastern chapel.
    const AR = 12.6, amb = circle(AR, 14, C1, 0, -Math.PI / 2).slice(0, 8); amb.forEach((q0, i) => { const q1 = amb[i + 1]; if (!q1) return; const L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]), b0 = [C1 + (q0[0] - C1) * N / AR, q0[1] * N / AR], b1 = [C1 + (q1[0] - C1) * N / AR, q1[1] * N / AR]; k.wall('stone', q0, q1, 0, 11.4, [lancet(L / 2, 2.6, 3.6, 10.2, 2)]); k.quad('slate', [q0[0], 11.4, q0[1]], [q1[0], 11.4, q1[1]], [b1[0], 14.6, b1[1]], [b0[0], 14.6, b0[1]], [0, 1, 0]); k.within({ x: q0[0], z: q0[1], r: Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) }, () => rail(0, L, 11.4, 1.2, -.1)); });
    for (const s of [-1, 1]) k.quad('slate', [T1, 11.4, s * AR], [C1, 11.4, s * AR], [C1, 14.6, s * N], [T1, 14.6, s * N], [0, 1, s * .3]);
    for (let i = 0; i < 5; i++) { const t = -Math.PI / 2 + i * Math.PI / 4; k.within({ x: C1, r: t }, () => { k.block('stone', [AR, 8.6, 0], [2.4, 17.2, 1.2]); pinnacle(AR, 0, 17.2, 1, 1.6, 3.6); const x0 = AR - 1.1, x1 = N - .1, lo = [15.2, 24], hi = [17, 26.2], w = .38; k.quad('trim', [x0, hi[0], -w], [x0, hi[0], w], [x1, hi[1], w], [x1, hi[1], -w], [.5, 1, 0]); k.quad('stone', [x0, lo[0], -w], [x0, lo[0], w], [x1, lo[1], w], [x1, lo[1], -w], [-.5, -1, 0]); for (const d of [-1, 1]) k.quad('stone', [x0, lo[0], d * w], [x0, hi[0], d * w], [x1, hi[1], d * w], [x1, lo[1], d * w], [0, 0, d]); }); }
    k.within({ x: 33.4, z: .6 }, () => { const r = 5.1; k.walls('stone', oct(r), 0, 8.8, (i, L) => [lancet(L / 2, 1.9, 2.8, 7.6, 1)]); k.band('trim', oct(r), 8.6, 9.1, .3, { lid: true }); k.loft('slate', oct(r - .1), 9.1, oct(r * .84), 11.6); k.loft('slate', oct(r * .84), 11.6, oct(1.9), 14.4); k.walls('trim', oct(1.5), 14.4, 17.6, (i, L) => [{ u: L / 2, w: .7, y0: 15, y1: 17, arch: true, depth: .3, glass: 'void' }]); k.band('trim', oct(1.5), 17.5, 17.9, .25, { lid: true }); k.loft('lead', oct(1.6), 17.9, oct(.9), 19.4); k.spire('lead', oct(.9), 19.4, 20.6); });

    // ---- The two great side chapels flanking the choir, each with a polygonal east end.
    const G0 = 12.2, G1 = 26, GM = 19.1, GE = 24.5, GR = 34.4, gr = 6.9;
    for (const s of [-1, 1]) { side(s, (X, span) => { const [a, c] = span(T1, 16.8), L = c - a; k.wall('stone', [a, -G1], [c, -G1], 0, GE, bays(4, 0, L, lancet(0, 3.2, 4, 21.8, 2))); rail(a, c, GE, 1.4, -G1 - .15); k.wall('stone', [c, -G0], [a, -G0], 12, GE, near ? bays(4, 0, L, lancet(0, 2.6, 14.6, 22, 1)) : []); if (near) for (const y of [3.4, GE - .5]) k.block('trim', [(a + c) / 2, y, -G1 - .2], [L, .34, .4], { skip: 's' });
        for (let i = 0; i < 5; i++) { const x = Math.min(c - .6, Math.max(a + .6, a + i * L / 4)); k.block('stone', [x, 7, -G1 - .8], [1.15, 14, 2.2], { skip: 'bs' }); k.block('stone', [x, 19.2, -G1 - .5], [1, 10.4, 1.5], { skip: 'bs' }); pinnacle(x, -G1 - .5, GE, .95, 1.8, 3.6); if (near) tracery(x + L / 8, -G1, 3.2, 21.8); } });
      const end = circle(gr, 8, 16.8, s * GM, -Math.PI / 2).slice(0, 5); for (let i = 0; i < 4; i++) { const q0 = end[i], q1 = end[i + 1], L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]); k.wall('stone', q0, q1, 0, GE, [lancet(L / 2, 2.8, 4, 21.8, 2)]); k.within({ x: q0[0], z: q0[1], r: Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) }, () => rail(0, L, GE, 1.4, -.15)); k.poly('slate', [[q0[0] - .2, GE + .1, q0[1]], [q1[0] - .2, GE + .1, q1[1]], [13.6, GR, s * GM]], [q0[0] + q1[0] - 33.6, 6, q0[1] + q1[1] - 2 * s * GM]);
        if (i) { const t = -Math.PI / 2 + i * Math.PI / 4; k.within({ x: 16.8, z: s * GM, r: t }, () => { k.block('stone', [gr + .6, 7, 0], [2, 14, 1.15]); k.block('stone', [gr + .3, 19.2, 0], [1.4, 10.4, 1]); pinnacle(gr + .3, 0, GE, .95, 1.8, 3.6); }); } }
      for (const d of [-1, 1]) k.quad('slate', [T1 - .1, GE + .1, s * GM + d * gr], [16.6, GE + .1, s * GM + d * gr], [13.6, GR, s * GM], [T1 - .1, GR, s * GM], [0, 1, d * .7]); }

    // ---- Flèche over the crossing: blue-grey open lantern under a needle spire.
    k.within({ x: tm }, () => { k.prism('slate', oct(1.9), R - 3, R + 1.2); k.walls('lead', oct(1.6), R + 1.2, R + 4.6, (i, L) => [{ u: L / 2, w: .8, y0: R + 1.9, y1: R + 4.1, arch: true, depth: .3, glass: 'void' }]); k.loft('lead', oct(1.6), R + 4.6, oct(2.3), R + 5); k.flat('lead', oct(2.3), R + 5); k.loft('slate', oct(2.2), R + 5, oct(1.25), R + 6.8); k.spire('slate', oct(1.25), R + 6.8, R + 18.4); k.lathe('gold', 0, 0, [[.06, R + 18], [.3, R + 18.6], [.06, R + 19.1], [.04, R + 20.4]], 5); });

    // ---- West front between the towers.
    k.within({ x: W0, r: -Math.PI / 2 }, () => {
      const H = 7; k.wall('stone', [-H, 0], [H, 0], 0, 30.2, [{ u: H, w: 6.2, y0: 0, y1: 9.2, arch: 4.4, pointed: true, depth: 1.5, glass: 'door', side: 'trim', keepDepth: true }, lancet(H, 6.1, 12.4, 26.2, 5)]); tracery(0, 0, 6.1, 26.2); arch(0, 0, 26.2 - 6.1 * .8, 6.1, .4, .6); arch(0, 0, 4.8, 6.2, .5, .7);
      for (const d of [-1, 1]) { k.quad('trim', [d * 4.4, 9, -.75], [0, 15.8, -.75], [0, 15.8, 0], [d * 4.4, 9, 0], [d, .6, 0]); k.quad('trim', [d * 4.4, 9, -.75], [0, 15.8, -.75], [0, 14.7, -.75], [d * 3.7, 9, -.75], [0, 0, -1]); if (near) for (let j = 1; j < 6; j++) k.block('trim', [d * 4.4 * (1 - j / 6), 9.2 + 6.8 * j / 6, -.55], [.34, .36, .36], { skip: '' }); }
      k.block('trim', [0, 16.6, -.4], [.4, 2, .4]); if (near) { k.block('trim', [0, 2.4, 1.3], [.5, 4.8, .5], { skip: 's' }); k.block('carved', [0, 5.6, 1.35], [5.6, .9, .3], { skip: 's' }); for (let i = 0; i < 6; i++) saint(-2.5 + i, 4.9 + .1, 1.3); }
      k.block('trim', [0, 11.4, -.3], [13.4, .4, .6], { skip: 's' }); rail(-6.6, 6.6, 11.6, 1.2, -.55); k.block('trim', [0, 30.2, -.35], [13.4, .5, .7], { skip: 's' }); rail(-6.6, 6.6, 30.4, 1.5, -.6);
      k.flat('slate', [[-H, 0], [H, 0], [H, 3], [-H, 3]], 30.2);
      // openwork gable set back over the gallery
      k.wall('stone', [-6.4, 2.6], [6.4, 2.6], 30.2, 33.8, [-4.4, -1.5, 1.5, 4.4].map((u) => ({ u: u + 6.4, w: 1.9, y0: 30.6, y1: 33.4, arch: 1.2, pointed: true, depth: .5, glass: 'void' })), { top: [[12.8, 33.8], [6.4, 41.6], [0, 33.8]] });
      for (const d of [-1, 1]) { k.quad('trim', [d * 6.4, 33.8, 2.2], [0, 42.2, 2.2], [0, 42.2, 3.3], [d * 6.4, 33.8, 3.3], [d, .7, 0]); k.quad('trim', [d * 6.4, 33.8, 2.2], [0, 42.2, 2.2], [0, 41.3, 2.2], [d * 5.7, 33.8, 2.2], [0, 0, -1]); if (near) for (let j = 1; j < 8; j++) k.block('trim', [d * 6.4 * (1 - j / 8), 34.1 + 8.3 * j / 8, 2.7], [.36, .42, .36], { skip: '' }); pinnacle(d * 5.9, 2.5, 33.6, .9, 4.4, 4); pinnacle(d * 3.2, 2.5, 37.6, .6, 1.8, 2.8); }
      if (near) for (const [x, h] of [[-3, 1.8], [-1.5, 3.4], [0, 4.8], [1.5, 3.4], [3, 1.8]]) k.poly('carved', [[x - .45, 34.4, 2.42], [x + .45, 34.4, 2.42], [x + .45, 34 + h, 2.42], [x, 34.6 + h, 2.42], [x - .45, 34 + h, 2.42]], [0, 0, -1]);
      k.quad('stone', [-6.4, 30.2, 3.4], [6.4, 30.2, 3.4], [6.4, 33.8, 3.4], [-6.4, 33.8, 3.4], [0, 0, 1]); k.poly('stone', [[-6.4, 33.8, 3.4], [6.4, 33.8, 3.4], [0, 41.6, 3.4]], [0, 0, 1]);
      pinnacle(0, 2.8, 41, 1.4, 3.6, 6.8);
    });

    // ---- The two west towers, square with stepped buttresses, crowned by a pierced parapet and never given spires.
    for (const [zt, o] of [[-12.1, -1], [11.9, 1]]) k.within({ x: -66.6, z: zt }, () => {
      const lv = [0, 17.2, 31, 44.4, 58.4], hb = [5.35, 5.2, 5.05, 4.9], out = [1.9, 1.75, 1.5, 1.2];
      for (let f = 0; f < 4; f++) k.within({ r: f * Math.PI / 2 }, () => { // f: 0 north, 1 east, 2 south, 3 west
        const west = f === 3, inner = f === (o < 0 ? 2 : 0), h = (i) => hb[i];
        k.wall('stone', [-h(0), -h(0)], [h(0), -h(0)], 0, lv[1], inner ? [] : west ? [{ u: h(0), w: 3.4, y0: 0, y1: 7.3, arch: 2.6, pointed: true, depth: 1, glass: 'door', side: 'trim', keepDepth: true }, lancet(h(0), 3.2, 9.6, 15.6, 2)] : [lancet(h(0), 3.7, 5, 15, 3)]); if (west) { arch(0, -h(0), 4.7, 3.4, .3, .5); for (const x of [-2.4, 2.4]) saint(x, 8.6, -h(0)); }
        k.wall('stone', [-h(1), -h(1)], [h(1), -h(1)], lv[1], lv[2], inner && f ? [] : [-1.35, 1.35].map((u) => lancet(h(1) + u, 1.8, 19, 29, 1)));
        k.wall('stone', [-h(2), -h(2)], [h(2), -h(2)], lv[2], lv[3], [-1.45, 1.45].map((u) => lancet(h(2) + u, 1.8, 32.4, 42, 1)));
        // belfry stage: open to the sky through both lights, wooden louvres across them
        const bl = [-1.45, 1.45].map((u) => ({ u: h(3) + u, w: 1.9, y0: 45.6, y1: 55.4, arch: 1.7, pointed: true, depth: .9, glass: null, side: 'trim' })); k.wall('stone', [-h(3), -h(3)], [h(3), -h(3)], lv[3], lv[4], bl); const g = h(3) - .9; k.wall('carved', [g, -g], [-g, -g], lv[3], lv[4], bl.map((q) => ({ ...q, u: g - (q.u - h(3)), depth: 0 })));
        for (const u of [-1.45, 1.45]) { k.block('trim', [u, 49.8, -h(3) + .45], [.16, 8.4, .2], { skip: 'bt' }); for (const y of near ? [47.4, 49.2, 51, 52.8] : [49.2, 52]) k.block('door', [u, y, -h(3) + .45], [1.9, .5, .5], { skip: '' }); arch(u, -h(3), 53.7, 1.9, .25, .3); if (near) { k.poly('trim', [[u - 1.25, 54.6, -h(3) - .28], [u + 1.25, 54.6, -h(3) - .28], [u, 58, -h(3) - .28]], [0, 0, -1]); } }
        if (near) for (const [i, y0, y1] of [[1, 17.6, 30.6], [2, 32.4, 43.8], [3, 45.6, 57.6]]) for (const x of [-2.75, 0, 2.75]) { if (inner && f && i === 1) continue; k.block('trim', [x, (y0 + y1) / 2, -h(i) - .13], [.26, y1 - y0, .26], { skip: 'bs' }); k.spire('trim', rect(.4, .4, x, -h(i) - .15), y1 - .2, y1 + .9); }
        if (near) for (const y of [17.2, 31, 44.4]) k.block('trim', [0, y, -h(1) - .25], [2 * h(1) - 2.6, .4, .6], { skip: 's' }); rail(-3, 3, 44.6, 1, -h(3) - .32); if (!inner || !near) rail(-3.2, 3.2, 31.2, 1, -h(2) - .32);
        for (let i = 0; i < 4; i++) { if (i) k.flat('trim', rect(2 * hb[i - 1], 2 * hb[i - 1]), lv[i]); for (const d of [-1, 1]) { const x = d * (h(i) - .75), z = -h(i) - out[i] / 2; const y1 = i < 3 ? lv[i + 1] : 55.2; k.block('stone', [x, (lv[i] + y1) / 2, z], [1.5, y1 - lv[i], out[i]], { skip: 'bs' }); pinnacle(x, i < 3 ? z - .1 : z - .15, y1, i < 3 ? .7 : .62, i < 2 ? 2 : i < 3 ? 2.6 : .8, i < 3 ? 2.8 : 2.3); if (near && i) { const w = z - out[i] / 2 - .22, m = lv[i] + (y1 - lv[i]) * .5; k.block('stone', [x, (lv[i] + m) / 2 + .15, w], [.95, m - lv[i] - .3, .44], { skip: 'bs' }); k.spire('trim', rect(.95, .44, x, w), m, m + 2.1); } if (near && i < 3) for (const y of [lv[i] + 6.4]) k.block('trim', [x, y, z - .08], [1.75, .28, out[i] + .16], { skip: 's' }); } }
        // battlemented parapet
        rail(-4.9, 4.9, lv[4], 1.4, -5.2); for (let i = 0; i <= 4; i++) k.block('trim', [-4.8 + i * 2.4, lv[4] + 1.2, -5.05], [i % 4 ? .55 : 1.1, 2.4, .5], { skip: 'b' });
      });
      k.flat('lead', rect(9.8, 9.8), lv[4]); k.band('trim', rect(9.8, 9.8), lv[4] - .62, lv[4] - .12, .35, { lid: false }); k.block('lead', [0, lv[4] + .9, 0], [3.4, 1.8, 3.4]); k.lathe('trim', 1.4, 1.4, [[.14, lv[4]], [.09, 71]], 5);
      // stair turret on the outer west corner, rising over the parapet
      const c = oct(1.55, -4.5, o * 4.5); k.walls('stone', c, 31, 61.2, (i, L) => (near ? [{ u: L / 2, w: .4, y0: 38 + i, y1: 39.3 + i, depth: .2, glass: 'void' }, { u: L / 2, w: .5, y0: 55, y1: 57.6, depth: .2, glass: 'void' }] : [])); k.flat('lead', c, 61.2); k.band('trim', c, 60.8, 61.6, .18, { lid: true }); if (near) for (const y of [44.4, 52]) k.band('trim', c, y, y + .35, .16);
    });
  });
  return k.finish();
}
