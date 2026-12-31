import { masonry, rect, circle, bays, outward, offset } from './koifhus-colmar-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { brown: 'quoin', brick: 'quoin', bronze: 'timber' }, far: { void: 'glass', bronze: 'timber', brown: 'brick', render2: 'render', glazeRoof: 'glaze', white: 'trim', quoin: 'trim', brace: 'timber', flower: 'trim', copper: 'glaze' } }), { near } = k, deg = Math.PI / 180;

  /** Roof facets of a rectangle with ridge along X, tiled in glazed lozenges. */
  const tiled = (w, d, y0, h, hipW, hipE, pitch = 1.7) => {
    k.roof('tile', w, d, y0, h, { hipW, hipE });
    const X = w / 2, Z = d / 2, r0 = [-X + hipW, y0 + h, 0], r1 = [X - hipE, y0 + h, 0], A = [-X, y0, -Z], B = [X, y0, -Z], C = [X, y0, Z], D = [-X, y0, Z], p = near ? pitch : pitch * 2, s = near ? .17 : .36;
    k.lozenges('glaze', [A, B, r1, r0], p, s); k.lozenges('glaze', [C, D, r0, r1], p, s); if (hipW) k.lozenges('glaze', [D, A, r0], p, s); if (hipE) k.lozenges('glaze', [B, C, r1], p, s);
    if (near) {  k.block('glaze', [(r0[0] + r1[0]) / 2, y0 + h + .02, 0], [r1[0] - r0[0], .3, .34]); }
  };
  /** Small roof dormer facing -Z, foot at (x, y, z). */
  const dormer = (x, y, z) => { k.block('timber', [x, y + .65, z + .7], [1, 1.3, 1.4], { skip: 'bst' }); if (near) k.quad('glass', [x - .32, y + .25, z - .02], [x + .32, y + .25, z - .02], [x + .32, y + 1.05, z - .02], [x - .32, y + 1.05, z - .02], [0, 0, -1]); k.within({ x, z: z + .75 }, () => { k.poly('tile', [[-.8, y + 1.25, -1], [.8, y + 1.25, -1], [0, y + 2.1, -.55]], [0, .4, -1]); for (const s of [-1, 1]) k.quad('glaze', [s * .8, y + 1.25, -1], [0, y + 2.1, -.55], [0, y + 2.1, 1.1], [s * .8, y + 1.25, .9], [s, 1, 0]); }); };
  const win = (u, w, y0, y1, mull = 1) => ({ u, w, y0, y1, mull, depth: .3, side: 'trim' });

  // ---- Main hall: 33.6 x 15.6 m. X runs from the clock end (north-west) to the south-east, +Z is the long south-west front.
  k.within({ x: -7.65, z: 8.45, r: 35.9 * deg }, () => {
    const W = 33.4, D = 15.5, X = W / 2, Z = D / 2, SILL = 6.95, HEAD = 9.15, CORNICE = 10.15, body = rect(W, D);
    const upper = (list) => list.flatMap(([u0, n]) => Array.from({ length: n }, (_, i) => win(u0 + (i + .5) * 1.18, .88, SILL, HEAD, 0)));
    const faces = [
      { a: [X, Z], c: [-X, Z], list: [{ u: 6.5, w: 3.5, y0: 0, y1: 5, arch: true, depth: .7, glass: 'timber', keepDepth: true, portal: 1 }, win(9.9, 1.1, 0, 2.5, 0), ...[2.6, 13, 20.2, 23.2, 26.6, 30.6].map((u) => win(u, 1.45, 1.5, 3.9)), ...upper([[1.3, 11], [16.1, 3], [21.6, 4], [28.2, 3]])] },
      { a: [-X, Z], c: [-X, -Z], list: [...[2.4, 6, 9.5, 13.1].map((u) => win(u, 1.6, 1.3, 4)), ...upper([[.7, 12]])] },
      { a: [X, -Z], c: [X, Z], list: [...[2.6, 6.2, 9.6, 13].map((u) => win(u, 1.5, 1.5, 3.9)), ...upper([[1.4, 5], [8.8, 4]])] },
      { a: [-X, -Z], c: [X, -Z], list: [{ u: 27.4, w: 3.8, y0: 0, y1: 5.2, arch: true, depth: .7, glass: 'timber', keepDepth: true, portal: 1 }, win(24, 1.15, 0, 2.6, 0), ...[2.4, 31.1].map((u) => win(u, 1.6, 1.4, 3.9)), ...upper([[1.2, 6], [19.6, 1], [22.6, 8]])] },
    ];
    for (const { a, c, list } of faces) {
      k.wall('render', a, c, 0, CORNICE, list, { left: true });
      if (near) k.surround('trim', a, c, list.filter((o) => o.y0 < 6 && !o.portal), .22, .1, { left: true, jambs: true });
      for (const o of list.filter((q) => q.portal)) { k.surround('trim', a, c, [o], .55, .22, { left: true, jambs: true, steps: near ? 10 : 5 }); }
    }
    // Sill and head courses tie the first-floor windows into one band; corner quoins in red sandstone.
    if (near) { k.band('trim', body, SILL - .3, SILL - .02, .12); k.band('trim', body, HEAD + .02, HEAD + .26, .12); }
    for (const [x, z] of [[-X, -Z], [X, -Z], [X, Z], [-X, Z]]) if (near) for (let i = 0; i < 11; i++) { const l = i % 2 ? .85 : .55; k.block('quoin', [x - Math.sign(x) * (l / 2 - .1), .45 + i * .62, z - Math.sign(z) * (.35 - .1)], [l, .56, .7], { skip: 'bt' }); }
    // Moulded cornice and the openwork stone balustrade that hides the foot of the roof.
    k.band('trim', body, CORNICE, CORNICE + .45, .45, { under: true });
    const line = offset(body, .22), BT = CORNICE + 1.75; k.flat('trim', offset(body, .3), CORNICE + .44);
    line.forEach((p, i) => { const q = line[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), r = Math.atan2(q[1] - p[1], q[0] - p[0]); k.within({ x: p[0], z: p[1], r }, () => {
      k.block('trim', [L / 2, BT - .1, 0], [L, .22, .3], { skip: '' }); k.block('trim', [L / 2, CORNICE + .53, 0], [L, .18, .26], { skip: 'b' });
      if (near) { const n = Math.round(L / .62); for (let j = 0; j < n; j++) k.block('trim', [(j + .5) * L / n, CORNICE + 1.08, 0], [.17, .94, .16], { skip: 'bt' }); } else for (const s of [1, -1]) k.quad('trim', [0, CORNICE + .6, .05 * -s], [L, CORNICE + .6, .05 * -s], [L, BT - .2, .05 * -s], [0, BT - .2, .05 * -s], [0, 0, -s]);
      // Pierced polygonal bay standing out over the corner.
      const o = (r) => outward(circle(r, 8, 0, 0, Math.PI / 8)); if (near) k.loft('trim', o(.7), CORNICE - .35, o(1.2), CORNICE + .42);
      k.prism('trim', o(1.25), CORNICE + .42, CORNICE + .64, { bottom: true }); k.prism('trim', o(1.25), BT - .18, BT + .08, { bottom: true });
      if (near) for (let j = 0; j < 16; j++) { const t = (j + .5) * Math.PI / 8; k.block('trim', [1.08 * Math.cos(t), CORNICE + 1.1, 1.08 * Math.sin(t)], [.17, .94, .17], { skip: 'bt' }); } else k.walls('trim', o(1.08), CORNICE + .64, BT - .18);
    }); });
    // Steep hipped roof in green lozenges.
    k.within({}, () => { const y0 = CORNICE + .5, w = W - 1.2, d = D - 1.2, h = SPEC.ridge - y0, hw = 7.6, he = 6.6;
      tiled(w, d, y0, h, hw, he);
      const back = d / 2, slope = back / h, row = 2.3, zAt = back - row * slope;
      for (const s of [0, 1]) k.within({ r: s ? Math.PI : 0 }, () => { for (const x of [-10.5, -5, .5, 6, 11]) dormer(x, y0 + row - .1, -zAt - .15); });
      k.within({ r: -Math.PI / 2 }, () => { const e = hw / h; for (const x of [-3, 3]) if (near) dormer(x, y0 + row - .1, -(w / 2 - row * e) - .15); });
      k.block('brick', [3.2, SPEC.ridge + .4, -.9], [.8, 3, .8]);
      // Clock turret on the north-west end of the ridge: dials, louvred bell stage, copper cap and vane.
      const cx = -w / 2 + hw + .7, R = SPEC.ridge;
      k.block('copper', [cx, R + .5, 0], [2.1, 2.9, 2.1]);
      for (let i = 0; i < 4; i++) k.within({ x: cx, r: i * Math.PI / 2 }, () => { k.poly('white', circle(.78, near ? 14 : 8).map(([a, b]) => [a, R + .95 + b, -1.16]), [0, 0, -1]); if (near) { k.block('timber', [0, R + 1.18, -1.22], [.09, .5, .04], { skip: 's' }); k.block('timber', [.16, R + .95, -1.22], [.36, .08, .04], { skip: 's' }); } });
      k.block('copper', [cx, R + 2.1, 0], [2.7, .3, 2.7], { skip: '' });
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.block('copper', [cx + sx * .85, R + 3, sz * .85], [.24, 1.5, .24], { skip: 'bt' });
      k.lathe('bronze', cx, 0, [[.62, R + 2.45], [.5, R + 2.7], [.32, R + 3.2], [0, R + 3.35]], near ? 8 : 5);
      k.block('copper', [cx, R + 3.8, 0], [2.9, .2, 2.9], { skip: '' }); k.spire('copper', rect(2.7, 2.7, cx, 0), R + 3.9, R + 5.2); k.lathe('copper', cx, 0, [[.09, R + 5], [.04, R + 6.9], [0, R + 7]], 4);
    });
  });

  // ---- North wing with its passage arches: ridge 14 m, timber gallery on the east.
  const wing = Math.atan2(11, -3.4);
  k.within({ x: 2.35, z: -5.6, r: wing }, () => { // X runs south, +Z faces west, -Z faces east
    const L = 18.5, D = 8.7, X = L / 2, Z = D / 2, EAVE = 8.35;
    const arches = (n, w, y1) => bays(n, 2.2, L - 1.6, { w, y0: 0, y1, arch: true, depth: .9, glass: 'void', side: 'trim', keepDepth: true });
    const east = [...arches(4, 3.1, 3.7), ...bays(5, 1.4, L - 1, { w: 1.5, y0: 5.3, y1: 7.5, mull: 1, side: 'trim', depth: .25 })], west = [...bays(2, 10.3, 15.3, { w: 1.7, y0: 0, y1: 3, arch: true, depth: .9, glass: 'void', side: 'trim', keepDepth: true }), win(16.5, 1.3, 1.2, 3), ...bays(6, 1, L - .8, { w: 1.35, y0: 5.2, y1: 7.5, mull: 1, side: 'trim', depth: .28 })];
    k.wall('render', [-X, -Z], [X, -Z], 0, EAVE, east); k.wall('render', [X, Z], [-X, Z], 0, EAVE, west, { left: true });
    if (near) k.surround('trim', [X, Z], [-X, Z], west.filter((o) => !o.arch), .18, .1, { left: true, jambs: true });
    const G = 1.75, y0 = EAVE - .3; // the roof runs out over the gallery
    const ridge = 14.1, zE = -Z - G, zW = Z + .55, A = [-X, y0 - .35, zE], B = [X, y0 - .35, zE], C = [X, y0, zW], E = [-X, y0, zW], r0 = [-X, ridge, .2], r1 = [X, ridge, .2];
    k.quad('tile', A, B, r1, r0, [0, 1, -.5]); k.quad('tile', E, C, r1, r0, [0, 1, .5]); k.lozenges('glaze', [A, B, r1, r0], near ? 1.7 : 3.4, near ? .17 : .36); k.lozenges('glaze', [C, E, r0, r1], near ? 1.7 : 3.4, near ? .17 : .36);
    k.quad('timber', A, B, [X, y0, -Z], [-X, y0, -Z], [0, -1, 0]); k.quad('timber', E, C, [X, y0, Z], [-X, y0, Z], [0, -1, 0]);
    k.block('timber', [0, 4.55, -Z - G / 2], [L, .35, G], { skip: 's' }); k.block('timber', [0, 5.75, -Z - G + .1], [L, .16, .2], { skip: '' });
    if (near) for (let x = -X + .3; x < X; x += .42) k.block('timber', [x, 5.2, -Z - G + .1], [.11, .95, .1], { skip: 'bt' }); else k.quad('timber', [-X, 4.7, -Z - G + .1], [X, 4.7, -Z - G + .1], [X, 5.7, -Z - G + .1], [-X, 5.7, -Z - G + .1], [0, 0, -1]);
    for (let i = 0; i <= 4; i++) k.block('timber', [-X + .2 + i * (L - .4) / 4, 6.75, -Z - G + .12], [.24, 1.9, .24], { skip: 'bt' });
    if (near) for (let i = 0; i < 4; i++) { k.block('flower', [-X + 2.5 + i * 4.5, 5.55, -Z - G - .12], [3.6, .42, .3], { skip: '' }); k.lathe('trim', -X + .6 + i * 4.4, -Z - G + .3, [[.24, 0], [.2, 4]], 8); }
    for (const x of near ? [-5, 0, 5] : [0]) { dormer(x, 9.6, zE + 2.05); k.within({ r: Math.PI }, () => dormer(x, 9.6, -zW + 1.35)); }
    // Outside stair on the west: it climbs from the gabled house to an arched landing, under one long tiled canopy.
    const S = -X + 8.2; k.wall('render', [S + 1.8, Z + 2.6], [S - 1.8, Z + 2.6], 0, 4.4, [{ u: 1.8, w: 2.1, y0: 0, y1: 3.3, arch: true, depth: .8, glass: 'void', side: 'trim', keepDepth: true }]); for (const s of [-1, 1]) k.quad('render', [S + s * 1.8, 0, Z], [S + s * 1.8, 0, Z + 2.6], [S + s * 1.8, 4.4, Z + 2.6], [S + s * 1.8, 4.4, Z], [s, 0, 0]); k.quad('trim', [S - 1.8, 4.4, Z], [S + 1.8, 4.4, Z], [S + 1.8, 4.4, Z + 2.6], [S - 1.8, 4.4, Z + 2.6], [0, 1, 0]);
    const steps = near ? 10 : 4; for (let i = 0; i < steps; i++) { const h = 4.2 * (1 - (i + .5) / steps); k.block('trim', [S - 1.8 - (i + .5) * 5.6 / steps, h / 2, Z + 1.75], [5.6 / steps, h, 1.7], { skip: 'eb' }); }
    if (near) for (const e of [1, -1]) k.quad('trim', [S - 1.8, 5.05, Z + 2.62 + e * .06], [S - 1.8, 5.4, Z + 2.62 + e * .06], [S - 7.2, 1.2, Z + 2.62 + e * .06], [S - 7.2, .85, Z + 2.62 + e * .06], [0, 0, e]);
    for (const [x, y] of [[S - 1.55, 4.4], [S + 1.55, 4.4], [S - 7.3, 0]]) k.lathe('trim', x, Z + 2.35, [[.2, y], [.17, 7.4]], near ? 8 : 4);
    if (near) { k.block('trim', [S, 5.35, Z + 2.5], [3.4, .16, .2], { skip: '' }); for (let i = 0; i < 9; i++) k.block('trim', [S - 1.4 + i * .35, 4.83, Z + 2.5], [.13, .88, .13], { skip: 'bt' }); }
    k.within({ x: -X + 5.25, z: Z + 1.35 }, () => { const h = 5.25; k.block('timber', [0, 7.5, 0], [2 * h, .24, 3.5], { skip: '' }); k.poly('glazeRoof', [[-h, 7.62, 1.85], [h, 7.62, 1.85], [h - 1.2, 9.3, -1.35], [-h, 9.3, -1.35]], [0, 1, 1]); k.poly('glazeRoof', [[h, 7.62, 1.85], [h - 1.2, 9.3, -1.35], [h, 7.62, -1.35]], [1, .8, 0]); });
  });

  // ---- House with a scrolled west gable and a straight coped east one, closing the wing to the north.
  k.within({ x: 5.6, z: -17.8, r: 27.4 * deg }, () => {
    const L = 12.7, D = 9.2, X = L / 2, Z = D / 2, EAVE = 10, RIDGE = 16.6;
    const lower = (n, L2) => [...bays(n, .5, L2 - .5, { w: 2.1, y0: .3, y1: 3.4, arch: true, depth: .35, side: 'trim' }), ...bays(n, .5, L2 - .5, { w: 1.5, y0: 5, y1: 7.3, arch: .5, mull: 1, depth: .3, side: 'trim' })];
    for (const s of [0, 1]) k.within({ r: s ? Math.PI : 0 }, () => k.wall('render', [-X, -Z], [X, -Z], 0, EAVE, lower(3, L)));
    for (const s of [0, 1]) k.within({ r: s ? Math.PI : 0 }, () => {
      const TOP = RIDGE + 1.1, prof = []; // right-hand side up, then mirrored down
      if (s) prof.push([D, EAVE + .5], [Z + .5, TOP - .7], [Z + .5, TOP]);
      else for (let i = 0, m = 3, c = near ? 5 : 3; i < m; i++) { const w = (Z - .5) / m, h = (TOP - EAVE) / m; prof.push([D - i * w, EAVE + i * h + .45]); for (let j = 1; j <= c; j++) { const t = j / c * Math.PI / 2; prof.push([D - i * w - w * Math.sin(t), EAVE + i * h + .45 + (h - .45) * (1 - Math.cos(t))]); } }
      const left = prof.map(([u, y]) => [D - u, y]).reverse(), list = [...lower(2, D), ...bays(2, 1.6, D - 1.6, { w: 1.1, y0: 9, y1: 10.8, mull: 1, depth: .3, side: 'trim' }), { u: Z, w: 1, y0: 12.6, y1: 14.1, mull: 1, depth: .3, side: 'trim' }];
      k.wall('render', [-X, Z], [-X, -Z], 0, EAVE, list, { top: [...prof, ...left] });
      // back of the parapet and its coping
      const outline = [...prof, ...left], at = (u, y, d) => [-X + d, y, Z - u], T = .42;
      k.poly('render', [[D, EAVE], ...outline, [0, EAVE]].map(([u, y]) => at(u, y, T)), [1, 0, 0], tri([[D, EAVE], ...outline, [0, EAVE]]));
      outline.concat([]).forEach((p, i) => { const q = i ? outline[i - 1] : [D, EAVE]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < .02) return; const upright = Math.abs(p[0] - q[0]) < .01, side = p[0] + q[0] > 2 * Z + .01 ? -1 : p[0] + q[0] < 2 * Z - .01 ? 1 : 0; k.quad(upright ? 'render' : 'trim', at(q[0], q[1], 0), at(p[0], p[1], 0), at(p[0], p[1], T), at(q[0], q[1], T), upright ? [0, 0, side] : [0, 1, side * .6]); });
      k.quad('render', at(0, EAVE, 0), at(0, outline.at(-1)[1], 0), at(0, outline.at(-1)[1], T), at(0, EAVE, T), [0, 0, 1]);
    });
    k.roof('brown', L - .9, D + .9, EAVE - .3, RIDGE - EAVE + .3); k.flat('timber', rect(L - .9, D + .9), EAVE - .3, false);
    k.block('brick', [2.5, RIDGE + .3, 1.2], [.9, 2.6, .7]);
  });

  // ---- Octagonal stair turret in the angle of hall and wing: stone foot, half-timbered top, helmet of glazed tiles.
  k.within({ x: 6.1, z: 3.6 }, () => {
    const o = circle(1.75, 8, 0, 0, Math.PI / 8), top = circle(2.05, 8, 0, 0, Math.PI / 8);
    k.walls('render', outward(o), 0, 8.7, (i) => (near && i % 2 ? [{ u: .67, w: .5, y0: 3 + (i % 4), y1: 4.2 + (i % 4), depth: .2 }] : []));
    k.loft('timber', outward(o), 8.7, outward(top), 9.1); k.walls('render2', outward(top), 9.1, 11.2, (i) => [{ u: .78, w: .62, y0: 9.95, y1: 10.95, depth: .1 }]);
    if (near) outward(top).forEach((p, i, r) => { const q = r[(i + 1) % 8], a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: a }, () => { k.block('brace', [0, 10.15, -.02], [.22, 2.1, .22], { skip: 'bt' }); k.block('brace', [L / 2, 9.75, -.05], [L - .2, .14, .1], { skip: 's' }); k.block('brace', [L / 2, 11.1, -.05], [L - .2, .18, .1], { skip: 's' }); }); });
    k.lathe('glazeRoof', 0, 0, [[2.45, 11.1], [2.2, 11.6], [1.75, 12.5], [1.35, 13.1], [.5, 13.9], [.12, 14.3], [.06, 15.6], [0, 15.7]], 8, { facet: true, from: Math.PI / 8 }); k.flat('timber', outward(circle(2.45, 8, 0, 0, Math.PI / 8)), 11.1, false, [[...outward(top)].reverse()]);
  });
  return k.finish();
}
/** Triangulation of a mirrored gable outline: one strip per pair of points. */
function tri(points) { const n = points.length, out = []; for (let i = 0; i < n / 2 - 1; i++) out.push([i, i + 1, n - 1 - i], [i + 1, n - 2 - i, n - 1 - i]); return out; }
