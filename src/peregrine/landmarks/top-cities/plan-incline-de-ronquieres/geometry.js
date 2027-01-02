// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays } from './plan-incline-de-ronquieres-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'roof', bed: 'wall' } }), { near } = k, DECK = SPEC.deck;
  // X runs across the canal to the east, +Z up the canal to the south.
  k.within({ r: SPEC.turn * Math.PI / 180 }, () => {
    // ---- Tower: a tapering concrete slab with two rows of small lights under the top.
    const TOP = SPEC.tower, base = rect(10.9, 20.4, 0, .6), head = rect(9.6, 11.4, 0, -1), at = (y) => { const t = (y - 20) / (TOP - 20); return base.map((p, i) => [p[0] + (head[i][0] - p[0]) * t, p[1] + (head[i][1] - p[1]) * t]); };
    const face = (y0, y1) => { const a = at(y0), c = at(y1); a.forEach((p, i) => { const j = (i + 1) % 4, q = a[j], m = [q[1] - p[1], p[0] - q[0]]; k.quad('concrete', [p[0], y0, p[1]], [q[0], y0, q[1]], [c[j][0], y1, c[j][1]], [c[i][0], y1, c[i][1]], [m[0], .01, m[1]]); }); };
    let y = 0; for (const [w0, w1] of [[133.9, 136], [141.3, 143.4]]) { face(y, w0); y = w1; const a = at(w0), n = near ? 5 : 1; // recessed band of lights, its piers flush with the shaft
      a.forEach((p, i) => { const q = a[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('concrete', p, q, w0, w1, bays(n, .8, L - .8, { w: near ? (L - 1.6) / 5 - .5 : L - 2.4, y0: w0 + .35, y1: w1 - .35, depth: .4 })); }); }
    face(y, TOP); k.flat('roof', at(TOP), TOP);
    // roof railing, dishes and the lattice mast
    const mast = (x, z, w, y0, y1) => { if (!near) { k.block('steel', [x, (y0 + y1) / 2, z], [w, y1 - y0, w]); return; } for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.block('steel', [x + a * w / 2, (y0 + y1) / 2, z + c * w / 2], [.16, y1 - y0, .16], { skip: 'b' }); for (let h = y0 + .8; h < y1; h += 1.5) k.block('steel', [x, h, z], [w + .16, .1, w + .16], { skip: '' }); };
    mast(0, -1, 1.3, TOP, TOP + 5.6); mast(0, -1, .7, TOP + 5.6, SPEC.height); k.block('steel', [-3.3, TOP + 1, 3], [.3, 2, .3]); k.block('steel', [3.4, TOP + 1.1, -5], [1.1, 2.2, .5]);
    if (near) { const r = at(TOP); r.forEach((p, i) => { const q = r[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { k.block('steel', [L / 2, TOP + 1.05, .3], [L - .6, .09, .09], { skip: '' }); for (let j = 0; j <= 5; j++) k.block('steel', [.3 + j * (L - .6) / 5, TOP + .5, .3], [.09, 1.02, .09], { skip: 'b' }); }); }); }
    // Glazed landing at the water's edge, at the tower's foot.
    k.walls('wall', rect(12.6, 8, 0, 13.6), DECK, DECK + 5.2, (i, L) => bays(near ? 4 : 2, .5, L - .5, { w: near ? L / 4 - .7 : L / 2 - 1.2, y0: DECK + .6, y1: DECK + 4.4, depth: .2, mull: 1 })); k.prism('roof', rect(13.6, 9, 0, 13.6), DECK + 5.2, DECK + 5.7, { bottom: true });

    // ---- The two gate gantries, cantilevered control galleries on raking legs.
    for (const s of [-1, 1]) k.within({ r: s > 0 ? 0 : Math.PI }, () => {
      const X0 = 4.9, X1 = 31.4, Z = 5.4, B = 39.4, M = 42.3, R = 44.9;
      const lo = [[X0, -Z + .9], [X1 - 1.6, -Z + .9], [X1 - 1.6, Z - .9], [X0, Z - .9]], hi = [[X0, -Z], [X1, -Z], [X1, Z], [X0, Z]];
      for (const i of [0, 1, 2]) { const j = i + 1, m = [[0, -1], [1, 0], [0, 1]][i]; k.quad('teal', [lo[i][0], B, lo[i][1]], [lo[j][0], B, lo[j][1]], [hi[j][0], M, hi[j][1]], [hi[i][0], M, hi[i][1]], [m[0], -.2, m[1]]); }
      k.flat('teal', lo, B, false);
      const w = (n) => bays(near ? n : Math.ceil(n / 4), .4, 1e9, {}); const list = (L, n) => { const m = near ? n : Math.ceil(n / 4); return bays(m, .4, L - .4, { w: L / m - (near ? .55 : 1), y0: M + .25, y1: R - .35, depth: .3 }); };
      k.wall('teal', hi[0], hi[1], M, R, list(X1 - X0, 14)); k.wall('teal', hi[1], hi[2], M, R, list(2 * Z, 6)); k.wall('teal', hi[2], hi[3], M, R, list(X1 - X0, 14));
      k.prism('roof', [[X0, -Z - .8], [X1 + 1, -Z - .8], [X1 + 1, Z + .8], [X0, Z + .8]], R, R + .6, { bottom: true });
      for (const z of [-3, 3]) { const leg = (x, w2, d) => [[x - w2, z - d], [x + w2, z - d], [x + w2, z + d], [x - w2, z + d]]; k.loft('teal', leg(25.6, .8, .7), DECK, leg(23.2, 1.5, 1), B); if (near) { k.block('teal', [26, 31, z], [.5, .5, 3], { skip: '' }); } }
      k.block('teal', [25, 33.4, 0], [.9, .9, 5], { skip: '' });
      // lifting gate hung under the gallery
      k.block('rail', [15, 30.4, -1.6], [13.4, 5.6, 1], { skip: '' }); for (const x of [8.2, 21.8]) { k.block('steel', [x, 32.6, -1.6], [.8, 13.6, 1.4], { skip: 'bt' }); }
    });

    // ---- Canal bridge: a 330 m concrete trough on rows of round columns, open underneath.
    const Z0 = -14, Z1 = 333, wx = (z) => -36 + 7 * (z + 14) / 347, ex = () => 36.1, SOF = 19.6, W = 5.2;
    k.quad('wall', [wx(Z0), SOF, Z0], [wx(Z1), SOF, Z1], [wx(Z1), DECK, Z1], [wx(Z0), DECK, Z0], [-1, 0, 0]); k.quad('wall', [ex(), SOF, Z0], [ex(), SOF, Z1], [ex(), DECK, Z1], [ex(), DECK, Z0], [1, 0, 0]);
    k.quad('bed', [wx(Z0), SOF, Z0], [ex(), SOF, Z0], [ex(), SOF, Z1], [wx(Z1), SOF, Z1], [0, -1, 0]);
    k.quad('wall', [wx(Z1), 0, Z1], [ex(), 0, Z1], [ex(), DECK, Z1], [wx(Z1), DECK, Z1], [0, 0, 1]); k.quad('wall', [wx(Z1), 0, Z1 - 6], [ex(), 0, Z1 - 6], [ex(), SOF, Z1 - 6], [wx(Z1), SOF, Z1 - 6], [0, 0, -1]); for (const [x, s] of [[wx(Z1), -1], [ex(), 1]]) k.quad('wall', [x, 0, Z1 - 6], [x, 0, Z1], [x, SOF, Z1], [x, SOF, Z1 - 6], [s, 0, 0]);
    // towpaths and water
    k.quad('bed', [wx(Z0), DECK, Z0], [wx(Z0) + W, DECK, Z0], [wx(Z1) + W, DECK, Z1], [wx(Z1), DECK, Z1], [0, 1, 0]); k.quad('bed', [ex() - W, DECK, Z0], [ex(), DECK, Z0], [ex(), DECK, Z1], [ex() - W, DECK, Z1], [0, 1, 0]);
    k.quad('wall', [wx(Z0) + W, SPEC.water, 8], [wx(Z1) + W, SPEC.water, Z1], [wx(Z1) + W, DECK, Z1], [wx(Z0) + W, DECK, 8], [1, 0, 0]); k.quad('wall', [ex() - W, SPEC.water, 8], [ex() - W, SPEC.water, Z1], [ex() - W, DECK, Z1], [ex() - W, DECK, 8], [-1, 0, 0]);
    const pier = [[-6.2, 8], [-4.4, 30], [-2, 40], [2, 40], [4.4, 30], [6.2, 8]], wl = wx(Z0) + W, wr = ex() - W;
    k.flat('water', [[wl, 8], [-6.2, 8], [-4.4, 30], [-2, 40], [2, 40], [4.4, 30], [6.2, 8], [wr, 8], [wr, Z1], [wx(Z1) + W, Z1]], SPEC.water); k.quad('wall', [wx(Z1) + W, SPEC.water, Z1], [wr, SPEC.water, Z1], [wr, DECK, Z1], [wx(Z1) + W, DECK, Z1], [0, 0, 1]);
    pier.forEach((p, i) => { const q = pier[i + 1]; if (q) k.quad('wall', [p[0], SPEC.water, p[1]], [q[0], SPEC.water, q[1]], [q[0], DECK, q[1]], [p[0], DECK, p[1]], [(p[0] + q[0]) / 2, 0, i === 2 ? 1 : .1]); }); k.flat('bed', pier, DECK);
    // gate platform between the towpaths, north of the water
    k.flat('bed', [[wl, Z0], [wr, Z0], [wr, 8], [wl, 8]], DECK); for (const [a, c] of [[wl, -6.2], [6.2, wr]]) k.quad('wall', [a, SPEC.water, 8], [c, SPEC.water, 8], [c, DECK, 8], [a, DECK, 8], [0, 0, 1]);
    k.quad('wall', [wx(Z0), 0, Z0], [ex(), 0, Z0], [ex(), DECK, Z0], [wx(Z0), DECK, Z0], [0, 0, -1]); k.quad('wall', [wx(8), 0, 8], [ex(), 0, 8], [ex(), SOF, 8], [wx(8), SOF, 8], [0, 0, 1]); for (const [x, s] of [[wx(Z0), -1], [ex(), 1]]) k.quad('wall', [x, 0, Z0], [x, 0, 8], [x, SOF, 8], [x, SOF, Z0], [s, 0, 0]);
    for (let r = 0; r < 14; r++) { const z = 30 + r * 21.4, a = wx(z) + 3, c = ex() - 3; for (let i = 0; i < 5; i++) k.lathe('wall', a + (c - a) * i / 4, z, [[1.1, 0], [1, SOF - .7]], near ? 12 : 6); k.block('wall', [(a + c) / 2, SOF - .4, z], [c - a + 3, .8, 2.6], { skip: 't' }); }
    // concrete parapets with their long slots, and the lamp standards
    for (const s of [-1, 1]) { const a = [s < 0 ? wx(Z0) : ex(), Z0], c = [s < 0 ? wx(Z1) : ex(), Z1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { const t = s * .2; // X along the bridge, +Z to the west
      k.block('wall', [L / 2, DECK + 1.15, t], [L, .3, .4], { skip: '' }); k.block('wall', [L / 2, DECK + .15, t], [L, .3, .4]); const n = near ? 86 : 0; for (let i = 0; i <= n && n; i++) k.block('wall', [.3 + i * (L - .6) / n, DECK + .65, t], [.6, .72, .4], { skip: 'bt' }); if (!near) k.quad('wall', [0, DECK + .3, t], [L, DECK + .3, t], [L, DECK + 1, t], [0, DECK + 1, t], [0, 0, -s]);
      if (near) for (let i = 0; i < 12; i++) { const x = 24 + i * 27, i2 = s * 1; k.lathe('steel', x, i2, [[.16, DECK], [.09, DECK + 10]], 6); k.block('steel', [x, DECK + 10, i2 + s * 1.2], [.14, .14, 2.6], { skip: '' }); k.block('steel', [x, DECK + 9.95, i2 + s * 2.6], [.34, .2, .9], { skip: '' }); } }); }

    // ---- Head of the incline: two railed concrete beds running down 5 % until they reach the valley floor.
    const { top, slope, from, to } = SPEC.incline, h = (z) => Math.max(.1, top + slope * (z - from));
    for (const s of [-1, 1]) { const a = 6.5, c = 34, x0 = Math.min(s * a, s * c), x1 = Math.max(s * a, s * c), ya = h(from), yb = h(to);
      k.quad('bed', [x0, ya, from + 2], [x1, ya, from + 2], [x1, yb, to], [x0, yb, to], [0, 1, 0]); for (const [x, m] of [[x0, -1], [x1, 1]]) { k.quad('wall', [x, 0, from + 2], [x, 0, to], [x, yb, to], [x, ya, from + 2], [m, 0, 0]);
        // kerb wall and handrail on each edge
        const n = near ? 16 : 1, w = -m * .35; for (let i = 0; i < n; i++) { const z0 = from + 2 + (to - from - 2) * i / n, z1 = from + 2 + (to - from - 2) * (i + 1) / n, l0 = h(z0), l1 = h(z1); k.quad('wall', [x, l0 + 1.2, z0], [x + w, l0 + 1.2, z0], [x + w, l1 + 1.2, z1], [x, l1 + 1.2, z1], [0, 1, 0]); for (const [q, f] of [[x, m], [x + w, -m]]) k.quad('wall', [q, l0 - .1, z0], [q, l1 - .1, z1], [q, l1 + 1.2, z1], [q, l0 + 1.2, z0], [f, 0, 0]); } k.quad('wall', [x, 0, to], [x + w, 0, to], [x + w, yb + 1.2, to], [x, yb + 1.2, to], [0, 0, -1]); }
      const rails = near ? [-9.6, -6.4, -1.6, 1.6, 6.4, 9.6] : [-8, 0, 8], rw = near ? .3 : 1.3, up = near ? .3 : .62; for (const r of rails) { const x = s * 20.2 + r; k.quad('rail', [x - rw, ya + up, from + 2], [x + rw, ya + up, from + 2], [x + rw, yb + up, to], [x - rw, yb + up, to], [0, 1, 0]); if (near) for (const e of [-1, 1]) k.quad('rail', [x + e * rw, ya, from + 2], [x + e * rw, yb, to], [x + e * rw, yb + up, to], [x + e * rw, ya + up, from + 2], [e, 0, 0]); }
      if (near) for (let z = from - 8; z > to; z -= 24) k.block('wall', [s * 34.2, h(z) / 2 + .2, z], [.5, h(z) + .4, 1.1], { skip: 'bt' });
    }
    // The east tank, waiting at the top gate: a 91 m water box on its wedge-shaped carriage.
    const tx = 20.2, t0 = from - 1.5, t1 = t0 - 91, tw = 7.2, floor = 20.6, rim = DECK + .2;
    for (const e of [-1, 1]) { k.quad('tank', [tx + e * tw, floor, t0], [tx + e * tw, floor, t1], [tx + e * tw, rim, t1], [tx + e * tw, rim, t0], [e, 0, 0]); k.quad('tank', [tx + e * (tw - .6), SPEC.water - .2, t0 - .6], [tx + e * (tw - .6), SPEC.water - .2, t1 + .6], [tx + e * (tw - .6), rim, t1 + .6], [tx + e * (tw - .6), rim, t0 - .6], [-e, 0, 0]); k.quad('tank', [tx + e * tw, rim, t0], [tx + e * (tw - .6), rim, t0 - .6], [tx + e * (tw - .6), rim, t1 + .6], [tx + e * tw, rim, t1], [0, 1, 0]); }
    for (const [z, m] of [[t0, 1], [t1, -1]]) { k.quad('tank', [tx - tw, floor, z], [tx + tw, floor, z], [tx + tw, rim, z], [tx - tw, rim, z], [0, 0, m]); k.quad('tank', [tx - tw, rim, z], [tx + tw, rim, z], [tx + tw - .6, rim, z - m * .6], [tx - tw + .6, rim, z - m * .6], [0, 1, 0]); k.quad('tank', [tx - tw + .6, SPEC.water - .2, z - m * .6], [tx + tw - .6, SPEC.water - .2, z - m * .6], [tx + tw - .6, rim, z - m * .6], [tx - tw + .6, rim, z - m * .6], [0, 0, -m]); }
    k.flat('water', rect(2 * tw - 1.2, 89.8, tx, (t0 + t1) / 2), SPEC.water - .2); k.flat('tank', rect(2 * tw, 91, tx, (t0 + t1) / 2), floor, false);
    if (near) for (const e of [-1, 1]) for (let i = 0; i <= 22; i++) k.block('tank', [tx + e * (tw + .14), (floor + rim) / 2, t0 - .4 - i * 90.2 / 22], [.28, rim - floor, .3], { skip: 'bt' });
    const n = near ? 14 : 5; for (let i = 0; i < n; i++) { const z = t0 - 3 - i * 85 / (n - 1), y0 = h(z) + .3; for (const e of [-1, 1]) k.block('rail', [tx + e * 5, (y0 + floor) / 2, z], [1.2, floor - y0, near ? 2.2 : 4], { skip: 'bt' }); } for (const e of [-1, 1]) k.quad('rail', [tx + e * 5.7, h(t0 - 2) + .6, t0 - 2], [tx + e * 5.7, h(t1 + 2) + .6, t1 + 2], [tx + e * 5.7, h(t1 + 2) + 1.7, t1 + 2], [tx + e * 5.7, h(t0 - 2) + 1.7, t0 - 2], [e, 0, 0]);
  });
  return k.finish();
}
