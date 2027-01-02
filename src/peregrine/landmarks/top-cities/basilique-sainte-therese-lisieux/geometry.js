// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle } from './basilique-sainte-therese-lisieux-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out from the centre of the dome: X runs along the nave to the east-north-east, the west front looks towards -X.
export const FRAME = { x: 18.3, z: -.8, r: -14.7 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), TAU = Math.PI * 2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', recess: 'glass', door: 'glass', steps: 'stone' } }), { near } = k;
  const G = -.6, F = 5.7, EAVE = 35.2, SPR = 37.4, RIDGE = 43.2, ZN = -14.5, ZS = 15.6, ZM = .55;
  /** Round window on a -Z face: a dark disc in a pale moulded ring, with a six-pointed star of tracery. */
  const rose = (x, y, r) => {
    const n = near ? 16 : 8, at = (R, i, d) => { const t = i / n * TAU; return [x + R * Math.cos(t), y + R * Math.sin(t), -d]; };
    k.poly('glass', Array.from({ length: n }, (_, i) => at(r, i, .12)), [0, 0, -1]);
    if (!near) return;
    for (let i = 0; i < n; i++) k.quad('trim', at(r, i, .25), at(r, i + 1, .25), at(r + .4, i + 1, .25), at(r + .4, i, .25), [0, 0, -1]);
    for (const o of [0, 1]) for (let i = 0; i < 3; i++) { const a = o * Math.PI / 3 + i * TAU / 3 + Math.PI / 2, c = a + TAU / 3; k.bar('trim', [x + r * Math.cos(a), y + r * Math.sin(a), -.2], [x + r * Math.cos(c), y + r * Math.sin(c), -.2], .18, .1); }
  };
  /** Stone finial, cone and turned shaft standing on the roofs. */
  const pin = (x, z, y0, r, y1, opt = {}) => { const s = near ? opt.seg || 8 : 4, h = y1 - y0; k.lathe('stone', x, z, [[r, y0], [r, y0 + h * .55]], s, { facet: true, crisp: true }); k.lathe('weather', x, z, [[r * 1.25, y0 + h * .55], [r * 1.2, y0 + h * .6], [r * .45, y0 + h * .86], [r * .5, y0 + h * .91], [0, y1]], s, { crisp: true }); };
  /** Open lantern: dark core behind a ring of little columns. */
  const lantern = (x, z, r, y0, y1, n) => { const s = near ? 12 : 8; k.lathe(near ? 'recess' : 'glass', x, z, [[r * .72, y0], [r * .72, y1]], s); if (near) for (let i = 0; i < n; i++) { const t = (i + .5) / n * TAU; k.lathe('stone', x + r * .9 * Math.cos(t), z + r * .9 * Math.sin(t), [[r * .13, y0], [r * .12, y1]], 5); } else for (let i = 0; i < 4; i++) { const t = (i + .5) / 4 * TAU; k.block('stone', [x + r * .74 * Math.cos(t), (y0 + y1) / 2, z + r * .74 * Math.sin(t)], [r * .4, y1 - y0, r * .4], { skip: 'tb' }); } };
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .45, glass: 'glass', ...o });

  k.within(FRAME, () => {
    // ---------- nave, choir and transept walls: pale stone up to one deep cornice ----------
    const long = (s) => { // s = -1 north, 1 south; the frame turns so that the wall faces -Z and X keeps its sign through X()
      const zf = s < 0 ? ZN : ZS; k.within({ z: zf, r: s < 0 ? 0 : Math.PI }, () => {
        const X = (x) => -s * x, seg = (x0, x1, list) => { const a = Math.min(X(x0), X(x1)), L = Math.abs(x1 - x0); k.wall('stone', [a, 0], [a + L, 0], G, EAVE, list.map((o) => ({ ...o, u: X(o.u) - a })).sort((p, q) => p.u - q.u)); };
        const bay = (x) => [lancet(x - 1.25, 1.3, 15.6, 24.6), lancet(x + 1.25, 1.3, 15.6, 24.6), ...(near ? [{ u: x - .9, w: .8, y0: 8.4, y1: 11, arch: true, depth: .4, glass: 'glass' }, { u: x + .9, w: .8, y0: 8.4, y1: 11, arch: true, depth: .4, glass: 'glass' }] : [])];
        const west = [-31.4, -25, -18.6], east = [19.2, 25.4, 31.6];
        seg(-44, -14.5, [...west.flatMap(bay), lancet(-39.4, 1.5, 17.2, 32.6), lancet(-41.6, 1.3, 17.2, 30.4), lancet(-37.2, 1.3, 17.2, 30.4)]);
        seg(14.4, 44.7, [...east.flatMap(bay), lancet(39.6, 1.5, 17.2, 32.6), lancet(37.4, 1.3, 17.2, 30.4), lancet(41.8, 1.3, 17.2, 30.4)]);
        for (const x of [...west, ...east]) rose(X(x), 28.8, 1.85);
        if (near) for (const x of [-34.6, -28.2, -21.8, 22.3, 28.5, 34.7]) k.block('trim', [X(x), 23.5, -.2], [.55, 21, .4], { skip: 's' });
        // Side gables over the end bays, rising from the cornice.
        for (const x of [-39.8, 39.8]) { const a = X(x) - 4.4; k.wall('stone', [a, 0], [a + 8.8, 0], EAVE, EAVE + .8, [], { top: [[8.8, EAVE + .8], [4.4, EAVE + 5.6], [0, EAVE + .8]] }); k.quad('weather', [a, EAVE + .8, 0], [a + 4.4, EAVE + 5.6, 0], [a + 4.4, EAVE + 5.6, 5], [a, EAVE + .8, 5], [-1, 1, 0]); k.quad('weather', [a + 8.8, EAVE + .8, 0], [a + 4.4, EAVE + 5.6, 0], [a + 4.4, EAVE + 5.6, 5], [a + 8.8, EAVE + .8, 5], [1, 1, 0]); if (near) for (const d of [-1.3, 0, 1.3]) k.quad('glass', [a + 4.4 + d - .18, EAVE + 1.2, -.12], [a + 4.4 + d + .18, EAVE + 1.2, -.12], [a + 4.4 + d + .18, EAVE + 3, -.12], [a + 4.4 + d - .18, EAVE + 3, -.12], [0, 0, -1]); }
      });
    };
    long(-1); long(1);
    const tran = (s) => { // transept end: great relieving arch over a stepped row of lancets, gable with a small arcade
      const zf = s < 0 ? -24.7 : 26; k.within({ z: zf, r: s < 0 ? 0 : Math.PI }, () => {
        const d = .9, R = 8.4, L = 28.9, c = L / 2;
        k.wall('stone', [-c, 0], [c, 0], G, EAVE, [{ u: c, w: R * 2, y0: 17.6, y1: 32.4, arch: true, depth: d, glass: null, side: 'trim' }]);
        k.within({ z: d }, () => { const a = [-R - .1, 0], b = [R + .1, 0]; k.wall('stone', a, b, 17.5, 32.5, (near ? [[-6, 20.6, 24.6], [-3.7, 20.6, 28], [-1.25, 20.6, 30], [1.25, 20.6, 30], [3.7, 20.6, 28], [6, 20.6, 24.6]] : [[-3.7, 20.6, 28], [0, 20.6, 30], [3.7, 20.6, 28]]).map(([x, y0, y1]) => lancet(x + R + .1, 1.7, y0, y1, { depth: .4 }))); });
        k.block('trim', [0, 17.2, -.3], [L - 1, .8, .6], { skip: 's' });
        // Gable
        const g = (u) => EAVE + 1.6 + (1 - Math.abs(u) / 11.6) * 8.2; k.wall('stone', [-11.6, 0], [11.6, 0], EAVE, EAVE + 1.6, near ? Array.from({ length: 9 }, (_, i) => ({ u: 11.6 + (i - 4) * 1.75, w: 1.05, y0: EAVE + 1.4, y1: EAVE + 5.6 - Math.abs(i - 4) * .75, arch: true, depth: .5, glass: 'recess' })) : [], { top: [[23.2, EAVE + 1.6], [11.6, g(0)], [0, EAVE + 1.6]] });
        for (const q of [-1, 1]) k.quad('trim', [q * 12, EAVE + 1.5, -.35], [0, g(0) + .3, -.35], [0, g(0) + .3, 1.2], [q * 12, EAVE + 1.5, 1.2], [q, 1, 0]);
        if (near) for (const q of [-1, 1]) k.quad('trim', [q * 12, EAVE + .8, -.35], [0, g(0) - .4, -.35], [0, g(0) + .3, -.35], [q * 12, EAVE + 1.5, -.35], [0, 0, -1]);
        pin(0, .4, g(0) - .2, .55, g(0) + 2.6);
        // Porch at yard level, standing on its plinth
        if (s < 0) { k.wall('stone', [-7, -5.2], [6.9, -5.2], G, 13.2, [-3.9, 0, 3.9].map((x) => ({ u: x + 7, w: 2.9, y0: F, y1: 11.4, arch: true, depth: .9, glass: 'recess' }))); k.wall('stone', [6.9, -5.2], [6.9, 0], G, 13.2, [{ u: 2.6, w: 2.6, y0: F, y1: 11.2, arch: true, depth: .9, glass: 'recess' }]); k.wall('stone', [-7, 0], [-7, -5.2], G, 13.2, [{ u: 2.6, w: 2.6, y0: F, y1: 11.2, arch: true, depth: .9, glass: 'recess' }]); k.quad('weather', [-7.3, 13.2, -5.6], [7.2, 13.2, -5.6], [7.2, 15, 0], [-7.3, 15, 0], [0, 1, -.4]); for (const x of [-7, 6.9]) k.poly('stone', [[x, 13.2, -5.2], [x, 13.2, 0], [x, 15, 0]], [Math.sign(x), 0, 0]); k.block('trim', [0, 13, -5.4], [14.6, .5, .5], { skip: 's' }); }
      });
    };
    tran(-1); tran(1);
    k.prism('stone', box(-11.5, 14.4, 26, 38.6), G, 12.4, { cap: 'slate' }); if (near) k.band('trim', box(-11.5, 14.4, 26.4, 38.6), 11.6, 12.4, .25);
    for (const x of [-14.6, 14.4]) for (const [z0, z1] of [[-24.7, ZN], [ZS, 26]]) { const a = x < 0 ? [x, z1] : [x, z0], b = x < 0 ? [x, z0] : [x, z1]; k.wall('stone', a, b, G, EAVE, [lancet(3.6, 1.3, 15.6, 24.6), lancet(6.2, 1.3, 15.6, 24.6)]); k.within({ x, z: (z0 + z1) / 2, r: x < 0 ? -Math.PI / 2 : Math.PI / 2 }, () => rose(0, 28.8, 1.7)); }
    // One cornice and parapet round the whole cross.
    const cross = [[-44, ZN], [-14.6, ZN], [-14.6, -24.7], [14.4, -24.7], [14.4, ZN], [44.7, ZN], [44.7, ZS], [14.4, ZS], [14.4, 26], [-14.6, 26], [-14.6, ZS], [-44, ZS]];
    k.band('trim', cross, EAVE - 1.1, EAVE + .1, near ? .55 : .7); if (near) k.band('trim', cross, EAVE - 2.9, EAVE - 2.6, .15);
    k.flat('weather', cross, EAVE + .02);
    if (near) k.walls('stone', cross, EAVE + .1, EAVE + 1.15, null, { keep: true });
    // ---------- slate roofs ----------
    const roof = (x0, x1) => { for (const s of [-1, 1]) { const zw = ZM + s * 12.6; k.quad('slate', [x0, SPR, zw], [x1, SPR, zw], [x1, RIDGE, ZM], [x0, RIDGE, ZM], [0, 1, s * .4]); k.quad('stone', [x0, EAVE, zw], [x1, EAVE, zw], [x1, SPR, zw], [x0, SPR, zw], [0, 0, s]); } };
    roof(-43.6, -9); roof(9, 44.6);
    for (const [z0, z1] of [[-24.4, -8], [9, 25.7]]) for (const s of [-1, 1]) { k.quad('slate', [s * 12.2, SPR, z0], [s * 12.2, SPR, z1], [0, RIDGE, z1], [0, RIDGE, z0], [s * .4, 1, 0]); k.quad('stone', [s * 12.2, EAVE, z0], [s * 12.2, EAVE, z1], [s * 12.2, SPR, z1], [s * 12.2, SPR, z0], [s, 0, 0]); }
    // ---------- apse: glazed copper half-cone on a round wall ----------
    const ap = near ? 14 : 7, arc = (R, i) => { const t = -Math.PI / 2 + i / ap * Math.PI; return [46.6 + R * Math.cos(t), -.1 + R * Math.sin(t)]; };
    k.wall('stone', [44.7, ZN], [44.7, ZS], G, EAVE); k.wall('stone', [44.7, ZM - 12.6], [44.7, ZM + 12.6], EAVE, SPR, [], { top: [[25.2, SPR + .6], [12.6, RIDGE + 1.4], [0, SPR + .6]] });
    for (let i = 0; i < ap; i++) { const a = arc(12.9, i), c = arc(12.9, i + 1), L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, G, 33, i % 2 || !near ? [lancet(L / 2, 1.4, 16, 28)] : []); const p = arc(13.3, i), q = arc(13.3, i + 1); k.poly('copper', [[p[0], 33.6, p[1]], [q[0], 33.6, q[1]], [46.6, 38.6, -.1]], [(p[0] + q[0]) / 2 - 46.6, 12, (p[1] + q[1]) / 2]); k.quad('trim', [p[0], 32.5, p[1]], [q[0], 32.5, q[1]], [q[0], 33.6, q[1]], [p[0], 33.6, p[1]], [(p[0] + q[0]) / 2 - 46.6, 0, (p[1] + q[1]) / 2]); }
    for (const s of [-1, 1]) k.quad('copper', [44.7, 33.6, s * 13.3 - .1], [46.6, 33.6, s * 13.3 - .1], [46.6, 38.6, -.1], [44.7, 38.6, -.1], [0, 1, s]);
    for (const s of [-1, 1]) k.wall('stone', s < 0 ? [44.7, -13] : [46.6, 12.8], s < 0 ? [46.6, -13] : [44.7, 12.8], G, 33.6);
    // ---------- west front ----------
    k.within({ x: -44.8, z: ZM, r: -Math.PI / 2 }, () => {
      const HW = 9.6, u0 = HW;
      k.wall('stone', [-HW, 0], [HW, 0], G, EAVE, [{ u: u0, w: 14, y0: F - 1, y1: 19.6, arch: true, depth: 5.6, glass: null, side: 'trim' }, ...Array.from({ length: near ? 8 : 4 }, (_, i) => ({ u: u0 + (i - (near ? 3.5 : 1.5)) * (near ? 2.02 : 4.1), w: near ? 1.15 : 2.6, y0: 27, y1: 31, depth: .5, glass: 'glass' }))]);
      k.within({ z: 5.6 }, () => { k.wall('stone', [-7, 0], [7, 0], F - 1.1, 19.7, near ? [-3.2, 0, 3.2].map((x) => ({ u: 7 + x, w: 2.3, y0: F - 1, y1: 10.9, depth: .5, glass: 'door', mull: 1 })) : [{ u: 7, w: 8.8, y0: F - 1, y1: 10.9, depth: .5, glass: 'door' }]);
        const half = (m, r, y, d) => { const n = near ? 14 : 6; k.poly(m, Array.from({ length: n + 1 }, (_, i) => [r * Math.cos(i / n * Math.PI), y + r * Math.sin(i / n * Math.PI), -d]), [0, 0, -1]); }; if (!near) half('weather', 5.2, 12.4, .3); if (near) { half('trim', 4.6, 12.4, .25); k.archivolt('trim', [-7, 0], [7, 0], 7, 12.4, 5.2, .7, .4, { steps: 12 }); for (let i = -4; i <= 4; i++) k.boss('stone', i * .92, 13.3 + (i ? 0 : .6), -.25, .42, i ? 1 : 1.6, .35, i); } });
      if (near) { k.archivolt('trim', [-HW, 0], [HW, 0], u0, 12.6, 7, 2.2, .35, { steps: 18 }); k.block('trim', [0, 24.6, -.12], [10.6, 1.6, .24], { skip: 's' }); for (const q of [-1, 1]) rose(q * 7.4, 24.6, .8); for (let i = 0; i < 7; i++) { const x = (i - 3) * 2.02; k.block('trim', [x, 28.7, -.35], [.5, 3.6, .5], { skip: 's' }); k.boss('trim', x, 30.7, -.55, .24, .26, .3); } k.block('trim', [0, 26.4, -.25], [17, .5, .5], { skip: 's' }); k.block('trim', [0, 31.6, -.25], [17, .4, .5], { skip: 's' }); for (let i = 0; i < 24; i++) k.block('trim', [(i - 11.5) * .8, EAVE - 1.5, -.4], [.32, .6, .5], { skip: 's' }); }
      // Gable with its statue and reliefs
      const pk = 46.4; k.wall('stone', [-HW - .6, .9], [HW + .6, .9], EAVE, EAVE + 2.9, [], { top: [[20.4, EAVE + 2.9], [10.2, pk], [0, EAVE + 2.9]] }); k.wall('stone', [HW + .6, 2.2], [-HW - .6, 2.2], EAVE, EAVE + 2.9, [], { top: [[20.4, EAVE + 2.9], [10.2, pk], [0, EAVE + 2.9]] });
      for (const q of [-1, 1]) { k.quad('trim', [q * 10.4, EAVE + 2.8, .4], [0, pk + .3, .4], [0, pk + .3, 2.4], [q * 10.4, EAVE + 2.8, 2.4], [q, 1, 0]); k.quad('trim', [q * 10.4, EAVE + 2, .4], [0, pk - .5, .4], [0, pk + .3, .4], [q * 10.4, EAVE + 2.8, .4], [0, 0, -1]); }
      if (near) k.within({ z: .9 }, () => { k.quad('recess', [-.75, EAVE + 2, -.12], [.75, EAVE + 2, -.12], [.75, EAVE + 7.4, -.12], [-.75, EAVE + 7.4, -.12], [0, 0, -1]); k.block('trim', [0, EAVE + 3.9, -.4], [.7, 3.6, .5], { skip: 's' }); k.boss('trim', 0, EAVE + 6.1, -.4, .35, .4, .4); for (const q of [-1, 1]) for (let i = 0; i < 6; i++) k.boss('trim', q * (1.8 + i * 1.1), EAVE + 2.6 + (5 - i) * .22, 0, .5, 1.1 - i * .1, .35, i); });
      pin(0, 1.5, pk - .4, .7, pk + 2.4);
      // Octagonal corner towers
      for (const q of [-1, 1]) {
        const x = q * 12.3, z = .3, oct = (r) => circle(r, 8, x, z, Math.PI / 8), tw = (r, y0, y1, f) => k.walls('stone', oct(r), y0, y1, f || null, {});
        k.prism('stone', oct(5), G, 9.4, { cap: 'trim' }); tw(4.75, 9.4, 13.4); k.band('trim', oct(4.75), 13.2, 14.4, .25);
        tw(4.55, 14.2, 31.4, (i, L) => (near || i % 2 ? [{ u: L / 2, w: near ? .5 : .8, y0: 16.2, y1: 30, depth: .35, glass: 'glass' }] : [])); if (near) k.band('trim', oct(4.55), 31.1, 31.6, .18);
        tw(4.55, 31.4, 37, (i, L) => (near ? [{ u: L / 2, w: .8, y0: 32, y1: 35.4, arch: true, depth: .35, glass: 'glass' }] : [])); k.band('trim', oct(4.55), 36.2, 37.4, .55); k.flat('weather', oct(4.55), 37.4);
        tw(4, 37.4, 42, (i, L) => (near ? [{ u: L / 2 - .5, w: .6, y0: 39, y1: 41, depth: .3, glass: 'recess' }, { u: L / 2 + .5, w: .6, y0: 39, y1: 41, depth: .3, glass: 'recess' }] : []));
        const c = (m, p, o = {}) => k.lathe(m, x, z, p, near ? 14 : 8, { crisp: true, ...o }); c('weather', [[4.3, 42], [4.3, 42.5], [3.1, 43.6]]); lantern(x, z, 3.1, 43.4, 47.2, 10); c('stone', [[2.3, 47.1], [3.1, 47.2], [3.1, 48.6], [3.35, 48.8]]); c('weather', [[3.35, 48.8], [2.5, 50.4], [1.1, 53.2], [.35, 54.6], [.55, 55], [0, 56.2]]);
        if (near) for (let i = 0; i < 4; i++) { const t = i / 4 * TAU + .4; k.block('weather', [x + 2.7 * Math.cos(t), 49.7, z + 2.7 * Math.sin(t)], [.6, 1.9, .6]); }
        k.wall('stone', q > 0 ? [HW, 0] : [-HW - 3, 0], q > 0 ? [HW + 3, 0] : [-HW, 0], G, EAVE);
      }
      // Great stair: flights either side of a round-fronted landing
      const n = near ? 9 : 4; for (let i = 0; i < n; i++) { const y = 4.7 - 4.7 * i / n, o = 2 + i * 9.4 / n, w = 8.6 + 4.6 * i / n; k.quad('steps', [-w, y, -o], [w, y, -o], [w, y, i ? -o + 9.4 / n : 1], [-w, y, i ? -o + 9.4 / n : 1], [0, 1, 0]); k.quad('steps', [-w, i === n - 1 ? G : y - 4.7 / n, -o], [w, i === n - 1 ? G : y - 4.7 / n, -o], [w, y, -o], [-w, y, -o], [0, 0, -1]); for (const q of [-1, 1]) k.quad('steps', [q * w, G, -o], [q * w, G, i ? -o + 9.4 / n : 1], [q * w, y, i ? -o + 9.4 / n : 1], [q * w, y, -o], [q, 0, 0]); }
      k.quad('trim', [-7, 4.71, .9], [7, 4.71, .9], [7, 4.71, 5.6], [-7, 4.71, 5.6], [0, 1, 0]);
      const half = [[-5.4, -4], [5.4, -4], [5.4, -9.4], ...Array.from({ length: near ? 9 : 4 }, (_, i, m = near ? 8 : 3) => [5.4 * Math.cos(i / m * Math.PI), -9.6 - 4.2 * Math.sin(i / m * Math.PI)]), [-5.4, -9.4]].reverse(); k.prism('stone', half, G, 4, { cap: 'steps' }); if (near) k.band('trim', half, 3.5, 4.1, .2);
    });
    // ---------- cloister galleries and their domed end pavilions ----------
    for (const s of [-1, 1]) {
      const z0 = s < 0 ? -46.2 : ZS + 1.4, z1 = s < 0 ? ZN - .9 : 47, L = z1 - z0, n = near ? 9 : 5;
      k.wall('stone', [-44.1, z1], [-44.1, z0], G, 5.9, near ? [{ u: s < 0 ? 24 : 8, w: 3.4, y0: .1, y1: 3.4, arch: 1, depth: .5, glass: 'recess' }] : []); k.wall('stone', [-44.1, z1], [-44.1, z0], 5.9, 11.9, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: L / n * .76, y0: 6.7, y1: 10.9, arch: true, depth: .8, glass: 'recess', side: 'trim' })));
      k.wall('stone', [-36.6, z0], [-36.6, z1], G, 11.9, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: L / n * .7, y0: 6.2, y1: 10.6, arch: true, depth: .8, glass: 'recess' })));
      k.quad('weather', [-44.7, 11.9, z0], [-44.7, 11.9, z1], [-40.35, 14.4, z1], [-40.35, 14.4, z0], [-.5, 1, 0]); k.quad('weather', [-36, 11.9, z0], [-36, 11.9, z1], [-40.35, 14.4, z1], [-40.35, 14.4, z0], [.5, 1, 0]);
      k.block('trim', [-44.3, 11.6, (z0 + z1) / 2], [.5, .7, L], { skip: 'e' }); k.block('trim', [-44.2, 5.9, (z0 + z1) / 2], [.35, .4, L], { skip: 'e' });
      const cz = s < 0 ? -51.4 : 52.4, cx = -40.9, hw = 5, hz = 5.4, pv = box(cx - hw, cx + hw, cz - hz, cz + hz);
      k.walls('stone', pv, G, 13.4, (i, W) => [{ u: W / 2, w: 4.6, y0: 6.6, y1: 11.4, arch: true, depth: .5, glass: 'glass', mull: near ? 2 : 0 }], {}); k.band('trim', pv, 12.8, 13.4, .35);
      for (let i = 0; i < 4; i++) k.within({ x: cx, z: cz, r: i * Math.PI / 2 }, () => { const w = i % 2 ? hz : hw, d = i % 2 ? hw : hz; k.wall('stone', [-w, -d], [w, -d], 13.4, 13.5, [], { top: [[2 * w, 13.5], [w, 16.6], [0, 13.5]] }); for (const q of [-1, 1]) k.quad('weather', [q * w, 13.5, -d - .3], [0, 16.7, -d - .3], [0, 16.7, -2], [q * w, 13.5, -2], [q, 1, 0]); });
      const c = (m, p) => k.lathe(m, cx, cz, p, near ? 14 : 8, { crisp: true }); k.walls('stone', circle(3.9, 8, cx, cz, Math.PI / 8), 13.4, 19.6, (i, W) => (near ? [{ u: W / 2, w: 1.1, y0: 15.4, y1: 18.6, arch: true, depth: .4, glass: 'glass' }] : []), {}); c('trim', [[4.05, 19.4], [4.05, 20], [3.9, 20]]); c('weather', [[4, 20], [3.6, 21.6], [2.5, 23.8], [1.1, 25.8], [.7, 26.6], [.9, 27.2], [.4, 28.2], [0, 29.4]]);
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pin(cx + a * 4.2, cz + b * 4.6, 13.4, .75, 19.4); if (near) pin(cx + a * 2.9, cz + b * 2.9, 19, .5, 22.4, { seg: 6 }); }
    }
    // ---------- crossing: drum with open arcade, stone dome and lantern ----------
    const seg = near ? 24 : 12, turn = (m, p, o = {}) => k.lathe(m, 0, 0, p, seg, { crisp: true, ...o });
    turn('weather', [[14.2, EAVE], [13.9, 45.2], [13.3, 45.6]]);
    const drum = circle(12.9, near ? 24 : 16, 0, 0, Math.PI / (near ? 24 : 16)); k.walls('stone', drum, 45.4, 58.8, (i, L) => [{ u: L / 2, w: L * (near ? .68 : .55), y0: 47.2, y1: 55.6, arch: true, depth: near ? 1.2 : .6, glass: 'glass', side: 'trim' }], {});
    turn('trim', [[13, 58.4], [13.5, 58.8], [13.5, 59.4], [12.9, 59.6]]); turn('stone', [[12.9, 59.6], [12.8, 61.2], [12.4, 61.4]]);
    k.lathe('weather', 0, 0, [[12.4, 61.2], [11.4, 64.2], [10.2, 67], [9, 68.9], [8, 70.2], [7, 71.2], [6, 72.2], [5, 73.2]], seg);
    turn('weather', [[5.4, 72.8], [5.4, 74.6], [4.6, 75], [4.5, 76.6], [3.4, 77.2], [2.9, 79.6], [2.6, 80.4]]);
    if (near) for (let i = 0; i < 12; i++) { const t = (i + .5) / 12 * TAU; k.block('weather', [5.2 * Math.cos(t), 75.3, 5.2 * Math.sin(t)], [.7, 1.6, .7]); }
    lantern(0, 0, 2.5, 80.2, 84.2, 8); turn('stone', [[1.8, 84.1], [2.5, 84.2], [2.5, 85.2], [2.6, 85.4]]); turn('weather', [[2.6, 85.4], [2.1, 87], [1.1, 88.6], [.4, 89.2], [.5, 89.7], [0, 90.2]]);
    k.block('weather', [0, 91, 0], [.22, 2.2, .22]); k.block('weather', [0, 91.3, 0], [.22, .22, 1.2]);
    if (near) for (let i = 0; i < 8; i++) { const t = i / 8 * TAU; k.within({ x: 11.2 * Math.cos(t), z: 11.2 * Math.sin(t), r: t + Math.PI / 2 }, () => { k.wall('stone', [-1.1, -.9], [1.1, -.9], 61.2, 63.4, [{ u: 1.1, w: 1, y0: 61.4, y1: 63.6, arch: true, depth: .3, glass: 'recess' }], { top: [[2.2, 63.4], [1.1, 64.6], [0, 63.4]] }); k.quad('weather', [-1.1, 63.4, -.9], [0, 64.6, -.9], [0, 64.6, 2.2], [-1.1, 63.4, 2.2], [-1, 1, 0]); k.quad('weather', [1.1, 63.4, -.9], [0, 64.6, -.9], [0, 64.6, 2.2], [1.1, 63.4, 2.2], [1, 1, 0]); }); }
    for (let i = 0; i < 8; i++) { const t = (i + .5) / 8 * TAU, x = 13.6 * Math.cos(t), z = 13.6 * Math.sin(t), s = near ? 10 : 5; k.lathe('stone', x, z, [[1.35, 44.6], [1.25, 45.8], [1.15, 62.6]], s); k.lathe('stone', x, z, [[1.35, 62.6], [1.3, 65]], s, { crisp: true }); k.lathe('weather', x, z, [[1.5, 65], [.5, 67.2], [.6, 67.6], [0, 69]], s, { crisp: true }); }
    // Stepped pinnacles in the four angles of the cross, and turrets on its corners.
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const x = a * 14.4, z = b < 0 ? -14.2 : 15.2; k.prism('stone', rect(4, 4, x, z), EAVE, 42.6, { cap: 'weather' }); if (near) for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pin(x + p * 1.75, z + q * 1.75, 41, .45, 45.4, { seg: 6 }); k.lathe('stone', x, z, [[1.9, 42.4], [1.5, 47.6]], near ? 8 : 4, { crisp: true, facet: true }); lantern(x, z, 1.5, 47.6, 50.2, 6); k.lathe('weather', x, z, [[1.75, 50.2], [1.4, 51.6], [.5, 53.4], [.55, 53.9], [0, 55.2]], near ? 8 : 4, { crisp: true });
      const tx = a * 12.6, tz = b < 0 ? -22.6 : 23.9; k.walls('stone', rect(4.8, 4.8, tx, tz), EAVE, 40.4, (i, L) => (near ? [{ u: L / 2, w: 1.5, y0: 36.4, y1: 39.4, arch: true, depth: .4, glass: 'recess' }] : []), {}); k.flat('weather', rect(5, 5, tx, tz), 40.4); k.lathe('stone', tx, tz, [[2.1, 40.4], [2.1, 42.4]], near ? 10 : 6); k.lathe('weather', tx, tz, [[2.4, 42.4], [1.8, 44], [.6, 46.4], [.7, 47], [0, 48.6]], near ? 10 : 6, { crisp: true }); if (near) for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pin(tx + p * 2.1, tz + q * 2.1, 39.6, .42, 43, { seg: 6 });
      const ex = 44, ez = b < 0 ? -14 : 15.1; if (a > 0) { k.lathe('stone', ex, ez, [[2.1, EAVE], [2.1, 41]], 8, { crisp: true, facet: true }); k.lathe('weather', ex, ez, [[2.4, 41], [1.6, 43.4], [.5, 45.6], [.6, 46], [0, 47.4]], 8, { crisp: true }); }
    }
    if (near) for (const x of [-34.6, -28.2, -21.8, 22.3, 28.5, 34.7]) for (const z of [ZN + .5, ZS - .5]) pin(x, z, EAVE + .6, .55, EAVE + 4.4, { seg: 6 });
  });
  return k.finish();
}
