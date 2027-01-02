// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, bays, outward, offset } from './carlton-cannes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local metres, +X east and +Z south, unturned: three fronts at three angles. y = 0 is the street on the east side.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { white: 'stone', iron: 'slate', deck: 'white', lead: 'slate' } }), { near } = k;
  const E1 = [42.3, -3], SE = [30.4, 63], SW = [-50.4, 26.4], W1 = [-32.4, -14.5], E1i = [24.7, -6.4], SEi = [16, 41.5], SWi = [-28.6, 19], W1i = [-16.6, -7];
  const G = 5.1, C = 24.4, T = 28.3, A = 31.6, R = 33.5, old = [E1, SE, SW, W1, W1i, SWi, SEi, E1i];
  const rows = [{ y0: 5.9, y1: 8.2 }, { y0: 9.1, y1: 12.1, arch: true }, { y0: 13.3, y1: 15.8 }, { y0: 16.8, y1: 19.2 }, { y0: 20.2, y1: 23.4, arch: true }];
  // One street front: arcade, bow windows five storeys high, attic windows in pairs, balustraded terrace.
  const front = (a, c, n, lun) => k.face(a, c, (L) => {
    const e = 3.6, p = (L - 2 * e) / n, us = Array.from({ length: n }, (_, i) => e + (i + .5) * p), W = 1.3, D = .6, w = .72;
    k.wall('stone', [0, 0], [L, 0], 0, G, us.map((u) => ({ u, w: 2.3, y0: .3, y1: 4.2, arch: true, depth: .35, mull: 1, bar: .06 })));
    k.wall('stone', [0, 0], [L, 0], C, T, us.flatMap((u, i) => (lun.includes(i) ? [{ u, w: 1.3, y0: 25.4, y1: 27.6, arch: true, depth: .3 }] : [-.65, .65].map((d) => ({ u: u + d, w: .85, y0: 25.4, y1: 27.2, depth: .3 })))));
    const wins = (x) => rows.map((r) => ({ ...r, u: x, w: 1.15, depth: .25, mull: r.arch ? 0 : 1, bar: .05 }));
    if (!near) k.wall('stone', [0, 0], [L, 0], G, C, us.flatMap((u) => rows.map((r) => ({ u, w: 1.7, y0: r.y0, y1: r.y1 }))));
    else {
      let x = 0; for (const [i, u] of us.entries()) {
        const flat = lun.includes(i); k.wall('stone', [x, 0], [flat ? u - .72 : u - W, 0], G, C); x = flat ? u + .72 : u + W;
        if (flat) { k.wall('stone', [u - .72, 0], [u + .72, 0], G, C, wins(.72)); for (const s of [-1, 1]) k.slab('rose', u + s * 1.2 - .3, u + s * 1.2 + .3, 5.6, 23.6, .1); }
        else { const slit = rows.map((r) => ({ u: .4, w: .42, y0: r.y0 + .1, y1: r.y1 - (r.arch ? .5 : .1), depth: 0 })); k.wall('stone', [u - W, 0], [u - w, -D], G, C, slit); k.wall('stone', [u - w, -D], [u + w, -D], G, C, wins(w)); k.wall('stone', [u + w, -D], [u + W, 0], G, C, slit); }
        const z = flat ? 0 : D; for (const r of rows) if (r.arch || r.y0 > 16) k.slab('iron', u - .7, u + .7, r.y0 - .1, r.y0 + .8, .22, 's', z);
        k.slab('white', u - 1, u + 1, 12.5, 13, z + .3); k.slab('white', u - .9, u + .9, 8.4, 8.7, z + .15); }
      k.wall('stone', [x, 0], [L, 0], G, C);
    }
    k.slab('white', 0, L, G - .35, G + .25, .9); k.slab('white', 0, L, C - .1, C + .3, 1.05); k.slab('white', 0, L, C + .3, C + .85, .95); k.slab('white', 0, L, T - .5, T, .6);
    if (near) k.corbels('white', 0, L, C - .9, .8, p / 2, .3, .9);
    // Parapet with round-headed gables over the marked bays.
    k.slab('stone', 0, L, T, T + 1.05, .35, '', -.3); const mid = lun.length > 2 ? [us[lun[1]], us[lun[2]]] : null; if (mid) k.slab('white', mid[0], mid[1], T + 1.05, T + 1.7, .3, '', -.3);
    for (const i of lun) { const u = us[i], big = lun.length > 2 && (i === lun[1] || i === lun[2]), rx = big ? 2.05 : 1.55, ry = big ? 2.55 : 1.75, m = near ? 10 : 5, arc = Array.from({ length: m + 1 }, (_, j) => { const t = j / m * Math.PI; return [u + rx * Math.cos(t), T + 1 + ry * Math.sin(t)]; }); for (const [z, s] of [[-.45, -1], [.35, 1]]) k.poly('white', arc.map(([q, y]) => [q, y, z]), [0, 0, s]); for (let j = 0; j < m; j++) { const [q0, y0] = arc[j], [q1, y1] = arc[j + 1]; k.quad('white', [q0, y0, -.45], [q1, y1, -.45], [q1, y1, .35], [q0, y0, .35], [(q0 + q1) / 2 - u, .6, 0]); } k.disc('slate', u, T + (big ? 2.05 : 1.75), -.56, big ? .55 : .5); }
  });
  front(SE, SW, 21, [0, 8, 12, 20]); front(E1, SE, 17, [16]); front(SW, W1, 11, [0]);
  // Court side and the ends of the two old wings.
  const plain = (a, c, y0, y1, rowsOf, p) => { const n = rowsOf, L = Math.hypot(c[0] - a[0], c[1] - a[1]), m = Math.max(1, Math.round(L / (near ? p : p * 1.5))), w = near ? 1.3 : 1.9; k.wall('stone', a, c, y0, y1, Array.from({ length: n }, (_, j) => bays(m, .6, L - .6, { w, y0: y0 + 1.1 + j * (y1 - y0) / n, y1: y0 + 1.1 + j * (y1 - y0) / n + 1.8, depth: .2 })).flat()); };
  plain(W1i, SWi, 0, 31, 9, 4.4); plain(SWi, SEi, 0, 31, 9, 4.4); plain(SEi, E1i, 0, 31, 9, 4.4); k.wall('stone', W1, W1i, 0, T); k.wall('stone', E1i, E1, 0, T);
  // Terrace, set-back top storey with white dormers, and the tiled roof.
  const O = [E1, SE, SW, W1], n = (a, c) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [(c[1] - a[1]) / l, -(c[0] - a[0]) / l]; };
  const inset = (d) => { const N = [n(E1, SE), n(SE, SW), n(SW, W1)], at = (p, u, v) => { const s = 1 + u[0] * v[0] + u[1] * v[1]; return [p[0] - (u[0] + v[0]) * d / s, p[1] - (u[1] + v[1]) * d / s]; }; const end = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * d / l, p[1] + (q[1] - p[1]) * d / l]; }; return [end(E1, E1i), at(SE, N[0], N[1]), at(SW, N[1], N[2]), end(W1, W1i)]; };
  const S = inset(3), M = inset(11), I = [E1i, SEi, SWi, W1i];
  for (let i = 0; i < 3; i++) { const h = [0, 1, 0]; const at = (r, j, y) => [r[j][0], y, r[j][1]]; k.quad('deck', at(O, i, T), at(O, i + 1, T), at(S, i + 1, T), at(S, i, T), h); k.quad('tile', at(S, i, A), at(S, i + 1, A), at(M, i + 1, R), at(M, i, R), h); k.quad('tile', at(M, i, R), at(M, i + 1, R), at(I, i + 1, 31), at(I, i, 31), h);
    k.wall('tile', S[i], S[i + 1], T, A); k.face(S[i], S[i + 1], (L) => { const m = Math.round(L / 3.7); for (let j = 0; j < m; j++) { const u = (j + .5) * L / m; k.slab('white', u - .95, u + .95, T, A + .25, .5); if (near) k.slab('glass', u - .6, u + .6, T + .5, A - .5, .12, 's', .5); } k.slab('white', 0, L, A - .05, A + .15, .25); }); }
  for (const [j, d] of [[0, 1], [3, -1]]) { const q = I[j], dir = d > 0 ? n(I[0], E1) : n(W1, W1i); k.poly('stone', [[S[j][0], T, S[j][1]], [q[0], T, q[1]], [q[0], 31, q[1]], [M[j][0], R, M[j][1]], [S[j][0], A, S[j][1]]], [dir[0], 0, dir[1]]); }
  // Lift head on the court side.
  k.within({ x: -7, z: 26.5, r: .466 }, () => k.block('stone', [0, 17.5, 0], [6, 35, 6.5], { cap: 'deck' }));
  // Later wings behind, five storeys lower down to the garden side.
  const X = (w, y, top = 'deck') => { const r = outward(w), q = offset(r, -.35); r.forEach((p, i) => { const c = r[(i + 1) % r.length], L = Math.hypot(c[0] - p[0], c[1] - p[1]); if (L > 25) plain(p, c, 0, y, 7, 5); else k.wall('stone', p, c, 0, y); if (near) k.wall('white', q[(i + 1) % q.length], q[i], y - .6, y); }); const low = near || top === 'tile'; k.flat('white', r, y, true, low ? [[...q].reverse()] : []); if (low) k.flat(top, q, y - (near ? .6 : .05)); };
  X([[-32.2, -14.9], [-8.3, -66.3], [7.2, -58.2], [-16.4, -7.4]], 27.2, 'tile'); X([[24.8, -6.8], [33.2, -51.9], [51.1, -49.2], [42.4, -3.4]], 24.2);
  // Round corner towers with their slate domes.
  const inside = ([x, z]) => { let c = false; old.forEach(([ax, az], i) => { const [bx, bz] = old[(i + 1) % old.length]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; }); return c; };
  for (const [cx, cz] of [[28.2, 62.4], [-47.9, 26]]) {
    const ring = outward(circle(4, 12, cx, cz, Math.PI / 12)), seg = near ? 20 : 10; ring.forEach((p, i) => { const q = ring[(i + 1) % 12], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (inside(m)) return; const u = Math.hypot(q[0] - p[0], q[1] - p[1]) / 2; k.wall('stone', p, q, 0, T, i % 2 ? [] : [{ u, w: 1.2, y0: .8, y1: 4, arch: true, depth: .3 }, ...rows.map((r) => ({ ...r, u, w: 1.05, depth: .3 })), { u, w: .9, y0: 25.6, y1: 27.2, depth: .25 }]); if (i % 2) k.face(p, q, (L) => { k.slab('rose', L / 2 - .4, L / 2 + .4, 5.6, 11.6, .1); k.slab('rose', L / 2 - .4, L / 2 + .4, 13.8, 23.4, .1); }); else if (near) k.face(p, q, () => { for (const r of rows) if (r.arch || r.y0 > 16) k.slab('iron', u - .7, u + .7, r.y0 - .1, r.y0 + .8, .25); }); });
    for (const [y, r, h] of [[G - .3, 4.7, .5], [12.3, 5.1, 1.3], [C - .1, 5.2, 1.3], [T - .4, 4.6, .5]]) k.lathe('white', cx, cz, [[4, y - .5], [r, y], [r, y + h], [4, y + h + .02]], seg, { crisp: true });
    k.lathe('stone', cx, cz, [[3.95, T], [3.95, 32.2], [4.5, 32.6], [4.5, 32.9], [3.9, 33], [3.9, 33.9], [2.95, 34]], seg, { crisp: true }); if (near) for (let i = 0; i < 12; i++) { const t = i / 12 * 2 * Math.PI; k.lathe('white', cx + 3.75 * Math.cos(t), cz + 3.75 * Math.sin(t), [[.5, 33.6], [.55, 34.2], [0, 34.7]], 6); }
    k.lathe('slate', cx, cz, [[2.95, 34], [2.88, 35.2], [2.7, 36.5], [2.4, 37.8], [1.95, 39]], seg); k.lathe('lead', cx, cz, [[1.95, 38.95], [2, 39.3], [1.65, 39.4], [1.6, 40], [1.4, 40.6], [.75, 40.7], [.65, 41.2], [.3, 41.5], [.24, 42.6], [0, 44]], near ? 10 : 6, { crisp: true });
  }
  // Entrance porch, veranda and the low pavilion on the west corner.
  k.within({ x: -15, z: 46, r: .466 }, () => { for (const s of [-1, 1]) { k.block('white', [s * 2.65, 2.4, 1.55], [.9, 4.4, 9.7], { skip: 'bt' }); k.column('rose', s * 1.75, 6, .34, .3, 4.5); } k.block('white', [0, 5.1, 1.85], [6.5, 1.3, 10.3], { skip: 'n' }); k.block('white', [0, .15, 2.4], [7.4, .3, 11.4]); k.block('white', [0, 6.5, 6.55], [2.3, 1.5, .5], { skip: 'b' }); k.face([3, 6.8], [-3, 6.8], () => { k.disc('white', 3, 7, -.12, .85, near ? 14 : 8); k.disc('slate', 3, 7, -.2, .5, near ? 12 : 8); }); for (const [a, c] of [[[3.1, -2.9], [3.1, 6.9]], [[3.1, 6.9], [-3.1, 6.9]], [[-3.1, 6.9], [-3.1, -2.9]]]) k.face(a, c, (L) => k.balustrade('white', 0, L, 5.75, .8, { z: .3, pitch: .45, posts: 2 })); });
  k.within({ x: 14.8, z: 60.6, r: .466 }, () => { const q = [[-9, -4.3], [9, -4.3], [9, 5.4], [-9, 5.4]]; k.walls('white', q, 0, 4.4, (i, L) => (i ? bays(Math.round(L / 2.6), .2, L - .2, { w: 2.2, y0: .7, y1: 3.8, depth: .15, mull: 1, bar: .05 }) : [])); k.flat('white', q, 4.4); });
  { const q = outward([[-49.3, 28.6], [-37.3, 34.6], [-39.2, 38.6], [-44.3, 42.4], [-57.5, 36], [-52.2, 25]]); k.walls('stone', q, 0, 5.2, (i, L) => (L > 5 ? bays(Math.round(L / 4.4), .3, L - .3, { w: 2.4, y0: .8, y1: 3.9, arch: true, depth: .35 }) : []), { keep: true }); k.band('white', q, 4.7, 5.2, .3, { under: true }); k.flat('deck', q, 5.2); if (near) k.sides(q, (L) => k.balustrade('white', 0, L, 5.2, .9, { z: .25, pitch: .5, posts: 2 })); }
  return k.finish();
}
