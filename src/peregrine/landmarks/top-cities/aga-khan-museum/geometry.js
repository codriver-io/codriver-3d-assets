// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle } from './aga-khan-museum-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Capitals of the name on the wall as strokes [x, y, x, y] in a unit box. */
const STROKES = { A: '0 0 .5 1,.5 1 1 0,.2 .36 .8 .36', G: '1 .85 .3 1,.3 1 0 .6,0 .6 .1 .15,.1 .15 .5 0,.5 0 1 .15,1 .15 1 .5,1 .5 .55 .5', H: '0 0 0 1,1 0 1 1,0 .5 1 .5', K: '0 0 0 1,0 .4 .95 1,.3 .58 1 0', M: '0 0 .1 1,.1 1 .5 .2,.5 .2 .9 1,.9 1 1 0', N: '0 0 0 1,0 1 1 0,1 0 1 1', S: '1 .85 .5 1,.5 1 0 .75,0 .75 1 .28,1 .28 .5 0,.5 0 0 .15', U: '0 1 0 .2,0 .2 .5 0,.5 0 1 .2,1 .2 1 1', E: '0 0 0 1,0 1 .9 1,0 .5 .75 .5,0 0 .9 0', '|': '.5 -.1 .5 1.15' };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', shade: 'stone', seam: 'metal', dark: 'glass', soffit: 'glass', court: 'gravel' } }), { near } = k, S = (n, f) => (near ? n : f);
  const { half: [HU, HV], inset: [I0, I1, I2], fold: Y, roof: R, edge: E } = SPEC;
  /** How far the folded wall stands back from the roof edge at height y. */
  const inset = (y) => (y <= Y ? I0 + (I1 - I0) * y / Y : I1 + (I2 - I1) * (y - Y) / (E - Y));
  /** One front seen from outside (-Z is out, x to the right seen from inside): A = half width, D = distance of the roof edge. */
  const front = (r, A, D, fn) => k.within({ r }, () => {
    const at = (x, y, by = 0) => [x, y, -(D - inset(y)) - by], end = (s) => (y) => s * (A - inset(y)), val = (v, y) => (typeof v === 'function' ? v(y) : v), hint = (y) => [0, y < Y ? .2 : -.35, -1];
    const pane = (mat, a, b, y0, y1, by = 0) => k.quad(mat, at(val(a, y0), y0, by), at(val(b, y0), y0, by), at(val(b, y1), y1, by), at(val(a, y1), y1, by), hint((y0 + y1) / 2));
    fn({ at, pane, L: end(-1), Rr: end(1), D });
  });
  /** Horizontal joints of the granite cladding over a stretch of wall. */
  const joints = (pane, a, b, rows) => { if (near) for (const y of rows) pane('joint', a, b, y - .035, y + .035, .1); };
  const LOW = [1.1, 2.2, 3.3, 4.4, 5.5], HIGH = [7.7, 8.8, 9.9, 11, 12.1];

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.turn * Math.PI / 180 }, () => {
    // ---- Entrance front. In this frame x runs towards the north-west, so x = -u.
    front(Math.PI, HU, HV, ({ at, pane, L, Rr, D }) => {
      const nR = (y) => 7.4 - (Math.max(y, Y) - Y) * .25, nL = (y) => 15.1 + (Math.max(y, Y) - Y) * .4, eA = -12, eB = -4.1, wA = -23.9, wB = -17;
      // lower half
      pane('stone', eB, Rr, 0, Y); pane('stone', wB, eA, 0, Y); pane('stone', wA, wB, 2.9, Y); pane('stone', L, wA, 0, Y);
      // upper half, cut by the wedge before the auditorium
      pane('stone', nL, Rr, Y, E); pane('stone', eB, nR, Y, E); pane('stone', eA, eB, 9.4, E); pane('stone', wB, eA, Y, E); pane('stone', wA, wB, 9.3, E); pane('stone', wA, wB, Y, 6.85); pane('stone', L, wA, Y, E);
      for (const [a, b] of [[eB, Rr], [wB, eA], [L, wA]]) joints(pane, a, b, LOW); joints(pane, wA, wB, LOW.slice(2)); for (const [a, b] of [[nL, Rr], [eB, nR], [wB, eA], [L, wA]]) joints(pane, a, b, HIGH); joints(pane, eA, eB, HIGH.slice(2)); joints(pane, wA, wB, HIGH.slice(2));
      // deep entrance recess with its glass wall and the thin wing over the doors
      const Z = -(D - 9), side = (x, s) => { k.poly('stone', [at(x, 0), at(x, Y), [x, Y, Z], [x, 0, Z]], [s, 0, 0]); k.poly('stone', [at(x, Y), at(x, 9.4), [x, 9.4, Z], [x, Y, Z]], [s, 0, 0]); }; side(eA, 1); side(eB, -1);
      k.quad('soffit', at(eA, 9.4), at(eB, 9.4), [eB, 9.4, Z], [eA, 9.4, Z], [0, -1, 0]); k.quad('glass', [eA, 0, Z], [eB, 0, Z], [eB, 9.4, Z], [eA, 9.4, Z], [0, 0, -1]); k.quad('court', [eA, .1, Z], [eB, .1, Z], [eB, .1, -D + 1], [eA, .1, -D + 1], [0, 1, 0]);
      const tip = [[eB + 1.6, 4.35, -D - .9], [eA - .5, 4.35, -D - 1.6], [eA, 4.2, Z], [eB, 4.2, Z]], low = tip.map(([x, y, z], i) => [x, i < 2 ? 4.15 : 3.6, z]); k.poly('metal', tip, [0, 1, 0]); k.poly('soffit', low, [0, -1, 0]); k.quad('metal', tip[0], tip[1], low[1], low[0], [0, 0, -1]); k.quad('metal', tip[1], tip[2], low[2], low[1], [-1, 0, 0]); k.quad('metal', tip[3], tip[0], low[0], low[3], [1, 0, 0]);
      if (near) { for (const x of [-10, -8, -6]) k.block('seam', [x, 4.7, Z - .1], [.12, 9.4, .2], { skip: 'sbt' }); k.block('seam', [(eA + eB) / 2, 2.9, Z - .1], [eB - eA, .14, .2], { skip: 'swe' }); k.block('seam', [(eA + eB) / 2, 7, Z - .1], [eB - eA, .1, .2], { skip: 'swe' }); }
      // the two strip windows on the right
      const recess = (a, b, y0, y1, deep) => { const z = (y) => at(0, y)[2] + deep; k.quad('glass', [a, y0, z(y0)], [b, y0, z(y0)], [b, y1, z(y1)], [a, y1, z(y1)], [0, 0, -1]); k.quad('soffit', at(a, y1), at(b, y1), [b, y1, z(y1)], [a, y1, z(y1)], [0, -1, 0]); if (y0 > .1) k.quad('shade', at(a, y0), at(b, y0), [b, y0, z(y0)], [a, y0, z(y0)], [0, 1, 0]); for (const [x, s] of [[a, 1], [b, -1]]) k.quad('shade', at(x, y0), at(x, y1), [x, y1, z(y1)], [x, y0, z(y0)], [s, 0, 0]); if (near) for (let x = a + 1.38; x < b - .5; x += 1.38) k.quad('seam', [x - .05, y0, z(y0) - .1], [x + .05, y0, z(y0) - .1], [x + .05, y1, z(y1) - .1], [x - .05, y1, z(y1) - .1], [0, 0, -1]); };
      recess(wA, wB, 6.85, 9.3, .7); recess(wA, wB, 0, 2.9, .7);
      // wedge: upright metal panels, a dark slit, then the slope that runs up to the auditorium
      const m0 = [Y, -(D - I1)], m1 = [9.4, -(D - 3.4)], m2 = [9.9, -(D - 3.8)], m3 = [12.9, -(D - 8)], strip = (mat, p, q, by = 0) => k.quad(mat, [nR(p[0]), p[0] + by, p[1]], [nL(p[0]), p[0] + by, p[1]], [nL(q[0]), q[0] + by, q[1]], [nR(q[0]), q[0] + by, q[1]], [0, .5, -1]);
      strip('metal', m0, m1); strip('dark', m1, m2); strip('metal', m2, m3); if (near) for (let j = 1; j < 6; j++) { const x = (y) => nR(y) + (nL(y) - nR(y)) * j / 6; for (const [p, q] of [[m0, m1], [m2, m3]]) k.quad('seam', [x(p[0]) - .04, p[0] + .05, p[1] - .1], [x(p[0]) + .04, p[0] + .05, p[1] - .1], [x(q[0]) + .04, q[0] + .05, q[1] - .1], [x(q[0]) - .04, q[0] + .05, q[1] - .1], [0, .5, -1]); }
      for (const [f, s] of [[nR, 1], [nL, -1]]) k.poly('seam', [at(f(E), E), at(f(Y), Y), [f(9.4), 9.4, m1[1]], [f(9.9), 9.9, m2[1]], [f(E), E, m3[1]]], [s, .2, 0]);
      // name on the wall
      if (near) 'AGA KHAN MUSEUM | MUSEE AGA KHAN'.split('').forEach((c, i) => { for (const l of (STROKES[c] || '').split(',').filter(Boolean)) { const [x0, y0, x1, y1] = l.split(' ').map(Number), X = (v) => 5.7 - i * .29 - v * .19, p = [X(x0), 2.7 + y0 * .36], q = [X(x1), 2.7 + y1 * .36], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / L * .024, (q[0] - p[0]) / L * .024]; k.poly('dark', [[p[0] - n[0], p[1] - n[1]], [q[0] - n[0], q[1] - n[1]], [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]].map(([x, y]) => at(x, y, .1)), [0, .2, -1]); } });
    });

    // ---- The three other folded fronts.
    const plain = (r, A, D, low, high, extra) => front(r, A, D, (f) => { const { at, pane, L, Rr } = f; for (const [list, y0, y1, rows] of [[low, 0, Y, LOW], [high, Y, E, HIGH]]) { let a = L; for (const [u0, u1, h0, h1] of list) { pane('stone', a, u0, y0, y1); joints(pane, a, u0, rows); if (h0 > y0 + .01) pane('stone', u0, u1, y0, h0); pane('stone', u0, u1, h1, y1); const z = (y) => at(0, y)[2] + .6; k.quad('glass', [u0, h0, z(h0)], [u1, h0, z(h0)], [u1, h1, z(h1)], [u0, h1, z(h1)], [0, 0, -1]); k.quad('soffit', at(u0, h1), at(u1, h1), [u1, h1, z(h1)], [u0, h1, z(h1)], [0, -1, 0]); if (h0 > .1) k.quad('shade', at(u0, h0), at(u1, h0), [u1, h0, z(h0)], [u0, h0, z(h0)], [0, 1, 0]); for (const [x, s] of [[u0, 1], [u1, -1]]) k.quad('shade', at(x, h0), at(x, h1), [x, h1, z(h1)], [x, h0, z(h0)], [s, 0, 0]); if (near) for (let x = u0 + 1.4; x < u1 - .6; x += 1.4) k.quad('seam', [x - .05, h0, z(h0) - .1], [x + .05, h0, z(h0) - .1], [x + .05, h1, z(h1) - .1], [x - .05, h1, z(h1) - .1], [0, 0, -1]); a = u1; } pane('stone', a, Rr, y0, y1); joints(pane, a, Rr, rows); } extra?.(f); });
    plain(Math.PI / 2, HV, HU, [[15, 20.6, 0, 2.9], [22.4, 28, 0, 2.9], [29.8, 35.4, 0, 2.9]], [[32.6, 38.6, 6.85, 9.3]]); // south-east, over the terrace
    plain(0, HU, HV, [[-22, -16.5, 0, 4.2], [14, 17, 0, 2.9]], []); // north-east, service yard
    plain(-Math.PI / 2, HV, HU, [], []); // north-west

    // ---- Roof, its edge, the courtyard and what rises above.
    const ring = rect(HU * 2, HV * 2), lip = rect(HU * 2 - .9, HV * 2 - .9), [cu, cv] = SPEC.court, hole = rect(15, 15, cu, cv);
    const cut = (r, y, mat, holes) => { const x = Math.abs(r[0][0]), z = Math.abs(r[0][1]); k.flat(mat, [[-x, -z], [x, -z], [x, z], [-5.8, z], [-5.8, HV - 8], [-17.66, HV - 8], [-17.66, z], [-x, z]], y, true, holes); };
    cut(lip, R, 'gravel', [hole]);
    { const w = .45, X = HU, Z = HV, strips = [[-X, X, -Z, -Z + w], [-X, -X + w, -Z + w, Z], [X - w, X, -Z + w, Z], [-X + w, -17.66, Z - w, Z], [-5.8, X - w, Z - w, Z]]; for (const [a, b, c, e] of strips) k.flat('shade', [[a, c], [b, c], [b, e], [a, e]], E); k.quad('shade', [-X + w, R, -Z + w], [X - w, R, -Z + w], [X - w, E, -Z + w], [-X + w, E, -Z + w], [0, 0, 1]); k.quad('shade', [-X + w, R, -Z + w], [-X + w, R, Z - w], [-X + w, E, Z - w], [-X + w, E, -Z + w], [1, 0, 0]); k.quad('shade', [X - w, R, -Z + w], [X - w, R, Z - w], [X - w, E, Z - w], [X - w, E, -Z + w], [-1, 0, 0]); for (const [a, b] of [[-X + w, -17.66], [-5.8, X - w]]) k.quad('shade', [a, R, Z - w], [b, R, Z - w], [b, E, Z - w], [a, E, Z - w], [0, 0, -1]); }
    // courtyard: glass walls with a printed lattice, leaning back a little, and a paved floor
    { const top = rect(15, 15, cu, cv), out = rect(20.4, 20.4, cu, cv), H = 13.45; k.walls('stone', out, R, H); k.flat('shade', out, H, true, [top]); k.flat('court', rect(15, 15, cu, cv), .15); for (let f = 0; f < 4; f++) k.within({ x: cu, z: cv, r: f * Math.PI / 2 }, () => { k.quad('lattice', [-7.5, 3, 7.5], [7.5, 3, 7.5], [7.5, H, 7.5], [-7.5, H, 7.5], [0, 0, -1]); k.quad('glass', [-7.5, .15, 7.5], [7.5, .15, 7.5], [7.5, 3, 7.5], [-7.5, 3, 7.5], [0, 0, -1]); if (near) { for (let j = 0; j <= 6; j++) k.block('joint', [-7.5 + j * 2.5, H / 2, 7.42], [.12, H, .14], { skip: 'sbt' }); for (const y of [3, 5.1, 7.2, 9.3, 11.4]) k.block('joint', [0, y, 7.42], [15, .1, .14], { skip: 'swe' }); } }); if (near) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) k.flat('dark', circle(.8, 4, cu + i * 4.4, cv + j * 4.4), .26); }
    // auditorium: a tall faceted hexagon in pale metal
    { const [au, av] = SPEC.auditorium, X = au, Z = av, hex = (a, b, c) => [[X - b, Z - c], [X + b, Z - c], [X + a, Z], [X + b, Z + c], [X - b, Z + c], [X - a, Z]], lo = hex(10.4, 5.9, 10.75), mid = hex(5.7, 2.9, 5.1), y0 = 12.55, y1 = 18.5, y2 = 19.8; k.loft('metal', lo, y0, mid, y1); k.spire('metal', mid, y1, y2, [X, Z]);
      const rib = (p, a, q, b, w = .09) => { const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, n = [-dz / l * w, dx / l * w]; k.quad('seam', [p[0] - n[0], a + .12, p[1] - n[1]], [p[0] + n[0], a + .12, p[1] + n[1]], [q[0] + n[0], b + .12, q[1] + n[1]], [q[0] - n[0], b + .12, q[1] - n[1]], [p[0] - X, 6, p[1] - Z]); };
      if (near) for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; for (const t of [0, .25, .5, .75]) { const f = (r) => [r[i][0] + (r[j][0] - r[i][0]) * t, r[i][1] + (r[j][1] - r[i][1]) * t]; rib(f(lo), y0, f(mid), y1, t ? .05 : .12); if (!t) rib(f(mid), y1, [X, Z], y2, .1); } } }
    // top-lit gallery, glass lanterns and roof lights
    { const g = rect(29.4, 15.4, -2.65, -31.8), h = rect(27.8, 13.8, -2.65, -31.8), i = rect(26.6, 12.6, -2.65, -31.8); k.loft('stone', g, R, h, 15.35); k.flat('shade', h, 15.35, true, [i]); k.walls('shade', i.slice().reverse(), 14.6, 15.35, null, { keep: true }); k.flat('gravel', i, 14.6); }
    { const g = rect(8, 7.6, 19.6, 34), h = rect(8.3, 7.9, 19.6, 34); k.walls('lattice', g, R, 15); k.prism('metal', h, 15, 15.2, { top: false }); k.spire('stone', h, 15.2, 15.7); if (near) for (let f = 0; f < 4; f++) k.within({ x: 19.6, z: 34, r: f * Math.PI / 2 }, () => { const D = f % 2 ? 4 : 3.8, W = f % 2 ? 3.8 : 4; for (const x of [-1, -.33, .33, 1]) k.block('seam', [x * W, 13.75, -D], [.12, 2.5, .2], { skip: 'sbt' }); }); }
    { const c = [-3.1, 11.4]; k.walls('lattice', circle(2.7, 8, ...c), R, 13.4); k.band('shade', circle(2.7, 8, ...c), 13.2, 13.45, .1, { under: true, lid: true }); k.spire('lattice', circle(2.7, 8, ...c), 13.45, 14.6, c); }
    for (const v of [-10.8, -1.4, 7.6]) { const c = [23.6, v], h = circle(3, 6, ...c, Math.PI / 6); k.prism('stone', h, R, 13.6, { top: false }); k.spire('shade', h, 13.6, 15, c); k.block('stone', [26.9, 13.3, v], [3.6, 1.7, 3.2]); if (near) { k.spire('lattice', circle(1.3, 6, ...c, Math.PI / 6), 14.55, 15.15, c); k.poly('glass', [[28.75, 12.9, v - 1.3], [28.75, 12.9, v + 1.3], [28.75, 13.9, v + 1.3], [28.75, 13.9, v - 1.3]], [1, 0, 0]); } }
    for (const u of [-13.1, -5.8, 1.5, 8.8]) { k.block('stone', [u, 13, -40.4], [2.8, 1.1, 2.6]); k.poly('glass', [[u - 1.1, 13.56, -41.5], [u + 1.1, 13.56, -41.5], [u + 1.1, 13.62, -39.4], [u - 1.1, 13.62, -39.4]], [0, 1, 0]); }
  });
  return k.finish();
}
