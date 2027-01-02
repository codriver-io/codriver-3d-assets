import { masonry, rect, offset } from './place-de-la-bourse-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Moves every edge of a ring inwards by its own distance (ring walked with the outside on the left). */
const inset = (ring, d) => ring.map((p, i) => {
  const n = ring.length, a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], line = (s, e, by) => { const l = Math.hypot(e[0] - s[0], e[1] - s[1]), u = [(e[0] - s[0]) / l, (e[1] - s[1]) / l]; return { q: [s[0] - u[1] * by, s[1] + u[0] * by], u }; };
  const A = line(a, p, d[(i + n - 1) % n]), B = line(p, b, d[i]), den = A.u[0] * B.u[1] - A.u[1] * B.u[0], t = ((B.q[0] - A.q[0]) * B.u[1] - (B.q[1] - A.q[1]) * B.u[0]) / den;
  return [A.q[0] + A.u[0] * t, A.q[1] + A.u[1] * t];
});
/** Mansard section, [inset, height]: street fronts, then plain rear walls. */
const FRONT = [[.45, 18.9], [3.9, 22.6], [5.7, 23.6]], REAR = [[.45, 18.9], [.9, 22.6], [3, 23.6]], CORNICE = 17, TOP = 17.7;

// Wall faces of the mapped outlines, x along the axis of the square to the river, z along the quay to the south.
const NORTH = [[-58.6, -129.4], [-9.6, -127.9], [-10.6, -66.4], [-51.9, -67.8], [-66.3, -54.9], [-67.8, -24.6], [-85.6, -26.2], [-83.4, -60], [-77, -64.5], [-77.3, -71.2], [-88, -74.1], [-82.7, -92.8], [-60, -87.9]];
const SOUTH = [[-81.9, 6.3], [-69.1, 6.9], [-70.4, 37.2], [-57.2, 51.4], [-16.3, 51.9], [-19.7, 115.6], [-32.3, 115.1], [-32.6, 70.6], [-61.5, 70.2], [-72.5, 56.8], [-84.9, 37.4]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'slate', iron: 'slate', water: 'zinc', roofGlass: 'zinc', door: 'glass' } }), { near } = k;
  /** Runs `fn(length)` in the frame of a wall: x along it, -z out of it. */
  const on = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  const at = (L, n, m) => Array.from({ length: n }, (_, i) => m + (i + .5) * (L - 2 * m) / n);
  /** The one bay of the square: ground arcade, tall first floor, low second floor. */
  const bay = (u) => [{ u, w: 2.3, y0: 0, y1: 5.1, arch: true, depth: .4, side: 'trim', steps: near ? 6 : 3 }, { u, w: 1.8, y0: 6.9, y1: 11.1, arch: .4, depth: .58, side: 'trim', mull: 1, steps: near ? 4 : 2 }, { u, w: 1.65, y0: 12.4, y1: 14.9, depth: .58, side: 'trim', mull: 1 }];
  const plain = (u) => [{ u, w: 1.6, y0: 1, y1: 4.2, depth: .3 }, { u, w: 1.6, y0: 6.9, y1: 10.4, depth: .3 }, { u, w: 1.5, y0: 12.4, y1: 14.7, depth: .3 }];
  /** Iron balconies, string courses, giant pilasters and vases of a front of n bays. */
  const dress = (L, us, step, skip = () => false, by = .3) => {
    if (near) for (const u of us) if (!skip(u)) k.block('iron', [u, 7.15, -.3], [2.3, 1, .5], { skip: 's' });
    if (near) for (let i = 0; i <= us.length; i++) { const u = us[0] + (i - .5) * step; if (skip(u) || u < .5 || u > L - .5) continue; k.block('trim', [u, 11, -by / 2], [.8, 9.4, by], { skip: 'sb' }); k.block('trim', [u, 15.3, -.24], [1.15, .7, .48], { skip: 's' }); k.lathe('trim', u, .2, [[.18, 19], [.42, 19.5], [.36, 19.9], [.1, 20.2], [0, 20.6]], 5, { facet: true }); }
  };
  /** Balustrade over the cornice: a parapet with dark gaps, closed on top. */
  const parapet = (ring, fronts) => {
    k.band('trim', ring, CORNICE, TOP, .75, { under: true }); if (near) k.band('trim', ring, 6.1, 6.55, .3);
    ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / 3.75)); k.wall('trim', p, q, TOP, 18.9, fronts[i] ? at(L, n, .6).map((u) => ({ u, w: (L - 1.2) / n - .9, y0: 17.95, y1: 18.65, depth: .25, glass: 'shade' })) : []); });
    k.flat('trim', ring, 18.9, true, [[...inset(ring, ring.map(() => .45))].reverse()]);
  };
  /** Roof slopes edge by edge, `f` for street fronts, `r` for rear walls; answers the innermost ring. */
  const mansard = (ring, walls) => {
    // A plain rear wall that runs on almost straight from a street front takes its slope, so that the two roofs meet.
    const heading = (i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }, kinds = [...walls].map((c, i) => { const j = (i + 1) % ring.length; return c === 'r' && walls[j] === 'f' && Math.abs(Math.sin(heading(j) - heading(i))) < .25 ? 'f' : c; }).join('');
    const lv = FRONT.map((_, j) => inset(ring, [...kinds].map((c) => (c === 'f' ? FRONT : REAR)[j][0])));
    lv.slice(1).forEach((hi, j) => hi.forEach((_, i) => { const lo = lv[j], n = (i + 1) % ring.length, a = ring[i], b = ring[n]; k.quad(kinds[i] === 'r' && !j ? 'stone' : 'slate', [lo[i][0], FRONT[j][1], lo[i][1]], [lo[n][0], FRONT[j][1], lo[n][1]], [hi[n][0], FRONT[j + 1][1], hi[n][1]], [hi[i][0], FRONT[j + 1][1], hi[i][1]], [b[1] - a[1], .5, a[0] - b[0]]); }));
    // The zinc roll along the break of the slope.
    kinds.split('').forEach((c, i) => { if (c !== 'f' || !near) return; const a = lv[1][i], b = lv[1][(i + 1) % ring.length]; on(a, b, (L) => k.block('zinc', [L / 2, 22.65, -.05], [L, .4, .55], { skip: 'bew' })); });
    return lv;
  };
  const dormer = (u) => k.within({ x: u }, () => { k.block('trim', [0, 20.25, 1.9], [1.9, 2.5, 2.2], { skip: 'bs' }); k.block('zinc', [0, 21.65, 1.95], [2.3, .3, 2.6], { skip: 'b' }); k.quad('glass', [-.6, 19.3, .8 - (near ? .28 : .62)], [.6, 19.3, .8 - (near ? .28 : .62)], [.6, 21.1, .8 - (near ? .28 : .62)], [-.6, 21.1, .8 - (near ? .28 : .62)], [0, 0, -1]); });
  /** Raised firewall that marks a joint of the roof. */
  const crest = (lv, i) => { const p = lv.map((r, j) => [r[i][0], FRONT[j][1], r[i][1]]), d = [p[1][0] - p[0][0], p[1][2] - p[0][2]], l = Math.hypot(...d), s = [-d[1] / l * .35, d[0] / l * .35]; p.slice(1).forEach((b, j) => { const a = p[j], q = (v, m, up) => [v[0] + s[0] * m, v[1] + up, v[2] + s[1] * m]; k.quad('trim', q(a, -1, .6), q(a, 1, .6), q(b, 1, .6), q(b, -1, .6), [0, 1, 0]); for (const m of [-1, 1]) k.quad('trim', q(a, m, -.3), q(b, m, -.3), q(b, m, .6), q(a, m, .6), [s[0] * m, 0, s[1] * m]); }); };
  /** Avant-corps in the frame of its outer face: arcaded base, four giant Ionic columns, entablature and pediment. */
  const avant = (w, n = 3, d = 1.05) => {
    k.wall('stone', [-w / 2, 0], [w / 2, 0], 0, 6.1, at(w, n, .7).map((u) => bay(u)[0])); for (const s of [-1, 1]) k.quad('stone', [s * w / 2, 0, 0], [s * w / 2, 0, d], [s * w / 2, 6.1, d], [s * w / 2, 6.1, 0], [s, 0, 0]);
    k.block('trim', [0, 6.33, d / 2 - .1], [w + .4, .46, d + .2], { skip: 's' });
    for (let i = 0; i <= n; i++) { const x = -w / 2 + .85 + i * (w - 1.7) / n; k.column('trim', x, .5, .5, 6.56, 15.5, { cap: .9, base: .9, seg: 8, keep: true }); }
    k.block('trim', [0, 16.35, d / 2], [w, 1.7, d], { skip: 's' }); k.block('trim', [0, 17.45, d / 2 - .4], [w + 1.4, .5, d + .8], { skip: 's' });
    const h = 2.9, W = w / 2 + .7, z = -.8; k.poly('trim', [[-W + .8, 17.7, z + .5], [W - .8, 17.7, z + .5], [0, 17.6 + h, z + .5]], [0, 0, -1]);
    for (const s of [-1, 1]) { k.poly('trim', [[s * W, 17.7, z], [s * W, 18.15, z], [0, 18.15 + h, z], [0, 17.6 + h, z], [s * (W - .8), 17.7, z]], [0, 0, -1]); k.quad('trim', [s * (W - .8), 17.7, z], [0, 17.6 + h, z], [0, 17.6 + h, z + .5], [s * (W - .8), 17.7, z + .5], [-s, -2, 0]); k.quad('zinc', [s * W, 18.15, z], [0, 18.15 + h, z], [0, 18.15 + h, 5], [s * W, 18.15, 5], [s * h, W, 0]); k.quad('trim', [s * W, 17.7, z], [s * W, 18.15, z], [s * W, 18.15, 5], [s * W, 17.7, 5], [s, 0, 0]); }
    if (near) { k.boss('stone', 0, 18.75, z + .5, 2.6, .8, .35, .2, 9); for (const s of [-1, 1]) k.boss('stone', s * 3, 18.25, z + .5, 1.3, .4, .25, 1, 7); }
    for (const s of [-1, 1]) { k.lathe('trim', s * (W - 1.3), .9, [[1.2, 18.2], [.9, 19.6], [.35, 20.4], [0, 21]], near ? 6 : 4, { facet: true }); if (near) k.lathe('trim', s * (W - 2.6), .9, [[.6, 19.1], [.5, 20], [0, 20.6]], 5, { facet: true }); }
  };
  /** Belvedere: railed platform, open octagon, dome and needle. */
  const lantern = (x, z, y) => k.within({ x, z, y }, () => {
    k.lathe('zinc', 0, 0, [[2.3, -.6], [2.3, .6], [0, .6]], 8, { crisp: true, facet: true }); if (near) for (const s of [-1, 1]) { k.block('iron', [s * 2.2, 1.1, 0], [.12, 1, 4.4]); k.block('iron', [0, 1.1, s * 2.2], [4.4, 1, .12]); }
    const n = near ? 8 : 4; for (let i = 0; i < n; i++) { const t = (i + .5) * 2 * Math.PI / n; k.block('zinc', [Math.cos(t) * 1.35, 2, Math.sin(t) * 1.35], [near ? .5 : .75, 3.6, near ? .55 : .9], { r: t, skip: 'bt' }); }
    k.lathe('zinc', 0, 0, [[1.1, 3.1], [1.65, 3.8], [1.95, 3.9], [1.95, 4.2], [1.6, 4.3], [1.55, 5.1], [1.1, 5.9], [.35, 6.4], [.22, 7.1], [.08, 7.6], [0, 11.4]], near ? 12 : 6, { facet: !near }); k.lathe('zinc', 0, 0, [[1.6, 3.8], [0, 3.8]], 8, { crisp: true });
  });

  k.within({ r: -19.5 * Math.PI / 180 }, () => {
    /** One of the two great blocks: walls, dress and roof, with bays only where nothing stands in front. */
    const block = (ring, kinds, holes, hide) => {
      ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), front = kinds[i] === 'f', n = Math.max(1, Math.round((L - 1.4) / (front ? 3.7 : near ? 4.4 : 6))), us = at(L, n, .7), skip = (u) => (hide[i] || []).some(([a, b]) => u > a && u < b), step = (L - 1.4) / n;
        k.wall('stone', p, q, 0, CORNICE, us.filter((u) => !skip(u)).flatMap((u) => (front ? bay(u) : plain(u)))); if (!front) return;
        on(p, q, () => { dress(L, us, step, skip); us.forEach((u, j) => { if (j % 2 === (n > 6 ? 1 : 0) && !skip(u)) dormer(u); }); }); });
      parapet(ring, [...kinds].map((c) => c === 'f')); const lv = mansard(ring, kinds); k.flat('slate', lv[2], 23.6, true, holes); for (const h of holes) k.walls('stone', h, 6.5, 23.6, (i, L) => at(L, Math.max(1, Math.round(L / 6)), .8).filter(() => L > 8).map((u) => ({ u, w: 1.7, y0: 19, y1: 21.6, depth: .3 })), { keep: true });
      return lv;
    };
    /** Corner pavilion, 21 m square, with an avant-corps on two sides and the belvedere on top. */
    const pavilion = (cx, cz, sides) => k.within({ x: cx, z: cz }, () => {
      const R = rect(21, 21); R.forEach((p, i) => { const q = R[(i + 1) % 4]; if (!sides[i]) { if (sides[i] === 0) k.wall('stone', p, q, 0, CORNICE); return; } const us = at(21, 5, .5); k.wall('stone', p, q, 0, CORNICE, us.flatMap((u, j) => (j === 0 || j === 4 ? bay(u) : j === 2 ? [{ u, w: 2.1, y0: 6.9, y1: 12, arch: true, depth: .58, side: 'trim', mull: 1 }, { u, w: 1.5, y0: 13, y1: 14.5, arch: .74, depth: .35, side: 'trim' }] : bay(u).slice(1))));
        on(p, q, (L) => { dress(L, us, 4, (u) => u > 4 && u < 17); }); k.within({ r: [0, 1, 2, 3][i] * Math.PI / 2 }, () => k.within({ z: -11.5 }, () => avant(12.3))); });
      k.band('trim', R, CORNICE, TOP, .75, { under: true }); if (near) k.band('trim', R, 6.1, 6.55, .3); k.walls('trim', R, TOP, 18.9, (i, L) => (sides[i] ? [2.4, L - 2.4].map((u) => ({ u, w: 2.7, y0: 17.95, y1: 18.65, depth: .25, glass: 'shade' })) : []));
      const r = [.45, 4.6, 8.4].map((d) => offset(R, -d)); k.flat('trim', R, 18.9, true, [[...r[0]].reverse()]); k.loft('slate', r[0], 18.9, r[1], 23.9); k.loft('slate', r[1], 23.9, r[2], 25.4); k.flat('slate', r[2], 25.4); k.band('zinc', r[1], 23.8, near ? 24.15 : 24.4, near ? .25 : .6, { under: true });
      // Round-headed oeil-de-boeuf dormers above each pediment.
      R.forEach((p, i) => { if (sides[i]) k.within({ r: i * Math.PI / 2 }, () => { for (const x of [-1.9, 1.9]) { k.block('zinc', [x, 22, -7.4], [1.5, 1.7, 2], { skip: 'bs' }); k.quad('glass', [x - .4, 21.6, -8.4 - (near ? .28 : .62)], [x + .4, 21.6, -8.4 - (near ? .28 : .62)], [x + .4, 22.5, -8.4 - (near ? .28 : .62)], [x - .4, 22.5, -8.4 - (near ? .28 : .62)], [0, 0, -1]); } }); });
      k.block('stone', [-7.4, 25, 5.4], [1.1, 4.4, 1.7]); lantern(0, 0, 25.4);
    });

    // ---- Palais de la Bourse, north of the square, with its glazed exchange hall in the court.
    const court = [[-48, -118.4], [-48, -81.5], [-27.5, -81.5], [-27.5, -118.4]], well = [[-73.6, -78.2], [-72, -68.5], [-64.6, -75.6]];
    const nl = block(NORTH, 'fffffffrrrrff', [court, well], { 0: [[3.5, 15.6], [33.4, 45]], 1: [[41, 63]], 2: [[0, 21.4]] });
    crest(nl, 3); crest(nl, 4); k.flat('zinc', court, 15.2); k.flat('zinc', well, 6.5); k.within({ x: -40.3, z: -103.5, r: Math.PI / 2 }, () => { k.walls('roofGlass', rect(27, 13.4), 15.2, 18.9); k.roof('roofGlass', 27.8, 14.2, 18.9, 2.9, { gable: 'zinc', eave: true }); });
    k.within({ x: -34, z: -128.75, r: 1.75 * Math.PI / 180 }, () => { for (const x of [-15.1, 14.9]) k.within({ x, z: -1.05 }, () => avant(11.4)); });
    pavilion(-20.3, -75.6, [undefined, 1, 1, undefined]);

    // ---- Hôtel des Fermes, today the customs house, south of the square, round an open yard.
    const sl = block(SOUTH, 'ffffffffrff', [], { 3: [[20.4, 41]], 4: [[0, 20.6]] }); crest(sl, 3); crest(sl, 2);
    pavilion(-26, 61.3, [1, 1, undefined, undefined]);
    k.prism('stone', [[-64.6, 70.4], [-52, 70.4], [-54.5, 79.4], [-59.4, 79.4]], 0, 8, { cap: 'slate' }); k.prism('stone', [[-59.2, 79.4], [-55.6, 79.4], [-58, 104.4], [-62.5, 104.4]], 0, 6.8, { cap: 'zinc' }); k.within({ x: -47.6, z: 109.6 }, () => { k.walls('stone', rect(30, 10), 0, 7.4, (i, L) => (i === 0 ? at(L, 7, 1).map((u) => ({ u, w: 2.2, y0: 0, y1: 4, arch: true })) : [])); k.roof('slate', 30, 10.8, 7.4, 2.5, { gable: 'stone', eave: true }); });

    // ---- Central pavilion between the two streets, at the head of the square.
    const C = [[-90, -18.5], [-80.6, -16.4], [-81.1, -2.9], [-92, -1]], tail = [[-100.4, -8.8], [-92, -6.9], [-92, -1], [-104.8, 1.4]];
    k.walls('stone', C, 0, CORNICE, (i, L) => (i === 1 ? at(L, 3, 1.4).flatMap((u, j) => (j === 1 ? [{ u, w: 2.1, y0: 6.9, y1: 12, arch: true, depth: .58, side: 'trim', mull: 1 }, { u, w: 1.5, y0: 13, y1: 14.5, arch: .74, depth: .35, side: 'trim' }] : bay(u).slice(1))) : i === 3 ? [] : at(L, i ? 3 : 2, .8).flatMap(bay)), { keep: true });
    k.band('trim', C, CORNICE, TOP, .75, { under: true }); if (near) k.band('trim', C, 6.1, 6.55, .3); k.walls('trim', C, TOP, 18.9, (i, L) => (i === 1 || i === 3 ? [] : at(L, 3, .5).map((u) => ({ u, w: 2.2, y0: 17.95, y1: 18.65, depth: .25, glass: 'shade' }))), { keep: true });
    const c = [.45, 3.5, 5.3].map((d) => inset(C, [d, d, d, d])); k.flat('trim', C, 18.9, true, [[...c[0]].reverse()]); k.loft('slate', c[0], 18.9, c[1], 23.8); k.loft('slate', c[1], 23.8, c[2], 25.2); k.flat('slate', c[2], 25.2); k.band('zinc', c[1], 23.7, near ? 24.05 : 24.3, near ? .25 : .6, { under: true });
    on(C[1], C[2], (L) => k.within({ x: L / 2, z: -1.05 }, () => { avant(L - 1); for (const x of [-1.9, 1.9]) { k.block('zinc', [x, 22, 4], [1.5, 1.7, 2.4], { skip: 'bs' }); k.quad('glass', [x - .4, 21.6, 2.8 - (near ? .28 : .62)], [x + .4, 21.6, 2.8 - (near ? .28 : .62)], [x + .4, 22.5, 2.8 - (near ? .28 : .62)], [x - .4, 22.5, 2.8 - (near ? .28 : .62)], [0, 0, -1]); } }));
    for (const [x, z] of [[-89.3, -16.6], [-90.4, -2.6]]) k.block('stone', [x, 22.6, z], [1.8, 8, 1.4]); lantern(-85.7, -9.7, 25.2);
    k.walls('stone', tail, 0, 19.5, (i, L) => (i === 2 ? at(L, 3, .8).flatMap(plain) : []), { keep: true }); { const t = inset(tail, [2.4, .3, 2.4, .5]); tail.forEach((p, i) => { const n = (i + 1) % 4, q = tail[n]; k.quad('slate', [p[0], 19.5, p[1]], [q[0], 19.5, q[1]], [t[n][0], 21.9, t[n][1]], [t[i][0], 21.9, t[i][1]], [q[1] - p[1], .5, p[0] - q[0]]); }); k.flat('zinc', t, 21.9); }

    // ---- Fountain of the Three Graces: round basin, bowl on a pedestal, three figures under a small cup.
    k.within({ x: -24.4, z: -7.4 }, () => {
      const s = near ? 28 : 12, t = near ? 16 : 8; k.lathe('trim', 0, 0, [[6.7, 0], [6.5, .3], [6.3, .4], [6.3, 1], [6.5, 1.1], [6.4, 1.25], [5.9, 1.25], [5.9, .9]], s, { facet: true, crisp: true }); k.lathe('water', 0, 0, [[5.9, .95], [0, .95]], s, { crisp: true });
      k.lathe('trim', 0, 0, [[2, .95], [2, 1.5], [1.5, 1.9], [1.35, 3.1], [1.1, 3.4]], 8, { facet: true }); k.lathe('bronze', 0, 0, [[1.1, 3.4], [2.4, 3.8], [3.1, 4.3], [3.2, 4.6], [2.9, 4.6], [2.8, 4.45]], t); k.lathe('water', 0, 0, [[2.85, 4.5], [0, 4.5]], t, { crisp: true });
      k.lathe('trim', 0, 0, [[1, 4.5], [1, 4.9], [.8, 5.1], [.8, 5.7], [.95, 5.85], [0, 5.85]], 8, { facet: true }); k.lathe('bronze', 0, 0, [[.3, 5.85], [.22, 8.6], [.75, 8.95], [.8, 9.1], [.3, 9.2], [.12, 9.5], [0, 9.7]], near ? 10 : 6);
      for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + .4; k.lathe('bronze', Math.cos(a) * .5, Math.sin(a) * .5, [[.42, 5.85], [.36, 6.6], [.27, 7.15], [.36, 7.6], [.14, 7.9], [.2, 8.1], [0, 8.35]], near ? 8 : 5); }
      if (near) for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + 1.4; k.lathe('bronze', Math.cos(a) * 1.7, Math.sin(a) * 1.7, [[.6, 1.5], [.5, 2.3], [.25, 2.8], [0, 3]], 6); }
    });
  });
  return k.finish();
}
