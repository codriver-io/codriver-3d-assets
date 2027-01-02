// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, outward, offset, circle } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the long axis of the mosque is Z; the prayer hall and the baths lie to +Z, the garden court to -Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { paving: 'terrace', awning: 'dome', leaf: 'garden' }, far: { trim: 'wall', shade: 'glass', paving: 'terrace', dome: 'wall', awning: 'wall', gold: 'stone', zellige: 'stone', frieze: 'tile', water: 'garden', leaf: 'garden' } }), { near } = k;
  /** Stepped Moorish merlons along the edges of a ring. */
  const merlons = (ring, y, skip = []) => { if (!near) return; const r = outward(ring); r.forEach((p, i) => { if (skip.includes(i)) return; const q = r[(i + 1) % r.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.floor(L / 1.7); if (n < 2) return; k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (let j = 0; j < n; j++) { const x = (j + .5) * L / n; k.poly('trim', [[x - .5, y, .02], [x + .5, y, .02], [x + .5, y + .4, .02], [x + .22, y + .4, .02], [x + .22, y + .85, .02], [x - .22, y + .85, .02], [x - .22, y + .4, .02], [x - .5, y + .4, .02]], [0, 0, -1], [[0, 1, 2], [0, 2, 7], [3, 4, 5], [3, 5, 6]]); k.poly('trim', [[x - .5, y, .32], [x + .5, y, .32], [x + .5, y + .4, .32], [x + .22, y + .4, .32], [x + .22, y + .85, .32], [x - .22, y + .85, .32], [x - .22, y + .4, .32], [x - .5, y + .4, .32]], [0, 0, 1], [[0, 1, 2], [0, 2, 7], [3, 4, 5], [3, 5, 6]]); } }); }); };
  /** Flat-roofed white block with a parapet, a tile band and merlons. */
  const house = (ring, H, openings, opt = {}) => { const r = outward(ring); k.walls('wall', r, opt.y0 || 0, H, openings); if (opt.tile) k.band('tile', r, H - 1.25, H - .85, .22, { under: true }); if (opt.y0 === undefined || opt.lid) k.flat('terrace', r, H - (near ? .5 : 0)); if (near) { const inn = offset(r, -.35); k.walls('wall', [...inn].reverse(), H - .5, H, null, { keep: true }); k.flat('trim', r, H, true, [[...inn].reverse()]); } if (opt.merlons) merlons(r, H, opt.skip); if (opt.coping) k.band('tile', r, H - .35, H + .05, .35, { under: true }); if (opt.skirt) k.band('stone', r, 0, 1.5, .22, {}); };
  /** Green-tiled pent roof on a -Z face. */
  const eave = (x, L, y, by = 1) => { k.quad('tile', [x - L / 2, y, -by], [x + L / 2, y, -by], [x + L / 2, y + by * .7, 0], [x - L / 2, y + by * .7, 0], [0, 1, -1]); k.quad('trim', [x - L / 2, y, -by], [x + L / 2, y, -by], [x + L / 2, y, 0], [x - L / 2, y, 0], [0, -1, 0]); for (const s of [-1, 1]) k.poly('trim', [[x + s * L / 2, y, -by], [x + s * L / 2, y + by * .7, 0], [x + s * L / 2, y, 0]], [s, 0, 0]); };
  const arched = (every, w, y0, y1, o = {}) => (i, L) => { const n = Math.floor((L - 1) / every); return n < 1 ? [] : Array.from({ length: n }, (_, j) => ({ u: L / 2 + (j - (n - 1) / 2) * every, w, y0, y1, arch: true, depth: .4, glass: (i + j) % 3 ? 'glass' : 'lit', ...o })); };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Prayer hall: a square turned on its corner, its octagonal green roof on a drum.
    const HALL = [[-4.9, 7], [7.9, 7], [7.9, 13.1], [16.7, 22.7], [.9, 38.4], [-14.6, 21.8], [-4.8, 12.3]];
    house(HALL, 12.6, (i, L) => (L > 12 ? arched(4.1, 1.5, 7.2, 10.4)(i, L) : []), { coping: true });
    k.within({ x: .8, z: 38.6, r: Math.PI }, () => { k.block('wall', [0, 6.7, 0], [2.8, 13.4, 2.4], { skip: 'b' }); if (near) k.block('trim', [0, 13.6, 0], [3.2, .4, 2.8], { skip: '' }); });
    const oct = (r) => circle(r, 8, 1.8, 22.2, Math.PI / 8 + .02);
    k.walls('wall', oct(5.3), near ? 12.1 : 12.6, 16.2, near ? (i, L) => [-1, 0, 1].map((s) => ({ u: L / 2 + s * 1.1, w: .7, y0: 13.4, y1: 15.2, arch: true, depth: .25, glass: s ? 'glass' : 'lit' })) : (i, L) => [{ u: L / 2, w: 2.6, y0: 13.4, y1: 15.2, glass: 'glass' }]);
    k.band('trim', oct(5.3), 15.8, 16.2, .35, { under: true }); k.spire('tile', oct(6), 16.2, 21.2); k.lathe('gold', 1.8, 22.2, [[.32, 21], [.4, 21.4], [.12, 21.8], [.24, 22.1], [0, 22.5]], near ? 8 : 4);
    // Grand patio: arcaded galleries round a paved court, green tile eaves within, awnings over the ends.
    const PO = rect(20.6, 29, 1.6, -7.5), PI2 = rect(14.4, 22.4, 1.6, -8);
    k.walls('wall', PO, 0, 10.6, (i, L) => arched(4.7, 1.3, 5.6, 8.2)(i, L), { skip: [2] }); k.wall('wall', [11.9, 7], [7.9, 7], 0, 10.6); k.wall('wall', [-4.9, 7], [-8.7, 7], 0, 10.6); k.quad('wall', [-4.9, 0, 7], [7.9, 0, 7], [7.9, 10.6, 7], [-4.9, 10.6, 7], [0, 0, 1]);
    if (near) k.band('tile', PO, 9.5, 9.9, .22, { under: true }); 
    k.flat('terrace', PO, 10.6, true, [[...outward(PI2)].reverse()]); k.flat('paving', PI2, .12);
    k.within({ x: 1.6, z: -8 }, () => k.sides(14.4, 22.4, (s, L) => k.within({ r: Math.PI }, () => { const n = L > 20 ? 7 : 5; k.wall('wall', [-L / 2, 0], [L / 2, 0], .12, 10.6, Array.from({ length: n }, (_, j) => ({ u: (j + .5) * L / n, w: 1.95, y0: .12, y1: 5.2, arch: true, depth: near ? .9 : .3, glass: 'shade', keepDepth: true }))); if (near) eave(0, L - 1.6, 6.6, .8); })));
    // Folded awnings are drawn as the two covered ends seen on the orthophoto.
    const awning = (z0, z1) => { const n = near ? 5 : 2, x0 = -6.9, x1 = 10.1; for (let i = 0; i < n; i++) { const p = z0 + (z1 - z0) * i / n, q = z0 + (z1 - z0) * (i + 1) / n, m = (p + q) / 2; for (const [u, v, h, g] of [[p, m, 13.2, 12.7], [m, q, 12.7, 13.2]]) { k.quad('awning', [x0, h, u], [x1, h, u], [x1, g, v], [x0, g, v], [0, 1, 0]); k.quad('awning', [x0, h, u], [x1, h, u], [x1, g, v], [x0, g, v], [0, -1, 0]); } } for (const x of [x0 + .2, x1 - .2]) for (const z of [z0 + .3, z1 - .3]) k.block('trim', [x, 11.7, z], [.3, 2.3, .3], { skip: 'bt' }); };
    awning(-20.6, -11.6); awning(-3.4, 5.6);
    // Entrance range between the patio and the garden court.
    house(rect(26, 9.4, 1, -26.7), 8.6, arched(3.4, 1.5, 1, 4.6), {}); house(rect(8, 6.4, 2.4, -26.4), 11.4, (i) => (i === 0 ? [{ u: 4, w: 2.2, y0: 9, y1: 10.6, arch: true, depth: .3 }] : []), { y0: near ? 8.1 : 8.6, lid: true, coping: true });
    house([[-26, -29.6], [-12, -29.6], [-12, -21], [-26, -21]], 8.4, arched(3.6, 1.4, 1.6, 4.8), {}); house([[14, -29.6], [32, -29.6], [32, -21.6], [14, -21.6]], 8.2, arched(3.6, 1.4, 1.6, 4.8), {});
    // Garden court: low arcaded galleries on three sides, watercourses crossing between beds.
    const GO = [[-21.8, -55.2], [26, -55.2], [26, -31.4], [-21.8, -31.4]], GI = outward([[-15.2, -52.4], [21.4, -52.4], [21.4, -39.4], [-15.2, -39.4]]);
    k.walls('wall', GO, 0, 7.9, arched(4, 1.4, 1.4, 4.6)); k.flat('terrace', outward(GO), 7.9, true, [[...GI].reverse()]);
    k.walls('wall', [...GI].reverse(), 0, 7.9, (i, L) => { const n = Math.round(L / 3); return Array.from({ length: n }, (_, j) => ({ u: (j + .5) * L / n, w: 2.1, y0: 0, y1: 4.7, arch: true, depth: near ? 1 : .3, glass: 'shade', keepDepth: true })); }, { keep: true });
    k.within({ x: 3.1, z: -45.9 }, () => { k.flat('garden', rect(36.6, 13), .1); for (const [w, d, x, z] of [[36.6, 1.5, 0, 0], [1.5, 5.75, 0, -3.62], [1.5, 5.75, 0, 3.62], [1.5, 5.75, -9.5, -3.62], [1.5, 5.75, -9.5, 3.62], [1.5, 5.75, 9.5, -3.62], [1.5, 5.75, 9.5, 3.62]]) k.block('water', [x, .22, z], [w, .3, d], { skip: 'b' }); if (near) for (const x of [-14, -5, 5, 14]) for (const z of [-3.8, 3.8]) { k.lathe('leaf', x, z, [[1.1, .1], [1.45, 1.2], [1, 2.6], [0, 3.6]], 6, { facet: true }); } });
    // Library and offices on the north side, a green hipped roof over the conference hall.
    house([[-24.9, -66.6], [4.6, -66.2], [33.8, -65.4], [33.1, -55.2], [-24.9, -55.2]], 10.6, arched(3.8, 1.5, 5.6, 8.6), { coping: true });
    k.walls('wall', rect(21, 6.8, 3.2, -60.8), near ? 10.1 : 10.6, 13.6, near ? (i, L) => arched(3, 1.1, 11, 12.8)(i, L) : null); k.within({ x: 3.2, z: -60.8 }, () => k.roof('tile', 22.6, 8.4, 13.6, 3.6, { hip: 4.2, eave: true }));
    // Street entrance beside the minaret, then the minaret itself.
    k.walls('stone', [[-26.6, -55.2], [-21.8, -55.2], [-21.8, -38.3], [-26.6, -38.3]], 0, 10, null, { skip: [3] }); k.flat('terrace', [[-26.6, -55.2], [-21.8, -55.2], [-21.8, -38.3], [-26.6, -38.3]], 10); merlons([[-26.6, -55.2], [-21.8, -55.2], [-21.8, -38.3], [-26.6, -38.3]], 10);
    k.within({ x: -26.6, z: -46.75, r: -Math.PI / 2 }, () => {
      const gate = { u: 8.45, w: 2.9, y0: 0, y1: 4.6, arch: true, depth: near ? 1.2 : .3, glass: 'shade', keepDepth: true };
      k.wall('stone', [-8.45, 0], [8.45, 0], 0, 10, [gate, ...[-6.4, -5.2, 5.2, 6.4].map((x) => ({ u: 8.45 + x, w: .7, y0: 3, y1: 4.7, arch: true, depth: .3 }))]);
      if (near) k.archivolt('trim', [-8.45, 0], [8.45, 0], 8.45, 3.15, 1.45, .9, .28, {}); const zt = near ? -.03 : -.62; k.poly('zellige', [[-3.6, .3, zt], [-2.4, .3, zt], [-2.4, 5.8, zt], [2.4, 5.8, zt], [2.4, .3, zt], [3.6, .3, zt], [3.6, 7.4, zt], [-3.6, 7.4, zt]], [0, 0, -1], [[0, 1, 2], [0, 2, 7], [2, 3, 7], [3, 6, 7], [3, 4, 6], [4, 5, 6]]);
      if (near) { const net = (x, y, a, b) => { for (const [p, q] of [[[-a, 0], [0, b]], [[0, b], [a, 0]], [[a, 0], [0, -b]], [[0, -b], [-a, 0]]]) k.limb('trim', [x + p[0], y + p[1], -.1], [x + q[0], y + q[1], -.1], .07, .07, 4); }; for (const s of [-1, 1]) for (let j = 0; j < 7; j++) net(s * 3, .85 + j, .55, .5); for (let j = 0; j < 4; j++) net(-1.65 + j * 1.1, 6.6, .55, .72); }
      for (const s of [-1, 1]) k.block('stone', [s * 5.8, 5.2, -.35], [4.2, 10.4, .7], { skip: 'bs' }); for (const s of [-1, 1]) k.block('tile', [s * 5.8, 9.1, -.6], [4.5, .8, .5], { skip: 's' }); k.course('tile', 0, 7.2, 8.2, 8.8, .3);
      const n = near ? 12 : 7, pt = (R, t, dx) => [dx + R * Math.cos(t), 11.6 + R * Math.sin(t)]; for (const z of [-.12, .12]) for (let i = 0; i < n; i++) { const t0 = .85 + i / n * (Math.PI * 2 - 1.7), t1 = .85 + (i + 1) / n * (Math.PI * 2 - 1.7), q = ([x, y]) => [x, y, z], w = (t) => 1.15 - .34 * Math.sin((t - .85) / (Math.PI * 2 - 1.7) * Math.PI); k.quad('gold', q(pt(1.15, t0, 0)), q(pt(1.15, t1, 0)), q(pt(w(t1), t1, 0)), q(pt(w(t0), t0, 0)), [0, 0, Math.sign(z)]); }
      k.limb('gold', [0, 10, 0], [0, 10.5, 0], .08, .08); for (let i = 0; i < 5; i++) { const t = Math.PI / 2 + i * Math.PI * .4; for (const z of [-1, 1]) k.poly('gold', [[.25 + .5 * Math.cos(t), 11.6 + .5 * Math.sin(t), 0], [.25 + .2 * Math.cos(t + 2.5), 11.6 + .2 * Math.sin(t + 2.5), .05 * z], [.25 + .2 * Math.cos(t - 2.5), 11.6 + .2 * Math.sin(t - 2.5), .05 * z]], [0, 0, z]); }
    });
    k.within({ x: -25, z: -35.4 }, () => {
      const S = 5.7; k.walls('stone', rect(S, S), 0, 27, (i, L) => [{ u: L / 2, w: .5, y0: 6, y1: 8, depth: .25, glass: 'glass' }]);
      k.sides(S, S, () => {
        // Tiled lattice panel between plain pilasters: the pattern is reduced to a lozenge net.
        const [y0, y1] = [8.6, 21.6]; k.quad('zellige', [-1.95, y0, near ? -.02 : -.05], [1.95, y0, near ? -.02 : -.05], [1.95, y1, near ? -.02 : -.05], [-1.95, y1, near ? -.02 : -.05], [0, 0, -1]);
        if (near) { for (const [x, w] of [[-2.1, .3], [2.1, .3]]) k.block('trim', [x, (y0 + y1) / 2, -.16], [w, y1 - y0 + .6, .32], { skip: 's' }); for (const y of [y0 - .15, y1 + .15]) k.block('trim', [0, y, -.17], [4.5, .3, .34], { skip: 's' }); for (let r = 0; r < 7; r++) for (let j = 0; j < 3; j++) { const x = (j - 1) * 1.25, y = y0 + 1.05 + r * 1.82; for (const [p, q] of [[[-.6, 0], [0, .8]], [[0, .8], [.6, 0]], [[.6, 0], [0, -.8]], [[0, -.8], [-.6, 0]]]) k.limb('trim', [x + p[0], y + p[1], -.2], [x + q[0], y + q[1], -.2], .085, .085, 4); } }
        k.quad('frieze', [-2.75, 22.9, -.05], [2.75, 22.9, -.05], [2.75, 25.9, -.05], [-2.75, 25.9, -.05], [0, 0, -1]); if (near) for (const y of [22.75, 26.05]) k.block('tile', [0, y, -.15], [5.9, .28, .3], { skip: 's' });
      });
      k.band('trim', rect(S, S), 26.4, 27, near ? .3 : .6, { lid: true, under: true }); merlons(rect(S + .5, S + .5), 27);
      k.prism('stone', rect(2.7, 2.7), 27, 30.6, { top: false }); k.sides(2.7, 2.7, () => k.quad('shade', [-.55, 27.6, -.05], [.55, 27.6, -.05], [.55, 29.6, -.05], [-.55, 29.6, -.05], [0, 0, -1])); k.band('trim', rect(2.7, 2.7), 30.3, 30.7, near ? .25 : .55, { under: true, lid: true }); merlons(rect(3.1, 3.1), 30.7); k.dome('stone', 0, 0, .95, 30.7, .9, near ? 10 : 6, near ? 3 : 2);
      k.lathe('gold', 0, 0, [[.1, 31.5], [.38, 31.9], [.1, 32.3], [.28, 32.6], [.08, 32.9], [.16, 33.1], [0, 33.3]], near ? 7 : 4);
    });
    // Garden walls along the two side streets.
    for (const [a, c] of [[[-35, 30.5], [-35, -29.6]], [[-35, -29.6], [-27.9, -29.6]], [[31.6, -21.6], [25.6, 27.6]]]) k.edge(a, c, (L) => { k.block('wall', [0, 1.75, .2], [L, 3.5, .4], { skip: 'b' }); if (near) k.block('stone', [0, .5, 0], [L, 1, .6], { skip: 'b' }); });
    // Baths and tea room on the street corner: low white blocks with little domes.
    house([[-24, 38.9], [-3, 38.9], [2.4, 45.5], [2.4, 48.4], [-4.2, 48.4], [-4.2, 50.7], [-24, 50.9]], 3.9, (i, L) => (L > 15 ? [{ u: L / 2, w: 3, y0: 0, y1: 3.1, arch: true, depth: .6, glass: 'shade' }] : []), { coping: true, skirt: true });
    house([[-33.9, 38.9], [-34.5, 47.2], [-31.1, 51], [-24, 50.9], [-24, 30.6], [-33.1, 30.5]], 4, arched(3.6, 1.2, 1.9, 3.2), { coping: true, skirt: true });
    house(rect(16.2, 10.6, 10.6, 45.1), 6.6, arched(3.6, 1.3, 2, 4.4), { coping: true, skirt: true }); house([[18.7, 39.7], [25.4, 39.7], [22.6, 42.4], [22.6, 50.4], [18.7, 50.4]], 3.6, null, { coping: true, skirt: true }); house([[8, 32.4], [22, 27.6], [26.6, 27.6], [24, 38.6], [8, 38.6]], 3.4, null, {});
    const drum = (x, z, r, y, h) => { k.walls('wall', circle(r, 8, x, z, Math.PI / 8), y, y + h); k.dome('dome', x, z, r * 1.02, y + h, r * .72, near ? 12 : 8, near ? 4 : 2); };
    drum(10.6, 44.8, 3, near ? 6.1 : 6.6, 1.8); for (const [x, z] of [[4.6, 41.4], [16.6, 41.4], [4.6, 48.6], [16.6, 48.6]]) drum(x, z, 1.25, near ? 6.1 : 6.6, 1); drum(-9.5, 44.7, 2.3, near ? 3.4 : 3.9, 1);
  });
  return k.finish();
}
