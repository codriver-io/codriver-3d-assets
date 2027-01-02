// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, outward } from './stadium-de-toulouse-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the pitch, v across it (main stand at -v). Quarter outline of the roof opening
// as measured, repeated about the centre; the outer edge is a slightly squared ellipse.
const CU = -11.5, CV = -17, QUARTER = [[85.5, 0], [84, 12], [79, 25], [72, 35], [62, 42], [54, 45], [30, 45.3], [0, 45.3]];
const N0 = -46, N1 = 27, TOP = -62.3; // the main stand interrupts the ring between these two lines

const sup = (a, b, e, n = 240) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c / a) ** e + Math.abs(s / b) ** e) ** (-1 / e); return [CU + r * c, CV + .3 + r * s]; });
/** Where the line from p along d first meets a closed ring. */
function hit(p, d, ring) {
  let best = Infinity;
  for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], e = [b[0] - a[0], b[1] - a[1]], w = [a[0] - p[0], a[1] - p[1]], det = e[0] * d[1] - e[1] * d[0]; if (Math.abs(det) < 1e-9) continue; const t = (e[0] * w[1] - e[1] * w[0]) / det, s = (d[0] * w[1] - d[1] * w[0]) / det; if (t > 0 && s >= 0 && s <= 1) best = Math.min(best, t); }
  return best;
}
function inner() {
  const q = QUARTER, ring = [...q, ...q.slice(0, -1).reverse().map(([x, z]) => [-x, z]), ...q.slice(1).map(([x, z]) => [-x, -z]), ...q.slice(1, -1).reverse().map(([x, z]) => [x, -z])], n = ring.length, out = [];
  for (let i = 0; i < n; i++) { const [p, a, b, c] = [n - 1, 0, 1, 2].map((d) => ring[(i + d) % n]); for (let j = 0; j < 16; j++) { const s = j / 16; out.push([0, 1].map((k) => a[k] + .5 * s * (b[k] - p[k] + s * (2 * p[k] - 5 * a[k] + 4 * b[k] - c[k] + s * (3 * (a[k] - b[k]) + c[k] - p[k]))) + (k ? CV : CU))); } }
  return out;
}

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { seam: 'steel', line: 'white' }, far: { seam: 'steel', line: 'membrane', white: 'membrane', grass2: 'grass', dark: 'glass', mesh: 'steel' } }), { near } = k;
  const bar = (mat, p, q, w, h = w) => { // straight square member between two points
    const d = p.map((v, i) => q[i] - v), l = Math.hypot(d[0], d[2]) || 1, vert = Math.hypot(d[0], d[2]) < 1e-6, L = Math.hypot(...d);
    const s = vert ? [1, 0, 0] : [-d[2] / l, 0, d[0] / l], u = vert ? [0, 0, 1] : [-d[1] * d[0] / l / L, l / L, -d[1] * d[2] / l / L];
    const c = (o, a, b) => o.map((v, i) => v + s[i] * a * w / 2 + u[i] * b * h / 2), m = (v, f) => v.map((x) => x * f);
    for (const [a, b, e, f, n] of [[-1, 1, 1, 1, u], [1, 1, 1, -1, s], [1, -1, -1, -1, m(u, -1)], [-1, -1, -1, 1, m(s, -1)]]) k.quad(mat, c(p, a, b), c(q, a, b), c(q, e, f), c(p, e, f), n);
    k.quad(mat, c(q, -1, 1), c(q, 1, 1), c(q, 1, -1), c(q, -1, -1), d);
  };
  k.within({ r: 22 * Math.PI / 180 }, () => {
    // Stations round the ring: even steps on the outer edge, clockwise from the east side of the main stand.
    const IN = inner(), OUT = sup(108.5, 73.5, 2.1), FRONT = sup(67.5, 41.4, 10), n = IN.length;
    const at = (p, d) => { const t = hit(p, d, OUT), s = hit(p, [-d[0], -d[1]], FRONT); return { p, d, w: t, f: s }; };
    const line = []; for (let i = 0; i < n; i++) { const a = IN[(i + n - 1) % n], b = IN[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); line.push(at(IN[i], [(b[1] - a[1]) / l, -(b[0] - a[0]) / l])); }
    const inStand = (s) => s.p[1] < -60 && s.p[0] > N0 && s.p[0] < N1, start = line.findIndex((s, i) => inStand(line[(i + n - 1) % n]) && !inStand(s));
    const open = Array.from({ length: n }, (_, i) => line[(start + i) % n]).filter((s) => !inStand(s)); open.unshift(at([N1, TOP], [0, -1])); open.push(at([N0, TOP], [0, -1]));
    const len = [0]; const o = (s, by = 0) => [s.p[0] + s.d[0] * (s.w + by), s.p[1] + s.d[1] * (s.w + by)];
    for (let i = 1; i < open.length; i++) { const a = o(open[i - 1]), b = o(open[i]); len.push(len[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const station = (f) => { const t = f * len.at(-1); let i = 1; while (i < len.length - 1 && len[i] < t) i++; const s = (t - len[i - 1]) / (len[i] - len[i - 1]), a = open[i - 1], b = open[i], m = (x, y) => x + (y - x) * s, d = [m(a.d[0], b.d[0]), m(a.d[1], b.d[1])], l = Math.hypot(...d); return at([m(a.p[0], b.p[0]), m(a.p[1], b.p[1])], [d[0] / l, d[1] / l]); };
    const B = 52, cuts = near ? [0, .035, .2, .36, .5, .64, .8, .965] : [0, .06, .5, .94], st = [];
    for (let i = 0; i < B; i++) for (const c of cuts) st.push({ ...station((i + c) / B), c, node: !c, bay: i }); st.push({ ...station(1), c: 1, node: true, bay: B });
    const pt = (s, by, y) => [s.p[0] + s.d[0] * by, y, s.p[1] + s.d[1] * by]; // `by` metres outward of the opening
    const nodes = st.filter((s) => s.node), hum = (s) => { const x = Math.min(1, Math.max(0, (s.c - cuts[1]) / (1 - 2 * cuts[1]))); return 1.25 * Math.sqrt(Math.max(0, 1 - (2 * x - 1) ** 2)); };

    // Membrane: one vault per bay between radial ribs, white above and below.
    const F = near ? [0, .33, .67, 1] : [0, 1], base = (f) => 20 + .35 * Math.sin(f * Math.PI) - .5 * f, lift = (f) => 1 - .25 * f;
    const skin = (s, f, down = 0) => pt(s, (s.w - 2.6) * f, base(f) + hum(s) * lift(f) - down);
    for (let i = 0; i < st.length - 1; i++) { const a = st[i], b = st[i + 1], m = a.c < cuts[1] || a.c >= cuts.at(-1) ? 'seam' : 'membrane';
      for (let j = 0; j < F.length - 1; j++) { k.quad(m, skin(a, F[j]), skin(b, F[j]), skin(b, F[j + 1]), skin(a, F[j + 1]), [0, 1, 0]); k.quad('membrane', skin(a, F[j], .3), skin(b, F[j], .3), skin(b, F[j + 1], .3), skin(a, F[j + 1], .3), [0, -1, 0]); }
      for (const [f, s] of [[0, -1], [1, 1]]) k.quad('steel', skin(a, f, .3), skin(b, f, .3), skin(b, f), skin(a, f), [a.d[0] * s, 0, a.d[1] * s]); }
    // Ribs, columns outside the wall, and the steel ring that ties their heads.
    nodes.forEach((s, i) => {
      bar('steel', pt(s, .3, 19.45), pt(s, s.w - 1, 18.9), near ? .4 : .7, near ? .7 : 1);
      bar('white', pt(s, s.w - .6, 0), pt(s, s.w - .6, 19.6), near ? .5 : .9);
      if (near) { bar('white', pt(s, s.w - .6, 19.5), pt(s, s.w - 3.4, 21.2), .28); bar('white', pt(s, s.w - 3.4, 21.2), pt(s, s.w - 8, 20.3), .22); }
      if (i) { const q = nodes[i - 1]; bar('white', pt(q, q.w - .3, 19.3), pt(s, s.w - .3, 19.3), near ? .5 : .8); if (near) bar('steel', pt(q, q.w - 1.6, 18.4), pt(s, s.w - 1.6, 18.4), .3); }
    });

    // White outer wall, a gap under the roof, then the bowl.
    const W = nodes, dir = (a, s) => [a.d[0] * s, 0, a.d[1] * s];
    for (let i = 0; i < W.length - 1; i++) { const a = W[i], b = W[i + 1], p = pt(a, a.w - 2.4, 0), q = pt(b, b.w - 2.4, 0), l = Math.hypot(q[0] - p[0], q[2] - p[2]);
      const door = i % 4 === 1 ? [{ u: l / 2, w: 3.6, y0: .05, y1: 3.4, depth: .6, glass: 'dark' }] : [];
      k.wall('white', [p[0], p[2]], [q[0], q[2]], 0, 13.4, door);
      k.quad('concrete', pt(a, a.w - 2.4, 13.4), pt(b, b.w - 2.4, 13.4), pt(b, b.w - 9, 13.4), pt(a, a.w - 9, 13.4), [0, 1, 0]);
      k.quad('concrete', pt(a, a.w - 9, 11.2), pt(b, b.w - 9, 11.2), pt(b, b.w - 9, 13.4), pt(a, a.w - 9, 13.4), dir(a, -1)); }

    // Seating: one loop from the pitch wall up to the concourse, shallow in front and steeper behind.
    const north = Array.from({ length: 7 }, (_, i) => at([N0 + (N1 - N0) * (i + 1) / 8, TOP], [0, -1])), loop = [...W, ...north], rows = near ? 11 : 4;
    const back = (s) => (s.p[1] < TOP + .01 && s.p[0] <= N1 && s.p[0] >= N0 ? 9 : s.w - 9), Y = (s, f) => { const g = back(s) === 9 && s.w > 9 && s.p[1] < TOP + .01 ? .62 * f : f; return 1.1 + 10.1 * g ** 1.7; };
    const sit = (s, f, y) => pt(s, -s.f + (back(s) + s.f) * f, y);
    k.flat('concrete', loop.map((s) => { const [x, , z] = sit(s, 0, 0); return [x, z]; }), .3, true, [[[-72, -55], [-72, 19], [49, 19], [49, -55]]]);
    for (let i = 0; i < loop.length; i++) { const a = loop[i], b = loop[(i + 1) % loop.length], hint = dir(a, -1);
      k.quad('concrete', sit(a, 0, .3), sit(b, 0, .3), sit(b, 0, 1.1), sit(a, 0, 1.1), hint);
      for (let r = 0; r < rows; r++) { const f = r / rows, g = (r + 1) / rows, mat = near && r === 5 ? 'concrete' : 'seat', y0 = Y(a, f), y1 = Y(b, f), z0 = Y(a, g), z1 = Y(b, g), aisle = near ? .14 : .18;
        const mix = (s, t, w) => s.map((v, j) => v + (t[j] - v) * w), A = sit(a, f, 0), D = sit(b, f, 0), E = sit(a, g, 0), G = sit(b, g, 0), up = (v, y) => [v[0], y, v[2]];
        for (const [w0, w1, m] of [[0, aisle, 'concrete'], [aisle, 1, mat]]) { const p = mix(A, D, w0), q = mix(A, D, w1), s = mix(E, G, w0), t = mix(E, G, w1), h = (u, v, w) => u + (v - u) * w;
          if (near) { k.quad(m, up(p, h(z0, z1, w0)), up(q, h(z0, z1, w1)), up(t, h(z0, z1, w1)), up(s, h(z0, z1, w0)), [0, 1, 0]); k.quad(m, up(p, h(y0, y1, w0)), up(q, h(y0, y1, w1)), up(q, h(z0, z1, w1)), up(p, h(z0, z1, w0)), hint); }
          else k.quad(m, up(p, h(y0, y1, w0)), up(q, h(y0, y1, w1)), up(t, h(z0, z1, w1)), up(s, h(z0, z1, w0)), [hint[0], 1, hint[2]]); } } }

    // Pitch with mown bands and its lines.
    const G0 = -72, G1 = 49, n2 = near ? 12 : 1; for (let i = 0; i < n2; i++) { const a = G0 + (G1 - G0) * i / n2, b = G0 + (G1 - G0) * (i + 1) / n2; k.quad(i % 2 ? 'grass' : 'grass2', [a, .3, -55], [b, .3, -55], [b, .3, 19], [a, .3, 19], [0, 1, 0]); }
    const L = 52.5, H = 34, cz = -18, w = near ? .16 : .3, ly = near ? .6 : .95, mark = (x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), a = -dz / l * w, b = dx / l * w; k.quad('line', [CU + x0 - a, ly, cz + z0 - b], [CU + x0 + a, ly, cz + z0 + b], [CU + x1 + a, ly, cz + z1 + b], [CU + x1 - a, ly, cz + z1 - b], [0, 1, 0]); };
    const box = (a, b, c, d) => { mark(a, b, c, b); mark(a, d, c, d); mark(c, b, c, d); };
    box(-L, -H, L, H); mark(-L, -H, -L, H); mark(0, -H, 0, H); for (const s of [-1, 1]) { box(s * L, -20.15, s * (L - 16.5), 20.15); if (near) box(s * L, -9.16, s * (L - 5.5), 9.16); }
    const C = near ? 28 : 12; for (let i = 0; i < C; i++) { const a = i / C * 2 * Math.PI, b = (i + 1) / C * 2 * Math.PI; mark(9.15 * Math.cos(a), 9.15 * Math.sin(a), 9.15 * Math.cos(b), 9.15 * Math.sin(b)); }

    // Main stand: a raised second tier under a flat roof, closed by a block towards the forecourt.
    const Z0 = -99.6, Z1 = TOP + .4, uw = N1 - N0, um = (N0 + N1) / 2;
    k.poly('white', [[N0, 19.1, Z0], [N1, 19.1, Z0], [N1, 20.2, Z1], [N0, 20.2, Z1]].map(([x, y, z]) => [x, y, z]), [0, 1, 0]);
    k.poly('white', [[N0, 18.1, -94], [N1, 18.1, -94], [N1, 19.1, Z1], [N0, 19.1, Z1]], [0, -1, 0]); k.quad('steel', [N0, 19.1, Z1], [N1, 19.1, Z1], [N1, 20.2, Z1], [N0, 20.2, Z1], [0, 0, 1]);
    const T0 = -71.3, TB = -94, tr = near ? 9 : 3, ty = (f) => 8.6 + 7.4 * f, tz = (f) => T0 + (TB - T0) * f;
    k.quad('white', [N0, 5.4, T0], [N1, 5.4, T0], [N1, 8.6, T0], [N0, 8.6, T0], [0, 0, 1]);
    for (let i = 0; i < tr; i++) for (let j = 0; j < 8; j++) { const f = i / tr, g = (i + 1) / tr, a = N0 + uw * j / 8, b = N0 + uw * (j + 1) / 8, s = a + (b - a) * .14; for (const [x, y, m] of [[a, s, 'concrete'], [s, b, 'seat']]) if (near) { k.quad(m, [x, ty(g), tz(f)], [y, ty(g), tz(f)], [y, ty(g), tz(g)], [x, ty(g), tz(g)], [0, 1, 0]); k.quad(m, [x, ty(f), tz(f)], [y, ty(f), tz(f)], [y, ty(g), tz(f)], [x, ty(g), tz(f)], [0, 0, 1]); } else k.quad(m, [x, ty(f), tz(f)], [y, ty(f), tz(f)], [y, ty(g), tz(g)], [x, ty(g), tz(g)], [0, 1, 1]); }
    k.quad('dark', [N0, 16, TB], [N1, 16, TB], [N1, 18.1, TB], [N0, 18.1, TB], [0, 0, 1]);
    for (const [u, s] of [[N0, -1], [N1, 1]]) { // cheeks: roof edge, stepped flank over the lower tier, and the block's end wall
      k.poly('white', [[u, 19.1, Z0], [u, 18.1, TB], [u, 19.1, Z1], [u, 20.2, Z1]], [s, 0, 0], [[0, 1, 2], [0, 2, 3]]);
      k.poly('white', [[u, 5.4, T0], [u, 9.7, T0], [u, 18.1, TB], [u, 5.4, TB]], [s, 0, 0]); k.poly('white', [[u, 8.6, T0], [u, 9.7, T0], [u, 18.1, TB], [u, 16, TB]], [-s, 0, 0]);
      const a = [u, Z0], b = [u, TB], win = near ? [4, 8, 12].map((y) => ({ u: 2.8, w: 2.4, y0: y, y1: y + 1.6, depth: .3, glass: 'glass' })) : [];
      k.wall('white', s > 0 ? a : b, s > 0 ? b : a, 0, 18.1, win); k.poly('white', [[u, 18.1, Z0], [u, 19.1, Z0], [u, 18.1, TB]], [s, 0, 0]); k.quad('white', [u, 0, TB], [u, 0, -84], [u, 5.4, -84], [u, 5.4, TB], [s, 0, 0]);
    }
    const floors = [[4.6, 7], [8.4, 10.8], [12.2, 14.6]], span = (a, b, per, y0, y1) => bays(Math.round((b - a) / per), a, b, { w: per - 1, y0, y1, depth: .4, glass: 'glass' });
    k.wall('white', [N0, Z0], [N1, Z0], 0, 19.1, [...floors, [16.6, 18]].flatMap(([a, b]) => [...span(0, 12, 6, a, b), ...span(61.5, uw, 5.7, a, b)]).concat(span(0, 12, 6, .3, 3.2), span(61.5, uw, 5.7, .3, 3.2), span(13, 61, 8, 16.6, 18)));
    k.within({ x: -9, z: -101.7 }, () => { const r = rect(48, 4.1), cols = near ? 12 : 8, win = [[.3, 3.4], ...floors].flatMap(([a, b]) => bays(cols, 0, 48, { w: 48 / cols - .6, y0: a, y1: b, depth: .4, glass: 'glass' })); k.walls('steel', r, 0, 15.8, (i) => (i === 0 ? win : []), { skip: [2] }); k.flat('concrete', r, 15.8); });
    for (let i = 0, m = near ? 12 : 6; i < m; i++) { const f = (x) => -100 - 6.4 * (1 - .55 * ((x - um) / 36.5) ** 2), a = N0 + uw * i / m, b = N0 + uw * (i + 1) / m; for (const [y, s] of [[4.3, 1], [3.8, -1]]) k.quad('white', [a, y, -99.7], [b, y, -99.7], [b, y, f(b)], [a, y, f(a)], [0, s, 0]); k.quad('white', [a, 3.8, f(a)], [b, 3.8, f(b)], [b, 4.3, f(b)], [a, 4.3, f(a)], [0, 0, -1]); }
    for (const u of near ? [-21.5, -2.5] : []) k.block('steel', [u, 19.9, -91], [6, 1.8, 3]);

    // Side building on the training-ground side: long grey metal screens over a recessed ground floor.
    const S = [[-67, 50.6], [43, 50.6], [49, 70], [3, 70], [3, 72.6], [-27, 72.6], [-27, 70], [-73, 70]], sr = outward(S), slats = (l, per) => bays(Math.max(1, Math.round(l / per)), 0, l, { w: near ? .5 : .9, y0: 4.2, y1: 13, depth: .5, glass: 'dark' });
    k.walls('mesh', sr, 0, 13.9, (i, l) => { const a = sr[i], b = sr[(i + 1) % sr.length]; if (Math.abs(a[1] - 50.6) + Math.abs(b[1] - 50.6) < 1) return []; return l < 5 ? [] : [...slats(l, near ? 2.9 : 5.8), ...bays(Math.round(l / 5.8), 0, l, { w: 4.8, y0: .3, y1: 3.1, depth: .7, glass: 'glass' })]; });
    k.flat('steel', S, 13.9); for (const u of [-52, -32, -10, 12, 30]) k.block('concrete', [u, 14.6, 63], [near ? 4 : 5, 1.4, 2.6]);

    // Lighting: four tall leaning portals at the corners and four low racks along each side.
    const portal = (foot, head, width, y0, y1, w) => { const d = [head[0] - foot[0], head[1] - foot[1]], l = Math.hypot(...d), s = [-d[1] / l * width / 2, d[0] / l * width / 2], q = (f, e, dy = 0) => [foot[0] + d[0] * f + s[0] * e, y0 + (y1 - y0) * f + dy, foot[1] + d[1] * f + s[1] * e];
      for (const e of [-1, 1]) if (near && w > .6) { bar('white', q(0, e), q(1, e), .5); bar('white', q(0, e, -1.7), q(1, e, -1.4), .4); for (let i = 0; i < 6; i++) bar('white', q(i / 6, e, i % 2 ? 0 : -1.6), q((i + 1) / 6, e, i % 2 ? -1.6 : 0), .25); } else bar('white', q(0, e, -.4), q(1, e, -.4), w, w * 1.5);
      bar('white', q(1, -1.1), q(1, 1.1), w, w * 1.6); bar('lamp', q(1.03, -.95, -1.2 * w), q(1.03, .95, -1.2 * w), w * 1.5, w * .9); if (w > .6) bar('white', q(.62, -1), q(.62, 1), w * .6); };
    for (const s of [-1, 1]) for (const [f, h] of [[[77.5, -72], [68, -53]], [[74.5, 38.5], [67, 21]]]) portal([CU + s * f[0], f[1]], [CU + s * h[0], h[1]], 7.5, 19.6, 34.6, near ? .7 : 1.1);
    for (const u of [-40, -21.5, -2.5, 17.5]) { portal([u, 54], [u, 27.5], 8.4, 20, 25, near ? .5 : .9); portal([u, -86], [u, -61.5], 8.4, 19.6, 25, near ? .5 : .9); }
  });
  return k.finish();
}
