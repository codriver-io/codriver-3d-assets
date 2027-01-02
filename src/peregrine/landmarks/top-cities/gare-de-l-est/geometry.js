// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, rect, bays } from './gare-de-l-est-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the front (east), v towards the square; symmetric about u = 0.
const ARCADE = 35, PAV = 40, GABLE = 22.5, BACK = -18, HALL = 57, TERRACE = 8.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'zinc', clock: 'trim' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  /** Walls facing south / north / east / west; openings carry distance from the low end of the run. */
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list, { left: true, ...opt });
  const north = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x0, z], [x1, z], y0, y1, list, opt);
  const east = (mat, x, z0, z1, y0, y1, list = [], opt = {}) => k.wall(mat, [x, z0], [x, z1], y0, y1, list, opt);
  const west = (mat, x, z0, z1, y0, y1, list = [], opt = {}) => k.wall(mat, [x, z1], [x, z0], y0, y1, list, opt);
  const figure = (x, y, z, h, mat = 'trim') => { const at = (r, t) => [r * h, y + t * h]; k.lathe(mat, x, z, near ? [at(.2, 0), at(.17, .3), at(.11, .55), at(.14, .74), at(.045, .84)] : [at(.2, 0), at(.12, .7), at(.045, .84)], near ? 7 : 4); k.lathe(mat, x, z, [at(.04, .82), at(.08, .91), at(0, 1)], near ? 6 : 4); };
  /** Arcade storey floors: one row of openings, evenly spread over a run. */
  const arches = (L, pitch, y0, y1, o = {}) => bays(Math.max(1, Math.round(L / pitch)), 0, L, { w: pitch * .72, y0, y1, arch: true, ...o });
  const ground = (L, pitch = 4.2) => arches(L, pitch, 0, 6.8, { w: Math.min(pitch * .76, 3.5), glass: 'glow', depth: 1.2, mull: 2, side: 'stone', steps: near ? 8 : 4 });
  const floors = (L, pitch = 4.4, lo = [9.6, 13.2], hi = [14.4, 16.6]) => L < 3.5 ? [] : [...arches(L, pitch, lo[0], lo[1], { w: 1.7, depth: .4, mull: near ? 1 : 0, steps: near ? 6 : 3 }), ...bays(Math.max(1, Math.round(L / pitch)), 0, L, { w: 1.6, y0: hi[0], y1: hi[1], depth: .35 })];
  const transoms = (x0, x1, z, pitch) => { if (!near) return; const L = x1 - x0, n = Math.max(1, Math.round(L / pitch)), w = Math.min(L / n * .76, 3.5); for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * L / n, sp = 6.8 - w / 2; box('trim', x - w / 2, x + w / 2, z - 1.2, z - .95, sp - .16, sp + .16, 'nwe'); box('trim', x - w / 2, x + w / 2, z - 1.2, z - .9, 0, .9, 'nweb'); } };
  /** Green metal marquee along a south front, with its brackets. */
  const marquee = (x0, x1, z, n) => { box('canopy', x0, x1, z, z + 1.9, 7.25, 7.6, 'n'); if (near) for (let i = 0; i <= n; i++) { const x = x0 + .25 + i * (x1 - x0 - .5) / n; for (const s of [-1, 1]) k.poly('canopy', [[x + s * .06, 6.1, z], [x + s * .06, 7.25, z], [x + s * .06, 7.25, z + 1.6]], [s, 0, 0]); } };
  const columns = (x0, x1, z, n) => { if (near) for (let i = 0; i <= n; i++) k.column('trim', x0 + .45 + i * (x1 - x0 - .9) / n, z + .5, .36, 0, 4.9, { seg: 8 }); };
  /** Stone balustrade: plinth, rail and balusters. */
  const balustrade = (a, b, y, h = 1.1) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), r = Math.atan2(dz, dx); k.within({ x: a[0], z: a[1], r }, () => { if (!near) { box('trim', 0, L, -.2, .2, y, y + h, 'b'); return; } box('trim', 0, L, -.25, .25, y, y + .32, 'b'); box('trim', 0, L, -.22, .22, y + h - .22, y + h, ''); const n = Math.max(1, Math.round(L / .9)); for (let i = 0; i <= n; i++) { const big = i % 4 === 0, w = big ? .25 : .1, x = .25 + i * (L - .5) / n; box('trim', x - w, x + w, -.14, .14, y + .2, y + h - .22, 'bt'); } }); };
  /** Hipped slate roof over a rectangle, ridge along the longer side. */
  const hip = (x0, x1, z0, z1, y0, h, mat = 'slate') => { y0 -= .3; const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (w >= d) k.roof(mat, w, d, y0, h, { hip: d * .42, x: cx, z: cz }); else k.within({ x: cx, z: cz, r: Math.PI / 2 }, () => k.roof(mat, d, w, y0, h, { hip: w * .42 })); k.flat('zinc', [[x0 - 1, z0 - 1], [x1 + 1, z0 - 1], [x1 + 1, z1 + 1], [x0 - 1, z1 + 1]], y0); };
  const dormer = (x, z, y, face) => { if (!near) return; k.within({ x, z, r: face }, () => { box('trim', -.8, .8, -.7, .7, y - .3, y + 1.3, 'bn'); k.poly('glass', [[-.5, y, .95], [.5, y, .95], [.5, y + 1, .95], [-.5, y + 1, .95]], [0, 0, 1]); box('zinc', -.95, .95, -.8, .85, y + 1.3, y + 1.5, ''); }); };
  /** Window hoods and sills over the two floors of a south front. */
  const hoods = (x0, x1, z) => { if (!near) return; for (const o of floors(x1 - x0, 5.3)) { const x = x0 + o.u; box('trim', x - o.w / 2 - .35, x + o.w / 2 + .35, z, z + .28, o.y1 + .25, o.y1 + .5, 'n'); box('trim', x - o.w / 2 - .2, x + o.w / 2 + .2, z, z + .22, o.y0 - .25, o.y0, 'n'); } };
  const cornice = (ring, y, by = .6) => { k.band('trim', ring, y - .7, y, by, { lid: false }); };

  k.within({ x: .2, z: 0, r: 21.4 * Math.PI / 180 }, () => {
    // ---- The link between the two halls: arcade, terrace, two window floors, slate roof.
    south('stone', -25, 25, ARCADE, 0, TERRACE, ground(50)); columns(-25, 25, ARCADE, 12); transoms(-25, 25, ARCADE, 4.2); marquee(-25, 25, ARCADE, 12);
    k.flat('zinc', [[-25, 33.6], [25, 33.6], [25, ARCADE], [-25, ARCADE]], TERRACE);
    balustrade([-25, ARCADE - .3], [25, ARCADE - .3], TERRACE);
    south('stone', -25, 25, 33.6, TERRACE, 17.4, floors(50));
    box('trim', -25, 25, 33.6, 34.3, 16.9, 17.6, 'n'); balustrade([-25, 33.9], [25, 33.9], 17.6, 1);
    north('stone', -25, 25, 22, 9, 17.6, floors(50, 5));
    k.quad('slate', [-25, 17.6, 33.6], [25, 17.6, 33.6], [25, 20.4, 28], [-25, 20.4, 28], [0, 2, 1]); k.quad('slate', [-25, 17.6, 22], [25, 17.6, 22], [25, 20.4, 28], [-25, 20.4, 28], [0, 2, -1]);
    for (let i = 0; i < 9; i++) { dormer(-20 + i * 5, 31.7, 18.1, 0); if (i % 2 === 0) box('stone', -20.6 + i * 5, -19.4 + i * 5, 27.3, 28.7, 19.6, 21.6, 'b'); }

    // ---- Courtyard concourse under its glazed roof.
    for (const [z0, y0, z1, y1, hz] of [[-7, 9, 7.5, 11.6, -1], [7.5, 11.6, 22, 9, 1]]) k.quad('skylight', [-25, y0, z0], [25, y0, z0], [25, y1, z1], [-25, y1, z1], [0, 5, hz]);
    if (near) for (let i = 1; i < 10; i++) { const x = -25 + i * 5; for (const [z0, y0, z1, y1] of [[-7, 9.3, 7.5, 11.9], [7.5, 11.9, 22, 9.3]]) k.quad('steel', [x - .15, y0, z0], [x + .15, y0, z0], [x + .15, y1, z1], [x - .15, y1, z1], [0, 1, 0]); }

    // ---- Rear range behind the courtyard.
    north('stone', -25, 25, BACK, 0, 17.4, floors(50, 5)); south('stone', -25, 25, -7, 9, 17.4, floors(50, 5));
    for (const [z, d] of [[BACK, -1], [-7, 1]]) box('trim', -25, 25, z - (d < 0 ? .5 : 0), z + (d > 0 ? .5 : 0), 17, 17.7, d < 0 ? 's' : 'n');
    k.quad('slate', [-25, 17.4, BACK], [25, 17.4, BACK], [25, 20.8, -12.5], [-25, 20.8, -12.5], [0, 1, -1]); k.quad('slate', [-25, 17.4, -7], [25, 17.4, -7], [25, 20.8, -12.5], [-25, 20.8, -12.5], [0, 1, 1]);

    for (const s of [-1, 1]) {
      const c = s * HALL, X = (a, b) => s > 0 ? [a, b] : [-b, -a];
      // ---- Gabled hall: arcade and terrace in front, the great fan window behind.
      const [t0, t1] = X(41, 73);
      south('stone', t0, t1, ARCADE, 0, TERRACE, ground(32, 4)); columns(t0, t1, ARCADE, 8); transoms(t0, t1, ARCADE, 4); marquee(t0, t1, ARCADE, 8);
      k.flat('zinc', [[t0, GABLE], [t1, GABLE], [t1, ARCADE], [t0, ARCADE]], TERRACE);
      balustrade([t0, ARCADE - .3], [c - 2.2, ARCADE - .3], TERRACE); balustrade([c + 2.2, ARCADE - .3], [t1, ARCADE - .3], TERRACE);
      for (const x of [c - 11, c, c + 11]) { const ring = circle(3.6, 8, x, 28.6, Math.PI / 8); k.prism('trim', ring, TERRACE, 9, { top: false }); k.spire('skylight', ring, 9, 9.7); }
      // clock pedestal on the balustrade line, two reclining figures on it
      box('trim', c - 2.2, c + 2.2, ARCADE - .9, ARCADE + .1, TERRACE, 11.2, 'b'); box('trim', c - 2.5, c + 2.5, ARCADE - 1, ARCADE + .25, 11.2, 11.5, '');
      const disc = (r, z, mat) => k.poly(mat, circle(r, near ? 16 : 8).map(([a, b]) => [c + a, 10 + b, z]), [0, 0, 1]);
      disc(1.1, ARCADE + .36, 'clock'); if (near) { disc(1.5, ARCADE + .22, 'slate'); box('glass', c - .06, c + .06, ARCADE + .42, ARCADE + .46, 10, 10.85, 'nbt'); box('glass', c, c + .6, ARCADE + .42, ARCADE + .46, 9.94, 10.06, 'nbt'); }
      for (const q of [-1, 1]) { k.poly('trim', [[c + q * 3, 11.5, ARCADE + .1], [c + q * .2, 11.5, ARCADE + .1], [c + q * .5, 13.2, ARCADE + .1], [c + q * 1.4, 12.7, ARCADE + .1]], [0, 0, 1]); k.poly('trim', [[c + q * 3, 11.5, ARCADE - .8], [c + q * .2, 11.5, ARCADE - .8], [c + q * .5, 13.2, ARCADE - .8], [c + q * 1.4, 12.7, ARCADE - .8]], [0, 0, -1]); k.quad('trim', [c + q * 3, 11.5, ARCADE + .1], [c + q * 1.4, 12.7, ARCADE + .1], [c + q * 1.4, 12.7, ARCADE - .8], [c + q * 3, 11.5, ARCADE - .8], [q * .6, 1, 0]); k.quad('trim', [c + q * 1.4, 12.7, ARCADE + .1], [c + q * .5, 13.2, ARCADE + .1], [c + q * .5, 13.2, ARCADE - .8], [c + q * 1.4, 12.7, ARCADE - .8], [q * .4, 1, 0]); k.quad('trim', [c + q * .5, 13.2, ARCADE + .1], [c + q * .2, 11.5, ARCADE + .1], [c + q * .2, 11.5, ARCADE - .8], [c + q * .5, 13.2, ARCADE - .8], [-q, .2, 0]); if (near) k.lathe('trim', c + q * .75, ARCADE - .35, [[.3, 12.9], [.36, 13.3], [0, 13.7]], 6); }
      // the gable wall and its fan window
      const fan = { u: 16, w: 18, y0: 8.8, y1: 17.8, arch: true, depth: 1.2, keepDepth: true, glass: 'glow', side: 'trim', steps: near ? 20 : 10 };
      south('stone', c - 16, c + 16, GABLE, TERRACE, 17, [fan], { top: [[32, 17], [16, 23.6], [0, 17]] });
      k.archivolt('trim', [c + 16, GABLE], [c - 16, GABLE], 16, 8.8, 9, 1.2, .45, { steps: near ? 20 : 10 });
      if (!near) { const zb = GABLE - .55, at = (r, a) => [c + Math.cos(a) * r, 8.8 + Math.sin(a) * r, zb]; for (let i = 1; i < 9; i++) { const a = i * Math.PI / 9, n = [-Math.sin(a) * .16, Math.cos(a) * .16], p = (r, q) => { const v = at(r, a); return [v[0] + n[0] * q, v[1] + n[1] * q, zb]; }; k.quad('trim', p(3, -1), p(8.7, -1), p(8.7, 1), p(3, 1), [0, 0, 1]); } for (let i = 0; i < 8; i++) { const a = i * Math.PI / 8, b = a + Math.PI / 8; for (const [r, w] of [[2.9, .4], [6.2, .35]]) k.quad('trim', at(r, a), at(r, b), at(r + w, b), at(r + w, a), [0, 0, 1]); } }
      if (near) {
        const zb = GABLE - .95, at = (r, a) => [c + Math.cos(a) * r, 8.8 + Math.sin(a) * r, zb];
        const ray = (a, r0, r1, t) => { const n = [-Math.sin(a) * t, Math.cos(a) * t]; const p = (r, q) => { const v = at(r, a); return [v[0] + n[0] * q, v[1] + n[1] * q, v[2]]; }; k.quad('steel', p(r0, -1), p(r1, -1), p(r1, 1), p(r0, 1), [0, 0, 1]); };
        for (let i = 1; i < 12; i++) ray(i * Math.PI / 12, 3.2, 8.95, .11);
        for (const [r, w] of [[3.2, .3], [6.5, .18], [8.75, .22]]) for (let i = 0; i < 20; i++) { const a = i * Math.PI / 20, b = (i + 1) * Math.PI / 20; k.quad('steel', at(r, a), at(r, b), [...at(r + w, b).slice(0, 2), zb], [...at(r + w, a).slice(0, 2), zb], [0, 0, 1]); }
        for (let i = 0; i < 12; i += 1) { const a = (i + .5) * Math.PI / 12; for (let j = 0; j < 8; j++) { const q = (t, r) => { const p = at(7.6, a); return [p[0] + Math.cos(t) * r, p[1] + Math.sin(t) * r, zb]; }, t = j * Math.PI / 4, u = t + Math.PI / 4; k.quad('steel', q(t, .8), q(u, .8), q(u, .98), q(t, .98), [0, 0, 1]); } }
      }
      // raking cornice with its row of little arches, corner piers
      for (const q of [-1, 1]) {
        const x0 = c + q * 16.5, y0 = 17.2, y1 = 23.9;
        k.quad('trim', [x0, y0 - .8, GABLE + .8], [c, y1 - .8, GABLE + .8], [c, y1, GABLE + .8], [x0, y0, GABLE + .8], [0, 0, 1]);
        k.quad('trim', [x0, y0, GABLE + .8], [c, y1, GABLE + .8], [c, y1, GABLE - .7], [x0, y0, GABLE - .7], [q * .4, 1, 0]);
        k.quad('trim', [x0, y0 - .8, GABLE + .8], [c, y1 - .8, GABLE + .8], [c, y1 - .8, GABLE], [x0, y0 - .8, GABLE], [-q * .4, -1, 0]);
        k.quad('trim', [x0, y0, GABLE - .7], [c, y1, GABLE - .7], [c, y1 - .8, GABLE - .7], [x0, y0 - .8, GABLE - .7], [0, 0, -1]);
        k.quad('trim', [x0, y0 - .8, GABLE + .8], [x0, y0, GABLE + .8], [x0, y0, GABLE - .7], [x0, y0 - .8, GABLE - .7], [q, 0, 0]);
        if (near) for (let i = 1; i < 12; i++) { const t = i / 12, x = x0 + (c - x0) * t, y = y0 - .8 + (y1 - y0) * t; box('trim', x - .22, x + .22, GABLE, GABLE + .6, y - .95, y - .08, 'nt'); }
        box('trim', c + q * 13 - .8, c + q * 13 + .8, GABLE, GABLE + .5, TERRACE, 16.4, 'nbt'); box('trim', c + q * 13 - 1.05, c + q * 13 + 1.05, GABLE, GABLE + .65, 16.4, 17, 'n');
      }
      // Strasbourg (west) and Verdun (east): a seated figure on the apex
      box('trim', c - 2, c + 2, GABLE - .9, GABLE + .9, 23, 24.6, 'b'); box('trim', c - 1.7, c + 1.7, GABLE - .8, GABLE + .9, 24.6, 25.3, 'b'); k.lathe('trim', c, GABLE, [[1.5, 25.3], [1.25, 26.1], [.7, 26.5], [.8, 27.3], [.25, 27.7]], near ? 8 : 5); k.lathe('trim', c, GABLE, [[.2, 27.6], [.4, 27.95], [0, 28.4]], near ? 6 : 4); if (near) for (const q of [-1, 1]) k.block('trim', [c + q * 1.15, 25.95, GABLE + .1], [.6, 1.3, 1.1], { skip: 'b' });
      if (near) k.lathe('steel', c + 1, GABLE - .5, [[.08, 24.6], [.06, 28]], 5);
      // hall roof running back to the shed, with a ridge skylight
      for (const q of [-1, 1]) {
        k.quad('zinc', [c + q * 16, 16.8, GABLE - .7], [c, 23, GABLE - .7], [c, 23, BACK], [c + q * 16, 16.8, BACK], [q * .4, 1, 0]);
        const p = (d, z) => [c + q * d, 23 - d * 6.2 / 16 + (near ? .25 : .65), z]; k.quad('skylight', p(1, GABLE - 3), p(7, GABLE - 3), p(7, BACK + 3), p(1, BACK + 3), [q * .4, 1, 0]);
      }
      north('stone', c - 16, c + 16, BACK, 0, 16.8, arches(32, 5.2, 9.5, 14, { w: 3, depth: .4 }), { top: [[32, 16.8], [16, 23], [0, 16.8]] });

      // ---- Pavilion between hall and link, running back as a long slate-roofed wing.
      const [p0, p1] = X(25, 41), mid = (p0 + p1) / 2;
      south('stone', p0, p1, PAV, 0, 18.4, [...ground(16, 5.2), ...floors(16, 5.3)]); columns(p0, p1, PAV, 3); hoods(p0, p1, PAV); transoms(p0, p1, PAV, 5.2); marquee(p0, p1, PAV, 3);
      const inner = s * 25, outer = s * 41, side = (x, dir, z0, z1, y0, list) => (dir > 0 ? east : west)('stone', x, z0, z1, y0, 18.4, list);
      side(inner, -s, ARCADE, PAV, 0, floors(5)); side(inner, -s, 33.6, ARCADE, TERRACE, []); side(inner, -s, 22, 33.6, 17.4, []); side(inner, -s, -7, 22, 9, floors(29, 4.8)); side(inner, -s, BACK, -7, 17.4, []);
      side(outer, s, ARCADE, PAV, 0, floors(5)); side(outer, s, BACK, ARCADE, TERRACE, floors(53, 4.8));
      north('stone', p0, p1, BACK, 0, 18.4, floors(16, 5));
      cornice(rect(16, PAV - BACK, mid, (PAV + BACK) / 2), 18.6);
      for (const q of [-1, 1]) { const x = mid + q * 7.2; box('trim', x - .8, x + .8, PAV, PAV + .35, 7.65, 17.9, 'nbt'); }
      box('trim', p0, p1, PAV, PAV + .35, 13.6, 14.1, 'n');
      for (const [a, b] of [[[p0, PAV], [p1, PAV]], [[p1, PAV], [p1, BACK]], [[p1, BACK], [p0, BACK]], [[p0, BACK], [p0, PAV]]]) balustrade(a, b, 18.6, 1.1);
      hip(p0 + 1, p1 - 1, BACK + 1, PAV - 1, 18.6, 2.7);
      for (let i = 0; i < 8; i++) for (const q of [-1, 1]) dormer(mid + q * 5.6, -9 + i * 5.4, 19.1, q * Math.PI / 2);
      for (const z of [-8, 8, 24]) box('stone', mid - .6, mid + .6, z, z + 2, 20.4, 22.4, 'b');

      // ---- Corner pavilion and the side wing behind it.
      const [k0, k1] = X(73, 89), [w0, w1] = X(73, 86), km = (k0 + k1) / 2, wm = (w0 + w1) / 2;
      south('stone', k0, k1, PAV, 0, 17.8, [...ground(16, 5.2), ...floors(16, 5.3)]); columns(k0, k1, PAV, 3); hoods(k0, k1, PAV); transoms(k0, k1, PAV, 5.2); marquee(k0, k1, PAV, 3);
      const flank = (x, dir, z0, z1, y0, list) => (dir > 0 ? east : west)('stone', x, z0, z1, y0, 17.8, list);
      flank(s * 89, s, 19, PAV, 0, [...ground(21, 5.2), ...floors(21, 5.2)]); flank(s * 86, s, BACK, 19, 0, [...ground(37, 5.2), ...floors(37, 4.6)]);
      flank(s * 73, -s, ARCADE, PAV, 0, floors(5)); flank(s * 73, -s, BACK, ARCADE, TERRACE, floors(53, 4.8));
      const [b0, b1] = X(86, 89); north('stone', b0, b1, 19, 0, 17.8); north('stone', w0, w1, BACK, 0, 17.8, floors(13, 4.3));
      cornice(rect(16, PAV - 19, km, (PAV + 19) / 2), 18); box('trim', ...X(72.4, 86.6), BACK - .6, 19, 17.3, 18, '');
      for (const q of [-1, 1]) box('trim', km + q * 7.2 - .8, km + q * 7.2 + .8, PAV, PAV + .35, 7.65, 17.3, 'nbt'); box('trim', k0, k1, PAV, PAV + .35, 13.6, 14.1, 'n');
      for (const [a, b] of [[[k0, PAV], [k1, PAV]], [[s * 89, PAV], [s * 89, 19]], [[s * 73, 19], [s * 73, PAV]], [[s * 86, 19], [s * 86, BACK]], [[w0, BACK], [w1, BACK]]]) balustrade(a, b, 18, 1.1);
      hip(k0 + 1, k1 - 1, 20, PAV - 1, 18, 2.8); hip(w0 + 1, w1 - 1, BACK + 1, 22, 18.05, 2.9);
      for (let i = 0; i < 6; i++) for (const q of [-1, 1]) dormer(wm + q * 4.4, -13 + i * 5.4, 18.6, q * Math.PI / 2);
      for (const z of [-6, 10, 29]) box('stone', wm - .6, wm + .6, z, z + 2, 19.6, 21.8, 'b');

      // end block reaching the side street behind the wing
      const [e0, e1] = X(86, 100.8);
      (s > 0 ? east : west)('stone', s * 100.8, BACK, -7, 0, 17, floors(11, 4)); south('stone', e0, e1, -7, 0, 17, floors(14.8, 4.6)); north('stone', e0, e1, BACK, 0, 17, floors(14.8, 4.6));
      hip(e0 + .1, e1, BACK, -7, 17, 3);
    }

    // ---- Train shed across the whole station, glazed strips by the ridge, open to the platforms.
    const SX0 = -100.8, SX1 = 99.5, S0 = -44, S1 = -22, RIDGE = -33, EAVE = 13, TOP = 18.3;
    for (const [z, d] of [[S0, -1], [S1, 1]]) k.quad('zinc', [SX0, EAVE, z], [SX1, EAVE, z], [SX1, TOP, RIDGE], [SX0, TOP, RIDGE], [0, 2, d]);
    k.flat('zinc', [[SX0, S1], [SX1, S1], [SX1, BACK], [SX0, BACK]], EAVE);
    const lift = near ? .25 : .65, sl = (t) => TOP - t * (TOP - EAVE) / 11 + lift;
    for (let i = 0; i < (near ? 16 : 1); i++) { const n = near ? 16 : 1, L = (SX1 - SX0 - 8) / n, a = SX0 + 4 + i * L, b = a + L - (near ? 1.2 : 0); k.quad('skylight', [a, sl(1), RIDGE + 1], [b, sl(1), RIDGE + 1], [b, sl(6), RIDGE + 6], [a, sl(6), RIDGE + 6], [0, 2, 1]); }
    box('zinc', SX0, SX1, RIDGE - .8, RIDGE + .8, TOP - .2, TOP + .7, 'b');
    for (const [x, dir] of [[SX0, -1], [SX1, 1]]) { const w = dir > 0 ? east : west; w('stone', x, S0, BACK, 0, EAVE, arches(26, 5.2, 1, 10.5, { w: 3.6, depth: .5 })); k.poly('glass', [[x, EAVE, S0], [x, EAVE, S1], [x, TOP, RIDGE]], [dir, 0, 0]); }
    for (const [a, b] of [[SX0, -89], [89, SX1]]) south('stone', a, b, BACK, 0, EAVE);
    north('stone', SX0, SX1, S0, 8, EAVE, bays(near ? 33 : 16, 0, SX1 - SX0, { w: near ? 4.4 : 9, y0: 8.8, y1: 12.2, depth: .3 }));
    south('stone', SX0, SX1, S0 + .5, 8, EAVE); k.flat('stone', [[SX0, S0], [SX1, S0], [SX1, S0 + .5], [SX0, S0 + .5]], 8, false);
    for (let x = SX0 + .5; x <= SX1; x += near ? 10 : 20) box('zinc', x - .3, x + .3, S0 + .05, S0 + .45, 0, 8, 'bt');

    // ---- Platform canopies and low rear blocks.
    const canopy = (x0, x1, z0, z1, y) => { box('zinc', x0, x1, z0, z1, y - .5, y, ''); for (let z = z0 + 1; z < z1; z += near ? 9 : 18) box('zinc', (x0 + x1) / 2 - .2, (x0 + x1) / 2 + .2, z - .2, z + .2, 0, y - .5, 'bt'); };
    for (let x = -74; x < -30; x += 9) canopy(x, x + 6, -49, S0, 6);
    for (let x = -27; x < 40; x += 9.3) canopy(x, x + 6.4, -73.5, S0, 6.2);
    for (let x = 46; x < 70; x += 9) canopy(x, x + 6, -49, S0, 7);
    for (let x = 73; x < 92; x += 9.5) canopy(x, x + 7, -70, S0, 8.6);
    { const x0 = -100.5, x1 = -76; south('stone', x0, x1, -44.3, 0, 8); north('stone', x0, x1, -48.8, 0, 8, arches(24.5, 4.9, 1, 6, { w: 3, depth: .4 })); west('stone', x0, -48.8, -44.3, 0, 8); east('stone', x1, -48.8, -44.3, 0, 8); k.flat('zinc', [[x0, -48.8], [x1, -48.8], [x1, -44.3], [x0, -44.3]], 8); }
  });
  return k.finish();
}
