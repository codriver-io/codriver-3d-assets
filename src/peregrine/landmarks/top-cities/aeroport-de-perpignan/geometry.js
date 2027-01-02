// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import * as THREE from 'three';
import { masonry, rect, bays, offset, outward } from './aeroport-de-perpignan-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: x along the street front towards the control tower, z towards the apron; turned -11.5 degrees.
// Roof levels measured on LiDAR, y=0 on the pavement of the street side.
const FOOT = -.9;
const WAVE = [[-56.1, 9.8], [-52, 9.65], [-48.5, 9.5], [-45.6, 9.2], [-42.6, 8.85], [-39.6, 8.3], [-36.6, 7.55], [-33.6, 7.1], [-30.7, 6.8], [-28.45, 6.7]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail);
  k.within({ r: -11.5 * Math.PI / 180 }, () => draw(k));
  return k.finish();
}

function draw(k) {
  const { near } = k, lift = near ? .3 : .6;
  const box = (m, x0, x1, y0, y1, z0, z1, opt = {}) => k.block(m, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], opt);
  const R = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
  // Walls named by the side they face.
  const north = (m, x0, x1, z, y0, y1, o, opt) => k.wall(m, [x0, z], [x1, z], y0, y1, o, opt), south = (m, x0, x1, z, y0, y1, o, opt) => k.wall(m, [x1, z], [x0, z], y0, y1, o, opt);
  const west = (m, x, z0, z1, y0, y1, o, opt) => k.wall(m, [x, z1], [x, z0], y0, y1, o, opt), east = (m, x, z0, z1, y0, y1, o, opt) => k.wall(m, [x, z0], [x, z1], y0, y1, o, opt);
  const strip = (u0, u1, y0, y1, pitch, extra = {}) => { const n = Math.max(1, Math.round((u1 - u0) / pitch)); return bays(n, u0, u1, { w: (u1 - u0) / n - (near ? .14 : .5), y0, y1, depth: .25, side: 'panel', ...extra }); };
  /** Straight bar between two points, square in section. */
  function bar(m, p, q, w) {
    const d = q.map((v, i) => v - p[i]), L = Math.hypot(...d), t = d.map((v) => v / L), a = [t[1], -t[0], 0], la = Math.hypot(...a), e = a.map((v) => v / la * w / 2), f = [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], c = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => [0, 1, 2].map((n) => e[n] * i + f[n] * j));
    for (let i = 0; i < 4; i++) { const g = c[i], h = c[(i + 1) % 4]; k.quad(m, p.map((v, n) => v + g[n]), p.map((v, n) => v + h[n]), q.map((v, n) => v + h[n]), q.map((v, n) => v + g[n]), g.map((v, n) => v + h[n])); }
  }

  // ---- Arrivals hall: grey panels below, blue-green ribbed wall above, one long wave of a roof.
  const wave = near ? WAVE : WAVE.filter((_, i) => [0, 2, 4, 6, 9].includes(i)), T = .5, AX = -55.6, DX = -28.4, AN = -18.6, AS = 14.4, wy = (x) => { const i = Math.max(1, wave.findIndex((p) => p[0] >= x)), [a, b] = [wave[i - 1], wave[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
  const inside = [[AX, wy(AX)], ...wave.slice(1, -1), [DX, wave.at(-1)[1]]].map(([x, y]) => [x, y - T + .02]);
  north('panel', AX, DX, AN, FOOT, 4.9, [...strip(5.2, 16.4, .9, 3.9, 1.9), { u: 20.6, w: 3.2, y0: .1, y1: 3, depth: .9, mull: 1, bar: .08 }]);
  north('teal', AX, DX, AN + .45, 4.9, 6, [], { top: [...inside].reverse().map(([x, y]) => [x - AX, y]) }); k.flat('panel', R(AX, DX, AN, AN + .45), 4.9);
  south('teal', AX, DX, AS, 4, 6, [], { top: inside.map(([x, y]) => [DX - x, y]) }); south('panel', AX, DX, AS, FOOT, 4, strip(.6, DX - AX - .3, .3, 3.3, 2.4));
  west('panel', AX, AN, AS, FOOT, 4.9, strip(16, 30, 1, 3.4, 2.4)); west('teal', AX, AN + .45, AS, 4.9, wy(AX) - T + .02); box('panel', AX, AX + .3, 4.9, wy(AX) - T, AN + (near ? .1 : -.12), AN + .45, { skip: 'bts' });
  if (near) for (let x = AX + 1.1; x < DX - .4; x += 1.1) { box('panel', x - .04, x + .04, 4.9, wy(x) - T, AN + .19, AN + .45, { skip: 'bts' }); box('panel', x - .04, x + .04, 4.3, wy(x) - T, AS, AS + .26, { skip: 'btn' }); }
  { const z0 = AN - 2.3, z1 = AS + 1.1; wave.slice(1).forEach(([x1, y1], i) => { const [x0, y0] = wave[i], n = [y0 - y1, x1 - x0, 0]; k.quad('roof', [x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], n); k.quad('wood', [x0, y0 - T, z0], [x1, y1 - T, z0], [x1, y1 - T, z1], [x0, y0 - T, z1], n.map((v) => -v)); for (const [z, s] of [[z0, -1], [z1, 1]]) k.quad('white', [x0, y0 - T, z], [x1, y1 - T, z], [x1, y1, z], [x0, y0, z], [0, 0, s]); });
    for (const [[x, y], s] of [[wave[0], -1], [wave.at(-1), 1]]) k.quad('white', [x, y - T, z0], [x, y - T, z1], [x, y, z1], [x, y, z0], [s, 0, 0]); }

  // ---- Departures hall: tilted roof, highest over the pavement, on white V pillars.
  const ry = (z) => 12.1 - (z + 25.2) * .083, F = -18.2, EX = 13, t2 = .55, up = [0, 1, .083];
  const slope = (pts, m, d, h) => k.poly(m, pts.map(([x, z]) => [x, ry(z) + d, z]), h), A = [[-28.9, -25.2], [11.2, -25.2], [13.6, -20], [13.6, -10.6], [-28.9, -10.6]], B = [[-28.9, -10.6], [-.7, -10.6], [-.7, -6.3], [-28.9, -6.3]];
  for (const P of [A, B]) { slope(P, 'roof', 0, up); slope(P, 'wood', -t2, up.map((v) => -v)); }
  const rim = [[-28.9, -25.2], [11.2, -25.2], [13.6, -20], [13.6, -10.6], [-.7, -10.6], [-.7, -6.3], [-28.9, -6.3]]; rim.forEach((p, i) => { const q = rim[(i + 1) % rim.length]; k.quad('white', [p[0], ry(p[1]) - t2, p[1]], [q[0], ry(q[1]) - t2, q[1]], [q[0], ry(q[1]), q[1]], [p[0], ry(p[1]), p[1]], [q[1] - p[1], 0, p[0] - q[0]]); });
  const under = (z) => ry(z) - t2 + .02, L = EX - DX;
  north('panel', DX, EX, F, FOOT, 4.1, [...strip(.8, 13.6, .7, 3.5, 1.9), ...strip(17.5, 23.5, .1, 3.3, 2), ...strip(29, 36, .1, 3.3, 2.3)]);
  north('panel', DX, EX, F, 4.9, under(F), [...strip(1.8, L - .5, 5.05, 8.3, 2), ...(near ? strip(1.8, L - .5, 8.55, 10.4, 4, { glass: 'teal', depth: .12 }) : [])]);
  const side = (z0, z1) => [[z1 - z0, under(z1)], [0, under(z0)]];
  east('panel', EX, F, -10.6, FOOT, 9, strip(1, 6.6, 5.05, 8.3, 1.9), { top: side(F, -10.6) }); k.wall('panel', [DX, -6.6], [DX, F], FOOT, 9, [], { top: [[-6.6 - F, under(F)], [0, under(-6.6)]] }); south('panel', DX, -1, -6.6, 5, under(-6.6), strip(1, 26, 6.6, 9, 2.6)); south('panel', -1, EX, -10.6, 5, under(-10.6)); east('panel', -1, -10.6, -6.6, 5, 9, [], { top: side(-10.6, -6.6) });
  // First-floor slab reaching out over the pavement, and the lower white hood that runs on to the arrivals door.
  { const P = [[DX - .3, F], [DX + 2.2, F - 3.3], [EX - 1, F - 3.3], [EX, F]]; k.prism('white', outward(P), 4.1, 4.9, { bottom: true }); box('white', -39.4, DX, 3.35, 4.1, AN - 1.7, AN, { skip: 's-' }); }
  // Five V pillars: feet 8 m apart, heads almost touching under the roof.
  for (let i = 0; i < 5; i++) { const x = -23.2 + i * 7.7, z = -24.4, h = (zz) => ry(zz) - t2 + .05, w = near ? .42 : .55; for (const s of [-1, 1]) bar('white', [x + s * .12, near ? FOOT : FOOT, z], [Math.min(10.8, x + s * 3.6), h(-23.6), -23.6], w); }

  // ---- Middle: low roofs, plant strip, and the block at the east end.
  k.flat('roof', R(DX, 16.6, -10.6, 3.2), 5.4); east('panel', 16.6, -10.6, 3.2, FOOT, 5.4, strip(1, 12.6, 1, 3.4, 2.4)); north('panel', EX, 16.6, -10.6, FOOT, 8.6); k.flat('roof', R(DX, DX + 29, -6.62, -6.58), 5.4);
  box('panel', 10.4, 16.6, 5.4, 8.6, -10.6, -2.4, { cap: 'roof', skip: near ? 'bn' : 'bn' }); box('panel', DX, 18.6, 5.4, 8.7, -2.4, 3.2, { cap: 'roof', skip: 'bs' });
  for (const x of near ? [-22, -15, -4, 4, 13] : [-18, 6]) box('roof', x - 1.6, x + 1.6, 8.7, 10.1, -1.4, 1.4);

  // ---- Apron block behind its white screen of round holes.
  const S0 = 3.2, S1 = 16, SX = 18.8, top = (z) => 12.6 - (z - S0) * .105, rim2 = R(DX, SX, S0, S1);
  k.poly('roof', rim2.map(([x, z]) => [x, top(z), z]), [0, 1, .1]); north('panel', DX, SX, S0, 5.4, top(S0));
  south('panel', DX, SX, S1, FOOT, top(S1), [...strip(.4, SX - DX - 1, 5, 7.6, 2), ...strip(.4, SX - DX - 1, 8, 10.6, 2), ...strip(.4, SX - DX - .4, .2, 3.4, 2)]);
  k.wall('panel', [DX, S1], [DX, S0], 4, 11, strip(1, 11.8, 5.2, 10.4, 2.6), { top: [[S1 - S0, top(S0)], [0, top(S1)]] }); k.wall('panel', [SX, S0], [SX, S1], FOOT, 11, strip(1, 11.8, 5.2, 10.4, 2.6), { top: [[S1 - S0, top(S1)], [0, top(S0)]] });
  k.wall('panel', [DX, S1], [DX, AS], FOOT, 4);
  /** One screen panel w by 7.1 m with round holes, standing on a -Z face of the current frame from (x, y). */
  function screen(x, y, w, h) {
    const holes = [], seg = near ? 8 : 6, add = (cx, cy, r, n = seg) => holes.push(Array.from({ length: n }, (_, i) => new THREE.Vector2(cx + r * Math.cos((i + .5) / n * 2 * Math.PI), cy + r * Math.sin((i + .5) / n * 2 * Math.PI))).reverse());
    if (near) { const rows = 6, p = h / rows, c = w / 4; for (let j = 0; j < rows; j++) { const odd = j % 2, n = odd ? 3 : 4; for (let i = 0; i < n; i++) add((i + (odd ? 1 : .5)) * c, (j + .5) * p, [.45, .38, .47, .34][(i * 3 + j) % 4]); if (odd) for (const s of [.27, w - .27]) add(s, (j + .5) * p, .19, 6); } }
    else { const rows = 3, p = h / rows, c = w / 3; for (let j = 0; j < rows; j++) for (let i = 0; i < 3; i++) add((i + .5) * c, (j + .5) * p, [.55, .5, .46][(i + j) % 3], 6); }
    const rim3 = [[0, 0], [w, 0], [w, h], [0, h]].map((p) => new THREE.Vector2(...p)), tris = THREE.ShapeUtils.triangulateShape(rim3, holes);
    k.poly('white', [...rim3, ...holes.flat()].map((p) => [x + p.x, y + p.y, 0]), [0, 0, -1], tris);
  }
  const SY = 4.45, SH = 7.1, SF = S1 + .95, SW = DX - .8, SE = SX + .8, n = 12, w = (SE - SW) / n;
  k.within({ x: SE, z: SF, r: Math.PI }, () => { for (let i = 0; i < n; i++) screen(i * w, SY, w, SH); }); // faces the apron
  k.within({ x: SW, z: SF, r: -Math.PI / 2 }, () => { for (let i = 0; i < 3; i++) screen(i * 4.3, SY, 4.3, SH); }); k.within({ x: SE, z: SF - 12.9, r: Math.PI / 2 }, () => { for (let i = 0; i < 3; i++) screen(i * 4.3, SY, 4.3, SH); });
  // Lid and foot of the screen, tying it back to the walls.
  for (const [x0, x1, z0, z1] of [[SW, SE, S1, SF], [SW, DX, SF - 12.9, S1], [SX, SE, SF - 12.9, S1]]) { k.flat('white', R(x0, x1, z0, z1), SY, false); k.flat('white', R(x0, x1, z0, z1), SY + SH - .55); }
  for (const x of [SW, SE]) { north('white', Math.min(x, x === SW ? DX : SX), Math.max(x, x === SW ? DX : SX), SF - 12.9, SY, SY + SH - .55); }

  // Apron canopy and its yellow door frames.
  box('panel', AX, SX + .8, 3.75, 4.3, 14.4, 22.2, { skip: 'n-', cap: 'roof' });
  for (const x of [-12, -4.5, 2.5, 9, 15.4]) { const z0 = S1, z1 = 18.4; box('yellow', x - 1.5, x - 1.15, FOOT, 3.2, z0, z1, { skip: 'bnt' }); box('yellow', x + 1.15, x + 1.5, FOOT, 3.2, z0, z1, { skip: 'bnt' }); box('yellow', x - 1.5, x + 1.5, 3.2, 3.75, z0, z1, { skip: 'nt-' }); }
  box('yellow', -27.6, -22.6, FOOT, 3.75, S1, S1 + 1.6, { skip: 'bnt' });

  // ---- Hall next door: ochre walls under a very low white roof.
  const HN = -17.4, HS = 14, HW = 24.4, HE = 49.6, HM = (HW + HE) / 2, g = (o) => ({ ...o, depth: .3 });
  north('cream', HW, HE, HN, FOOT, 7.2, [g({ u: 17.8, w: 3.4, y0: .1, y1: 3.6, glass: 'white' }), g({ u: 13.4, w: 3.4, y0: .1, y1: 3.6, glass: 'white' }), g({ u: 4, w: 3, y0: .1, y1: 4, glass: 'wood' }), g({ u: 21.8, w: 2.4, y0: 2, y1: 3.4 })], { top: [[HE - HW, 7.2], [(HE - HW) / 2, 7.85], [0, 7.2]] });
  south('cream', HW, HE, HS, FOOT, 7.2, bays(3, 1.5, HE - HW - 1.5, g({ w: 4.6, y0: .1, y1: 4.4, glass: 'white' })), { top: [[HE - HW, 7.2], [(HE - HW) / 2, 7.85], [0, 7.2]] });
  west('cream', HW, HN, HS, FOOT, 7.2, [...strip(2, 30, 5.2, 6.4, 2.8, { side: 'cream' }), g({ u: 24, w: 2, y0: .1, y1: 3 })]); east('cream', HE, HN, HS, FOOT, 7.2, strip(2, 30, 5.2, 6.4, 2.8, { side: 'cream' }));
  k.within({ x: HM, z: (HN + HS) / 2, r: Math.PI / 2 }, () => { const l = HS - HN + (near ? .8 : 1.2), d = HE - HW + (near ? 1 : 1.2); for (const s of [-1, 1]) { k.quad('white', [-l / 2, 7.35, s * d / 2], [l / 2, 7.35, s * d / 2], [l / 2, 8, 0], [-l / 2, 8, 0], [0, 1, s * .05]); k.quad('white', [-l / 2, 7.12, s * d / 2], [l / 2, 7.12, s * d / 2], [l / 2, 7.35, s * d / 2], [-l / 2, 7.35, s * d / 2], [0, 0, s]); k.quad('white', [-l / 2, 7.12, s * d / 2], [l / 2, 7.12, s * d / 2], [l / 2, 7.77, 0], [-l / 2, 7.77, 0], [0, -1, 0]); k.poly('white', [[s * l / 2, 7.12, -d / 2], [s * l / 2, 7.77, 0], [s * l / 2, 8, 0], [s * l / 2, 7.35, -d / 2]], [s, 0, 0]); k.poly('white', [[s * l / 2, 7.12, d / 2], [s * l / 2, 7.77, 0], [s * l / 2, 8, 0], [s * l / 2, 7.35, d / 2]], [s, 0, 0]); } });
  box('white', HW, HE, 5.9, 6.3, HS, HS + 6, { skip: 'n-' }); for (const x of [HW + .4, HM - 4, HM + 4, HE - .4]) box('panel', x - .15, x + .15, FOOT, 5.9, HS + 5.4, HS + 5.7, { skip: 'bt' });

  // ---- Office block and control tower, in their own turn.
  k.within({ x: 81.75, z: 15.65, r: -21.8 * Math.PI / 180 }, () => {
    const rows = (l, ys, pitch = 2.6) => ys.flatMap(([a, b]) => strip(.7, l - .7, a, b, pitch, { side: 'cream' }).map((o) => ({ ...o, w: Math.min(o.w, 1.7) }))), roofed = (r, y, h) => { const i = offset(r, -.35); k.walls('cream', [...i].reverse(), y - h, y, null, { keep: true }); k.flat('white', r, y, true, [[...i].reverse()]); k.flat('roof', i, y - h); };
    const tow = rect(8.9, 8.4);
    const O = R(-7.4, 3.4, -34.8, -18.4), M = R(-8.6, 4.6, -18.4, -4.2);
    k.walls('cream', O, FOOT, 8.3, (i, l) => (i === 2 ? [] : rows(l, [[1, 2.6], [4.6, 6.2]]))); roofed(O, 8.3, .5);
    k.walls('cream', M, FOOT, 14.9, (i, l) => (i === 0 ? rows(l, [[10.4, 12]], 4) : i === 2 ? rows(l, [[10.4, 12]], 4) : rows(l, [[1, 2.6], [4.4, 6], [7.8, 9.4], [11.2, 12.8]]))); roofed(M, 14.9, .5);
    k.walls('cream', tow, FOOT, 17.7, (i, l) => (i === 0 ? [] : rows(l, [[1, 2.6], [4.4, 6], [7.8, 9.4], [11.2, 12.8]]))); roofed(tow, 17.7, .4);
    // Glass cabin leaning outwards under a flat dark roof.
    const oct = (r) => { const c = r * .42; return outward([[-r, -c], [-c, -r], [c, -r], [r, -c], [r, c], [c, r], [-c, r], [-r, c]]); }, lo = oct(2.75), hi = oct(3.4); k.walls('white', lo, 17.3, 18.6); k.loft('glass', lo, 18.6, hi, 21.1); k.prism('panel', oct(3.75), 21.1, 21.5, { bottom: true }); k.prism('roof', oct(1.4), 21.5, near ? 21.9 : 22.1, {});
    if (near) lo.forEach((p, i) => { const q = hi[i], d = Math.hypot(...p); bar('panel', [p[0] * (1 + .06 / d), 18.55, p[1] * (1 + .06 / d)], [q[0] * (1 + .06 / d), 21.15, q[1] * (1 + .06 / d)], .16); });
    if (near) for (const [r, y, h] of [[offset(tow, -.2), 17.7, 1], [offset(M, -.2), 14.9, 1]]) r.forEach((p, i) => { const q = r[(i + 1) % r.length]; for (const e of [.5, h]) bar('white', [p[0], y + e, p[1]], [q[0], y + e + .001, q[1]], .07); const c = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2.4)); for (let j = 0; j < c; j++) { const x = p[0] + (q[0] - p[0]) * j / c, z = p[1] + (q[1] - p[1]) * j / c; box('white', x - .035, x + .035, y, y + h, z - .035, z + .035, { skip: 'b' }); } });
  });
}
