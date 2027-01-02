// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, outward } from './brussels-airport-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** The departures front, set out from the mapped outline: X runs south-south-east along it, +Z west-south-west (outwards). */
export const FRAME = { x: -13.3, z: -35.6, r: 61.65 * deg };

/** Non-overlapping roof blocks in the set-out frame: [u0, u1, v0, v1, height]. */
export const BLOCKS = [
  [0, 200, -42, 3, 21], [200, 203, -41, 3, 10], [-40, 0, -42, -12, 21],
  [-40, 30, -60, -42, 16], [30, 110, -60, -42, 15], [110, 126, -60, -42, 20], [126, 218, -60, -42, 17],
  [-40, 100, -77, -60, 30], [100, 126, -75, -60, 13], [126, 218, -75, -60, 22],
  [126, 153, -116, -75, 23], [153, 219, -114, -75, 24.5],
  [-40, 20, -106, -77, 21.5], [-80, 16, -119, -106, 26], [-100, -80, -119, -106, 21], [-59, -44, -143, -119, 16],
  [-100, -40, -62, -12, 21], [-100, -40, -77, -62, 25], [-100, -40, -106, -77, 21],
  [-129, -100, -119, -41, 10], [-129, -59, -143, -119, 6],
  [0, 30, -40, -28, 26.5], [90, 110, -28, -16, 25.8],
];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { frame: 'clad', metal: 'frame', soffit: 'dark', asphalt: 'concrete', concrete: 'stone', dark: 'roof' } }), { near } = k;
  const H = SPEC.hall, DK = SPEC.deck;
  /** Square-section member from p to q. */
  const beam = (mat, p, q, t) => {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d), e = d.map((v) => v / l);
    const up = Math.abs(e[1]) > .99 ? [1, 0, 0] : [0, 1, 0], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const a0 = cr(e, up), al = Math.hypot(...a0), a = a0.map((v) => v / al * t / 2), b = cr(e, a);
    const at = (o, s, r) => [0, 1, 2].map((i) => o[i] + a[i] * s + b[i] * r);
    for (const [s0, r0, s1, r1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) k.quad(mat, at(p, s0, r0), at(p, s1, r1), at(q, s1, r1), at(q, s0, r0), [0, 1, 2].map((i) => a[i] * (s0 + s1) + b[i] * (r0 + r1)));
  };
  const span = (u0, u1, pitch) => { const n = Math.max(1, Math.round((u1 - u0) / pitch)); return Array.from({ length: n }, (_, i) => [u0 + i * (u1 - u0) / n, u0 + (i + 1) * (u1 - u0) / n]); };
  const glazing = (L, y0, y1, pitch, rows, pier = .28) => span(0, L, pitch).flatMap(([a, b]) => span(y0, y1, (y1 - y0) / rows).map(([p, q]) => ({ u: (a + b) / 2, w: b - a - pier, y0: p + .12, y1: q - .12, depth: .2, side: 'frame' })));

  k.within(FRAME, () => {
    // ---- Flat-roofed masses: a height map of rectangles, walls only where a step shows.
    const us = [...new Set(BLOCKS.flatMap((b) => [b[0], b[1]]))].sort((a, b) => a - b), vs = [...new Set(BLOCKS.flatMap((b) => [b[2], b[3]]))].sort((a, b) => a - b);
    const hAt = (u, v) => { let h = 0; for (const b of BLOCKS) if (u > b[0] && u < b[1] && v > b[2] && v < b[3]) h = Math.max(h, b[4]); return h; };
    const cell = us.slice(1).map((u, i) => vs.slice(1).map((v, j) => hAt((us[i] + u) / 2, (vs[j] + v) / 2)));
    for (let i = 0; i < us.length - 1; i++) for (let j = 0; j < vs.length - 1; j++) if (cell[i][j]) k.quad('roof', [us[i], cell[i][j], vs[j]], [us[i + 1], cell[i][j], vs[j]], [us[i + 1], cell[i][j], vs[j + 1]], [us[i], cell[i][j], vs[j + 1]], [0, 1, 0]);
    const G = (i, j) => (i < 0 || j < 0 || i >= us.length - 1 || j >= vs.length - 1 ? 0 : cell[i][j]);
    /** One straight step wall, a → c with the outside on the left. */
    const step = (a, c, lo, hi) => {
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]);
      // The departures front (v = 3) is built on its own.
      if (a[1] === 3 && c[1] === 3 && Math.min(a[0], c[0]) >= -.1 && Math.max(a[0], c[0]) <= 200.1) return;
      const mat = hi > 27 ? 'frame' : 'clad', list = [];
      if (L > 6) for (let y = Math.max(lo, 1) + 1; y + 2.6 <= hi - .6; y += 4.2) {
        for (const [p, q] of span(1, L - 1, near ? 4.2 : 12.6)) list.push({ u: (p + q) / 2, w: q - p - (near ? .7 : 1.4), y0: y, y1: y + 2, depth: .25, side: 'frame' });
      }
      k.wall(mat, a, c, lo, hi, list);
      if (near && hi > 12 && hi - lo > 3 && L > 3) { const d = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], o = [d[1] * .4, -d[0] * .4]; beam('frame', [a[0] + o[0], hi - .15, a[1] + o[1]], [c[0] + o[0], hi - .15, c[1] + o[1]], .34); }
    };
    // Edges between cells, merged while the two heights stay the same.
    const runs = (n, m, sample, emit) => { for (let i = 0; i <= n; i++) { let from = 0, key = null; for (let j = 0; j <= m; j++) { const s = j < m ? sample(i, j) : null, next = s && s[0] !== s[1] ? s.join() : null; if (next !== key) { if (key) emit(i, from, j, ...key.split(',').map(Number)); from = j; key = next; } } } };
    runs(us.length - 1, vs.length - 1, (i, j) => [G(i - 1, j), G(i, j)], (i, j0, j1, w, e) => { if (w > e) step([us[i], vs[j0]], [us[i], vs[j1]], e, w); else step([us[i], vs[j1]], [us[i], vs[j0]], w, e); });
    runs(vs.length - 1, us.length - 1, (j, i) => [G(i, j - 1), G(i, j)], (j, i0, i1, n, s) => { if (n > s) step([us[i1], vs[j]], [us[i0], vs[j]], s, n); else step([us[i0], vs[j]], [us[i1], vs[j]], n, s); });

    // ---- Departures front: arrivals glazing below the deck, the tall curtain wall above it.
    const L = 118, S1 = 200, front = [
      ...glazing(L, .2, 7.6, near ? 5 : 10, near ? 2 : 1, near ? .5 : 1),
      ...glazing(L, DK + .1, 14.2, near ? 3.2 : 9.6, 1, near ? .2 : .5),
      ...glazing(L, 15.9, H - .5, near ? 3.2 : 9.6, near ? 3 : 1, near ? .18 : .5),
    ];
    k.wall('frame', [L, 3], [0, 3], 0, H, front);
    // South of the glass hall the older stone front: one long band of windows between grey piers, solid stone at both ends.
    const SV = 3.7, ST = 22.3, SL = S1 - L, band = span(9.5, SL - 5, near ? 1.62 : 9.72);
    k.wall('stone', [S1, SV], [L, SV], 0, ST, [...glazing(SL, .2, 7.6, near ? 5 : 10, near ? 2 : 1, near ? .5 : 1), ...glazing(SL, DK + .1, 12.8, near ? 4.1 : 10.2, 1, near ? .3 : .6), ...band.map(([a, c]) => ({ u: (a + c) / 2, w: c - a - (near ? .5 : .8), y0: 16.9, y1: 19.9, depth: .3, side: 'clad' }))]);
    for (const [u, q] of [[L, -1], [S1, 1]]) { k.quad('stone', [u, 0, 3], [u, 0, SV], [u, ST, SV], [u, ST, 3], [q, 0, 0]); k.quad('stone', [u, H, 2.5], [u, H, 3], [u, ST, 3], [u, ST, 2.5], [q, 0, 0]); }
    k.quad('stone', [L, ST, 2.5], [S1, ST, 2.5], [S1, ST, SV], [L, ST, SV], [0, 1, 0]); k.quad('stone', [L, H, 2.5], [S1, H, 2.5], [S1, ST, 2.5], [L, ST, 2.5], [0, 0, -1]);
    k.block('clad', [L + 5 + (SL - 14.5) / 2, 16.6, SV + .06], [SL - 14.5, .5, .3], { skip: 'n' });

    // ---- Elevated drop-off deck on round columns, with its parapet.
    const D0 = .1, D1 = 200, W = 16;
    k.quad('asphalt', [D0, DK, 3], [D1, DK, 3], [D1, DK, W], [D0, DK, W], [0, 1, 0]);
    k.quad('soffit', [D0, DK - 1, 3], [D1, DK - 1, 3], [D1, DK - 1, W], [D0, DK - 1, W], [0, -1, 0]);
    k.quad('concrete', [D0, DK - 1, W], [D1, DK - 1, W], [D1, DK, W], [D0, DK, W], [0, 0, 1]);
    for (const [u, s] of [[D0, -1], [D1, 1]]) k.quad('concrete', [u, DK - 1, 3], [u, DK - 1, W], [u, DK, W], [u, DK, 3], [s, 0, 0]);
    k.block('concrete', [(D0 + D1) / 2, DK + .55, W - .3], [D1 - D0, 1.1, .4]);
    if (near) k.block('metal', [(D0 + D1) / 2, DK + 1.35, W - .3], [D1 - D0, .12, .16], { skip: '' });
    if (near) for (let u = 2; u < D1; u += 4) k.block('metal', [u, DK + 1.2, W - .3], [.12, .2, .12], { skip: 'bt' });
    for (let u = 4; u < D1; u += near ? 12 : 24) k.lathe('concrete', u, W - 1.4, [[.55, 0], [.55, DK - 1]], near ? 10 : 5);

    // ---- The long canopy: thick wing with a rounded nose, following the mapped canopy edge.
    const edge = (u) => 9.6 + 3 * u / 199;
    const C0 = .2, C1 = 199;
    const prof = (u) => { const e = edge(u); return [[3, 12.7], [e - 4.6, 12.9], [e - 1.7, 13.9], [e, 15.2], [e - .5, 15.9], [e - 2.8, 16.2], [3, 16.35]]; };
    const pa = prof(C0), pb = prof(C1), mats = ['soffit', 'soffit', 'soffit', 'metal', 'frame', 'frame'];
    for (let i = 0; i < pa.length - 1; i++) k.quad(mats[i], [C0, pa[i][1], pa[i][0]], [C1, pb[i][1], pb[i][0]], [C1, pb[i + 1][1], pb[i + 1][0]], [C0, pa[i + 1][1], pa[i + 1][0]], [0, i < 3 ? -1 : 1, i === 2 || i === 3 ? .8 : .05]);
    for (const [u, p, s] of [[C0, pa, -1], [C1, pb, 1]]) k.poly('metal', p.map(([v, y]) => [u, y, v]), [s, 0, 0]);

    // ---- Steel gear above the canopy: a bracket box on the glass and a pair of inclined struts down to the wing.
    for (let u = 8; u < 196; u += near ? 12 : 24) {
      const x = Math.min(u, 184), e = edge(x);
      if (u > 186) continue;
      k.block('dark', [x, 20.1, 4.6], [2.4, 1.1, 3.2], { skip: '' });
      for (const s of [-1, 1]) beam('metal', [x + s * .7, 20, 5.7], [x + s * 3.4, 15.9, e - 1.6], near ? .34 : .5);
      if (near) beam('metal', [x, 20, 6], [x, 16, e - 1], .22);
    }
    // Roof edge and guard rail along the top of the glass.
    if (near) k.block('metal', [L / 2, H + .2, 3.3], [L, .4, .6], { skip: '' });
    k.block('metal', [L / 2, H + 1.3, 3], [L, .14, .14], { skip: '' });
    for (let u = 1; u < L; u += near ? 3.2 : 19) k.block('metal', [u, H + .82, 3], [.12, .85, .12], { skip: 'bt' });

    // ---- White entrance pods on the deck (no lettering).
    for (const u of [24, 72, 132]) {
      const hw = 7.5, v0 = 3.2, v1 = 7.6, y0 = DK, y1 = DK + 3.9, r = .9;
      const ring = [[-hw + r, y0], [hw - r, y0], [hw, y0 + r], [hw, y1 - r], [hw - r, y1], [-hw + r, y1], [-hw, y1 - r], [-hw, y0 + r]].map(([a, y]) => [u + a, y]);
      ring.forEach(([a, y], i) => { const [b, z] = ring[(i + 1) % ring.length]; if (y === y0 && z === y0) return; k.quad('metal', [a, y, v0], [b, z, v0], [b, z, v1], [a, y, v1], [z - y, a - b, 0]); });
      k.poly('metal', ring.map(([a, y]) => [a, y, v1]), [0, 0, 1]);
      // Window and door stand proud as solid frames, clear of the pod's face.
      k.block('glass', [u - 2.8, DK + 1.95, v1 + .3], [4.4, 2.1, .6], { skip: 'nb' });
      k.block('dark', [u + 3.5, DK + 1.47, v1 + .3], [3.8, 2.9, .6], { skip: 'nb' });
    }

    // ---- Glazed ridge roof over the inner street (mapped as glass).
    const u0 = -79.5, u1 = 19, z0 = -93.5, z1 = -78.5, zm = (z0 + z1) / 2, base = (z) => (z < -77 ? 21.6 : 21);
    for (const [a, b] of span(u0, u1, near ? 6 : 16)) {
      const top = 25.8;
      k.quad('glass', [a + .2, base(z0), z0], [b - .2, base(z0), z0], [b - .2, top, zm], [a + .2, top, zm], [0, 1, -1]);
      k.quad('glass', [a + .2, base(z1), z1], [b - .2, base(z1), z1], [b - .2, top, zm], [a + .2, top, zm], [0, 1, 1]);
      for (const [p, q] of [[a, a + .2], [b - .2, b]]) for (const z of [z0, z1]) k.quad('metal', [p, base(z), z], [q, base(z), z], [q, top, zm], [p, top, zm], [0, 1, z < zm ? -1 : 1]);
    }
    for (const [u, s] of [[u0, -1], [u1, 1]]) k.poly('frame', [[u, base(z0), z0], [u, base(z1), z1], [u, 25.8, zm]], [s, 0, 0]);

    // ---- Roof plant.
    for (const [u, v, w, d, y, h] of [[20, -18, 22, 9, H, 2.2], [62, -20, 16, 8, H, 1.6], [128, -18, 24, 10, H, 2.4], [165, -28, 14, 9, H, 1.8], [50, -68, 30, 7, 30, 1.6], [150, -92, 26, 14, 24.5, 2], [190, -95, 30, 16, 24.5, 1.8], [-70, -40, 20, 12, 21, 2]]) k.block('clad', [u, y + h / 2, v], [w, h, d]);

    // ---- Octagonal glass-and-stone pavilion at the north end of the front.
    k.within({ x: -16.3, z: 4 }, () => {
      const oct = (apothem) => outward(circle(apothem / Math.cos(22.5 * deg), 8, 0, 0, 22.5 * deg));
      const low = oct(15.4), mid = oct(15.9), top = oct(12);
      k.walls('stone', low, 0, 18.5, (i, len) => (i % 2 ? glazing(len, 1, 17.4, near ? 3 : 6, near ? 4 : 2, near ? .35 : .9).map((o) => ({ ...o, u: o.u })) : [
        ...[3.2, len - 3.2].flatMap((u) => [1, 7, 13].map((y) => ({ u, w: 2.2, y0: y, y1: y + 4.4, depth: .25, side: 'frame' }))),
      ]), { keep: true });
      k.band('stone', low, 18.5, 19.3, .7, { under: true, lid: true });
      // Blue glass attic leaning back, with its white ribs.
      const base = oct(15.4);
      k.loft('glass', base, 19.3, top, 23.6);
      base.forEach((p, i) => { const q = base[(i + 1) % 8], a = top[i], b = top[(i + 1) % 8]; const n = near ? 4 : 1; for (let j = 0; j < n; j++) { const t = j / n, from = [p[0] + (q[0] - p[0]) * t, 19.35, p[1] + (q[1] - p[1]) * t], to = [a[0] + (b[0] - a[0]) * t, 23.65, a[1] + (b[1] - a[1]) * t], out = Math.hypot(from[0], from[2]); beam('metal', [from[0] * (1 + .2 / out), from[1] + .1, from[2] * (1 + .2 / out)], [to[0] * (1 + .2 / out), to[1] + .1, to[2] * (1 + .2 / out)], j ? .2 : .42); } });
      k.band('metal', top, 23.6, 24.2, .5, { under: true, lid: true });
      k.walls('stone', oct(8), 24.2, 26.6, null, {}); k.flat('roof', oct(8), 26.6);
      k.walls('clad', oct(5), 26.6, 28.4, null, {}); k.flat('roof', oct(5), 28.4);
    });
  });
  return k.finish();
}
