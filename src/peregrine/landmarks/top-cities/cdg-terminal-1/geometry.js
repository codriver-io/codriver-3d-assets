// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, outward, rect } from './cdg-terminal-1-parts.js';
import { SPEC, PALETTES } from './config.js';

// y = 0 is the roadway in the sunken ring round the drum, 7.2 m under the aircraft apron.
const R = 93, BAND = 18, ROOF = 35.2, DECK = 32, WELL = 17, INNER = 52, N = 18, TAU = Math.PI * 2;
const polar = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
const sector = (r0, r1, t0, t1, n) => outward([...Array.from({ length: n + 1 }, (_, i) => polar(r1, t0 + (t1 - t0) * i / n)), ...Array.from({ length: n + 1 }, (_, i) => polar(r0, t1 + (t0 - t1) * i / n))]);
// Strokes of the building's own name on the south side, on a 4 x 7 grid.
const FONT = { T: [[0, 7, 4, 7], [2, 0, 2, 7]], e: [[0, 2.4, 4, 2.4], [4, 2.4, 4, 4.6], [0, 4.6, 4, 4.6], [0, 0, 0, 4.6], [0, 0, 4, 0]], r: [[0, 0, 0, 4.6], [0, 4.6, 2.8, 4.6]], m: [[0, 0, 0, 4.6], [0, 4.6, 5, 4.6], [2.5, 0, 2.5, 4.6], [5, 0, 5, 4.6]], i: [[.3, 0, .3, 4.6], [.3, 6, .3, 7]], n: [[0, 0, 0, 4.6], [0, 4.6, 3.6, 4.6], [3.6, 0, 3.6, 4.6]], a: [[0, 4.6, 3.6, 4.6], [3.6, 0, 3.6, 4.6], [0, 0, 3.6, 0], [0, 0, 0, 2.6], [0, 2.6, 3.6, 2.6]], l: [[.3, 0, .3, 7]], 1: [[1.6, 0, 1.6, 7], [.2, 5.6, 1.6, 7]] };
const WIDE = { T: 4, e: 4, r: 2.8, m: 5, i: .6, n: 3.6, a: 3.6, l: .6, 1: 2.2 };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { course: "concrete", slab: "concrete", plant: "deck", kerb: "tile", white: "patio", green: "patio" } }), { near } = k, seg = near ? 96 : 48;
  // Parapet band: four battered courses of precast panels with a shadow joint between them.
  const h = (ROOF + .9 - BAND) / 4;
  for (let c = 0; c < 4; c++) {
    const y = BAND + c * h, bulge = [0, .9, 1.2, .6][c], next = [.9, 1.2, .6, -.6][c];
    k.lathe(c % 2 ? 'course' : 'concrete', 0, 0, [[R - 1.6 + bulge, y], [R - 1.4 + (bulge + next) / 2 + .35, y + h - .45]], seg, { crisp: true });
    k.lathe('groove', 0, 0, [[R - 1.4 + (bulge + next) / 2 + .35, y + h - .45], [R - 1.6 + next, y + h]], seg, { crisp: true });
  }
  const top = ROOF + .9, rim = R - 2.2;
  k.flat('concrete', circle(rim, seg), top, true, [circle(rim - 1.2, seg).reverse()]);
  k.lathe('concrete', 0, 0, [[rim - 1.2, top], [rim - 1.2, ROOF]], seg);
  // Roof ring with its eighteen sunken patios, and the car deck inside it.
  const sub = near ? 5 : 2, open = 7.2 * Math.PI / 180;
  for (let i = 0; i < N; i++) {
    const t = (i + .5) / N * TAU, a = t - Math.PI / N, b = t + Math.PI / N, south = Math.cos(t - Math.PI / 2) > .8, hole = sector(63, 82, t - open, t + open, sub);
    const ring = sector(INNER, rim - 1.2, a, b, near ? 6 : 3);
    if (south) { k.flat('deck', ring, ROOF); continue; }
    k.flat('deck', ring, ROOF, true, [[...hole].reverse()]);
    k.flat(i % 7 === 5 ? 'green' : 'patio', hole, ROOF - 2.4);
    for (let j = 0; j < hole.length; j++) { const p = hole[j], q = hole[(j + 1) % hole.length], n = [-(q[1] - p[1]), 0, q[0] - p[0]]; k.quad('glass', [p[0], ROOF - 2.4, p[1]], [q[0], ROOF - 2.4, q[1]], [q[0], ROOF, q[1]], [p[0], ROOF, p[1]], n); }
    if (near) { const s = polar(58, t); k.block('plant', [s[0], ROOF + .5, s[1]], [5, 1, 3], { r: t }); }
  }
  const inn = near ? 60 : 30;
  k.lathe('course', 0, 0, [[INNER, ROOF], [INNER, DECK]], inn);
  k.flat('parking', circle(INNER, inn), DECK, true, [circle(WELL + 5, inn).reverse()]);
  k.flat('kerb', circle(INNER - 2.5, inn), DECK + .14, true, [circle(INNER - 5, inn).reverse()]);
  k.lathe('concrete', 0, 0, [[WELL + 5, DECK], [WELL + 5, ROOF]], inn); k.flat('concrete', circle(WELL + 5, inn), ROOF, true, [circle(WELL, inn).reverse()]);
  // The open well with its glazed galleries, down to the fountain court.
  k.lathe('core', 0, 0, [[WELL, ROOF], [WELL, 0]], near ? 36 : 18);
  if (near) for (const y of [6, 12, 18, 24, 30]) { k.lathe('slab', 0, 0, [[WELL - .25, y + .9], [WELL - .25, y]], 36); k.lathe('glass', 0, 0, [[WELL - .25, y - 1.2], [WELL - .25, y - 2.8]], 36); }
  k.flat('green', circle(WELL, near ? 36 : 18), .15);
  // Parked rows and the long white canopy on the car deck.
  k.within({ x: -32, z: -17, r: -.13 }, () => k.block('white', [0, DECK + 1.6, 0], [34, 3.2, 8]));
  if (near) for (let i = 0; i < 22; i++) { const t = i / 22 * TAU + .1, r = i % 2 ? 43 : 32, p = polar(r, t); if (p[0] < -14 && p[1] < 0) continue; k.block('plant', [p[0], DECK + .7, p[1]], [4.4, 1.4, 1.9], { r: t + (i % 2) * Math.PI / 2 }); }
  // Plant storeys over the south side and the lift heads.
  for (const [t0, t1, r0, r1, y] of [[62, 97, 54, 75, ROOF + 3.4], [112, 134, 56, 80, ROOF + 3.4]]) { const s = sector(r0, r1, t0 * Math.PI / 180, t1 * Math.PI / 180, near ? 8 : 4); k.prism('concrete', s, ROOF, y); if (near) k.band('groove', s, y - 1, y - .5, .12); }
  for (const [x, z, w, y] of [[5, 59, 10, 40.4], [-24, -53, 11, 39.4], [60, 7, 10, 38.8], [-33, 48, 9, 39.2]]) k.within({ x, z, r: Math.atan2(z, x) }, () => { k.block('concrete', [0, (ROOF + y) / 2, 0], [w, y - ROOF, w * .8]); if (near) k.block('course', [0, y + .1, 0], [w * .5, .2, w * .4]); });
  // Underside, forked pillars and the ramp levels behind them.
  k.lathe('groove', 0, 0, [[66, BAND - 2.2], [R - 1.6, BAND]], seg, { crisp: true });
  k.lathe('core', 0, 0, [[66, 0], [66, BAND - 2.2]], near ? 72 : 36);
  for (const [y, r] of [[4.4, 76], [9, 74], [13, 77]]) { k.lathe('slab', 0, 0, [[r, y], [r, y + 1.1]], near ? 72 : 36); k.flat('deck', circle(r, near ? 72 : 36), y + 1.1, true, [circle(66, near ? 72 : 36).reverse()]); if (near) k.flat('slab', circle(r, 72), y, false, [circle(66, 72).reverse()]); }
  for (let i = 0; i < N; i++) k.within({ r: i / N * TAU }, () => {
    k.block('concrete', [81, 5.6, 0], [4.4, 11.2, 3.9], { skip: 'bt' });
    // Fork: two arms spreading along the ring to carry the band.
    for (const s of [-1, 1]) { const f = (x) => [[x, 11.2, s * -1.95], [x, 11.2, s * 1.95], [x, 17.4, s * 9.6], [x, 17.4, s * 4.2]]; k.poly('concrete', f(83.2), [1, 0, 0]); if (near) k.poly('concrete', f(78.8), [-1, 0, 0]); k.quad('concrete', [78.8, 11.2, s * 1.95], [83.2, 11.2, s * 1.95], [83.2, 17.4, s * 9.6], [78.8, 17.4, s * 9.6], [0, -.7, s]); k.quad('concrete', [78.8, 11.2, -s * 1.95], [83.2, 11.2, -s * 1.95], [83.2, 17.4, s * 4.2], [78.8, 17.4, s * 4.2], [0, .7, -s]); }
  });
  // Shuttle stop: a low red roof running south from the drum.
  k.within({ x: 13.2, z: 127, r: Math.PI / 2 - .1 }, () => { k.block('tile', [0, 5.6, 0], [64, .8, 10], { skip: '' }); k.block('glass', [0, 2.6, 0], [60, 5.2, 7.6], { skip: 'tb' }); if (near) for (let x = -28; x <= 28; x += 8) for (const s of [-1, 1]) k.block('concrete', [x, 2.6, s * 4.4], [.5, 5.2, .5], { skip: 'tb' }); });
  // The name, laid along the curve of the lower course.
  let u = 0; const word = 'Terminal 1', scale = .8, total = [...word].reduce((s, c) => s + (c === ' ' ? 2.4 : WIDE[c] + 1.4), -1.4) * scale;
  if (near) for (const c of word) {
    if (c === ' ') { u += 2.4 * scale; continue; }
    const on = (x, y) => { const s = u + x * scale - total / 2, t = Math.PI / 2 - s / 92.9; return [93.05 * Math.cos(t), 19.1 + y * scale, 93.05 * Math.sin(t)]; };
    for (const [x0, y0, x1, y1] of FONT[c]) { const w = .55, L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L * w, dy = (y1 - y0) / L * w; k.quad('white', on(x0 - dx + dy, y0 - dy - dx), on(x1 + dx + dy, y1 + dy - dx), on(x1 + dx - dy, y1 + dy + dx), on(x0 - dx - dy, y0 - dy + dx), [0, 0, 1]); }
    u += (WIDE[c] + 1.4) * scale;
  }
  return k.finish();
}
