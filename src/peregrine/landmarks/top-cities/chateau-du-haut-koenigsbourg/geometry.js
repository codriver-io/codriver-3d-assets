import { masonry, rect, circle, outward, offset } from './chateau-du-haut-koenigsbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

// Cross-sections of the ridge inside the walls, west to east:
// [x, z of the north wall, z of the south wall, ground at 0, 20, 35, 50, 65, 80 and 100 % between them].
const GROUND = SPEC.ground, CUTS = [0, .2, .35, .5, .65, .8, 1];
// Outer curtain [x, z, wall head, foot], walked with the outside on the left hand.
const CURTAIN = [[-134, 41, 27, 18], [-134, 28, 28, 19], [-134.6, 14, 31, 24], [-134.4, 0, 33, 27], [-134, -12, 33, 26], [-114, -15, 31, 24.5], [-99, -19, 30.5, 25], [-88, -21, 30, 24.5], [-71, -24.5, 29, 22], [-60, -28, 27.5, 21], [-34, -28.8, 26.5, 20.5], [-10, -29.5, 25, 19], [2, -30, 23.5, 17.5], [12, -30.5, 21.5, 15.5], [27, -33, 19.5, 13], [46, -36.7, 17.5, 11], [53.5, -25.2, 17.5, 11.5], [70, -25.3, 17, 10], [85, -25.6, 16.5, 8], [101.3, -27, 15, 5.5]];
const STAR = [[101.3, -27, 15, 5], [107, -26.2, 14, 4], [119.7, -28.3, 13, 2], [121.7, -20.7, 13, 1.5], [128.3, -14.9, 13, 1], [120.9, -10.4, 13, 2], [118.9, -1.7, 13, 2], [106.5, -5, 14, 4], [101.2, -4.2, 15, 4.5]];
const SOUTH = [[101.2, -4.2, 15, 4.5], [85, -1.6, 15.5, 6], [70, .8, 16.5, 8], [54, 3.6, 17, 9.5], [54.5, 13.6, 17, 9.5], [42, 15.6, 15.5, 9.5], [30, 17, 18, 10.5], [10, 20.4, 19.5, 12], [-10, 25.2, 19.5, 12], [-25.6, 29.4, 19.5, 11], [-34, 31, 20.5, 11], [-38, 21.8, 23, 15], [-42, 17, 25, 16.5], [-54, 21, 26.5, 18.5], [-63, 24.6, 26, 18], [-73, 27.4, 26, 18.5], [-88, 29, 26, 19], [-101, 34, 26, 17], [-109, 37.8, 25, 16], [-118.4, 40.6, 26, 16.5], [-134, 41, 27, 18]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { door: 'glass' }, far: { stone2: 'stone', wood: 'tile', door: 'glass', white: 'stone', iron: 'copper', stone3: 'stone' } }), { near } = k, T = Math.PI / 2;
  const seg = (n) => (near ? n : Math.max(8, Math.round(n / 2)));

  /** A walk-topped wall along a line of [x, z, head, foot]: two faces and a little tiled roof. */
  const curtain = (line, { t = 1.3, mat = 'stone', close = false, slits = true } = {}) => {
    const n = line.map((p, i) => { const a = line[i - 1] || (close ? line.at(-2) : p), b = line[i + 1] || (close ? line[1] : p), f = (q, r) => { const d = [r[0] - q[0], r[1] - q[1]], l = Math.hypot(...d); return l ? [d[1] / l, -d[0] / l] : null; }, u = f(a, p) || f(p, b), v = f(p, b) || u, s = Math.max(.45, 1 + u[0] * v[0] + u[1] * v[1]); return [(u[0] + v[0]) / s, (u[1] + v[1]) / s]; });
    const P = (i, o, y) => [line[i][0] + n[i][0] * o, y, line[i][1] + n[i][1] * o];
    for (let i = 0; i < line.length - 1; i++) {
      const j = i + 1, m = [n[i][0] + n[j][0], 0, n[i][1] + n[j][1]], inn = m.map((v) => -v), h = [line[i][2], line[j][2]], f = [line[i][3] - 1.5, line[j][3] - 1.5];
      k.quad(mat, P(i, 0, f[0]), P(j, 0, f[1]), P(j, 0, h[1]), P(i, 0, h[0]), m); k.quad(mat, P(i, -t, f[0]), P(j, -t, f[1]), P(j, -t, h[1]), P(i, -t, h[0]), inn);
      k.quad('tile', P(i, .55, h[0] - .15), P(j, .55, h[1] - .15), P(j, -t / 2, h[1] + 1), P(i, -t / 2, h[0] + 1), [m[0], 1.5, m[2]]); k.quad('tile', P(i, -t - .55, h[0] - .15), P(j, -t - .55, h[1] - .15), P(j, -t / 2, h[1] + 1), P(i, -t / 2, h[0] + 1), [inn[0], 1.5, inn[2]]);
      if (near) { k.quad('wood', P(i, .55, h[0] - .15), P(j, .55, h[1] - .15), P(j, 0, h[1] - .15), P(i, 0, h[0] - .15), [0, -1, 0]);
        if (slits) { const L = Math.hypot(line[j][0] - line[i][0], line[j][1] - line[i][1]), c = Math.floor(L / 5.5), at = (s, o, y) => { const a = P(i, o, 0), b = P(j, o, 0); return [a[0] + (b[0] - a[0]) * s, h[0] + (h[1] - h[0]) * s + y, a[2] + (b[2] - a[2]) * s]; }; for (let q = 0; q < c; q++) { const s = (q + .5) / c, w = .55 / L; k.quad('glass', at(s - w, .1, -2), at(s + w, .1, -2), at(s + w, .1, -1), at(s - w, .1, -1), m); } } }
    }
  };
  /** Corbel table: a row of small consoles carrying an overhanging storey. */
  const consoles = (ring, y, by, h = .9) => { if (!near) return; const r = outward(ring); r.forEach((p, i) => { const q = r[(i + 1) % r.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), c = Math.max(1, Math.round(L / 1.35)), a = Math.atan2(q[1] - p[1], q[0] - p[0]); k.within({ x: p[0], z: p[1], r: a }, () => { for (let j = 0; j < c; j++) k.block('stone2', [(j + .5) * L / c, y - h / 2, -by / 2 + .02], [.5, h, by], { skip: 'st' }); }); }); };
  const win = (u, w, y, h, o = {}) => ({ u, w, y0: y, y1: y + h, depth: .3, side: 'stone2', ...o });
  const row = (L, y, w, h, gap, o) => { const n = Math.max(0, Math.floor((L - 1.6) / gap)); return Array.from({ length: n }, (_, i) => win(L / 2 + (i - (n - 1) / 2) * gap, w, y, h, o)); };
  const finial = (x, z, y, h) => k.lathe('iron', x, z, [[.16, y], [.3, y + .35], [.08, y + .8], [.05, y + h], [0, y + h + .05]], near ? 6 : 4);
  /** Round tower with an overhanging head and a conical roof. */
  const tower = (x, z, r, y0, y1, cone, { n = 16, mat = 'stone', roof = 'tile', head = 3, over = .45, rows = [] } = {}) => k.within({ x, z }, () => {
    const c = seg(n), R = outward(circle(r, c)), H = outward(circle(r + over, c));
    if (head) { k.lathe(mat, 0, 0, [[r + .35, y0], [r, y0 + 3], [r, y1 - head]], c, { facet: n < 14 }); consoles(R, y1 - head, over); k.flat('stone2', H, y1 - head, false, [[...R].reverse()]); k.walls(mat, H, y1 - head, y1, (i, L) => (i % 2 ? [] : [win(L / 2, Math.min(.9, L * .5), y1 - head * .62, head * .36)])); }
    else k.lathe(mat, 0, 0, [[r + .35, y0], [r, y0 + 3], [r, y1]], c, { facet: n < 14 });
    for (const [y, m] of rows) for (let i = 0; i < m; i++) k.within({ r: i / m * Math.PI * 2 + y }, () => k.block('glass', [r + (near ? .02 : .1), y, 0], [.24, 1.3, .7], { skip: near ? 'w' : 'wnstb' }));
    const e = r + (head ? over : 0) + .6; k.lathe(roof, 0, 0, [[e, y1 - .25], [e * .72, y1 + cone * .26], [e * .36, y1 + cone * .62], [.1, y1 + cone]], c, { facet: n < 14 }); k.flat('wood', outward(circle(e, c)), y1 - .25, false); finial(0, 0, y1 + cone - .1, 2.2);
  });
  /** Pitched range; ridge along local X. `gables` closes the ends in stone. */
  const house = (o, faces = {}) => k.within({ x: o.x, z: o.z, r: o.r || 0 }, () => {
    const R = outward(rect(o.w, o.d)), g = o.hip ? 0 : 1, mat = o.mat || 'stone';
    R.forEach((p, i) => { const q = R[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), side = Math.abs(q[1] - p[1]) < .01 ? (q[0] > p[0] ? 'n' : 's') : q[1] > p[1] ? 'e' : 'w'; if (o.skip?.includes(side)) return; const end = side === 'e' || side === 'w';
      const list = (faces[side] || []).flatMap(([y, w, h, gap, x]) => row(L, y, w, h, gap, x)); k.wall(mat, p, q, o.y0, o.y1, list, end && g ? { top: [[L, o.y1], [L / 2, o.y1 + o.h + (o.step ? .5 : 0)], [0, o.y1]] } : {}); });
    const e = .5, c = o.h / (o.d / 2), X = o.w / 2 + (g ? (o.step ? -.3 : .2) : e), Z = o.d / 2 + e, y = o.y1 - e * c + .12, rx = o.hip ? X - o.hip : X;
    for (const s of [-1, 1]) k.quad(o.roof || 'tile', [-X, y, s * Z], [X, y, s * Z], [rx, o.y1 + o.h, 0], [-rx, o.y1 + o.h, 0], [0, 1, s]);
    if (o.hip) for (const s of [-1, 1]) k.poly(o.roof || 'tile', [[s * X, y, -Z], [s * X, y, Z], [s * rx, o.y1 + o.h, 0]], [s, 1, 0]);
    if (near) { for (const s of [-1, 1]) k.quad('wood', [-X, y, s * Z], [X, y, s * Z], [X, y, s * (Z - e)], [-X, y, s * (Z - e)], [0, -1, 0]); for (const x of o.dormers || []) for (const s of o.dside || [-1, 1]) k.within({ x, z: s * o.d * .3, r: s > 0 ? Math.PI : 0 }, () => { const b = o.y1 + o.h * .32; k.block('wood', [0, b + .6, .6], [1.3, 1.5, 2], { skip: 'bst' }); k.quad('glass', [-.4, b + .25, -.5], [.4, b + .25, -.5], [.4, b + 1.1, -.5], [-.4, b + 1.1, -.5], [0, 0, -1]); for (const t of [-1, 1]) k.quad('tile', [t * .95, b + 1.2, -.75], [0, b + 2.1, -.75], [0, b + 2.1, 1.9], [t * .95, b + 1.2, 1.9], [t, 1, 0]); k.poly('wood', [[-.95, b + 1.2, -.75], [.95, b + 1.2, -.75], [0, b + 2.1, -.75]], [0, 0, -1]); }); }
    for (const [x, z, h] of o.stacks || []) k.block('stone3', [x, o.y1 + o.h * (1 - Math.abs(z) / (o.d / 2)) + h / 2 - .6, z], [1, h, 1.3]);
  });

  // The ridge: ground inside the curtain, then rock and turf falling away to the zero level outside it.
  const pick = near ? GROUND : GROUND.filter((_, i) => i % 2 === 0), at = ([x, a, b, ...h], j) => [x, h[j], a + (b - a) * CUTS[j]];
  for (let i = 0; i < pick.length - 1; i++) for (let j = 0; j < 6; j++) { const a = at(pick[i], j), b = at(pick[i + 1], j), c = at(pick[i + 1], j + 1), d = at(pick[i], j + 1), top = Math.max(a[1], b[1], c[1], d[1]), steep = top - Math.min(a[1], b[1], c[1], d[1]) > 4.2; for (const t of [[a, b, c], [a, c, d]]) k.poly(steep ? 'rock' : top < 13 ? 'court' : 'turf', t, [0, 1, 0]); }
  k.flat('court', outward([[97, -26.4], ...STAR.slice(1, -1).map(([x, z]) => [x, z]), [97, -4]]), 4.9);
  const loop = [...CURTAIN.slice(0, -1), ...STAR.slice(0, -1), ...SOUTH.slice(0, -1)], ring = [];
  loop.forEach((p, i) => { const q = loop[(i + 1) % loop.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = near ? Math.max(1, Math.round(L / 7)) : Math.max(1, Math.round(L / 16)); for (let j = 0; j < n; j++) ring.push([0, 1, 3].map((d) => p[d] + (q[d] - p[d]) * j / n)); });
  const flatRing = ring.map(([x, z]) => [x, z]), noise = (i, s) => Math.sin(i * 2.399 + s) * .5 + Math.sin(i * 5.13 + s * 3) * .5;
  const shell = [[-.6, 1, 0], [1.6, .7, 1], [5.5, .34, 1.4], [13, 0, 1.6]].map(([by, f, rough], s) => { let o = offset(flatRing, by); for (let pass = [0, 1, 5, 12][s]; pass--;) o = o.map((p, i) => { const a = o.at(i - 1), b = o[(i + 1) % o.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; }); /* eased round inward corners */ return o.map(([x, z], i) => { const h = ring[i][2], scale = Math.min(1, h / 16), px = flatRing[i][0] + (x - flatRing[i][0]) * (by > 0 ? scale : 1), pz = flatRing[i][1] + (z - flatRing[i][1]) * (by > 0 ? scale : 1); return [px + noise(i, s) * rough * scale, s === 3 ? 0 : h * f + noise(i, s + 5) * rough * scale, pz + noise(i, s + 9) * rough * scale]; }); });
  for (let s = 0; s < 3; s++) shell[s].forEach((a, i, r) => { const j = (i + 1) % r.length, b = r[j], c = shell[s + 1][j], d = shell[s + 1][i], m = [a[0] + b[0] - 2 * flatRing[i][0], 0, 0], e = [flatRing[j][0] - flatRing[i][0], flatRing[j][1] - flatRing[i][1]], out = [e[1], 2.5, -e[0]]; void m; const mat = s < 2 && (s === 0 || i % 5 < 3) ? 'rock' : 'turf'; k.poly(mat, [a, b, c], out); k.poly(mat, [a, c, d], out); });

  // Outer curtain with its small flanking towers, and the star bastion.
  curtain(CURTAIN); curtain(STAR, { t: 1.8, close: false }); curtain(SOUTH);
  for (const [x, z, r, y0, y1, c] of [[-132, -11, 3, 24, 35, 5], [-68.5, -29, 3.6, 20, 32, 6], [5.2, -30.8, 3, 15, 27, 5], [46, -36.6, 3, 9.5, 20.5, 5], [54, 13.7, 3.2, 8, 20, 5.2], [10, 20.5, 3.1, 10, 22, 5], [-34, 31, 3.8, 9, 23.5, 6.5], [-51, 21.4, 2.8, 16, 28.5, 5], [-73.6, 28.4, 3.6, 16, 29, 6], [-118.4, 40.2, 3.1, 14, 28.5, 5.2]]) tower(x, z, r, y0, y1, c, { n: 12, head: 2.6, over: .35 });
  k.within({ x: 107, z: -15.4, r: .03 }, () => house({ x: 0, z: 0, w: 8, d: 8.6, y0: 3.5, y1: 9, h: 3.4, hip: 3.4 }, { s: [[6, .8, 1, 2.6]] }));

  // Great western bastion: two drum towers joined by a high block.
  tower(-105.4, 19.6, 10.4, 15, 51, 11, { n: 28, head: 4.6, over: .7, rows: [[30, 5], [38, 7]] }); tower(-112.9, -7.5, 6.1, 23, 47.5, 9, { n: 20, roof: 'copper', head: 4, over: .55, rows: [[33, 4], [39, 5]] });
  house({ x: -105.7, z: 3, w: 26, d: 14.4, r: T - .04, y0: 20, y1: 48, h: 5.2, dormers: [-5, 1], stacks: [[4, 3, 4]] }, { n: [[44, .9, 1.2, 3.4], [35, .8, 1.3, 7]], s: [[44, .9, 1.2, 3.4], [35, .8, 1.3, 7]] });
  // High walls of the upper garden, between bastion and castle.
  curtain([[-98.5, -9.4, 47, 25], [-84, -13.7, 45.5, 27], [-74, -14.2, 45, 26], [-62, -13, 44.5, 24], [-49, -14, 43.5, 22]], { t: 2.4 }); curtain([[-46, 1.6, 41.5, 20], [-58, 6, 44, 21], [-67.4, 7.3, 46, 21], [-76, 9.6, 47.5, 21], [-96, 17, 49, 21]], { t: 2.4 });

  // The castle proper round its little court.
  const W = [[43, 1, 1.3, 3], [36.5, 1.2, 1.9, 4.6], [29.5, 1.1, 1.8, 6]];
  house({ x: -27.4, z: .6, w: 40, d: 8.6, r: .085, y0: 14, y1: 46.4, h: 6, step: true, dormers: [-13, -5, 3, 11], stacks: [[-9, 1.6, 4], [8, -1.6, 4]] }, { s: W, n: [[41, 1, 1.4, 5]], w: [[41, .9, 1.4, 3]], e: [[42, .9, 1.4, 3]] });
  house({ x: -42.6, z: -11.4, w: 20.4, d: 11.6, r: T - .21, y0: 17, y1: 46, h: 8.2, step: true, dormers: [-4, 4], stacks: [[2, 2, 4.5]] }, { s: W, w: W, e: [[43, 1, 1.4, 3]], n: [[42, 1, 1.4, 5]] });
  house({ x: -28, z: -14.6, w: 21, d: 9.4, r: -.137, y0: 17, y1: 46, h: 6.4, step: true, dormers: [-5, 4], stacks: [[-2, -1.6, 4]] }, { n: W, s: [[42, 1, 1.4, 5]], e: W });
  tower(-48.6, -.8, 2.5, 21, 45.5, 6.5, { n: 12, head: 3, over: .4 }); tower(-10.6, 6, 3.3, 10, 44, 7, { n: 12, head: 3, over: .4, rows: [[24, 3], [33, 3]] }); tower(-22.6, -5.2, 1.7, 20, 49, 5, { n: 8, head: 0 });
  // Square bartizans on the south front.
  k.within({ x: -27.4, z: .6, r: .085 }, () => { for (const x of [-19.4, 6]) k.within({ x, z: 4.7 }, () => { const c = seg(12); k.lathe('stone2', 0, 0, [[.2, 33.6], [1, 35], [1.7, 36.6]], c); k.lathe('stone', 0, 0, [[1.7, 36.6], [1.7, 43]], c); k.lathe('tile', 0, 0, [[2.2, 42.8], [1, 46], [0, 48.4]], c); }); consoles([[-19.6, -4], [19.6, -4], [19.6, 4.3], [-19.6, 4.3]], 42.4, .6); });

  // Keep: plain shaft, corbelled watch storey, green pyramid with corner turrets.
  k.within({ x: -14, z: -7.2, r: -.1 }, () => {
    const S = outward(rect(12.2, 11.6)), H = offset(S, .8); k.walls('stone', S, 16, 64.6, (i, L) => [win(L / 2 - 2.4, .8, 52, 1.6), win(L / 2 + 2.4, .8, 57, 1.6), win(L / 2, .8, 60.6, 1.4)]);
    consoles(S, 64.6, .8, 1.2); k.flat('stone2', H, 64.6, false, [[...S].reverse()]); k.walls('stone', H, 64.6, 69.2, (i, L) => row(L, 66.6, 1.1, 1.5, 2.5)); k.band('stone2', H, 68.8, 69.4, .25);
    const E = offset(H, .55), M = outward(rect(3.6, 3.2)); k.loft('copper', E, 69.1, M, 77); k.flat('wood', E, 69.1, false); k.flat('copper', M, 77); k.spire('copper', offset(M, .2), 77, 78.8);
    k.lathe('copper', 0, 0, [[.3, 78.4], [.45, 79.2], [.12, 79.8]], 6); k.block('iron', [0, 81.6, 0], [.14, 4, .14]); k.block('iron', [.7, 83, 0], [1.4, .8, .1], { skip: '' });
    // One timber lookout over the south-west corner, a chimney on the opposite hip.
    k.block('wood', [-6.4, 71.2, 6.1], [3.8, 4.4, 3.8], { skip: '' }); for (const [x, z, w, d] of [[-8.33, 6.1, .06, 2.4], [-6.4, 8.03, 2.4, .06]]) k.block('glass', [x, 72.1, z], [w, 1.1, d], { skip: '' }); k.roof('copper', 5, 5, 73.3, 2.4, { x: -6.4, z: 6.1, hip: 1.7 }); k.flat('wood', rect(5, 5, -6.4, 6.1), 73.3, false);
    k.block('stone3', [3, 74.4, -2.8], [1, 5.4, 1.3], { skip: 'b' });
  });
  house({ x: -4, z: -6.6, w: 11, d: 7.6, r: T - .15, y0: 16, y1: 42, h: 5, step: true, dormers: [] }, { s: [[37, 1, 1.5, 3], [29, 1, 1.5, 3.5]], n: [[37, 1, 1.5, 4]] });

  // Lower castle: residence, stores, mill tower and the two-towered eastern front.
  house({ x: -8.8, z: 14.6, w: 11.4, d: 9, r: T - .25, y0: 9.5, y1: 26, h: 5.4, step: true, mat: 'stone3', dormers: [0] }, { s: [[21.5, 1, 1.5, 3]], n: [[21.5, 1, 1.5, 3]], e: [[21, 1.1, 1.6, 2.6], [16, 1.1, 1.6, 2.6]] });
  house({ x: 15.6, z: 8.4, w: 34, d: 12, r: -.19, y0: 9, y1: 26.6, h: 6.4, dormers: [-11, -3.5, 4, 11], stacks: [[-7, 2, 4], [8, 2, 4]] }, { s: [[23, 1, 1.3, 3], [18, 1.1, 1.7, 4.4]], n: [[22.5, 1, 1.4, 4]] });
  house({ x: 18.6, z: -23.8, w: 20, d: 6.6, r: .02, y0: 14, y1: 27, h: 4, dormers: [-5, 3] }, { n: [[23.4, 1, 1.3, 3]], s: [[22, 1, 1.4, 4]] });
  house({ x: 12.2, z: -14.2, w: 14, d: 3.6, r: T - .08, y0: 16, y1: 28.4, h: 2.6 }, { n: [[25, .9, 1.2, 4]], s: [[25, .9, 1.2, 4]] });
  house({ x: 6.6, z: -7.8, w: 13, d: 5, r: -.2, y0: 15, y1: 29, h: 3.6 }, { n: [[25.6, .9, 1.2, 3.4]], s: [[25.6, .9, 1.2, 3.4]] });
  house({ x: 33.2, z: -9, w: 27, d: 5.4, r: T - .02, y0: 9, y1: 26, h: 3.6, dormers: [-6, 5] }, { n: [[22.6, 1, 1.3, 3], [17, .8, 1.3, 6]], s: [[22.6, 1, 1.3, 4]] });
  tower(34.1, -27.2, 5.9, 9, 30, 9.5, { n: 20, head: 3.8, over: .55, rows: [[18, 5], [24, 5]] }); tower(35.4, 9.4, 6, 8, 28.6, 9, { n: 20, head: 3.8, over: .55, rows: [[17, 5], [23, 5]] });
  // Windmill on the artillery platform.
  tower(18.6, -7, 2.6, 18, 34.4, 5.4, { n: 12, head: 0, rows: [[30, 3]] }); k.within({ x: 18.6, z: -7, y: 35, r: .5 }, () => { k.block('wood', [0, 0, -3], [.4, .4, 2.6], { skip: 's' }); for (let i = 0; i < 4; i++) { const a = i * T + .5, c = Math.cos(a), s = Math.sin(a), p = (u, v) => [u * c - v * s, u * s + v * c, -4.1]; for (const f of [-1, 1]) { k.quad('wood', p(.2, -.14), p(5.6, -.14), p(5.6, .14), p(.2, .14), [0, 0, f]); if (near) for (let j = 0; j < 6; j++) k.quad('wood', p(1.6 + j * .75, .14), p(1.72 + j * .75, .14), p(1.72 + j * .75, 1.2), p(1.6 + j * .75, 1.2), [0, 0, f]); if (near) k.quad('wood', p(1.6, 1.1), p(5.5, 1.1), p(5.5, 1.24), p(1.6, 1.24), [0, 0, f]); else k.quad('wood', p(1.6, .14), p(5.4, .14), p(5.4, .9), p(1.6, .9), [0, 0, f]); } } });
  // Forge and stable range in the outer court, and the main gate.
  house({ x: 48.8, z: -12.2, w: 22.4, d: 7.4, r: T + .06, y0: 9, y1: 13.6, h: 4, mat: 'stone3', dormers: [-5, 3] }, { n: [[11.2, 1, 1.4, 3.6]], s: [[11.2, 1, 1.4, 3.6]] });
  k.within({ x: 43.6, z: 15.3, r: Math.PI - .14 }, () => { k.block('stone2', [0, 14.4, 0], [6.4, 12, 3], { skip: 'b' }); k.poly('door', [[-1.4, 9.4, -1.62], [1.4, 9.4, -1.62], [1.4, 12, -1.62], [.8, 13, -1.62], [-.8, 13, -1.62], [-1.4, 12, -1.62]], [0, 0, -1]); k.quad('white', [-1, 14.8, -1.62], [1, 14.8, -1.62], [1, 17.4, -1.62], [-1, 17.4, -1.62], [0, 0, -1]); k.roof('tile', 7.4, 4.2, 20.4, 2.6, { hip: 1.8 }); });
  return k.finish();
}
