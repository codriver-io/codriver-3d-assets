// Château d'Annecy: two great square towers, the white Logis Nemours, the Logis Vieux and Logis Neuf along the
// north side, the Logis Perrière to the east and the fortified entrance to the west, round a long courtyard.
import { masonry, rect, offset } from './chateau-d-annecy-parts.js';
import { PALETTES, SPEC } from './config.js';

const D2R = Math.PI / 180, Y = (h) => h - 5.7; // h: surveyed height above 470.98 m; the courtyard lies at 5.7
/** Cross window (mullion and transom) and plain small window, placed by their coordinate along the wall. */
const X = (p, y, w = 1.6, h = 2.4, mull = 1) => ({ p, w, y0: y, y1: y + h, depth: .35, mull, bar: .1, cross: 1 }), S = (p, y, w = .9, h = 1.1) => ({ p, w, y0: y, y1: y + h, depth: .4 });

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { court: 'stone' } }), { near } = k;
  /** Wall whose openings are given by their coordinate on the wall's main axis; cross windows get their transom. */
  const face = (mat, a, c, y0, y1, list = []) => {
    const ax = Math.abs(c[0] - a[0]) >= Math.abs(c[1] - a[1]) ? 0 : 1, L = Math.hypot(c[0] - a[0], c[1] - a[1]), o = list.filter((w) => w.y1 < y1 && w.y0 >= y0).map((w) => ({ ...w, u: Math.abs(w.p - a[ax]) * L / Math.abs(c[ax] - a[ax]) }));
    k.wall(mat, a, c, y0, y1, o);
    if (near) k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (const w of o) if (w.cross) k.block(mat, [w.u, w.y0 + (w.y1 - w.y0) * .6, w.depth * .72], [w.w, .2, w.depth * .52], { skip: 'swe' }); });
  };
  const box = (mat, u0, u1, w0, w1, y0, y1, o = {}) => { for (const [s, a, c] of [['n', [u0, w0], [u1, w0]], ['e', [u1, w0], [u1, w1]], ['s', [u1, w1], [u0, w1]], ['w', [u0, w1], [u0, w0]]]) if (o[s] !== null) face(o[s + 'M'] || mat, a, c, y0, y1, o[s]); };
  /** Hipped roof over u0..u1, w0..w1 with the ridge along u (or along w when `cross`). */
  const hip = (mat, u0, u1, w0, w1, y0, y1, a, b, o = {}) => { const w = u1 - u0, d = w1 - w0; k.within({ x: (u0 + u1) / 2, z: (w0 + w1) / 2, r: o.cross ? Math.PI / 2 : 0 }, () => k.roof(mat, o.cross ? d : w, o.cross ? w : d, y0, y1 - y0, { hipW: a, hipE: b, eave: true, gable: o.gable })); };
  const pin = (x, z, y, h = 1.6) => { if (near) k.lathe('wood', x, z, [[.13, y - .3], [.07, y + h * .3], [.16, y + h * .45], [.05, y + h * .6], [0, y + h]], 5); };
  const pyramid = (mat, x, z, w, d, y0, y1) => { hip(mat, x - w / 2, x + w / 2, z - d / 2, z + d / 2, y0, y1, w / 2, w / 2); pin(x, z, y1); };
  /** Ring of corbels carrying a parapet that stands proud of a square tower. */
  const machicolation = (mat, hw, hd, y, by, tall, step) => {
    k.band(mat, rect(hw * 2, hd * 2), y, y + tall, by, { under: true });
    for (const [n, half, off, r] of [[hw, hw, hd, 0], [hw, hw, hd, Math.PI], [hd, hd, hw, Math.PI / 2], [hd, hd, hw, -Math.PI / 2]]) k.within({ r }, () => { const m = Math.round(n * 2 / (near ? step : step * 2.4)); for (let i = 0; i <= m; i++) k.block(mat, [-half + .2 + i * (half * 2 - .4) / m, y - .55, -off - by * .45], [near ? .34 : .6, 1.1, by * .9], { skip: 'st' }); });
  };
  const chimney = (x, z, y0, y1, w = 1.1, d = .8) => { k.block('tan', [x, (y0 + y1) / 2, z], [w, y1 - y0, d], { skip: 'bt' }); k.roof('tile', w + .3, d + .3, y1, .5, { x, z, hip: 0, gable: 'tan' }); if (near) k.flat('tan', rect(w + .3, d + .3, x, z), y1, false); };

  // Courtyard, held on its rock.
  k.prism('court', [[-67.2, 13.9], [-61.6, 28.4], [-56.3, 32.6], [-36, 25.6], [3.7, 15.8], [15.5, 12], [12.4, -1], [28, -9], [33, -17.5], [20, -24], [12, -27], [14, -13.6], [-30, -.6], [-62, 9.6]], -.3, .12);

  // North side, looking on the courtyard: Logis Nemours (white), Logis Vieux, Logis Neuf.
  k.within({ r: -17 * D2R }, () => {
    const lowS = (l) => l.map((p) => S(p, 2.7, 1.1, 1.3));
    // Logis Nemours: battered foot, two string courses, cross windows.
    box('white', -62.2, -31.4, -23.4, -8.4, -.3, Y(21.9), { s: [...lowS([-58.5, -55.5, -51, -46, -39.5, -34]), ...[-57.5, -49.5, -41.5, -39, -34.6].map((p) => X(p, 7)), ...[-57.5, -49.5, -41.5, -34.6].map((p) => X(p, 12, 1.6, 2.3))], n: [-59, -53, -47, -41, -36].flatMap((p) => [X(p, 6.4, 1.3, 2), X(p, 11.2, 1.3, 2)]), w: [X(-13, 11.6), X(-18, 11.6)] });
    if (near) { for (const y of [6.1, 11.1]) k.block('white', [-46.8, y, -8.32], [30.6, .28, .24], { skip: 'nwe' }); k.quad('stone', [-62.2, .1, -7.7], [-31.4, .1, -7.7], [-31.4, 1.7, -8.4], [-62.2, 1.7, -8.4], [0, .3, 1]); }
    hip('roof', -62.9, -30.6, -24, -7.4, Y(21.4), Y(29.5), 9.4, 6.4);
    chimney(-52, -17, Y(27.8), Y(31.2)); chimney(-44.2, -17, Y(28), Y(31.2)); pin(-53.5, -15.7, Y(29.5)); pin(-37, -15.7, Y(29.5));
    // Lower wing towards the town and the small annex beside it.
    box('stone', -61.8, -50.2, -29, -23, -.3, Y(21), { s: null, n: [-59, -55, -52].flatMap((p) => [X(p, 5.4, 1.2, 1.8), X(p, 10.4, 1.2, 1.8)]), e: [S(-26, 11)] });
    k.poly('roof', [[-62.4, Y(21), -29.6], [-49.6, Y(21), -29.6], [-49.6, Y(23.6), -22.4], [-62.4, Y(23.6), -22.4]], [0, 1, -.3]); k.poly('stone', [[-50.2, Y(21), -29], [-50.2, Y(21), -23], [-50.2, Y(23.4), -23]], [1, 0, 0]); k.poly('stone', [[-61.8, Y(21), -29], [-61.8, Y(21), -23], [-61.8, Y(23.4), -23]], [-1, 0, 0]);
    box('stone', -38.2, -32, -26.6, -23, -.3, Y(20.1), { s: null, e: null, n: [S(-36.5, 11), S(-34, 11)], w: [] }); k.poly('roof', [[-38.7, Y(20), -27.1], [-31, Y(20), -27.1], [-31, Y(22), -22.6], [-38.7, Y(22), -22.6]], [0, 1, -.3]); k.poly('stone', [[-38.2, Y(20.1), -26.6], [-38.2, Y(20.1), -23], [-38.2, Y(21.8), -23]], [-1, 0, 0]);
    // Corbelled octagonal turret at the corner of the entrance.
    k.lathe('white', -62.2, -8.6, [[.2, 4.6], [1.25, 6.2], [1.25, Y(23.2)]], 8, { facet: true, crisp: true }); k.lathe('roof', -62.2, -8.6, [[1.75, Y(23)], [0, Y(28)]], 8, { facet: true }); if (near) k.lathe('wood', -62.2, -8.6, [[1.2, Y(23)], [1.75, Y(23)]], 8); pin(-62.2, -8.6, Y(28), 1.8);
    // Logis Vieux: open arch of the well at its left end, the stair turret, then two storeys of windows.
    const vieux = [[-29, -36.3], [-5, -36.3], [-5, -9.2], [-32.4, -9.2], [-32.4, -26.4]];
    face('tan', vieux[0], vieux[1], -.3, Y(19.7), [...[-20, -16.6, -13.2, -9.8, -7].map((p) => X(p, 7.2, 1.9, 2.3)), X(-18, 3.4, 1.4, 1.9), X(-10, 3.4, 1.4, 1.9), ...[-17, -10.5].map((p) => X(p, 11.2, 1.5, 1.3))]);
    face('tan', vieux[1], vieux[2], -.3, Y(19.7)); face('stone', vieux[3], vieux[4], -.3, Y(20)); face('stone', vieux[4], vieux[0], -.3, Y(20), [S(-31, 6), S(-31, 11)]);
    face('tan', vieux[2], vieux[3], -.3, Y(19.7), [{ p: -27.6, w: 4.6, y0: -.3, y1: 4.5, arch: true, depth: 2.6, glass: 'wood' }, X(-27.8, 6.2), X(-27.8, 10.3, 1.5, 2), S(-30.4, 11, .7, .8), S(-24.6, 11, .7, .8), { p: -18, w: 1.3, y0: -.3, y1: 2.8, depth: .4, glass: 'wood' }, { p: -14.6, w: 1.5, y0: -.3, y1: 3, arch: true, depth: .4, glass: 'wood' }, S(-11.6, 1.4), S(-9, 1.4), X(-16.8, 5.4), X(-12.6, 5.4, 3.2, 2.4, 3), X(-16.4, 10.2, 1.4, 1.9), X(-12.2, 10.2, 1.4, 1.9)]);
    hip('roof', -27.6, -4.6, -37, -8.6, Y(19.3), Y(27.7), 4, 0, { gable: 'tan' }); hip('roof', -33.2, -16.6, -27.6, -9, Y(20), Y(29.4), 2.6, 9.4, { cross: 1 });
    chimney(-20, -29, Y(23), Y(27.6)); chimney(-28.4, -24.8, Y(25), Y(30.6)); pin(-25, -18.8, Y(29.4)); pin(-25, -25.4, Y(29.4));
    k.within({ x: -21, z: -10.4 }, () => { box('stone', -2, 2, -1.9, 1.9, -.3, Y(22.2), { s: [2.4, 5.6, 8.8, 12, 15].map((y) => S(0, y, .7, 1.2)), n: [], e: [S(0, 15)], w: [S(0, 15)] }); machicolation('stone', 2, 1.9, Y(22.2), .3, .7, .55); pyramid('tile', 0, 0, 5.2, 5, Y(22.9), Y(27.7)); });
    // Logis Neuf.
    box('tan', -8.6, 17.2, -23.2, -8.2, -.3, Y(21.8), { s: [...[-6.4, -1, 4.4, 8, 14.4].map((p) => S(p, 1.6, .9, 1.4)), ...[-6, -2.4, 4.6, 7.6, 13.6].flatMap((p) => [X(p, 5.6, 1.3, 2.4), X(p, 10.6, 1.3, 2.4)])], e: [-12, -18.6].flatMap((p) => [X(p, 5.6), X(p, 10.6), S(p, 1.6)]), n: [-5, 0, 5, 10, 14].flatMap((p) => [X(p, 5.6, 1.3, 2.2), X(p, 10.8, 1.3, 2)]), w: [] });
    hip('roof', -9.2, 17.9, -23.9, -7.4, Y(21.4), Y(29.7), 5, 6.2); chimney(2, -17.4, Y(27), Y(31)); pin(-4.2, -15.7, Y(29.7)); pin(11.7, -15.7, Y(29.7));
    // Wing that joins the entrance range to the Logis Nemours.
    box('stone', -73.6, -61.8, -23.4, -18.6, -.3, Y(21), { e: null, n: [-71.6, -68.4, -65].map((p) => S(p, 11)), s: [-70, -66].map((p) => S(p, 11)) }); hip('tile', -74.1, -61, -23.9, -18.1, Y(20.7), Y(23.6), 2.9, 0);
  });

  // Two square towers over the town, each on its own bearing.
  for (const [x, z, r, a, top, h1, h0] of [[-34, -25, -45, 3.95, 25.3, 31.6, 5], [-10.3, -30.8, -5, 4.45, 22.6, 31.5, 5.6]]) k.within({ x, z, r: r * D2R }, () => {
    const w = [S(0, 6, 1, 1.5), S(0, 11, 1, 1.5), ...(top > 24 ? [S(.8, 15.4, .9, 1.2)] : [])]; box('stone', -a, a, -a, a, -.3, Y(top) - .9, { n: w, w, e: w, s: [] });
    machicolation('stone', a, a, Y(top) - .9, .35, 1.1, .8); pyramid('tile', 0, 0, a * 2 + 1.5, a * 2 + 1.5, Y(top) + .2, Y(h1));
  });

  // Tour de la Reine, the oldest: thick walls, hardly a window.
  k.within({ x: -62.3, z: 36.8, r: -23 * D2R }, () => {
    const slits = { w: [S(2.4, 19.4, 1, 1.5), S(-1.6, 10.6, .35, 1.6)], s: [S(-2, 18, .8, 1.4), S(2, 9, .4, 1.6)], e: [X(1, 18.6, 1.3, 1.8), S(1, 12, .9, 1.4)], n: [S(-3, 19.4, .9, 1.4)] };
    const lo = Object.fromEntries(Object.entries(slits).map(([s, l]) => [s, l.filter((o) => o.y0 < 14)])), hi = Object.fromEntries(Object.entries(slits).map(([s, l]) => [s, l.filter((o) => o.y0 > 15)]));
    box('stone', -7.55, 7.55, -7.55, 7.55, -.4, 15, lo); box('tan', -7.55, 7.55, -7.55, 7.55, 15, Y(30.3), hi);
    pyramid('tile', 0, 0, 17, 17, Y(29.7), Y(42));
  });

  // Tour Perrière with its great machicolation, and the Logis Perrière at its foot.
  k.within({ x: 37.6, z: -8.7, r: 26.4 * D2R }, () => {
    const a = 6.15, col = (p, ys, f = S) => ys.map((y) => (f === X ? X(p, y, 1.5, 2.1) : S(p, y, .9, 1.4)));
    box('stone', -a, a, -a, a, -.3, Y(28.8), { w: [...col(-1.2, [2.4, 7, 11.6, 16.4], X), S(3.4, 17)], n: col(1.5, [6, 11, 16.6]), e: col(-1.6, [5.5, 10.5, 16, 20.6]), s: col(1.6, [16.4, 20.4]) });
    machicolation('stone', a, a, Y(28.8), .55, 1.7, .85); if (near) for (const r of [0, 1, 2, 3]) k.within({ r: r * Math.PI / 2 }, () => { for (let i = -3; i <= 3; i++) k.quad('glass', [i * 1.7 - .3, Y(29.4), -a - .8], [i * 1.7 + .3, Y(29.4), -a - .8], [i * 1.7 + .3, Y(30), -a - .8], [i * 1.7 - .3, Y(30), -a - .8], [0, 0, -1]); });
    pyramid('tile', 0, 0, 14.7, 14.7, Y(30.4), Y(38.3)); chimney(-2.6, 4.4, Y(32.4), Y(37), 1.2, 1);
  });
  k.within({ x: 22, z: 1, r: -38 * D2R }, () => {
    const A = [-6.4, -7.4], B = [-11.6, 4.4], C = [-7.5, 8.4], E = [14.1, 7.6], F = [12.8, -3.6], top = Y(19.4);
    face('stone', B, A, -.3, top, [{ p: .2, w: 1.5, y0: -.3, y1: 2.7, depth: .4, glass: 'wood' }, S(-3.4, 1.4), S(3, 1.4), X(-2.6, 5), X(.6, 5), X(-1.2, 10, 1.4, 1.9)]);
    face('stone', C, B, -.3, top); face('stone', E, C, -.3, top, [-4, 1, 6].flatMap((p) => [X(p, 5.4, 1.2, 2), S(p, 10.4)])); face('stone', A, F, -.3, top, [-3, 1.4, 5.8].flatMap((p) => [X(p, 5, 1.3, 2), X(p, 9.8, 1.3, 1.8)]));
    const o = offset([A, F, E, C, B], .6), y = Y(18.9), R = [[-5.6, Y(27.8), 1.6], [13.6, Y(27.8), 1.9]], P = ([a, b]) => [a, y, b];
    k.poly('tile', [P(o[0]), P(o[1]), R[1], R[0]], [0, 1, -1]); k.poly('tile', [P(o[3]), P(o[2]), R[1], R[0]], [0, 1, 1]); k.poly('tile', [P(o[4]), P(o[0]), R[0]], [-1, .5, 0]); k.poly('tile', [P(o[3]), P(o[4]), R[0]], [-1, .5, 1]); if (near) k.flat('wood', o, y, false); pin(-5.6, 1.6, Y(27.8));
    chimney(1.2, -3.8, Y(22), Y(26.6), 1.3, .9);
  });
  k.within({ x: 17.3, z: 11.1, r: -15 * D2R }, () => { const w = [1.6, 5, 8.4, 11.8, 15].map((y) => S(0, y, .8, 1.2)); box('stone', -2.3, 2.3, -2.4, 2.4, -.3, Y(24.1), { n: w, w: w.slice(1), s: [S(.4, 6), S(.4, 12)], e: [S(0, 15)] }); if (near) k.band('wood', rect(4.6, 4.8), Y(23.2), Y(23.5), .3); pyramid('tile', 0, 0, 5.7, 5.9, Y(23.4), Y(28.6)); });

  // Entrance range: smooth white curtain, corbelled wall walk under a roof, gate tower between two turrets.
  k.within({ x: -72, z: 16, r: 67 * D2R }, () => {
    const deep = near ? .34 : .6, row = (a, b, n) => Array.from({ length: n }, (_, i) => S(a + (i + .5) * (b - a) / n, 12.4, .85, .85));
    const corbels = (a, b, w, s) => { const n = Math.round((b - a) / (near ? .8 : 2)); for (let i = 0; i <= n; i++) k.block('stone', [a + .2 + i * (b - a - .4) / n, 9.8, w + s * .24], [deep, 1, .48], { skip: 't' + (s > 0 ? 'n' : 's') }); };
    for (const [a, b, n] of [[-15.6, -2.6, 5], [4.6, 15.2, 4]]) {
      box('white', a, b, -4.3, -.6, -.4, 10.3, { nM: 'stone', n: [], e: b > 9 ? null : [], w: a < 0 ? [] : null }); box('white', a, b, -4.8, -.1, 10.3, Y(21), { nM: 'tan', s: row(a, b, n), n: row(a, b, n), e: b > 9 ? null : [], w: [] });
      k.flat('white', rect(b - a, .5, (a + b) / 2, -.35), 10.3, false); k.flat('stone', rect(b - a, .5, (a + b) / 2, -4.55), 10.3, false); corbels(a, b, -.6, 1); corbels(a, b, -4.3, -1);
      hip('tile', a - (a < -9 ? .4 : 0), b, -5.3, .4, Y(20.6), Y(23.5), a < -9 ? 2.8 : 0, 0);
    }
    const gate = { p: 1, w: 3.5, y0: -.4, y1: 5.1, arch: true, glass: null };
    k.wall('white', [4.6, .1], [-2.6, .1], -.4, 10.3, [{ ...gate, u: 3.6, depth: 4.9 }]); k.wall('stone', [-2.6, -4.8], [4.6, -4.8], -.4, 10.3, [{ ...gate, u: 3.6, depth: 0 }]); if (near) k.archivolt('stone', [4.6, .1], [-2.6, .1], 3.6, 3.35, 1.75, .45, .16);
    k.block('court', [1, -.09, -2.3], [3.5, .42, 5.2], { skip: 'bwe' });
    for (const [u, s] of [[4.6, 'e'], [-2.6, 'w']]) k.quad('white', [u, -.4, -.6], [u, -.4, .1], [u, 10.3, .1], [u, 10.3, -.6], [s === 'e' ? 1 : -1, 0, 0]);
    box('white', -2.6, 4.6, -5.2, .7, 10.3, Y(22.3), { nM: 'tan', s: [-1, 1, 3].map((p) => S(p, 12.8, .9, .9)), n: [-1.4, 1, 3.4].map((p) => S(p, 12.4, .9, .9)) }); k.flat('white', rect(7.2, 5.9, 1, -2.25), 10.3, false); corbels(-2.6, 4.6, .1, 1); corbels(-2.6, 4.6, -4.8, -1);
    hip('tile', -3.1, 5.1, -5.8, 1.2, Y(21.9), Y(28), 2.6, 2.6); pin(-.5, -2.3, Y(28)); pin(2.5, -2.3, Y(28));
    for (const u of [-2.5, 4.5]) { k.lathe('white', u, .35, [[1.2, -.4], [1.2, 9.6], [1.4, 10.3], [1.4, Y(23)]], 8, { facet: true, crisp: true }); k.lathe('tile', u, .35, [[1.85, Y(22.7)], [0, Y(27.4)]], 8, { facet: true }); pin(u, .35, Y(27.4), 1.2); }
    k.lathe('white', -15.7, -.7, [[1.3, 8.6], [1.65, 10.2], [1.65, Y(22.6)]], 8, { facet: true, crisp: true }); k.lathe('white', -15.7, -.7, [[.2, 7.4], [1.3, 8.6]], 8, { facet: true }); k.lathe('tile', -15.7, -.7, [[2.1, Y(22.3)], [0, Y(27)]], 8, { facet: true }); pin(-15.7, -.7, Y(27), 1.2);
    // Low lean-to inside the gate.
    box('tan', -12, -.9, -9.4, -4.3, -.3, Y(12.2), { s: null, e: [S(-6.6, 1.6), X(-7.6, 3.6, 1.2, 1.6)], n: [] }); k.poly('roof', [[-12, Y(12), -9.8], [-.4, Y(12), -9.8], [-.4, Y(14.1), -4.8], [-12, Y(14.1), -4.8]], [0, 1, -.3]); k.poly('tan', [[-.9, Y(12.2), -9.4], [-.9, Y(12.2), -4.8], [-.9, Y(14), -4.8]], [1, 0, 0]);
  });
  // Curtain wall along the south side.
  k.prism('stone', [[-54.6, 34.9], [-33.5, 27.2], [5.6, 18], [18, 13.6], [15.5, 11.6], [3.7, 15.6], [-36, 25.4], [-56.3, 32.4]], -.4, Y(12.1));
  return k.finish();
}
