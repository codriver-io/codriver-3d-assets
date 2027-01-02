// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, bays, outward, offset } from './beffroi-de-charleroi-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, F = SPEC.floor, C = SPEC.cornice, P = SPEC.parapet, DECK = 17.1;
const oct = (r) => outward(circle(r / Math.cos(Math.PI / 8), 8, 0, 0, Math.PI / 8));
// Outline, clockwise on the map from the belfry's north-east corner: every side has the street on its left.
const O = [[5.9, -3.6], [6.1, -2.3], [27.5, 38.6], [34.9, 54], [16.3, 82.7], [-32.9, 78.8], [-35.9, 73.8], [-30.1, 60.2], [-32.2, 59.2], [-14.5, 16.9], [-12.1, 16.9], [-3.2, -3.1], [-3.1, -4.4]];
const COURTS = [[[13.5, 37.4], [17.2, 45.6], [13.6, 47.6], [2.4, 41], [6.1, 32.4]], [[-9, 68], [-5.7, 60], [8, 68.5]]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', seam: 'slate', metal: 'slate', void: 'glass', sky: 'glass' } }), { near } = k;
  const S = (n, f) => (near ? n : f);
  /** Frame of one side of the outline: X along it, -Z to the street. */
  const side = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const edge = (i, fn) => side(O[i], O[(i + 1) % O.length], fn);
  const arch = (w, y0, y1) => ({ w, y0, y1, arch: true, depth: .55, mull: 1, bar: .06, side: 'grey' }), tall = (w, y0, y1) => ({ w, y0, y1, depth: .7, mull: 1, bar: .07, side: 'stone' });
  /** Hollow stage: both faces and the reveals, so the sky shows through. */
  const stage = (mat, ring, by, y0, y1, list) => { const inner = offset(ring, -by), n = ring.length; ring.forEach((p, i) => { const q = ring[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = inner[i], b = inner[(i + 1) % n], M = Math.hypot(b[0] - a[0], b[1] - a[1]), l = list(i, L); k.wall(mat, p, q, y0, y1, l.map((o) => ({ ...o, glass: null, depth: by }))); k.wall(mat, b, a, y0, y1, l.map((o) => ({ ...o, u: M - (o.u - (L - M) / 2), glass: null, depth: 0 }))); }); };
  const cardinal = (ring) => ring.map((p, i) => { const q = ring[(i + 1) % 8]; return Math.min(Math.abs(p[0] + q[0]), Math.abs(p[1] + q[1])) < .1; });
  /** Rusticated grey ground floor with arches. */
  const ground = (L, list) => { k.wall('grey', [0, 0], [L, 0], 0, F, list); if (near) k.courses('grey', [0, 0], [L, 0], .9, F - .5, list, { pitch: 1.05, h: .8, by: .11, rim: .5 }); };

  // ---- Street fronts. A long range: arches below, tall windows between flat piers above.
  const range = (i, n, m0 = 1.2, m1 = 1.2) => edge(i, (L) => {
    const p = (L - m0 - m1) / n, w = Math.min(2.2, p * .62); ground(L, bays(n, m0, L - m1, arch(w, 1.4, 5.2)));
    k.wall('stone', [0, 0], [L, 0], F, P, [...bays(n, m0, L - m1, tall(w, 8, 11.6)), ...bays(n, m0, L - m1, tall(w, 12.4, 15))]);
    for (let j = 0; j <= n; j++) { const x = Math.min(L - .5, Math.max(.5, m0 + j * p)); k.block('trim', [x, (F + C) / 2, -.17], [.85, C - F, .34], { skip: 'sbt' }); }
  });
  range(1, 11, 2.4, 1); range(4, 12); range(8, 11); edge(9, (L) => { k.wall('grey', [0, 0], [L, 0], 0, F); k.wall('stone', [0, 0], [L, 0], F, P); }); range(10, 5, 1, 2.6);
  for (const i of [0, 5, 7, 11]) edge(i, (L) => { k.wall('grey', [0, 0], [L, 0], 0, F); k.wall('stone', [0, 0], [L, 0], F, P, L > 4 ? bays(1, 0, L, tall(2, 8.2, 14)) : []); });

  // Main front to Place Charles II: seven bays behind eight columns, solid corner pavilions, a relief in the attic.
  edge(3, (L) => {
    const A = 3.35, p = (L - 2 * A) / 7, list = Array.from({ length: 7 }, (_, j) => ({ u: A + (j + .5) * p, ...(j > 1 && j < 5 ? { w: 2.5, y0: 1, y1: 5.5, arch: true, depth: .9, glass: 'void', side: 'grey', keepDepth: true } : arch(2.1, 2.3, 5.4)) }));
    ground(L, list); k.wall('stone', [0, 0], [L, 0], F, P, [{ u: L / 2, w: L - 2 * A + .5, y0: 7.7, y1: 13.8, depth: 1.25, glass: 'stone', keepDepth: true, side: 'stone' }]);
    k.within({ z: 1.14 }, () => { for (let j = 0; j < 7; j++) { const x = A + (j + .5) * p; k.quad('glass', [x - 1.42, 8, 0], [x + 1.42, 8, 0], [x + 1.42, 13.4, 0], [x - 1.42, 13.4, 0], [0, 0, -1]); if (near) { for (const s of [-.45, .45]) k.block('trim', [x + s, 10.7, -.05], [.12, 5.4, .1], { skip: 'sbt' }); k.block('trim', [x, 11.9, -.06], [2.84, .14, .12], { skip: 's' }); } } });
    for (let j = 0; j <= 7; j++) k.column('trim', A + j * p, .42, .46, 7.7, 13.8, { seg: 9 });
    for (let j = 0; j < 3; j++) k.block('grey', [L / 2, .85 - j * .3, -.35 - j * .38], [3 * p + 1.4 + j * .7, .3, .75], { skip: 'sb' }); k.block('grey', [L / 2, .35, -.3], [3 * p + 1, .7, .7], { skip: 'sbt' });
    k.block('trim', [L / 2, 7.1, -.5], [L - 2 * A + 1, 1, .95], { skip: 's' }); if (near) for (let j = 0; j <= 7; j++) k.block('grey', [A + j * p, 5.75, -.3], [.6, 1.6, .58], { skip: 's' });
    // attic with its relief, and the seated groups on the corners
    k.block('stone', [L / 2, P + .75, .55], [L - 2 * A - .4, 1.5, 1.1], { cap: 'trim' }); k.block('trim', [L / 2, P + 1.55, .5], [L - 2 * A, .22, 1.4], { skip: '' });
    if (near) { for (const s of [-1, 1]) { k.block('trim', [L / 2 + s * 9.2, P + .7, -.08], [3.2, .95, .16], { skip: 's' }); k.block('trim', [L / 2 + s * 6.6, P + .7, -.14], [.5, 1.5, .28], { skip: 's' }); } for (let j = 0; j < 9; j++) k.boss('trim', L / 2 + (j - 4) * 1.15, P + .7, 0, .62, .4 + (j % 2) * .1, .24, j, 6); }
    for (const x of [1.9, L - 1.9]) { k.block('trim', [x, P + .2, 1.1], [2.9, .5, 1.5]); k.boss('trim', x, P + 1, .4, .1, .1, .1); for (const s of [-1, 0, 1]) k.lathe('trim', x + s * .85, 1.1, [[.55, P + .4], [.5, P + 1.2 + (s ? 0 : .5)], [.22, P + 1.6 + (s ? 0 : .5)], [.24, P + 1.9 + (s ? 0 : .5)], [0, P + 2.15 + (s ? 0 : .5)]], S(6, 4)); }
  });
  /** Pavilion whose great round-headed window breaks through the cornice under an arched gable. */
  const pavilion = (i, half) => edge(i, (L) => {
    const u = L / 2, R = 3.7, sideBays = [-1, 1].map((s) => u + s * half);
    ground(L, [{ u, ...arch(2.4, 1, 5.3) }, ...sideBays.map((x) => ({ u: x, ...arch(1.9, 1.4, 5.1) }))]);
    k.wall('stone', [0, 0], [L, 0], F, P, [{ u, w: 3.5, y0: 7.8, y1: 10.9, depth: .8, mull: 2, bar: .07, side: 'stone' }, { u, w: 3.5, y0: 11.9, y1: 16, arch: 1.75, depth: .8, mull: 2, bar: .07, side: 'stone' }, ...sideBays.map((x) => ({ u: x, ...tall(1.7, 7.8, 10.9) }))]);
    for (const s of [-1, 1]) for (const d of near ? [2.4, 3.5] : [2.95]) k.column('trim', u + s * d, -.42, near ? .42 : .7, 7.4, 14.6, { seg: 9 }); for (const s of [-1, 1]) { k.block('trim', [u + s * 2.95, 7.1, -.45], [2.2, .6, .9], { skip: 's' }); k.block('trim', [u + s * 2.95, 14.9, -.45], [2.2, .6, .9], { skip: 's' }); }
    // arched gable: face, moulding and the vault behind it
    const n = S(12, 6), y = C - .1, pts = Array.from({ length: n + 1 }, (_, j) => { const t = Math.PI * j / n; return [u + Math.cos(t) * R, y + Math.sin(t) * 3.5]; });
    k.poly('stone', pts.map(([a, b]) => [a, b, -.72]), [0, 0, -1]); for (let j = 0; j < n; j++) { const [a, b] = pts[j], [c, d] = pts[j + 1]; k.quad('trim', [a, b, -.72], [c, d, -.72], [c, d, 2.6], [a, b, 2.6], [(a + c) / 2 - u, b + d - 2 * y + .1, 0]); } k.poly('stone', pts.map(([a, b]) => [a, b, 2.6]), [0, 0, 1]);
    k.within({ z: -.72 }, () => k.archivolt('trim', [0, 0], [L, 0], u, y, R - .75, .78, .45, { rise: 2.8, steps: n })); if (near) for (const s of [-1, 0, 1]) k.boss('trim', u + s * 1.1, y + 1.2 + (s ? 0 : .5), -.72, .62, .6, .35, s + 2, 7);
  });
  pavilion(2, 6); pavilion(6, 5.4);
  // Foot of the belfry: door and tall arched window towards Place du Manège.
  edge(12, (L) => {
    const door = { u: L / 2, w: 2.7, y0: 0, y1: 4.4, arch: true, depth: .9, glass: 'void', side: 'grey', keepDepth: true }; ground(L, [door]);
    k.wall('stone', [0, 0], [L, 0], F, P, [{ u: L / 2, w: 3.1, y0: 7.6, y1: 14.2, arch: true, depth: .7, mull: 2, bar: .09, side: 'stone' }]); k.archivolt('trim', [0, 0], [L, 0], L / 2, 12.65, 1.55, .5, .2);
    k.block('trim', [L / 2, 7.05, -.35], [5.6, .9, .7], { skip: 's' }); k.block('trim', [L / 2, 15, -.2], [.9, 1.5, .4], { skip: 's' }); if (near) k.archivolt('grey', [0, 0], [L, 0], L / 2, 3.05, 1.35, .7, .25);
  });

  // String course, cornice and parapet run round the whole outline; the courtyards stay open.
  k.band('trim', O, F - .02, F + .5, .22, { under: true }); k.band('trim', O, C - .55, C - .15, .3, { under: true }); k.band('trim', O, C - .15, C + .35, .75, { under: true });
  k.band('trim', O, P - .22, P, .1); const inner = offset(O, -.5); inner.forEach((p, i) => { const q = inner[(i + 1) % inner.length]; k.wall('stone', q, p, DECK, P); }); k.flat('trim', O, P, true, [[...inner].reverse()]);
  k.flat('slate', inner, DECK, true, COURTS.map((r) => [...outward(r)].reverse()));
  for (const r of COURTS) { const c = [...outward(r)].reverse(); c.forEach((p, i) => { const q = c[(i + 1) % c.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('stone', p, q, .1, DECK, L > 5 ? [...bays(Math.floor(L / 3), .5, L - .5, { w: 1.5, y0: 8, y1: 11, depth: .25 }), ...bays(Math.floor(L / 3), .5, L - .5, { w: 1.5, y0: 12.5, y1: 15, depth: .25 })] : []); }); k.flat('grey', r, .1); }

  // ---- Roofs.
  const eye = (x, y, z, s, mat = 'bronze') => { const w = .8 * s, h = 1.05 * s; k.within({ x, y, z }, () => { const n = S(5, 2), pts = [[w, 0], ...Array.from({ length: n + 1 }, (_, j) => { const t = Math.PI * j / n; return [Math.cos(t) * w, h * .45 + Math.sin(t) * h * .6]; }), [-w, 0]]; k.poly(mat, pts.map(([a, b]) => [a, b, -.35]), [0, 0, -1]); if (near) k.poly('void', pts.map(([a, b]) => [a * .62, b * .72 + .16 * s, -.46]), [0, 0, -1]); for (let j = 0; j < pts.length - 1; j++) { const [a, b] = pts[j], [c, d] = pts[j + 1]; k.quad(mat, [a, b, -.35], [c, d, -.35], [c, d, 1.6 * s], [a, b, 1.6 * s], [(a + c) / 2, (b + d) / 2 - h * .3, 0]); } }); };
  // Front mansard with its iron cresting and three rows of eyes.
  edge(3, (L) => k.within({ x: L / 2, z: 7.6 }, () => {
    const W = L - 1.6, D = 13.4, H = 9.2, y = DECK + .02; k.roof('slate', W, D, y, H, { hip: 3.4 }); if (near) { k.block('metal', [0, y + H + .28, 0], [W - 6.8, .1, .08], { skip: '' }); k.block('metal', [0, y + H + .02, 0], [W - 6.6, .2, .4], { skip: 'b' }); for (let j = 0; j < 44; j++) k.block('metal', [(j - 21.5) * (W - 7.2) / 44, y + H + .4, 0], [.09, .75, .09], { skip: 'b' }); }
    const at = (x, h, s) => eye(x, y + h, -D / 2 * (1 - h / H), s); for (const s of [-1, 1]) { at(s * 11.2, 1.6, 1.15); for (const x of near ? [3.9, 7.6, 11.2] : [5, 10.4]) at(s * x, 3.9, .78); if (near) for (const x of [5.6, 9.2]) at(s * x, 6.2, .6); k.within({ r: s * Math.PI / 2 }, () => { for (const [x, h] of [[-2, 2], [2, 2], [0, 4.6]]) eye(x, y + h, -(W / 2 - 3.4 * h / H), .75); }); }
    // campanile
    const oc = rect(3.3, 3.3); k.loft('slate', rect(5.6, 6), y + 2.6, rect(3.5, 3.5), y + H + 2.2); k.within({ y: y + 2.2, z: -3.9 }, () => { k.block('bronze', [0, 1.5, 0], [2.7, 3, 1.6], { skip: 'b' }); k.within({ z: -.8 }, () => { k.archivolt('bronze', [-2, 0], [2, 0], 2, 2.6, 1.1, .5, .28); k.poly('glass', circle(.95, S(14, 8)).map(([a, b]) => [a, 1.75 + b, -.12]), [0, 0, -1]); }); k.poly('bronze', [[-1.6, 3, -.9], [1.6, 3, -.9], [0, 4.1, -.9]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('bronze', [s * 1.6, 3, -.9], [0, 4.1, -.9], [0, 4.1, 1.6], [s * 1.6, 3, 1.6], [s, 1, 0]); });
    const g = y + H + 2.2; k.lathe('metal', 0, 0, [[1.6, g - .9], [2.5, g - .1], [2.5, g + .15]], S(16, 8)); k.flat('metal', circle(2.5, S(16, 8)), g + .15); if (near) { k.lathe('bronze', 0, 0, [[2.42, g + 1.05], [2.5, g + 1.05], [2.5, g + 1.2], [2.36, g + 1.2]], 16); circle(2.42, 24).forEach(([a, b]) => k.block('bronze', [a, g + .6, b], [.1, .95, .1], { skip: 'bt' })); }
    stage('bronze', oc, .5, g + .15, g + 5.4, () => [{ u: 1.65, w: 1.45, y0: g + .7, y1: g + 4.3, arch: true }]); k.band('metal', oc, g + 5.4, g + 5.75, .3, { lid: true, under: true, solid: true });
    for (const [a, b] of rect(3.7, 3.7)) { k.block('metal', [a, g + 2.9, b], [.55, 5.5, .55]); k.lathe('metal', a, b, [[.2, g + 5.6], [.3, g + 6.1], [.1, g + 6.4], [.05, g + 7]], S(6, 4)); }
    const up = rect(2.5, 2.5); k.walls('metal', up, g + 5.75, g + 8.7); if (near) up.forEach((p, i) => { const q = up[(i + 1) % 4]; side(p, q, (l) => { for (let j = 0; j < 6; j++) k.block('bronze', [l / 2, g + 6.35 + j * .38, -.06], [1.5, .16, .14], { skip: 's' }); }); }); k.band('bronze', up, g + 8.7, g + 9.05, .3, { lid: true, under: true, solid: true });
    k.lathe('bronze', 0, 0, [[1.3, g + 9.05], [1.25, g + 9.6], [.95, g + 10.4], [.5, g + 10.95]], S(12, 8)); k.lathe('metal', 0, 0, [[.5, g + 10.9], [.45, g + 12], [.62, g + 12.15], [.3, g + 12.6], [.09, g + 13.3], [.05, g + 14.6], [0, g + 14.8]], S(8, 4));
  }));
  // Range on the south street, behind the front mansard.
  edge(4, (L) => k.within({ x: L / 2 + 3, z: 7.4 }, () => { k.roof('slate', L - 9, 13, DECK + .04, 9.7, { hipW: 6, hipE: 6 }); const n = S(11, 5); for (let j = 0; j < n; j++) eye((j - (n - 1) / 2) * 34 / (n - 1), DECK + 1.2, -6.5 * (1 - 1.2 / 9.7), .9, 'copper'); }));
  // Council wing along the west street: a high hall roof in standing seam between two stone gables.
  edge(8, (L) => {
    const e = [.6, DECK + .06], r = [12.6, 28.6], q = [18, 20], a = .6, b = L - .3; k.quad('seam', [a, e[1], e[0]], [b, e[1], e[0]], [b, r[1], r[0]], [a, r[1], r[0]], [0, 1, -1]); k.quad('slate', [a, q[1], q[0]], [b, q[1], q[0]], [b, r[1], r[0]], [a, r[1], r[0]], [0, 1, 1]); k.quad('stone', [a, DECK, q[0]], [b, DECK, q[0]], [b, q[1], q[0]], [a, q[1], q[0]], [0, 0, 1]);
    const N = S(13, 0); for (let j = 1; j < N; j++) { const x = a + j * (b - a) / N, h = .16; k.quad('slate', [x - .1, e[1] + h, e[0]], [x + .1, e[1] + h, e[0]], [x + .1, r[1] + h, r[0]], [x - .1, r[1] + h, r[0]], [0, 1, -1]); for (const s of [-1, 1]) k.quad('slate', [x + s * .1, e[1], e[0]], [x + s * .1, e[1] + h, e[0]], [x + s * .1, r[1] + h, r[0]], [x + s * .1, r[1], r[0]], [s, 0, 0]); }
    const prof = [[0, 19], [2.2, 19], [2.6, 21], [10.4, 28.6], [10.6, 30], [14, 30], [14.3, 28.2], [17.6, 23], [18.6, 21.6], [18.6, DECK]], T = .8;
    for (const x of [a - .3, b - T + .3]) { for (const [z, s] of [[x, -1], [x + T, 1]]) k.poly('stone', [[z, DECK, 0], ...prof.map(([u, y]) => [z, y, u])], [s, 0, 0]); for (let j = 0; j < prof.length - 1; j++) { const [u, y] = prof[j], [v, w] = prof[j + 1]; k.quad('trim', [x, y, u], [x + T, y, u], [x + T, w, v], [x, w, v], [0, v - u + .01, y - w]); } k.quad('stone', [x, DECK, 0], [x + T, DECK, 0], [x + T, 19, 0], [x, 19, 0], [0, 0, -1]); if (near) for (const [z, y] of [[1.1, 19], [12.2, 30]]) k.lathe('trim', x + T / 2, z, [[.3, y], [.45, y + .5], [.2, y + .9], [.24, y + 1.1], [0, y + 1.4]], 6); }
  });
  // Wedge behind the belfry and the long east roof with its skylights and green dormers.
  { const e0 = [5.6, -2], e1 = [27, 38.8], r0 = [2.2, -.3], r1 = [20.4, 42.3], w0 = [-2.7, -2.9], w1 = [-11.6, 16.6], y = DECK + .08, m = [9.98, 17.9], ym = 23.6, up = ([a, b], h) => [a, h, b];
    k.quad('slate', up(e0, y), up(e1, y), up(r1, 25.6), up(r0, 22.3), [1, 1, -.4]); k.quad('slate', up(w0, y), up(w1, y), up(m, ym), up(r0, 22.3), [-1, 1, 0]); k.quad('slate', up(m, ym), up(r1, 25.6), [16, 20.4, 44.4], [4, 20.4, 22.5], [-1, 1, .4]); k.quad('stone', [16, DECK, 44.4], [4, DECK, 22.5], [4, 20.4, 22.5], [16, 20.4, 44.4], [-1, 0, .4]); k.poly('stone', [up(e1, y), up(r1, 25.6), [16, 20.4, 44.4], [16, DECK, 44.4]], [.4, 0, 1]);
    side(e0, e1, (L) => { const at = (u, t) => { const X = u, z = 7.6 * t, h = y + (22.3 + (25.6 - 22.3) * u / L - y) * t; return [X, h, z * (.52 + .48 * u / L)]; }; const n = S(10, 5); for (let j = 0; j < n; j++) { const [x, h, z] = at(8 + (j + .5) * (L - 11) / n, .16); eye(x, h, z, .95, 'copper'); } const [a, b, c, d] = [at(15, .5), at(38, .5), at(38, .82), at(15, .82)].map(([x, h, z]) => [x, h + .22, z - .16]); k.quad('sky', a, b, c, d, [0, 1, -.6]); if (near) for (let j = 0; j <= 8; j++) { const f = j / 8, lo = a.map((v, i) => v + (b[i] - v) * f), hi = d.map((v, i) => v + (c[i] - v) * f); k.quad('metal', [lo[0] - .1, lo[1] + .12, lo[2]], [lo[0] + .1, lo[1] + .12, lo[2]], [hi[0] + .1, hi[1] + .12, hi[2]], [hi[0] - .1, hi[1] + .12, hi[2]], [0, 1, -.6]); } }); }
  // Middle range between the courtyards, chimney, and the domed stair turret on the south-west corner.
  k.within({ x: 3.6, z: 52, r: .54 }, () => k.roof('slate', 27, 17, DECK + .05, 5.4, { hip: 3 })); k.block('stone', [1, 24, 39.5], [1.7, 14, 1.7]); k.block('trim', [1, 31.1, 39.5], [2.1, .5, 2.1], { skip: '' });
  k.within({ x: -31.6, z: 74.4, r: 4.5 * DEG }, () => { const q = rect(3.6, 3.6); k.walls('stone', q, DECK, 23.6, (i, l) => [{ u: l / 2, w: 1.2, y0: 19.6, y1: 22, depth: .3, glass: 'void' }]); k.band('trim', q, 23.6, 24, .3, { lid: true, under: true, solid: true }); k.dome('metal', 0, 0, 1.75, 24, 2.1, S(12, 8), S(4, 2)); });

  // ---- The belfry.
  k.within({ x: SPEC.belfry.x, z: SPEC.belfry.z, r: SPEC.belfry.turn * DEG }, () => {
    const W = SPEC.belfry.side, B = 21.6, T = 44.4, box = rect(8.8, 8.4), sq = rect(W, W);
    k.walls('stone', box, DECK, B, (i, l) => [{ u: l / 2, w: 3.4, y0: 18.3, y1: 20.6, depth: .35, mull: 2, bar: .08, side: 'trim' }]); for (const [a, b] of rect(7.6, 7.2)) k.block('trim', [a, (DECK + B) / 2 + .3, b], [2, B - DECK + .7, 2], { cap: 'trim' }); k.band('trim', box, B, B + .35, .2, { lid: true, under: true });
    const slits = (l) => [-.62, .62].flatMap((d) => (near ? [22.6, 27.2, 31.8, 36.4] : [22.6]).map((y) => ({ u: l / 2 + d, w: .52, y0: y, y1: near ? y + 4 : 40.4, depth: .4, glass: 'void', side: 'brick' })));
    k.walls('brick', sq, B + .3, T, (i, l) => slits(l)); if (near) sq.forEach((p, i) => side(p, sq[(i + 1) % 4], (l) => { for (const x of [-2.3, 2.3]) k.block('brick', [l / 2 + x, 32.6, -.08], [2.6, 22, .16], { skip: 'sb' }); }));
    sq.forEach((p, i) => side(p, sq[(i + 1) % 4], (l) => k.within({ x: l / 2 }, () => {
      k.block('stone', [0, 42.85, -.12], [3.5, 3.7, .24], { skip: 's' }); k.quad('dial', [-1.36, 41.65, -.36], [1.36, 41.65, -.36], [1.36, 44.37, -.36], [-1.36, 44.37, -.36], [0, 0, -1]); if (near) for (const [x, y, w, h] of [[0, 41.55, 2.96, .2], [0, 44.47, 2.96, .2], [-1.42, 43, .16, 2.9], [1.42, 43, .16, 2.9]]) k.block('trim', [x, y, -.3], [w, h, .22], { skip: 's' });
      k.within({ y: 43.01 }, () => { for (let j = 0; j < 12; j++) { if (!near && j % 3) continue; const t = j * Math.PI / 6, m = 1.12; k.block('void', [Math.sin(t) * m, Math.cos(t) * m, -.42], [j % 3 ? .13 : .2, j % 3 ? .2 : .26, .06], { skip: 's' }); } for (const [t, len, w] of [[-62 * DEG, .75, .15], [108 * DEG, 1.05, .1]]) { const x = Math.sin(t), y = Math.cos(t), q = (a, b) => [-(x * a + y * b), y * a - x * b, -.47]; k.poly('void', [q(-.2, w), q(len, w * .5), q(len, -w * .5), q(-.2, -w)], [0, 0, -1]); } });
      // round corbelled balcony
      const n = S(16, 8), bal = [[.35, 44.85], [.9, 45.2], [1, 45.6], [1.45, 45.8], [1.5, 46.2], [1.75, 46.35], [1.75, 46.6]]; k.lathe('trim', 0, .1, near ? bal : [bal[0], bal[2], bal[6]], n, { crisp: true }); k.flat('trim', circle(1.75, n, 0, .1), 46.6); if (near) { k.lathe('trim', 0, .1, [[1.5, 47.55], [1.75, 47.55], [1.75, 47.8], [1.5, 47.8]], 16, { crisp: true }); circle(1.62, 22, 0, .1).forEach(([a, b]) => { if (b < .1) k.block('trim', [a, 47.05, b], [.17, 1, .17], { skip: 'bt' }); }); } else k.lathe('trim', 0, .1, [[1.7, 46.6], [1.7, 47.8]], n);
    })));
    k.band('stone', sq, T - .02, 46.2, .12, { lid: true, under: true }); const G = 46.2;
    for (const [a, b] of rect(5.15, 5.15)) k.within({ x: a, z: b }, () => { const s = rect(2.25, 2.25); k.walls('stone', s, G, 48.9); k.band('trim', s, 48.9, 49.2, .15, { lid: true, under: true, solid: true }); if (near) s.forEach((p, i) => side(p, s[(i + 1) % 4], (l) => { k.block('trim', [l / 2, 47.5, -.07], [1.2, 1.7, .14], { skip: 's' }); k.boss('trim', l / 2, 47.6, -.14, .36, .5, .16, i, 7); })); k.dome('stone', 0, 0, 1.05, 49.2, 1.7, S(10, 6), S(4, 2)); k.lathe('trim', 0, 0, [[.16, 50.8], [.3, 51.15], [0, 51.5]], S(6, 4)); });
    // octagonal stages: louvred bell room, frieze, windows, open lantern
    const a1 = oct(3.05), c1 = cardinal(a1); k.walls('stone', a1, G, 53.2, (i, l) => (c1[i] ? [{ u: l / 2, w: 1.95, y0: 47, y1: 52.4, depth: .45, glass: 'void', side: 'trim' }] : [])); if (near) a1.forEach((p, i) => { if (c1[i]) side(p, a1[(i + 1) % 8], (l) => { for (let j = 0; j < 9; j++) k.block('trim', [l / 2, 47.9 + j * .52, .16], [1.94, .24, .3], { skip: '' }); }); });
    k.band('trim', a1, 53.2, 53.5, .18, { under: true }); k.walls('stone', oct(3.1), 53.5, 54.2); if (near) circle(3.2, 32).forEach(([x, z], j) => k.block('trim', [x, 53.85, z], [.28, .4, .28], { skip: 'b', r: j / 32 * Math.PI * 2 })); k.band('trim', oct(3.1), 54.2, 54.7, .4, { lid: true, under: true });
    const a2 = oct(2.65), c2 = cardinal(a2); k.walls('stone', a2, 54.7, 57, (i, l) => [{ u: l / 2, w: c2[i] ? 1.5 : 1, y0: 55.1, y1: 56.5, depth: .3, mull: c2[i] ? 2 : 0, bar: .06, side: 'trim' }]); k.band('trim', a2, 57, 57.4, .35, { lid: true, under: true, solid: true }); for (const [x, z] of circle(2.9, 8, 0, 0, Math.PI / 8)) k.lathe('trim', x, z, [[.2, 57.4], [.27, 57.95], [.12, 58.3], [.18, 58.5], [0, 58.8]], S(6, 4));
    const a3 = oct(2.3), c3 = cardinal(a3); stage('stone', a3, .42, 57.4, 62.6, (i, l) => [{ u: l / 2, w: c3[i] ? 1.3 : .85, y0: 58, y1: 61.8, arch: true }]); if (near) a3.forEach((p, i) => { if (c3[i]) side(p, a3[(i + 1) % 8], (l) => k.block('stone', [l / 2, 59.7, .2], [.16, 3.9, .2], { skip: 'bt' })); });
    k.band('trim', a3, 62.6, 63.2, .35, { lid: true, under: true, solid: true });
    const R = [[2.8, 63.2], [2.75, 63.45], [1.75, 65], [.95, 67], [.95, 67.15]]; for (let j = 0; j < R.length - 1; j++) k.loft('metal', oct(R[j][0]), R[j][1], oct(R[j + 1][0]), R[j + 1][1]); k.flat('metal', oct(.95), 67.15);
    k.lathe('metal', 0, 0, [[.62, 67.15], [.6, 67.9], [.85, 68.05], [.62, 68.6], [.25, 69], [.32, 69.3], [.08, 69.7], [.06, 75.6], [0, 75.8]], S(8, 5));
  });
  return k.finish();
}
