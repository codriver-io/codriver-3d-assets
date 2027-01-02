// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './matmut-atlantique-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the centre of the pitch is (0, 0), X across it, Z along it (104 m from goal to goal).
const HX = 98, HZ = 117, OPEN = 58.8, EDGE = 37.3, FALL = 6, DECK = 3.8, STAIR = 6.6;
const mix = (a, b, t) => a + (b - a) * t;
/** Roof surface at `inset` metres from its edge. */
const roofAt = (inset) => EDGE - FALL * inset / OPEN;
const ceiling = (inset) => roofAt(inset) - mix(1.5, 2.2, inset / OPEN);
// Leaning underside of the stands: [half width, half length, corner radius, height].
const LOW = [77, 96, 30, 14.4], TOP = [91, 110, 38, 32.8];
const lean = (f) => LOW.map((v, i) => mix(v, TOP[i], f));

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { box: 'glass', step: 'aisle', line: 'aisle', mark: 'white' }, far: { box: 'glass', column: 'white', step: 'concrete', aisle: 'concrete', grass2: 'grass', mark: 'white', line: 'roofIn', under: 'soffit', seat: 'roofIn', lamp: 'white' } }), { near } = k;
  const box = (x, z) => rect(2 * x, 2 * z);
  /** Rounded rectangle, clockwise from above from the north-west; equal point counts so rings can be joined. */
  const round = ([hx, hz, r], c = near ? 7 : 3, a = near ? 10 : 2, b = near ? 12 : 3) => {
    const X = hx - r, Z = hz - r, out = [];
    // [corner centre, first angle, end of the straight side that follows, its pieces]
    for (const [cx, cz, t0, e, n] of [[-X, -Z, 2, [X, -hz], a], [X, -Z, 3, [hx, Z], b], [X, Z, 0, [-X, hz], a], [-X, Z, 1, [-hx, -Z], b]]) {
      for (let i = 0; i <= c; i++) { const t = (t0 + i / c) * Math.PI / 2; out.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); }
      const p = out.at(-1); for (let i = 1; i < n; i++) out.push([mix(p[0], e[0], i / n), mix(p[1], e[1], i / n)]);
    }
    return out;
  };
  /** Surface between two such rings; `side` 1 faces out, -1 in; `up` tilts it up (or down). */
  const sheet = (mat, A, ya, B, yb, side, up = 0) => A.forEach((p, i) => { const j = (i + 1) % A.length, q = A[j], d = [q[1] - p[1], p[0] - q[0]], l = Math.hypot(...d) || 1; k.quad(mat, [p[0], ya, p[1]], [q[0], ya, q[1]], [B[j][0], yb, B[j][1]], [B[i][0], yb, B[i][1]], [side * d[0] / l, up, side * d[1] / l]); });

  k.within({ x: -24.2, z: -5.6, r: -4.5 * Math.PI / 180 }, () => {
    // Roof: one shallow funnel, marked out by two thin lines; glazed inner strip round the opening.
    const ring = (inset) => box(HX - inset, HZ - inset), cuts = [[0, 10, 'roof'], [10, 11, 'line'], [11, 43, 'roof'], [43, 44, 'line'], [44, OPEN, 'roofIn']];
    for (const [a, b, mat] of cuts) sheet(mat, ring(a), roofAt(a), ring(b), roofAt(b), 0, 1);
    sheet('soffit', ring(0), ceiling(0), ring(OPEN), ceiling(OPEN), 0, -1);
    sheet('white', ring(0), ceiling(0), ring(0), roofAt(0), 1); sheet('white', ring(OPEN), ceiling(OPEN), ring(OPEN), roofAt(OPEN), -1);
    if (near) for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = (t, o) => [sx * (HX - t + o), roofAt(t) + .26, sz * (HZ - t - o)]; k.quad('line', p(11, -.45), p(43, -.45), p(43, .45), p(11, .45), [0, 1, 0]); }
    // Solar panels on the north slope.
    { const lift = near ? .4 : .7, z0 = -91.5, z1 = -77, y = (z) => roofAt(HZ + z) + lift, n = near ? 4 : 1, x0 = -31, w = 57 / n; for (let i = 0; i < n; i++) { const a = x0 + i * w + (near ? .6 : 0), b = x0 + (i + 1) * w - (near ? .6 : 0); k.quad('panel', [a, y(z0), z0], [b, y(z0), z0], [b, y(z1), z1], [a, y(z1), z1], [0, 1, 0]); k.quad('panel', [a, y(z0) - lift, z0], [b, y(z0) - lift, z0], [b, y(z0), z0], [a, y(z0), z0], [0, 0, -1]); k.quad('panel', [a, y(z1) - lift, z1], [b, y(z1) - lift, z1], [b, y(z1), z1], [a, y(z1), z1], [0, 0, 1]); for (const [x, s] of [[a, -1], [b, 1]]) k.quad('panel', [x, y(z0) - lift, z0], [x, y(z1) - lift, z1], [x, y(z1), z1], [x, y(z0), z0], [s, 0, 0]); } }

    // Platform with full-length stairs on the two long sides.
    const PX = HX + 1, PZ = HZ - 4, hole = round([60, 79, 22]); k.flat('concrete', box(PX, PZ), DECK, true, [[...hole].reverse()]);
    for (const s of [-1, 1]) { k.quad('concrete', [-PX, 0, s * PZ], [PX, 0, s * PZ], [PX, DECK, s * PZ], [-PX, DECK, s * PZ], [0, 0, s]);
      const n = near ? 9 : 4, run = STAIR / n, rise = DECK / n; for (let i = 0; i < n; i++) { const x = PX + STAIR - i * run, y = i * rise; k.quad('step', [s * x, y, -PZ], [s * x, y, PZ], [s * x, y + rise, PZ], [s * x, y + rise, -PZ], [s, 0, 0]); if (i < n - 1) k.quad('concrete', [s * x, y + rise, -PZ], [s * x, y + rise, PZ], [s * (x - run), y + rise, PZ], [s * (x - run), y + rise, -PZ], [0, 1, 0]); else k.quad('concrete', [s * x, DECK, -PZ], [s * x, DECK, PZ], [s * PX, DECK, PZ], [s * PX, DECK, -PZ], [0, 1, 0]); for (const e of [-1, 1]) k.quad('concrete', [s * x, 0, e * PZ], [s * (x - run), 0, e * PZ], [s * (x - run), y + rise, e * PZ], [s * x, y + rise, e * PZ], [0, 0, e]); } }

    // Outside of the bowl: glazed foyer, waving ribbon, leaning underside, rim.
    const foyer = round([75, 94, 29]); sheet('glass', foyer, DECK, foyer, 11.4, 1);
    const piers = near ? 88 : 36, along = (R, t) => { const lens = R.map((p, i) => { const q = R[(i + 1) % R.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), L = lens.reduce((a, b) => a + b, 0); let d = ((t % 1) + 1) % 1 * L, i = 0; while (d > lens[i]) d -= lens[i++]; const p = R[i], q = R[(i + 1) % R.length], f = d / lens[i]; return [mix(p[0], q[0], f), mix(p[1], q[1], f), Math.atan2(q[1] - p[1], q[0] - p[0])]; };
    for (let i = 0; i < piers; i++) { const [x, z, r] = along(foyer, (i + .5) / piers), w = near ? 1.1 : 2.2, d = near ? .7 : 1.5; k.within({ x, z, r }, () => k.block('white', [0, (DECK + 11.4) / 2, -d / 2], [w, 11.4 - DECK, d], { skip: 'bst' })); }
    // Ribbon of kiosks: its outline swings in and out between the columns.
    const W = near ? 144 : 64, base = round([87, 106, 36], 12, 24, 28), wave = Array.from({ length: W }, (_, i) => { const [x, z, r] = along(base, i / W), a = 1.9 * Math.sin(i / W * Math.PI * 2 * 24 * (near ? 1 : 2 / 3)); return [x + a * Math.sin(r), z - a * Math.cos(r)]; }), core = Array.from({ length: W }, (_, i) => along(round([74.5, 93.5, 29], 12, 24, 28), i / W).slice(0, 2)), YR = [11.4, 15.6];
    sheet('white', wave, YR[0], wave, YR[1], 1); sheet('under', core, YR[0], wave, YR[0], 0, -1); sheet('roof', core, YR[1], wave, YR[1], 0, 1);
    const lo = round(LOW), hi = round(TOP), rim = TOP[3] + 1.1; sheet('under', lo, LOW[3], hi, TOP[3], 1, -.7); sheet('white', hi, TOP[3], hi, rim, 1);
    // Raking beams under the stands, one every few metres.
    const M = near ? 104 : 52; for (let i = 0; i < M; i++) { const [x0, z0] = along(round(lean(.07)), (i + .5) / M), [x1, z1, r] = along(hi, (i + .5) / M), c = Math.cos(r), s = Math.sin(r), w = near ? .4 : .8, d = near ? .8 : 1, y0 = lean(.07)[3], y1 = TOP[3], n = [s * d * .8, -d * .6, -c * d * .8], P = (x, y, z, e, o) => [x + c * e * w + n[0] * o, y + n[1] * o, z + s * e * w + n[2] * o];
      k.quad('soffit', P(x0, y0, z0, -1, 1), P(x0, y0, z0, 1, 1), P(x1, y1, z1, 1, 1), P(x1, y1, z1, -1, 1), n); for (const e of [-1, 1]) k.quad('soffit', P(x0, y0, z0, e, 0), P(x0, y0, z0, e, 1), P(x1, y1, z1, e, 1), P(x1, y1, z1, e, 0), [e * c, 0, e * s]); }

    // Inside: lower tier, two glazed box levels, upper tier with a line of lamps under the roof.
    const A = round([40.5, 58.5, 5]), B = round([64, 83, 24]), C = round([66, 85, 25]), D = round([90, 109, 37.5]), y = [1.2, 12.2, 17.2, 31.8];
    sheet('white', A, .1, A, y[0], -1); sheet('seat', A, y[0], B, y[1], -1, 1.6); sheet('box', B, y[1], B, 16.2, -1); sheet('white', C, 16.2, C, y[2], -1); sheet('soffit', C, 16.2, B, 16.2, 0, -1); sheet('seat', C, y[2], D, y[3], -1, 1.4); sheet('white', D, y[3], D, rim, -1); sheet('white', D, rim, hi, rim, 0, 1);
    const slab = round([63, 82, 23.5]); sheet('white', slab, 13.9, slab, 14.6, -1); sheet('white', slab, 14.6, B, 14.6, 0, 1); sheet('white', slab, 13.9, B, 13.9, 0, -1);
    const lamps = round([89.4, 108.4, 37.2]); sheet('lamp', lamps, 32.6, lamps, 33.2, -1); sheet('lamp', lamps, 33.2, D, 33.2, 0, 1); sheet('lamp', lamps, 32.6, D, 32.6, 0, -1);
    // Aisles cut the seats into blocks.
    const n = near ? 56 : 28; for (let i = 0; i < n; i++) for (const [P, Q, y0, y1] of [[A, B, y[0], y[1]], [C, D, y[2], y[3]]]) { const t = (i + .5) / n, f = near ? [.02, .98] : [.05, .95], g = near ? .3 : .65, [ax, az] = along(P, t), [bx, bz, r] = along(Q, t), c = Math.cos(r), s = Math.sin(r), w = near ? .55 : 1.1, at = (q, e) => [mix(ax, bx, q) + c * e * w, mix(y0, y1, q) + g, mix(az, bz, q) + s * e * w]; k.quad('aisle', at(f[0], -1), at(f[0], 1), at(f[1], 1), at(f[1], -1), [0, 1, 0]); }
    // Pitch.
    k.flat('grass', A, .1); const m = near ? 14 : 0; for (let i = 0; i < m; i += 2) k.quad('grass2', [-34, .36, -52.5 + i * 7.5], [34, .36, -52.5 + i * 7.5], [34, .36, -45 + i * 7.5], [-34, .36, -45 + i * 7.5], [0, 1, 0]);
    const mk = near ? .62 : .75, line = (x0, z0, x1, z1, w = near ? .14 : .4) => { const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), a = -dz / l * w, b = dx / l * w; k.quad('mark', [x0 - a, mk, z0 - b], [x0 + a, mk, z0 + b], [x1 + a, mk, z1 + b], [x1 - a, mk, z1 - b], [0, 1, 0]); };
    line(-34, 0, 34, 0); for (const s of [-1, 1]) { line(s * 34, -52.5, s * 34, 52.5); line(-34, s * 52.5, 34, s * 52.5); line(-20.16, s * 36, 20.16, s * 36); for (const x of [-20.16, 20.16]) line(x, s * 36, x, s * 52.5); if (near) { line(-9.16, s * 47, 9.16, s * 47); for (const x of [-9.16, 9.16]) line(x, s * 47, x, s * 52.5); for (const x of [-3.66, 3.66]) k.block('white', [x, 1.4, s * 52.6], [.16, 2.6, .16]); k.block('white', [0, 2.75, s * 52.6], [7.5, .16, .16], { skip: '' }); } }
    { const c = near ? 28 : 10; for (let i = 0; i < c; i++) { const a = i / c * Math.PI * 2, b = (i + 1) / c * Math.PI * 2; line(9.15 * Math.cos(a), 9.15 * Math.sin(a), 9.15 * Math.cos(b), 9.15 * Math.sin(b)); } }
    // Two video boards hang from the ends of the opening.
    for (const s of [-1, 1]) k.within({ x: s * 21, z: s * 60.5, r: s < 0 ? Math.PI : 0 }, () => { k.block('white', [0, 26.6, .5], [11, 5.4, 1.2], { skip: 't' }); const f = near ? -.45 : -.75; k.quad('box', [-5, 24.4, f], [5, 24.4, f], [5, 28.8, f], [-5, 28.8, f], [0, 0, -1]); });

    // The forest: rows of slim columns parallel to the edges, each standing until it meets the roof or the stands.
    const inside = (x, z, [hx, hz, r]) => { const a = Math.abs(x) - (hx - r), b = Math.abs(z) - (hz - r); return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };
    const post = (x, z) => { const inset = Math.min(HX - Math.abs(x), HZ - Math.abs(z)); let top = ceiling(inset); if (inside(x, z, TOP) < 0) { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const f = (a + b) / 2; if (inside(x, z, lean(f)) < 0) b = f; else a = f; } top = lean(b)[3] + .1; } const y0 = Math.abs(z) > PZ ? 0 : DECK, w = near ? .38 : .6; k.block('column', [x, (y0 + top) / 2, z], [w, top - y0, w], { skip: 'bt' }); };
    const rows = near ? [1, 5, 9.6, 14.2, 18.8] : [1, 7.5, 16], gap = near ? 4.68 : 7.7;
    rows.forEach((inset, j) => { const x = HX - inset, z = HZ - inset, nx = Math.round(2 * x / gap), nz = Math.round(2 * z / gap), o = j % 2 ? .5 : 0; for (const s of [-1, 1]) { for (let i = 0; i < nx; i++) post(s * (-x + (i + o) * 2 * x / nx), s * -z); for (let i = 0; i < nz; i++) post(s * x, s * (-z + (i + o) * 2 * z / nz)); } });
  });
  return k.finish();
}
