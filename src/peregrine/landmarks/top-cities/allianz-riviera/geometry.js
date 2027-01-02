// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './allianz-riviera-parts.js';
import { SPEC, PALETTES } from './config.js';

// Polar set-out round the middle of the pitch (X across it, Z along it). One table row per 10 degrees
// of a quarter: solar-panel edge, widest line of the envelope, height of that edge, height at the opening.
const EDGE = [87.3, 88.4, 91.3, 97.3, 103.1, 107.5, 108.5, 106.8, 104, 103], WIDE = [98, 98, 100.6, 106, 112, 115.8, 117.2, 116.1, 114.3, 113.6];
const HIGH = [40.5, 40.2, 39.2, 37.4, 35, 33.5, 33.5, 35.3, 36.8, 37.3], LIP = [34.6, 34.6, 34.4, 34, 33, 31.5, 31.3, 31.5, 32, 32.1];
const mix = (a, b, t) => a + (b - a) * t;
const table = (T) => (t) => { let d = Math.abs(((t * 180 / Math.PI) % 180 + 180) % 180); if (d > 90) d = 180 - d; const i = Math.min(8, Math.floor(d / 10)), f = d / 10 - i, p = (j) => T[j < 0 ? -j : j > 9 ? 18 - j : j], [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - e + f * (3 * (b - c) + e - a))); };
const [edge, wide, high, lip] = [EDGE, WIDE, HIGH, LIP].map(table);
const box = (hx, hz, n) => (t) => ((Math.abs(Math.cos(t)) / hx) ** n + (Math.abs(Math.sin(t)) / hz) ** n) ** (-1 / n);
const hole = box(39.5, 60.5, 7), pitch = box(37.5, 63, 9);
// Envelope section, from the panel edge over the shoulder and down to the podium.
const SKIN = [[(t) => edge(t), (t) => high(t)], [(t) => mix(edge(t), wide(t), .55), (t) => high(t) - 2], [(t) => wide(t) - 1.2, (t) => high(t) - 6.8], [(t) => wide(t), (t) => mix(6, high(t), .56)], [(t) => wide(t) - 1.8, (t) => mix(6, high(t), .28)], [(t) => wide(t) - 5.2, () => 6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'roof', mark: 'roof', dark: 'glass', grass2: 'grass' } }), { near } = k, PI = Math.PI, N = near ? 96 : 48;
  const th = (i, n = N) => i / n * 2 * PI, val = (f, t) => (typeof f === 'function' ? f(t) : f), at = (R, Y, t) => { const r = val(R, t); return [r * Math.cos(t), val(Y, t), r * Math.sin(t)]; };
  /** Ring of quads between two polar lines; `out` 1 faces outwards, -1 inwards, `up` adds a vertical lean to the facing. */
  const sheet = (mat, Ra, Ya, Rb, Yb, out, up = 0, n = N) => { for (let i = 0; i < n; i++) { const s = th(i, n), e = th(i + 1, n), m = th(i + .5, n); k.quad(mat, at(Ra, Ya, s), at(Ra, Ya, e), at(Rb, Yb, e), at(Rb, Yb, s), [out * Math.cos(m), up, out * Math.sin(m)]); } };
  /** Flat steel strip from p to q, `by` proud of a surface with normal n. */
  const strip = (mat, p, q, n, w, by) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], s = [n[1] * d[2] - n[2] * d[1], n[2] * d[0] - n[0] * d[2], n[0] * d[1] - n[1] * d[0]], l = Math.hypot(...s) / (w / 2), o = (a, e) => a.map((v, i) => v + n[i] * by + e * s[i] / l); k.quad(mat, o(p, -1), o(p, 1), o(q, 1), o(q, -1), n); };
  const skin = (j, t) => at(SKIN[j][0], SKIN[j][1], t);
  const normal = (j, t) => { const [a, b] = [skin(j, t), skin(j + 1, t)], dr = Math.hypot(b[0], b[2]) - Math.hypot(a[0], a[2]), dy = b[1] - a[1], l = Math.hypot(dr, dy); return [-dy / l * Math.cos(t), dr / l, -dy / l * Math.sin(t)]; };

  k.within({ r: -8 * PI / 180 }, () => {
    // ---- Pitch.
    const mown = near ? [0, 2, 4, 6, 8, 10, 12].map((i) => [[-34, -52.5 + i * 7.5], [34, -52.5 + i * 7.5], [34, -45 + i * 7.5], [-34, -45 + i * 7.5]]) : [];
    k.flat('grass', Array.from({ length: N }, (_, i) => { const p = at(pitch, 0, th(i)); return [p[0], p[2]]; }), .1, true, mown);
    mown.forEach((r) => k.flat('grass2', r, .1));
    const line = (x0, z0, x1, z1) => strip('mark', [x0, 0, z0], [x1, 0, z1], [0, 1, 0], near ? .3 : .8, near ? .62 : .75);
    line(-34, 0, 34, 0); for (const s of [-1, 1]) { line(s * 34, -52.5, s * 34, 52.5); line(-34, s * 52.5, 34, s * 52.5); line(-20.16, s * 36, 20.16, s * 36); for (const x of [-20.16, 20.16]) line(x, s * 36, x, s * 52.5); if (near) { line(-9.16, s * 47, 9.16, s * 47); for (const x of [-9.16, 9.16]) line(x, s * 47, x, s * 52.5); } }
    { const c = near ? 28 : 10; for (let i = 0; i < c; i++) line(9.15 * Math.cos(th(i, c)), 9.15 * Math.sin(th(i, c)), 9.15 * Math.cos(th(i + 1, c)), 9.15 * Math.sin(th(i + 1, c))); }
    // ---- Roof from the opening outwards: clear strip, white membrane, solar panels. It waves with the edge.
    const part = (f) => (t) => mix(hole(t), edge(t), f), lift = (f) => (t) => mix(lip(t), high(t), f ** 1.5);
    for (const [a, b, mat] of [[0, .19, 'etfe'], [.19, .45, 'roof'], [.45, .7, 'roof'], [.7, 1, 'panel']]) sheet(mat, part(a), lift(a), part(b), lift(b), 0, 1);
    sheet('soffit', hole, (t) => lip(t) - 1.2, edge, (t) => high(t) - 2.6, 0, -1); sheet('steel', hole, (t) => lip(t) - 1.2, hole, lip, -1);
    // ---- Translucent envelope with its white steel lattice.
    SKIN.slice(0, -1).forEach(([R, Y], j) => sheet('etfe', R, Y, SKIN[j + 1][0], SKIN[j + 1][1], 1, j < 2 ? 1.2 : 0));
    const M = near ? 72 : 36, by = near ? .27 : .6, w = near ? .68 : 1.2;
    for (let i = 0; i < M; i++) {
      const a = th(i, M), b = th(i + 1, M), m = th(i + .5, M);
      for (const j of [0, 1]) strip('steel', skin(j, a), skin(j + 1, a), normal(j, a), w, by);
      for (const j of near ? [0, 1, 2, 3] : [0, 2]) strip('steel', skin(j, a), skin(j, b), normal(j, m), w * (j ? 1 : 1.5), by);
      for (const j of [2, 3, 4]) { strip('steel', skin(j, a), skin(j + 1, b), normal(j, m), w, by); strip('steel', skin(j, b), skin(j + 1, a), normal(j, m), w, by + .02); }
      if (near) { const g = (f) => at(part(f), lift(f), a); strip('roof', g(.7), g(1), [0, 1, 0], .7, .45); strip('steel', g(0), g(.19), [0, 1, 0], .5, .45); }
    }
    // ---- Three tiers inside.
    const tier = (g) => (t) => mix(pitch(t), edge(t), g), top = (t) => high(t) - 5.6, H = near ? N : 36;
    sheet('concrete', pitch, .1, pitch, 1.3, -1, 0, H); sheet('seat', pitch, 1.3, tier(.36), 9.8, -1, 1.5, H); sheet('glass', tier(.36), 9.8, tier(.36), 12.2, -1, 0, H); sheet('concrete', tier(.33), 12.2, tier(.36), 12.2, 0, -1, H); sheet('concrete', tier(.33), 12.2, tier(.33), 13.3, -1, 0, H);
    sheet('seat', tier(.33), 13.3, tier(.63), 21, -1, 1.4, H); sheet('glass', tier(.63), 21, tier(.63), 23.4, -1, 0, H); sheet('concrete', tier(.6), 23.4, tier(.63), 23.4, 0, -1, H); sheet('concrete', tier(.6), 23.4, tier(.6), 24.4, -1, 0, H); sheet('seat', tier(.6), 24.4, tier(.86), top, -1, 1, H); sheet('soffit', tier(.86), top, tier(.86), (t) => high(t) - 2.4, -1, 0, H);
    const A = near ? 48 : 24; for (let i = 0; i < A; i++) { const t = th(i + .5, A); for (const [a, b, ya, yb] of [[0, .36, 1.3, 9.8], [.33, .63, 13.3, 21]]) { const p = at(tier(a + .01), ya, t), q = at(tier(b - .02), yb - .5, t); strip('concrete', p, q, [0, 1, 0], near ? 1 : 1.8, near ? .3 : .7); } }
    // ---- Podium: a paved terrace six metres up over a dark glazed base, with two broad flights.
    const rim = (t) => wide(t) + 6.5, n = near ? 72 : 36; sheet('concrete', (t) => wide(t) - 5.2, 6, rim, 6, 0, 1, n);
    for (let i = 0; i < n; i++) { const p = at(rim, 0, th(i, n)), q = at(rim, 0, th(i + 1, n)), L = Math.hypot(q[0] - p[0], q[2] - p[2]); k.wall('dark', [p[0], p[2]], [q[0], q[2]], 0, 5, near ? [{ u: L / 2, w: L * .8, y0: .6, y1: 4.4, depth: .3, glass: 'glass' }] : []); if (!near && i % 3 === 0) k.within({ x: p[0], z: p[2], r: Math.atan2(q[2] - p[2], q[0] - p[0]) }, () => k.block('concrete', [0, 2.5, -.3], [1.6, 5, .6], { skip: 'sb' })); }
    sheet('concrete', rim, 5, rim, 6, 1, 0, n);
    for (const t of [125, 39].map((d) => d * PI / 180)) { const p = at((a) => rim(a) - 2.6, 0, t), c = near ? 12 : 5; k.within({ x: p[0], z: p[2], r: t + PI / 2 }, () => { for (let i = 0; i < c; i++) { const h = 6 * (1 - i / c), run = 14 / c; k.block('concrete', [0, h / 2 - (i ? 0 : .02), -(i + .5) * run], [30, h, run], { skip: i ? 'bs' : 'bs' }); } }); }
  });
  return k.finish();
}
