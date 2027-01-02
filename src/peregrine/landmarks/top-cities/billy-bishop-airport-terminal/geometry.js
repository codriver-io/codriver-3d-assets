// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, outward, rect } from './billy-bishop-airport-terminal-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** Set-out of the terminal: X along the waterside front (towards the north-east), +Z towards the apron. */
export const FRAME = { x: 0, z: 0, r: -36.5 * deg };

/** Flat-roofed masses in that frame: [u0, u1, v0, v1, height]. Heights from the surface model. */
export const BLOCKS = [
  [-26, -13.6, 3.8, 21.8, 10.7], [-22.4, 2.8, 7.7, 26, 10.4], [2.8, 28, 13.7, 26, 10.4], [28, 47.1, -12, 26, 10.4],
  [-22.4, -14, 26, 59.3, 10.4], [-14, -2, 26, 38, 10.4], [-14, -2, 38, 54, 13.3], [-14, -2, 54, 59.3, 10.4], [-25.8, -22.4, 41.3, 48.6, 7.4],
  [-2, 47.1, 26, 47, 12], [6, 47.1, 47, 59.3, 12], [47.1, 57.8, 22.6, 43.1, 11.3], [57.8, 103.2, 25.8, 43.1, 11.3], [47.1, 61, 43.1, 59.3, 12],
  [61, 106, 43.1, 55, 13.8], [61, 100, 55, 68, 11.3], [7, 14, 59.3, 68, 10.5],
  [-22.4, 135.9, 53.4, 68, 6], [103.2, 123.8, 43.1, 53.4, 6], [-2, 6, 47, 59.3, 6],
];
/** Covered walkways from the concourse to the stands. */
const WALKWAYS = [
  [[-22.6, 57.9], [-27.5, 57.9], [-42.2, 72.6], [-47.4, 72.6]], [[-21, 67.5], [-21, 73.4], [-31.8, 84.2]], [[-2.2, 70], [-5, 83.4]], [[31.4, 80.5], [27.6, 93]],
  [[62.5, 91], [58.6, 103.5]], [[108.2, 106], [104.4, 118.2]], [[127.4, 111], [134.3, 131], [131.8, 137.2]], [[131.5, 111.5], [148.3, 117.6], [152.6, 125.6]],
  [[135.4, 96.4], [148.6, 100.8]], [[135.6, 69.8], [148.4, 69.8]], [[-22.6, 32.2], [-35.6, 32.2]],
];
/** Upper floor of the ferry passenger building, simplified from its mapped outline (x, z). */
const FERRY = [[-0.9, -93.8], [4.2, -97.6], [-4.3, -109.4], [-2.5, -110.8], [-3.8, -112.6], [-8.1, -109.5], [-12.7, -116], [-14, -113.2], [-14.6, -109], [-14.1, -105.6], [-12.7, -101.1], [-10.6, -98.6], [-7.8, -95.4], [-4.4, -94.8], [-3.3, -94.6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { seam: 'panel' }, far: { seam: 'panel', mullion: 'glass', frame: 'panel', plant: 'roof', dark: 'glass', brick: 'roof' } }), { near } = k;
  const span = (a, b, pitch) => { const n = Math.max(1, Math.round((b - a) / pitch)); return Array.from({ length: n }, (_, i) => [a + i * (b - a) / n, a + (i + 1) * (b - a) / n]); };
  /** Ribbon of windows between two heights. */
  const ribbon = (u0, u1, y0, y1, pitch = 3) => span(u0, u1, near ? pitch : pitch * 4).map(([p, q]) => ({ u: (p + q) / 2, w: q - p - (near ? .22 : .8), y0, y1, depth: .22, side: 'frame' }));
  /** Curtain wall: tall panes in rows, the dark horizontal mullions left standing between them. */
  const curtain = (u0, u1, y0, y1, rows, pitch = 4.6) => span(y0, y1, (y1 - y0) / rows).flatMap(([p, q]) => span(u0, u1, near ? pitch : pitch * 3).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - (near ? .1 : .5), y0: p + (near ? .22 : .3), y1: q - (near ? .22 : .3), depth: .16, side: 'mullion', glass: 'blue' })));
  /** Closed ring around a polyline of the given width. */
  const strip = (pts, w) => {
    const n = pts.length, dir = pts.slice(1).map((p, i) => { const a = p[0] - pts[i][0], b = p[1] - pts[i][1], l = Math.hypot(a, b); return [a / l, b / l]; }), side = (s) => pts.map((p, i) => {
      const a = dir[Math.max(0, i - 1)], b = dir[Math.min(n - 2, i)], m = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(...m), c = (m[0] * -a[1] + m[1] * a[0]) / l, t = s * w / 2 / c;
      return [p[0] + m[0] / l * t, p[1] + m[1] / l * t];
    });
    return outward([...side(1), ...side(-1).reverse()]);
  };

  k.within(FRAME, () => {
    const us = [...new Set(BLOCKS.flatMap((b) => [b[0], b[1]]))].sort((a, b) => a - b), vs = [...new Set(BLOCKS.flatMap((b) => [b[2], b[3]]))].sort((a, b) => a - b);
    const hAt = (u, v) => { let h = 0; for (const b of BLOCKS) if (u > b[0] && u < b[1] && v > b[2] && v < b[3]) h = Math.max(h, b[4]); return h; };
    const cell = us.slice(1).map((u, i) => vs.slice(1).map((v, j) => hAt((us[i] + u) / 2, (vs[j] + v) / 2)));
    const G = (i, j) => (i < 0 || j < 0 || i >= us.length - 1 || j >= vs.length - 1 ? 0 : cell[i][j]);
    // Roofs, merged along each row of cells.
    for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < us.length - 1;) { let e = i + 1; while (e < us.length - 1 && cell[e][j] === cell[i][j]) e++; if (cell[i][j]) k.quad('roof', [us[i], cell[i][j], vs[j]], [us[e], cell[i][j], vs[j]], [us[e], cell[i][j], vs[j + 1]], [us[i], cell[i][j], vs[j + 1]], [0, 1, 0]); i = e; }

    const step = (a, c, lo, hi) => {
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]), south = a[0] > c[0] && a[1] === c[1], north = a[0] < c[0] && a[1] === c[1], east = a[1] < c[1], west = a[1] > c[1];
      let list = [];
      if (south && a[1] === 68 && lo === 0) return; // carried on by the slanted apron side
      if (north && a[1] === 25.8) list = curtain(.6, L - .6, .5, hi - .7, 5);
      else if (north && a[1] === 22.6) list = curtain(.6, L - .4, .5, hi - .7, 5);
      else if (east && a[0] === 47.1 && lo === 0) list = curtain(1, L - 1, .4, 9.6, 4, 2.4);
      else if (west && a[0] < -20 && hi > 9 && L > 5) list = curtain(1, L - 1, near ? .5 : .6, 9.4, 4, 3.4);
      else if (lo === 0 && hi > 9 && L > 6) list = [...ribbon(1.2, L - 1.2, 1.2, 2.9), ...ribbon(1.2, L - 1.2, 6.4, 8.2)];
      else if (lo === 6 && hi > 9 && L > 6) list = ribbon(1, L - 1, 7.4, 9.1, 2.6);
      else if (lo === 0 && hi === 6 && L > 6) list = ribbon(2, L - 2, 1.4, 3.3);
      // Curtain walls stand in dark blue bars under a white parapet; the rest is white metal panel.
      if (list.length && list[0].glass === 'blue') { k.wall('mullion', a, c, lo, hi - .7, list); k.wall('panel', a, c, hi - .7, hi); } else k.wall('panel', a, c, lo, hi, list);
      if (near && hi - lo > 3 && L > 3) { // metal coping
        const d = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], m = [(a[0] + c[0]) / 2 + d[1] * .06, (a[1] + c[1]) / 2 - d[0] * .06];
        k.block('frame', [m[0], hi + .1, m[1]], south || north ? [L, .36, .36] : [.36, .36, L], { skip: '' });
      }
    };
    const runs = (n, m, sample, emit) => { for (let i = 0; i <= n; i++) { let from = 0, key = null; for (let j = 0; j <= m; j++) { const s = j < m ? sample(i, j) : null, next = s && s[0] !== s[1] ? s.join() : null; if (next !== key) { if (key) emit(i, from, j, ...key.split(',').map(Number)); from = j; key = next; } } } };
    runs(us.length - 1, vs.length - 1, (i, j) => [G(i - 1, j), G(i, j)], (i, j0, j1, w, e) => { if (w > e) step([us[i], vs[j0]], [us[i], vs[j1]], e, w); else step([us[i], vs[j1]], [us[i], vs[j0]], w, e); });
    runs(vs.length - 1, us.length - 1, (j, i) => [G(i, j - 1), G(i, j)], (j, i0, i1, n, s) => { if (n > s) step([us[i1], vs[j]], [us[i0], vs[j]], s, n); else step([us[i0], vs[j]], [us[i1], vs[j]], n, s); });

    // ---- The long white screen wall that stands over the front and runs on past its end as a gateway.
    const F0 = 40, F1 = 43.1, top = 14.6;
    k.wall('panel', [-2, F0], [103.2, F0], 11.3, top); k.wall('panel', [106, F1], [-2, F1], 11.9, top);
    k.wall('panel', [-2, F1], [-2, F0], 11.9, top);
    k.wall('panel', [103.2, F0], [124, F0], 0, 10.2); k.wall('panel', [103.2, F0], [131, F0], 10.2, top);
    k.wall('panel', [124, F1], [106, F1], 5.9, 10.2); k.wall('panel', [131, F1], [106, F1], 10.2, top);
    k.wall('panel', [124, F0], [124, F1], 0, 10.2); k.wall('panel', [131, F0], [131, F1], 10.2, top);
    k.quad('panel', [124, 10.2, F0], [131, 10.2, F0], [131, 10.2, F1], [124, 10.2, F1], [0, -1, 0]);
    k.quad('panel', [-2, top, F0], [131, top, F0], [131, top, F1], [-2, top, F1], [0, 1, 0]);
    if (near) { // joints of the cladding, as shallow ribs that read in raking light
      for (let u = 3; u < 131; u += 6.4) k.block('plant', [u, (u > 103 && u < 124 ? 7 : u > 124 ? 12.4 : 13), F0 - .06], [.1, u > 103 && u < 124 ? 13.6 : u > 124 ? 4 : 2.8, .12], { skip: 's' });
      k.block('plant', [114.5, 6.2, F0 - .06], [20.8, .1, .12], { skip: 's' });
    }

    // ---- Low concourse: its slanted apron side, with ribbon windows and gate doors.
    const S = [[-22.4, 68], [-9, 68], [129, 114.2], [135.9, 110], [135.9, 68]];
    k.flat('roof', S, 6);
    k.wall('panel', S[1], S[0], 0, 6);
    { const L = Math.hypot(138, 46.2), list = []; for (const [a, b] of [[4, 24], [32, 56], [66, 88], [108, 118], [124, 138]]) list.push(...ribbon(a, b, 1.4, 3.4)); k.wall('panel', S[2], S[1], 0, 6, list.map((o) => ({ ...o, u: L - o.u }))); }
    k.wall('panel', S[3], S[2], 0, 6); k.wall('panel', S[4], S[3], 0, 6, ribbon(3, 26, 1.4, 3.4));

    // ---- Walkways to the stands, and the longer enclosed link beside them.
    for (const p of WALKWAYS) { const r = strip(p, 2.7); k.walls('frame', r, 0, 3.7, (i, len) => (near && len > 8 ? ribbon(.8, len - .8, 1.3, 2.6, 2.4) : [])); k.flat('roof', r, 3.7); const [a, b] = p.at(-1), q = p.at(-2), t = Math.atan2(b - q[1], a - q[0]); k.within({ x: a, z: b, r: t }, () => k.block('panel', [0, 2.05, 0], [3.9, 4.1, 7.2])); }
    { const r = outward([[86, 98.6], [96.2, 102], [84.3, 135.5], [76.3, 132.9]]); k.walls('panel', r, 0, 4.4, (i, len) => (len > 20 ? ribbon(2, len - 2, 1.4, 3.1) : [])); k.flat('roof', r, 4.4); }

    // ---- Roof plant behind the screen wall.
    for (const [u, v, w, d, y, h] of [[13, 46, 17, 6, 12, 1.9], [30, 45.6, 9, 5, 12, 1.5], [78, 48, 11, 9, 13.8, 1.7], [90.5, 48.2, 10, 9.4, 13.8, 1.6], [100.5, 49, 6, 8, 13.8, 1.4], [41.4, 5.2, 5.6, 9, 10.4, 1.7], [80, 61, 12, 6, 11.3, 1.2], [115, 60, 14, 6, 6, 1.4]]) k.block('plant', [u, y + h / 2, v], [w, h, d]);
    if (near) for (const u of [75, 78.4, 81.8, 88, 92, 96]) k.lathe('dark', u, u > 85 ? 48 : 46, [[1.2, u > 85 ? 15.4 : 15.5], [1.2, u > 85 ? 15.9 : 16], [0, u > 85 ? 15.9 : 16]], 12);

    // ---- Atrium wing: its narrowing neck and the glazed porch on the forecourt.
    const neck = [[28, -12], [33.7, -15.4], [41.6, -23.3], [47.1, -23.3], [47.1, -12]];
    k.wall('panel', neck[0], neck[1], 0, 10.4, near ? ribbon(.6, 6, 6.4, 8.2) : []); k.wall('panel', neck[1], neck[2], 0, 10.4, ribbon(1, 10.2, 6.4, 8.2)); k.wall('panel', neck[2], neck[3], 0, 10.4); k.wall('panel', neck[3], neck[4], 0, 10.4, curtain(1, 10.6, .4, 9.6, 4, 2.4)); k.flat('roof', neck, 10.4);
    k.poly('blue', [[47.2, 4.6, -10], [53.3, 3.7, -3.6], [47.2, 4.6, 2.6]], [0, 1, 0]); k.poly('frame', [[47.2, 4.2, -10], [53.3, 3.3, -3.6], [47.2, 4.2, 2.6]], [0, -1, 0]);
    k.quad('frame', [47.2, 4.2, -10], [53.3, 3.3, -3.6], [53.3, 3.7, -3.6], [47.2, 4.6, -10], [1, 0, -1]); k.quad('frame', [47.2, 4.2, 2.6], [53.3, 3.3, -3.6], [53.3, 3.7, -3.6], [47.2, 4.6, 2.6], [1, 0, 1]);
    k.lathe('frame', 52.3, -3.6, [[.16, 0], [.16, 3.4]], 8);

    // ---- Two-storey link along the forecourt to the ferry, its stair tower, and the older terminal behind it.
    const link = [[43.3, -74], [48.4, -69.5], [48.4, -23.3], [41.6, -23.3], [41.6, -44.6], [36.3, -44.6], [28, -40], [28, -53], [24.4, -53], [24.4, -56.5]], court = [[44.6, -47.9], [44.4, -61.5], [42.1, -61.6], [36.3, -55.4], [31.4, -55.3], [31.5, -51.5], [36.3, -46.6], [41.5, -46.5]];
    k.walls('panel', link, 0, 7.4, (i, len) => (len > 9 ? [...ribbon(1, len - 1, 4.4, 6.2, 2.4), ...ribbon(1, len - 1, 1, 2.8, 2.4)] : [])); k.flat('roof', link, 7.4, true, [court]);
    court.forEach((p, i) => { const q = court[(i + 1) % court.length]; k.wall('panel', q, p, 0, 7.4); });
    k.walls('panel', rect(8.2, 9.1, 52.5, -51.3), 0, 10.6, (i, len) => ribbon(1.2, len - 1.2, 7.4, 9.2, 2)); k.flat('roof', rect(8.2, 9.1, 52.5, -51.3), 10.6);
    for (const [u, v, w, d, h, m] of [[17, -43.6, 21.9, 18.6, 7.8, 'old'], [17, -59.5, 14, 13.2, 7.2, 'old'], [3.4, -22.3, 7.4, 23.4, 3.2, 'old'], [16.3, -14.6, 18.4, 39.2, 4.9, 'old']]) {
      const r = rect(w, d, u, v); k.walls('panel', r, 0, h, (i, len) => (len > 9 ? [...ribbon(1, len - 1, 1, 2.5, 3.2), ...(h > 7 ? ribbon(1, len - 1, 4.4, 6, 3.2) : [])] : [])); k.flat(m, r, h);
    }
    for (const [u, v, w, d, y, h] of [[16, -14, 3, 4, 4.9, 1.6], [14, -44, 5, 3, 7.8, 1.2], [17, -59, 4, 4, 7.2, 1.3]]) k.block('plant', [u, y + h / 2, v], [w, h, d]);
  });

  // ---- Ferry passenger building: a white glazed storey on round columns at the quay, and its bridge to the link.
  const fr = outward(FERRY);
  k.walls('panel', fr, 3.7, 8.4, (i, len) => (len > 2.6 ? ribbon(.35, len - .35, 5.2, 7.3, 2.1) : [])); k.flat('roof', fr, 8.4); k.flat('panel', fr, 3.7, false);
  for (const [x, z] of [[-11.9, -113.6], [-13.2, -109], [-12.4, -104], [-9.8, -99.6], [-7, -110.6], [-6, -104.5], [-1.5, -104.2], [2, -98.3], [-3.4, -97]]) k.lathe('frame', x, z, [[.32, 0], [.32, 3.72]], near ? 12 : 6);
  k.within({ x: -7.6, z: -106.5, r: -53 * deg }, () => k.block('panel', [0, 9.2, 0], [7, 1.6, 5]));
  k.within({ x: -3.6, z: -99.6, r: -36.5 * deg }, () => k.block('glass', [0, 1.86, 0], [5, 3.72, 4]));
  { const br = outward([[-7.9, -95.2], [-1.6, -94.4], [-2.6, -83.6], [-9.3, -84.4]]); k.walls('panel', br, 3.7, 7.4, (i, len) => (len > 8 ? ribbon(.4, len - .4, 4.6, 6.6, 2.4) : [])); k.flat('roof', br, 7.4); k.flat('panel', br, 3.7, false); }

  // ---- Control tower at the west end of the field: a broad base, a squat shaft and the flared dark cab.
  k.within({ x: -211.6, z: 133.6, r: -36.5 * deg }, () => {
    k.walls('brick', rect(17.4, 20), 0, 3.6, (i, len) => (i % 2 ? [{ u: len / 2, w: 2.6, y0: 1.3, y1: 2.5, depth: .22, side: 'frame' }] : [])); k.flat('old', rect(17.4, 20), 3.6);
    k.band('panel', rect(17.4, 20), 3.6, 4.3, .2, { under: true, lid: true });
    const oct = (r) => outward(circle(r / Math.cos(22.5 * deg), 8, 0, 0, 22.5 * deg)), dec = (r) => outward(circle(r, 10, 0, 0, 18 * deg));
    // white ribbed octagon, almost blind: one strip of windows towards the field
    const body = oct(7.8); k.walls('panel', body, 4.3, 8.4, (i, len) => (i === 1 || i === 5 ? ribbon(.8, len - .8, 6, 7.4, 1.5) : []));
    if (near) body.forEach((p, i) => { const q = body[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { const w = i === 1 || i === 5; for (let j = 0; j < 7; j++) k.block('seam', [(j + .5) * L / 7, w ? 5.1 : 6.35, -.06], [.16, w ? 1.5 : 4, .12], { skip: 'sbt' }); }); });
    k.band('frame', body, 8.4, 8.7, .3, { under: true }); k.loft('old', oct(8.1), 8.7, oct(6.1), 9);
    k.walls('panel', dec(5.95), 8.8, 9.2); k.band('panel', dec(5.95), 9.2, 10.3, .95, { under: true, lid: true });
    k.walls('dark', dec(4), 10.3, 10.6);
    k.loft('glass', dec(4), 10.6, dec(5.6), 12.7);
    dec(4).forEach((p, i) => { const q = dec(5.6)[i], a = Math.atan2(p[1], p[0]), t = [-Math.sin(a) * .16, Math.cos(a) * .16], o = [Math.cos(a) * .14, Math.sin(a) * .14]; k.quad('dark', [p[0] + o[0] - t[0], 10.6, p[1] + o[1] - t[1]], [p[0] + o[0] + t[0], 10.6, p[1] + o[1] + t[1]], [q[0] + o[0] + t[0], 12.72, q[1] + o[1] + t[1]], [q[0] + o[0] - t[0], 12.72, q[1] + o[1] - t[1]], [o[0], -.05, o[1]]); });
    k.band('panel', dec(5.6), 12.7, 14, .3, { under: true, lid: true });
    k.block('old', [0, 14.4, 0], [3, .8, 3]);
    for (const [x, z, h] of [[-3.4, 0, 18], [0, 1, 17.4], [3, -1, 18]]) k.lathe('dark', x, z, [[.08, 14], [.05, h], [0, h]], near ? 6 : 3);
    if (near) k.block('dark', [0, 16.4, 1], [2.2, .12, .12], { skip: '' });
  });
  return k.finish();
}
