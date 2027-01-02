// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, outward, offset } from './palais-des-festivals-cannes-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { step: 'white', soffit: 'white' } }), { near } = k, by = near ? .5 : .75;
  const len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]);
  /** Runs `fn(L)` in the frame of side a-c: X along it from its middle, -Z out of the wall. */
  const face = (a, c, fn) => k.within({ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(len(a, c)));
  const posts = (R, y0, y1, skip = []) => R.forEach((a, i) => { if (skip.includes(i)) return; face(a, R[(i + 1) % R.length], (L) => { const n = Math.max(1, Math.round(L / (near ? 3 : 4.5))); for (let j = 1; j < n; j++) k.block('mullion', [-L / 2 + j * L / n, (y0 + y1) / 2, near ? -.14 : -.3], [near ? .22 : .28, y1 - y0, near ? .28 : .6], { skip: 'bts' }); }); });
  /** Glazed volume with proud white floor bands and a white parapet. `floors` = [bottom, top, reach] of each band. */
  const decks = (ring, top, floors, opt = {}) => {
    const R = outward(ring); let y = opt.y0 || 0; if (y) k.flat('soffit', R, y, false);
    for (const [a, b, reach = by] of floors) { if (a > y) { k.walls('glass', R, y, a, null, { keep: true }); posts(R, y, a, opt.skip); } k.band('white', R, a, b, reach, { under: true }); y = b; }
    k.flat(opt.roof || 'roof', R, top);
  };
  /** Closed white mass. */
  const mass = (ring, y0, y1, roof = 'roof') => { const R = outward(ring); k.walls('white', R, y0, y1 - .9, null, { keep: true }); k.walls('white', R, y1 - .9, y1, null, { keep: true }); k.band('white', R, y1 - .9, y1 + .25, near ? .3 : .6, { under: true }); k.flat(roof, R, y1 + .25); };

  /** Flight of steps centred on x, half as wide as `w`, climbing from z0,y0 to z1,y1 in the current frame; `carpet` = half width of the red strip. */
  const flight = (x, w, z0, z1, y0, y1, n, carpet) => { const run = (z1 - z0) / n, rise = (y1 - y0) / n; for (const [mat, a, b, lift] of carpet ? [['step', -w, -carpet, 0], ['step', carpet, w, 0], ['red', -carpet, carpet, .02]] : [['roof', -w, w, 0]]) for (let i = 0; i < n; i++) { const z = z0 + i * run - lift, y = y0 + i * rise + lift; k.quad(mat, [x + a, y, z], [x + b, y, z], [x + b, y + rise, z], [x + a, y + rise, z], [0, 0, -1]); k.quad(mat, [x + a, y + rise, z], [x + b, y + rise, z], [x + b, y + rise, z + run], [x + a, y + rise, z + run], [0, 1, 0]); } };
  /** Solid parapet beside a flight, 0.9 m thick, whose top follows `P` = [z, y]. */
  const cheeks = (x, P) => { const t = .45; for (let i = 1; i < P.length; i++) { const [[z0, y0], [z1, y1]] = [P[i - 1], P[i]]; for (const s of [-1, 1]) k.quad('white', [x + s * t, 0, z0], [x + s * t, 0, z1], [x + s * t, y1, z1], [x + s * t, y0, z0], [s, 0, 0]); k.quad('white', [x - t, y0, z0], [x + t, y0, z0], [x + t, y1, z1], [x - t, y1, z1], [0, 1, 0]); } const [z, y] = P[0]; k.quad('white', [x - t, 0, z], [x + t, 0, z], [x + t, y, z], [x - t, y, z], [0, 0, -1]); };

  // ---- North-west: glass corner pavilion, then the terraces over the casino.
  decks([[-3.8, -80], [12.6, -82], [14.2, -57], [-.5, -58]], 9.7, [[4.1, 4.9], [8.6, 9.7]]);
  decks([[.2, -59], [13.2, -58], [18, -76.6], [41.4, -73.9], [42, -45], [22, -45], [22, -5], [9, -.5], [7, -11]], 13.5, [[12.7, 13.5, near ? .3 : .6]]);
  if (near) for (const [a, c] of [[[18, -76.6], [41.4, -73.9]], [[7, -11], [.2, -59]]]) face(a, c, (L) => { for (const y of [3.2, 6.4, 9.6]) k.block('mullion', [0, y, -.1], [L, .2, .2], { skip: 's' }); });
  // Dark glass climbing in steps towards the harbour block.
  for (const [x0, x1, z0, top] of [[9.4, 20, -33.5, 16.6], [11, 21, -22.5, 19.6], [13, 22, -14, 22.9]]) { const c = outward([[x0, z0], [x1, z0], [x1, -1], [x0, -1]]); k.walls('glass', c, 13.5, top - .4, null, { keep: true }); posts(c, 13.5, top - .4); k.band('dark', c, top - .4, top, near ? .25 : .6, { under: true }); k.flat('dark', c, top); }
  // Harbour promenade: a white parapet that climbs from the quay to the decks in two ramps.
  { const inner = (z) => .4 + 6.8 * (z + 59) / 48, t = near ? .35 : .7;
    const walk = (P, wide) => { for (let i = 1; i < P.length; i++) { const [[x0, z0, y0], [x1, z1, y1]] = [P[i - 1], P[i]], w0 = wide ? inner(z0) : x0 + 2.6, w1 = wide ? inner(z1) : x1 + 2.6;
      k.quad('white', [x0, y0 - .5, z0], [x1, y1 - .5, z1], [x1, y1 + 1, z1], [x0, y0 + 1, z0], [-1, 0, 0]); k.quad('white', [x0 + t, y0, z0], [x1 + t, y1, z1], [x1 + t, y1 + 1, z1], [x0 + t, y0 + 1, z0], [1, 0, 0]); k.quad('white', [x0, y0 + 1, z0], [x1, y1 + 1, z1], [x1 + t, y1 + 1, z1], [x0 + t, y0 + 1, z0], [0, 1, 0]);
      k.quad('grey', [x0 + t, y0, z0], [x1 + t, y1, z1], [w1, y1, z1], [w0, y0, z0], [0, 1, 0]); k.quad('soffit', [x0, y0 - .5, z0], [x1, y1 - .5, z1], [w1, y1 - .5, z1], [w0, y0 - .5, z0], [0, -1, 0]); }
      for (const [p, d] of [[P[0], -1], [P.at(-1), 1]]) k.quad('white', [p[0], p[2] - .5, p[1]], [wide ? inner(p[1]) : p[0] + 2.6, p[2] - .5, p[1]], [wide ? inner(p[1]) : p[0] + 2.6, p[2] + .02, p[1]], [p[0], p[2] + .02, p[1]], [0, 0, d]); };
    walk([[-6.4, -44.4, 3.4], [-6.2, -41.5, 3.4], [-5.2, -34, 6.4], [-4.3, -21.5, 6.4], [-2.6, -14, 9.6], [-.4, -6.5, 9.6], [4.6, -1, 9.6]], true); walk([[-4, -59, 3.4], [-4, -44.4, 3.4]], true); walk([[-6.8, -51.4, .5], [-6.6, -44.4, 3.4]], false); }
  // Hall behind, plant rooms on its roof.
  mass([[14, -55.5], [41, -53], [66, -57], [84, -52], [56, -4], [21, -4]], 13.4, 23.3); mass([[33.2, -72], [42, -71.2], [43, -62], [34, -62]], 13, 19.4);
  k.walls('dark', outward([[37, -47], [53, -44], [50, -20], [35, -22]]), 23.5, 25.3); k.flat('grey', outward([[37, -47], [53, -44], [50, -20], [35, -22]]), 25.3); if (near) for (const z of [-41, -36, -31, -26]) k.block('dark', [43.5, 25.7, z], [10, .8, 1.6]);
  // Boulevard front: a leaning white slab over broad steps and glazed doors.
  { const P0 = [41.5, -74.4], P1 = [66.8, -69.8], back = [[66.5, -52], [42, -50]], lo = [P0, P1, ...back], hi = [[42, -71.3], [66.5, -66.8], ...back]; k.loft('white', lo, 8.8, hi, 18.2); k.band('white', hi, 18, 18.5, near ? .25 : .6, { under: true }); k.flat('roof', hi, 18.5); k.flat('soffit', lo, 8.8, false);
    face(P0, P1, (L) => {
      const H = L / 2, D = 6.6, R = outward([[-H + .4, D], [H - .4, D], [H - .4, 16], [-H + .4, 16]]); k.walls('glass', R, 0, 8.8, null, { keep: true }); posts(R, 4.4, 8.8, [2]);
      for (const u of [-11.6, -5.9, 0, 5.9, 11.6]) { k.block('white', [u, 6.6, D - .6], [near ? .8 : 1.2, 4.4, 1], { skip: 'bt' }); k.block('white', [u, 8.45, D / 2 - .1], [near ? .6 : 1.1, .7, D - 1.4], { skip: 't' }); }
      flight(-.9, 6.2, -6.4, 4.4, 0, 4.4, near ? 22 : 7, 0); k.quad('roof', [-7.1, 4.4, 4.4], [H - .4, 4.4, 4.4], [H - .4, 4.4, D], [-7.1, 4.4, D], [0, 1, 0]); k.quad('white', [5.3, 0, 4.4], [H - .4, 0, 4.4], [H - .4, 4.4, 4.4], [5.3, 4.4, 4.4], [0, 0, -1]); k.quad('white', [H - .4, 0, 4.4], [H - .4, 0, D], [H - .4, 4.4, D], [H - .4, 4.4, 4.4], [1, 0, 0]); 
      cheeks(-7.4, [[-6.8, .9], [-6.2, 1], [4.4, 5.4], [D, 5.4]]); cheeks(5.6, [[-6.8, .9], [-6.2, 1], [4.4, 5.4], [D, 5.4]]);
      decks([[-H + .5, -.4], [-7.9, -.4], [-7.9, D], [-H + .5, D]], 5, [[3.4, 5, .3]], { roof: 'white' });
    });
    decks([[60.6, -76.2], [73, -72.2], [71, -58], [60.6, -58]], 4.2, [[3.2, 4.2, near ? .5 : .75]], { roof: 'white' });
    decks([[64, -65.4], [73, -62.5], [73, -50], [64, -50]], 16, [[15.3, 16, near ? .25 : .6]], { skip: [2] }); }
  // North-east wing: white, leaning back above a glazed ground floor.
  { const lo = outward([[70, -62], [74, -64.5], [79.5, -73], [100, -59], [91.5, -48.5], [70, -30]]), hi = outward([[70, -60], [74, -62.5], [78.5, -67], [94, -56.5], [88, -48.5], [70, -30]]); k.walls('glass', lo, 0, 4.4, null, { keep: true }); posts(lo, 0, 4.4); k.band('white', lo, 4.4, 5.3, by, { under: true }); k.loft('white', lo, 5.3, hi, 17.9); k.flat('grey', hi, 17.9); mass([[72, -56], [79, -60], [86.5, -53], [70, -36]], 17.6, 21.4, 'grey'); }

  // ---- The great auditorium: a white wedge whose front leans out over the red-carpet stairs.
  const A = [91.2, -49.1], B = [118.2, 6.8], W = outward([A, B, [102, 11.5], [62, 17.5], [50.5, -8.5]]); k.walls('white', W, 0, 24.3, null, { keep: true }); k.flat('grey', W, 24.3);
  { const cut = near ? .3 : .6; W.forEach((a, i) => { const c = W[(i + 1) % W.length]; if (a[0] === A[0] && c[0] === B[0]) return; face(a, c, (L) => k.block('white', [0, 23.9, -cut / 2], [L, .9, cut], { skip: 's' })); }); for (const [x, z, w, d] of [[78, -6, 14, 5], [92, -18, 11, 3], [66, 8, 9, 6]]) k.block('dark', [x, 24.9, z], [w, 1.2, d], { r: 1.1 }); }
  face(A, B, (L) => {
    const H = L / 2, e0 = -H + .3, e1 = H + .3, F = -5.2, s0 = -24, s1 = 1.5;
    // Upper wall: one leaning plane from the panel up to the roof edge.
    k.quad('white', [e0, 15.5, F], [e1, 15.5, F], [e1, 24.6, -3], [e0, 24.6, -3], [0, .24, -1]); k.quad('grey', [e0, 24.6, -3], [e1, 24.6, -3], [e1, 24.6, .3], [e0, 24.6, .3], [0, 1, 0]); k.quad('white', [e0, 24.3, .3], [e1, 24.3, .3], [e1, 24.6, .3], [e0, 24.6, .3], [0, 0, 1]);
    for (const [x, s] of [[e0, -1], [e1, 1]]) k.poly('white', [[x, 0, .3], [x, 0, F], [x, 15.5, F], [x, 24.6, -3], [x, 24.6, .3]], [s, 0, 0]); k.quad('white', [H, 0, .3], [e1, 0, .3], [e1, 24.3, .3], [H, 24.3, .3], [0, 0, 1]);
    k.quad('glass', [e0, 0, F], [s1, 0, F], [s1, 15.5, F], [e0, 15.5, F], [0, 0, -1]); for (let x = e0 + 2; x < s1; x += near ? 2.2 : 4.4) k.block('mullion', [x, x > s0 ? 6.2 : 7.7, F - (near ? .14 : .3)], [near ? .2 : .28, x > s0 ? 3.6 : 15.4, near ? .28 : .6], { skip: 'bts' });
    // White panel over the stairs, its foot further out than its head.
    k.quad('white', [s0, 8, -10], [s1, 8, -10], [s1, 15.8, -8.6], [s0, 15.8, -8.6], [0, .18, -1]); k.quad('white', [s0, 15.8, -8.6], [s1, 15.8, -8.6], [s1, 15.8, F + .15], [s0, 15.8, F + .15], [0, 1, 0]); k.quad('soffit', [s0, 8, -10], [s1, 8, -10], [s1, 8, F], [s0, 8, F], [0, -1, 0]); for (const [x, s] of [[s0, -1], [s1, 1]]) k.poly('white', [[x, 8, F], [x, 8, -10], [x, 15.8, -8.6], [x, 15.8, F]], [s, 0, 0]);
    for (let i = 0; i < 6; i++) { const x = s0 + .9 + i * (s1 - s0 - 1.8) / 5; k.block('white', [x, 7.65, -7.5], [near ? .6 : 1.1, .7, 4.5], { skip: 't' }); if (near && i && i < 5) { const m = s0 + i * (s1 - s0) / 5; k.quad('grey', [m - .06, 8.1, -10.24], [m + .06, 8.1, -10.24], [m + .06, 15.7, -8.88], [m - .06, 15.7, -8.88], [0, .18, -1]); } }
    // Tall glass box beside it.
    { const c = [[s1, -9.6], [30.7, -9.6], [30.7, -4.2], [s1, -4.2]]; decks(c, 18.8, [[4.4, 5.2], [18.1, 18.8, near ? .25 : .6]], { skip: [2] }); if (near) for (const y of [7.8, 10.4, 13, 15.6]) k.block('mullion', [(s1 + 30.7) / 2, y, -9.7], [30.7 - s1, .2, .2], { skip: 's' }); }
    // Low glazed rooms and white terraces on both sides of the steps.
    const X = -11.2, w = 4.7; for (const [a, b] of [[s0, X - w - .9], [X + w + .9, s1]]) decks([[a, -8.8], [b, -8.8], [b, F], [a, F]], 5.4, [[4.1, 5.4, .3]], { roof: 'white', skip: [2] }); decks([[e0, -8], [s0, -8], [s0, F], [e0, F]], 3.9, [[3.1, 3.9, .3]], { roof: 'white', skip: [2] });
    // The stairs: a flight, a landing, a second flight; red carpet in the middle.
    const n = near ? 9 : 3; flight(X, w, -17.8, -14.4, 0, 1.7, n, 1.9); flight(X, w, -12.3, -6.9, 1.7, 4.4, Math.round(n * 1.6), 1.9);
    for (const [z0, z1, y] of [[-14.4, -12.3, 1.7], [-6.9, F, 4.4]]) for (const [m, a, b, h] of [['step', -w, -1.9, 0], ['step', 1.9, w, 0], ['red', -1.9, 1.9, .02]]) k.quad(m, [X + a, y + h, z0], [X + b, y + h, z0], [X + b, y + h, z1], [X + a, y + h, z1], [0, 1, 0]);
    for (const s of [-1, 1]) cheeks(X + s * (w + .45), [[-18.3, .9], [-17.7, 1], [-14.4, 2.7], [-12.3, 2.7], [-6.9, 5.4], [F, 5.4]]);
    if (near) k.block('red', [X, 7.3, F - .3], [6, 1.2, .3], { skip: 's' });
  });

  // ---- South side: terraces stepping down towards the sea.
  mass([[60, 14], [102.5, 8], [101, 16.5], [80, 19.6], [61, 22]], 13, 20.3); decks([[54, 20], [102, 8], [113.5, 5.5], [116, 14.8], [99.5, 18.6], [80, 22], [56.5, 30]], 13.4, [[4.4, 5.6], [8.6, 9.7], [12.2, 13.4]]); decks([[55, 26], [88.5, 20.5], [91.4, 28.5], [57.5, 33.4]], 5, [[4, 5]]);
  // ---- South-west block: broad white decks, each reaching further out, on splayed legs.
  const F = [[7.5, -2], [22, -6], [52, -6], [60, 14], [58, 24], [52.5, 33], [41, 37.5], [15.5, 38.5], [8.5, 26], [6.5, 10]], G = outward(F), step = (d) => offset(G, d);
  k.walls('glass', step(-2.2), 0, 4.6, null, { keep: true }); posts(step(-2.2), 0, 4.6);
  k.band('white', step(-2.2), 4.6, 6.3, near ? 2.4 : 2.6, { under: true, lid: true }); k.walls('glass', step(-1.6), 6.3, 9.7, null, { keep: true }); posts(step(-1.6), 6.3, 9.7);
  k.band('white', step(-1.6), 9.7, 11.3, 2.7, { under: true, lid: true }); k.walls('glass', step(-.6), 11.3, 14.6, null, { keep: true }); posts(step(-.6), 11.3, 14.6);
  k.band('white', step(-.6), 14.6, 16.2, 2.8, { under: true, lid: true }); k.walls('glass', step(.2), 16.2, 19, null, { keep: true }); posts(step(.2), 16.2, 19); k.band('white', step(.2), 19, 21, 2.9, { under: true }); k.flat('roof', step(.2), 21);
  mass([[24, -9], [40, -10], [43, 13], [27, 14.5]], 20.8, 25.4); mass([[44, -8], [50, -12], [62, 12], [56, 17]], 20.8, 25.6, 'grey');
  G.forEach((a, i) => { const c = G[(i + 1) % G.length]; if (c[1] < 8 && a[1] < 8) return; face(a, c, (L) => { const n = Math.max(1, Math.round(L / 9)); for (let j = 0; j < n; j++) { const x = -L / 2 + (j + .5) * L / n; for (const s of [-1, 1]) k.quad('white', [x + s * .7, 0, .5], [x + s * 1.7, 4.65, .1], [x + s * 1.7, 4.65, 1.6], [x + s * .7, 0, 1.6], [s, 0, 0]); k.quad('white', [x - .7, 0, .5], [x + .7, 0, .5], [x + 1.7, 4.65, .1], [x - 1.7, 4.65, .1], [0, 0, -1]); k.quad('white', [x - .7, 0, 1.6], [x + .7, 0, 1.6], [x + 1.7, 4.65, 1.6], [x - 1.7, 4.65, 1.6], [0, 0, 1]); } }); });
  return k.finish();
}
