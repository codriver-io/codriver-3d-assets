// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Fort de la Bastille: Haxo's vaulted casemates under a grass roof, their terrace above the city, the cable-car station and its round cabins.
import { masonry } from './bastille-grenoble-parts.js';
import { PALETTES, SPEC } from './config.js';

// Local frame: +X runs along the casemates to the east, +Z falls to the city, y=0 is the road at the gate and the ditch behind.
const TURN = -3 * Math.PI / 180, E = 11.6;
// Heights of the grass roof: columns run from the front wall to the ditch.
const WS = [-12.4, -18.6, -24, -30, -36, -40.6];
const ROOF = [[-17, 15.8, 20, 19.7, 17.6, 14.8, 11], [-6, 16.2, 18.6, 20.2, 17, 13.2, 11.2], [12, 17.6, 20.5, 19.4, 13.8, 12, 11], [26, 18, 20.7, 20, 15.6, 14.4, 13.4], [36, 20.6, 23.6, 21.6, 17.6, 15.6, 13.6], [58, 20.5, 23.4, 23, 18, 16.6, 14.4], [66, 18.1, 21.2, 20.5, 16.2, 14.4, 12.8], [90, 17.2, 19.4, 20.6, 18.6, 14.6, 12.4], [105.5, 17.2, 17.8, 20.2, 19.2, 15.4, 12.8]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', gravel: 'concrete', rust: 'shade', bubble: 'glass', roof: 'concrete' } }), { near } = k;
  const tilt = (mat, a, b, c, d) => { const m = a.map((v, i) => (b[i] + c[i] + d[i] + v) / 4); [[a, b], [b, c], [c, d], [d, a]].forEach(([p, q]) => k.poly(mat, [p, q, m], [0, 1, 0])); };
  k.within({ r: TURN }, () => {
    // Casemate block: battered end walls, a tall front with true vaults, grass and earth on top.
    for (let i = 0; i < ROOF.length - 1; i++) for (let j = 0; j < WS.length - 1; j++) { const [a, b] = [ROOF[i], ROOF[i + 1]]; tilt('grass', [a[0], a[j + 1], WS[j]], [b[0], b[j + 1], WS[j]], [b[0], b[j + 2], WS[j + 1]], [a[0], a[j + 2], WS[j + 1]]); }
    const ridge = (i, side) => ROOF.map((r) => [r[0], r[i], side]);
    const strip = (mat, line, y0, w, s) => line.slice(1).forEach((b, i) => { const a = line[i]; k.quad(mat, [a[0], y0, w], [b[0], y0, w], [b[0], b[1], w], [a[0], a[1], w], [0, 0, s]); });
    strip('stone', ridge(6), -.6, WS[5], -1);
    { const r = ROOF.at(-1); k.poly('stone', [[r[0], -.6, WS[0]], ...WS.map((w, j) => [r[0], r[j + 1], w]), [r[0], -.6, WS[5]]], [1, 0, 0]); }
    // West end: a battered wall, 1.7 m further out at its foot (LiDAR), with two slivers that close it to the front and the back.
    const W0 = ROOF[0], BAT = 1.7, westTop = (w) => { let j = 1; while (j < 5 && w < WS[j]) j++; return W0[j] + (W0[j + 1] - W0[j]) * (w - WS[j - 1]) / (WS[j] - WS[j - 1]); }, westX = (y, w) => W0[0] - BAT * (1 - (y + .6) / (westTop(w) + .6));
    for (let j = 0; j < WS.length - 1; j++) k.quad('stone', [W0[0] - BAT, -.6, WS[j]], [W0[0] - BAT, -.6, WS[j + 1]], [W0[0], W0[j + 2], WS[j + 1]], [W0[0], W0[j + 1], WS[j]], [-1, .08, 0]);
    k.poly('stone', [[W0[0] - BAT, -.6, WS[0]], [W0[0], -.6, WS[0]], [W0[0], W0[1], WS[0]]], [0, 0, 1]); k.poly('stone', [[W0[0] - BAT, -.6, WS[5]], [W0[0], -.6, WS[5]], [W0[0], W0[6], WS[5]]], [0, 0, -1]);
    // Parapet stones along the front and over the two ends.
    ROOF.slice(1).forEach((b, i) => { const a = ROOF[i], y = Math.max(a[1], b[1]); k.quad('stone', [a[0], a[1], -12.4], [b[0], b[1], -12.4], [b[0], b[1] + .9, -12.4], [a[0], a[1] + .9, -12.4], [0, 0, 1]); k.quad('concrete', [a[0], a[1] + .9, -12.4], [b[0], b[1] + .9, -12.4], [b[0], b[1] + .9, -13.8], [a[0], a[1] + .9, -13.8], [0, 1, 0]); k.quad('stone', [a[0], a[1] + .9, -13.8], [b[0], b[1] + .9, -13.8], [b[0], b[1] - .6, -13.8], [a[0], a[1] - .6, -13.8], [0, 0, -1]); if (y < 0) throw new Error('roof'); });
    for (const [r, s] of [[ROOF[0], -1], [ROOF.at(-1), 1]]) for (let j = 0; j < WS.length - 1; j++) { const a = [r[0], r[j + 1], WS[j]], b = [r[0], r[j + 2], WS[j + 1]], up = (p, x, d) => [p[0] - s * x, p[1] + d, p[2]]; k.quad('stone', a, b, up(b, 0, 1), up(a, 0, 1), [s, 0, 0]); k.quad('concrete', up(a, 0, 1), up(b, 0, 1), up(b, 1.2, 1), up(a, 1.2, 1), [0, 1, 0]); k.quad('stone', up(a, 1.2, 1), up(b, 1.2, 1), up(b, 1.2, -.6), up(a, 1.2, -.6), [-s, 0, 0]); }
    // Front wall in stretches; walls run from east to west so that their outside looks at the city.
    const front = (u0, u1, y0, list, glass, depth) => {
      const top = [], L = u1 - u0, h = (u) => { const i = Math.max(1, ROOF.findIndex((r) => r[0] >= u - 1e-6)), a = ROOF[i - 1], b = ROOF[i]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); };
      for (const u of [u0, ...ROOF.map((r) => r[0]).filter((u) => u > u0 + .1 && u < u1 - .1), u1]) top.push([u - u0, h(u)]);
      k.wall('stone', [u1, -12.4], [u0, -12.4], y0, 0, list.map((o) => ({ ...o, u: L - (o.u - u0), glass: o.glass || glass, depth, keepDepth: true, side: 'shade' })), { top: top.map(([u, y]) => [L - u, y]) });
      if (near) for (const o of list) if (o.arch) k.within({ x: 0 }, () => k.archivolt('concrete', [u1, -12.4], [u0, -12.4], L - (o.u - u0), o.y1 - o.w / 2, o.w / 2, .5, .14, { steps: 8 }));
    };
    const trio = (c, w, gap, y1) => [-1, 0, 1].map((i) => ({ u: c + i * (w + gap), w, y0: E - .1, y1, arch: true }));
    front(-17, 13.8, -.6, [...[-13.4, -8.8, -4.2].map((u) => ({ u, w: 3.6, y0: 11.3, y1: 15.3, arch: true, glass: 'glass' })), { u: -14, w: 2.6, y0: 5.6, y1: 6.9, arch: true }, { u: -10.2, w: 2.7, y0: -.6, y1: 4.6, arch: true }, { u: 3, w: 2.4, y0: 9.6, y1: 13, arch: true }, { u: 8.6, w: 2.4, y0: 9.6, y1: 13, arch: true }], 'dark', .9);
    front(13.8, 90, E - .4, [...trio(23, 3.9, 1.6, 16.9), { u: 31.8, w: 1.7, y0: E - .1, y1: 14.6, arch: true }, ...trio(41, 4.3, 1.5, 19.6), { u: 49.9, w: 1.7, y0: E - .1, y1: 14.8, arch: true }, ...trio(58.2, 3.9, 1.6, 17.6), { u: 66.8, w: 1.7, y0: E - .1, y1: 14.2, arch: true }, ...trio(76, 3.8, 1.6, 16), { u: 85.6, w: 1.8, y0: E - .1, y1: 14.2, arch: true }], 'dark', near ? 2.4 : 1.6);
    front(90, 105.5, -.6, [], 'dark', .5);
    if (near) for (const u of [15.4, 30, 33.6, 48.2, 51.6, 65.4, 68.4, 84, 87.2]) k.block('stone', [u, E + 2.8, -12.2], [.8, 5.8, .5], { skip: 'n' });
    if (near) for (const u of [-13.4, -8.8, -4.2]) { for (const d of [-.95, 0, .95]) k.block('concrete', [u + d, 13.2, -13.05], [.1, 3.8, .12], { skip: 'tb' }); k.block('concrete', [u, 13.4, -13.05], [3.6, .12, .12], { skip: 'we' }); }
    k.block('concrete', [-10.4, 5.4, -12.2], [4.8, .7, .5], { skip: 'n' });
    // West end: small vaulted windows low on the battered wall.
    for (const [w, y, r, h] of [[-37, 4, 1.7, 3], [-33.6, 4, 1.7, 3], [-24, 11.4, .7, 1.8], [-24, 5.6, .7, 1.8], [-18, 14, .7, 1.8]]) k.within({ x: westX(y + h / 2, w), z: w, r: Math.PI / 2 }, () => { const n = 6, p = [[-r / 2, y], [r / 2, y], ...Array.from({ length: n + 1 }, (_, i) => [Math.cos(i / n * Math.PI) * r / 2, y + h - r / 2 + Math.sin(i / n * Math.PI) * r / 2])]; const d = near ? .4 : .66; k.poly('dark', p.map(([x, yy]) => [x, yy, d]), [0, 0, 1]); p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > .05) k.quad('shade', [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], d], [a[0], a[1], d], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - y - h / 2, 0]); }); });
    // Two low bastions towards the plateau, earth inside stone walls, and the yard wall between them.
    const bastion = (ring, h, dip) => { const r = k.walls('stone', ring, -.6, h + 1, null), c = r.reduce((s, p) => [s[0] + p[0] / r.length, s[1] + p[1] / r.length], [0, 0]), inn = r.map(([u, w]) => { const l = Math.hypot(u - c[0], w - c[1]); return [u + (c[0] - u) / l * 1.7, w + (c[1] - w) / l * 1.7]; }); k.flat('concrete', r, h + 1, true, [[...inn].reverse()]); k.loft('stone', inn, h + 1, inn.map(([u, w]) => [u + (c[0] - u) * .02, w + (c[1] - w) * .02]), h - dip); k.flat('grass', inn, h - dip); };
    bastion([[-20, -40.6], [-20.6, -57.4], [-9, -56.4], [9, -55], [9.4, -48.6], [3, -46.6], [3.6, -40.6]], 10.6, .6);
    bastion([[82, -40.6], [84.4, -46.6], [83.4, -55.6], [98, -59.4], [111, -62.4], [108.6, -40.6]], 12.6, .8);
    k.block('stone', [44, 1.6, -47.4], [78, 4.4, 1.2], { cap: 'concrete' });

    // Terrace in front of the vaults, held by tall walls; a lower yard and stairs to the west.
    const T = [[13.8, -12.4], [90, -12.4], [90, 2.8], [82, 4], [79, 13.6], [55.4, 20.6], [55.4, 26.8], [35, 26.8], [34, 20.4], [13.8, 18.6]];
    k.walls('stone', T, -.6, E, null, { skip: [] }); k.flat('gravel', T, E);
    // Courses of the ashlar, a shade darker, on the walls a visitor looks at.
    const line = (a, b, y0, y1) => near && k.courses('joint', a, b, y0, y1, [], { pitch: 1.9, h: .16, by: .23 });
    for (let i = 2; i < T.length - 1; i++) line(T[i], T[i + 1], 1.2, E - .4); for (const [w0, w1, n] of [[-13.6, -22.4, 7], [-25.6, -31.4, 5]]) for (let i = 0; near && i < n; i++) { const y = 1.2 + i * 1.9, q = (h, w) => [westX(h, w) - .23, h, w]; k.quad('joint', q(y, w0), q(y, w1), q(y + .16, w1), q(y + .16, w0), [-1, .08, 0]); } line([-1.4, 5], [-8.2, 5], 1.2, 8.6); line([-8.2, 5], [-8.2, -12.2], 6.8, 8.6); line([-20, -40.6], [-20.6, -57.4], 1.2, 11); line([13.6, -12.4], [-1.2, -12.4], 5, 9.2);
    if (near) k.walls('concrete', T.slice(2), E, E + .5, null, { skip: [T.length - 3] });
    const rail = (pts, y) => pts.slice(1).forEach((b, i) => { const a = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 2.4)); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { for (const h of [.55, 1.05]) k.block('metal', [L / 2, y + h, 0], [L, .09, .09], { skip: 'we' }); for (let j = 0; j <= m; j++) k.block('metal', [j * L / m, y + .5, 0], [.09, 1.05, .09], { skip: 'tb' }); }); });
    if (near) rail(T.slice(2).map(([u, w]) => [u - .5, w - .4]), E + .1);
    if (near) k.archivolt('concrete', [55.4, 26.8], [35, 26.8], 10.2, 6, 2.4, .5, .2, { steps: 8 });
    k.prism('stone', [[-20, 11], [13.8, 13], [13.8, 30.4], [-6, 31.4], [-20, 28]].map(([u, w]) => [u, w]), -.6, 2.2, { cap: 'gravel' });
    for (const [u, w] of [[24, -4], [30, -6.4], [36, -5.6], [28.4, -8]]) { k.lathe('rust', u, w, [[.2, E], [.16, E + 2.4]], near ? 6 : 4); k.lathe('leaf', u, w, [[0, E + 2], [2.2, E + 3.2], [2.7, E + 4.8], [1.9, E + 6.6], [0, E + 7.4]], near ? 9 : 6); }
    // Restaurant on the terrace: long low building, glass towards the view.
    k.within({ x: 50.6, z: 10.6, r: -3.1 * Math.PI / 180 }, () => {
      k.prism('concrete', [[-27, -5.1], [27, -5.1], [27, 4.6], [-27, 4.6]], E, 17, { top: false }); k.band('roof', [[-27, -5.1], [27, -5.1], [27, 4.6], [-27, 4.6]], 16.4, 17.3, near ? .4 : .6, { lid: true, under: true }); k.block('glass', [0, 14, 4.6 + (near ? .15 : .3)], [50, 3.6, near ? .3 : .6], { skip: 'n' }); k.block('glass', [-4, 14, -5.1 - (near ? .15 : .3)], [38, 2.8, near ? .3 : .6], { skip: 's' });
      for (let i = 0; near && i <= 16; i++) k.block('concrete', [-25 + i * 3.125, 14, 4.98], [.25, 3.6, .3], { skip: 'ntb' });
      k.block('concrete', [-6, 13, 8], [20.2, 2.8, 6.6], { cap: 'roof' }); k.block('roof', [8, 17.8, -1], [7, 1, 3.4], {});
    });
    // Gallery from the gate to the cable-car station, with gun slits.
    k.prism('stone', [[-8.2, -12.4], [-1.4, -12.4], [-1.4, 5], [-8.2, 5]], -.6, 8.9, { cap: 'gravel', skip: [] }); for (const w of near ? [-7, -2] : []) k.block('dark', [-8.2 - .12, 4.6, w], [.24, 1, 2.2], { skip: 'e' });
    k.prism('stone', [[-34, 5], [-9.6, 5], [-9.6, 27], [-20, 24], [-34, 18]], -.6, 7, { cap: 'gravel' }); if (near) rail([[-9.6, 26.6], [-20, 23.6], [-33.6, 17.6], [-33.6, 5.4], [-9.6, 5.4]], 7.05);
    // Cable-car station: white concrete head over the drop, open mouth to the south.
    k.within({ x: -4.6, z: 19, r: -7 * Math.PI / 180 }, () => {
      k.prism('concrete', [[-4, -13.4], [3.8, -13.4], [3.8, 11], [-4, 11]], -.6, 14, { cap: 'roof' }); k.prism('concrete', [[-4, -13.4], [3.8, -13.4], [3.8, 3.4], [-4, 3.4]], 14, 15.8, { cap: 'roof' });
      k.block('glass', [-4.15, 10.8, -3], [near ? .3 : .6, 3.6, 16], { skip: 'e' }); k.block('glass', [3.95, 10.8, -3], [near ? .3 : .6, 3.6, 16], { skip: 'w' });
      k.block('dark', [0, 9.4, 11.1], [6, 5.6, near ? .5 : 1], { skip: 'n' }); k.block('concrete', [0, 13.4, 14], [7.8, .8, 6.4], { skip: '' });
      // Docking beam with the round cabins of the cable car hanging from it.
      for (const x of [-2.6, 2.6]) k.block('metal', [x, 12.6, 19], [.35, .5, 15], { skip: '' }); k.block('metal', [0, 12.4, 26.2], [5.6, .5, .5], { skip: '' });
      for (const x of [-2.6, 2.6]) k.block('metal', [x, 5.8, 22], [.45, 13, .45], { skip: 'tb' });
      const seg = near ? 14 : 8, rows = near ? 8 : 5;
      for (let i = 0; i < 5; i++) { const z = 13.6 + i * 3.1, y = 9.6; k.lathe('bubble', 0, z, Array.from({ length: rows + 1 }, (_, j) => { const a = -Math.PI / 2 + j / rows * Math.PI; return [Math.abs(Math.cos(a)) < 1e-6 ? 0 : Math.cos(a) * 1.42, y + Math.sin(a) * 1.42]; }), seg); k.block('metal', [0, 11.9, z], [.2, 1.9, .2], { skip: 'tb' }); k.lathe('metal', 0, z, [[1.42, y - .1], [1.52, y - .1], [1.52, y + .1], [1.42, y + .1]], seg, { crisp: true }); if (near) for (const a of [0, 1]) for (let j = 0; j < 12; j++) { const f = (t, r) => { const c = Math.cos(t) * r, s = Math.sin(t) * r; return a ? [c, y + s, z] : [0, y + s, z + c]; }, t0 = j / 6 * Math.PI, t1 = (j + 1) / 6 * Math.PI, side = a ? [0, 0, .07] : [.07, 0, 0], mv = (p, q) => p.map((v, m) => v + side[m] * q); k.quad('metal', mv(f(t0, 1.5), -1), mv(f(t0, 1.5), 1), mv(f(t1, 1.5), 1), mv(f(t1, 1.5), -1), f((t0 + t1) / 2, 1).map((v, m) => v - [0, y, z][m])); } }
    });
    // Lattice radio masts on the roof.
    for (const [u, w, y0, y1, b] of [[2, -27, 17, 44, 1.5], [50, -26, 21, 38, 1]]) {
      const leg = [[-1, -1], [1, -1], [1, 1], [-1, 1]], q = (j, t) => [u + leg[j % 4][0] * b / 2 * (1 - t * .55), y0 + (y1 - y0) * t, w + leg[j % 4][1] * b / 2 * (1 - t * .55)], n = near ? 12 : 4;
      const stick = (p, r, t) => { for (const [dx, dz] of [[1, 0], [0, 1]]) for (const s of [-1, 1]) k.quad('metal', [p[0] - dz * t + dx * t * s, p[1], p[2] - dx * t + dz * t * s], [p[0] + dz * t + dx * t * s, p[1], p[2] + dx * t + dz * t * s], [r[0] + dz * t + dx * t * s, r[1], r[2] + dx * t + dz * t * s], [r[0] - dz * t + dx * t * s, r[1], r[2] - dx * t + dz * t * s], [dx * s, 0, dz * s]); };
      for (let j = 0; j < 4; j++) { stick(q(j, 0), q(j, 1), near ? .07 : .09); if (near) for (let i = 0; i < n; i++) stick(q(j + (i % 2), i / n), q(j + 1 - (i % 2), (i + 1) / n), .045); }
    }
  });
  return k.finish();
}
