import { masonry, circle, bays, outward, offset } from './maison-pfister-colmar-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the corner of Rue Mercière and Rue des Marchands is (0, 0). The short front faces +Z
// (x from -9.4 to 0), the long gallery side faces +X (z from -12.2 to 0), ridge parallel to Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { plaster: 'render', fresco2: 'fresco', tile2: 'tile', copper: 'glaze', shop: 'glass' } }), { near } = k;
  const W = 9.4, D = 12.2, F1 = 3.75, F2 = 6.95, EAVE = 10.1, RIDGE = 18.4, XR = -4.75, G = 1.15, N = -D + .5; // the gallery stops short of the neighbour's wall
  const win = (u, w, y0, y1, mull = 1) => ({ u, w, y0, y1, mull, depth: .25, side: 'sand' });

  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    const front = [[0, 0], [-W, 0]], side = [[0, -D], [0, 0]];
    // Ground floor: segmental shop arches round the corner, a door by the stair tower.
    const shop = (u, w = 1.9) => ({ u, w, y0: 0, y1: 3, arch: .75, depth: .45, side: 'sand', glass: 'shop', keepDepth: true });
    const doors = [shop(2.55, 1.9), { u: 8.6, w: 1.1, y0: 0, y1: 2.5, glass: 'wood', depth: .25, side: 'sand' }];
    k.wall('render', ...front, 0, F1, doors); k.wall('render', ...side, 0, F1, [...[1.9, 4.4, 6.9].map((u) => shop(u, 1.8)), shop(9.6, 1.9)]);
    if (near) { k.surround('sand', ...front, doors, .25, .1, { jambs: true }); k.surround('sand', ...side, [1.9, 4.4, 6.9].map((u) => shop(u, 1.8)).concat(shop(9.6)), .25, .1, { jambs: true }); }
    // First floor: painted panels between grouped windows. Second floor stands behind the gallery.
    const f1 = [win(2.9, 1.7, 4.7, 6.3, 1)], s1 = [...bays(5, .5, D - 1.5, win(0, 1.35, 4.7, 6.3, 1))];
    k.wall('fresco', ...front, F1, F2, f1); k.wall('fresco', ...side, F1, F2, s1);
    k.surround('sand', ...front, f1, .2, .1, { jambs: true }); if (near) k.surround('sand', ...side, s1, .2, .1, { jambs: true });
    const f2 = [win(3, 1.8, 7.75, 9.3, 1)], s2 = bays(4, .6, D - 1.6, win(0, 1.5, 7.75, 9.3, 1));
    // Front rises as a gable; its opposite end is plain.
    const KX = .35, KY = EAVE + 1.9, KE = EAVE + 1.58; // the street-side slope kicks out near its foot, and so do the gables
    k.wall('render', ...front, F2, EAVE + .35, [...f2, win(3.6, 1.15, 11.6, 13), win(5.5, .8, 14.6, 15.7, 0)], { top: [[W, EAVE + .35], [-XR, RIDGE + .35], [KX, KY], [0, KE]] }); k.wall('render', ...side, F2, EAVE, s2);
    k.wall('render', [-W, -D], [0, -D], 0, EAVE + .35, [win(2.8, 1.2, 4.7, 6.3), win(6.2, 1.2, 4.7, 6.3), win(2.8, 1.2, 7.7, 9.2), win(6.2, 1.2, 7.7, 9.2)], { top: [[W, KE], [W - KX, KY], [W + XR, RIDGE + .35], [0, EAVE + .35]] });
    k.wall('render', [-W, 0], [-W, -D], 0, EAVE, []);
    // Gable parapets: inner face, coping.
    for (const [z, s] of [[0, 1], [-D, -1]]) { const T = .38, pts = [[-W, EAVE + .35], [XR, RIDGE + .35], [-KX, KY], [0, KE]]; k.quad('render', [0, EAVE, z + s * .1], [0, EAVE, z - s * T], [0, KE, z - s * T], [0, KE, z + s * .1], [1, 0, 0]); k.poly('render', [[-W, EAVE, z - s * T], [0, EAVE, z - s * T], ...[...pts].reverse().map(([x, y]) => [x, y, z - s * T])], [0, 0, -s]); for (let i = 0; i < 3; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; k.quad('sand', [x0, y0, z + s * .1], [x1, y1, z + s * .1], [x1, y1, z - s * T], [x0, y0, z - s * T], [i ? 1 : -1, .6, 0]); if (near) k.quad('sand', [x0, y0 - .28, z + s * .1], [x1, y1 - .28, z + s * .1], [x1, y1, z + s * .1], [x0, y0, z + s * .1], [0, 0, s]); } }
    // Steep tiled roof with a gentler skirt carried out over the side gallery.
    const zf = -.38, zb = -D + .38, kick = [-.35, EAVE + 1.55], eave = [G + .45, EAVE - .25];
    k.quad('tile', [XR, RIDGE, zf], [XR, RIDGE, zb], [kick[0], kick[1], zb], [kick[0], kick[1], zf], [1, .6, 0]); k.quad('tile', [XR, RIDGE, zf], [XR, RIDGE, zb], [-W - .25, EAVE - .1, zb], [-W - .25, EAVE - .1, zf], [-1, .6, 0]);
    k.quad('tile', [kick[0], kick[1], N], [kick[0], kick[1], -1.1], [eave[0], eave[1], -1.1], [eave[0], eave[1], N], [1, 1, 0]);
    // The skirt hips down behind the oriel spire instead of running through it.
    { const K = [kick[0], kick[1], -1.1], V = [eave[0], eave[1], -1.1], M = [.1, EAVE + 1, .02]; k.poly('tile', [K, V, M], [1, 1, 0]); k.poly('tile', [M, V, [eave[0], eave[1], G + .45]], [1, 1, 0]); k.poly('tile', [K, M, [kick[0], kick[1], zf]], [1, 1, 0]); }
    k.quad('wood', [0, EAVE - .45, N], [0, EAVE - .45, 0], [eave[0], eave[1] - .12, G], [eave[0], eave[1] - .12, N], [0, -1, 0]); k.quad('wood', [eave[0], eave[1] - .12, N], [eave[0], eave[1] - .12, G + .1], [eave[0], eave[1], G + .1], [eave[0], eave[1], N], [1, 0, 0]);
    for (const [z, d] of [[N, -1]]) k.poly('wood', [[0, EAVE - .45, z], [eave[0], eave[1] - .12, z], [eave[0], eave[1], z], [kick[0], kick[1], z]], [0, 0, d]);
    // Pent roof over the front gallery, from the stair tower to the corner.
    const xt = -4.3; k.quad('tile', [xt, EAVE + 1, .02], [.1, EAVE + 1, .02], [eave[0], eave[1], G + .45], [xt, eave[1], G + .45], [0, 1, 1]); k.quad('wood', [xt, EAVE - .45, 0], [0, EAVE - .45, 0], [eave[0], eave[1] - .12, G + .45], [xt, eave[1] - .12, G + .45], [0, -1, 0]); k.quad('wood', [xt, eave[1] - .12, G + .45], [eave[0], eave[1] - .12, G + .45], [eave[0], eave[1], G + .45], [xt, eave[1], G + .45], [0, 0, 1]);
    // Dormers on the long slope.
    for (const z of near ? [-3.2, -8.6] : [-6]) k.within({ x: -1.35, z, r: Math.PI / 2 }, () => { k.block('render', [0, 13.6, .7], [1.2, 1.5, 1.6], { skip: 'bst' }); k.quad('glass', [-.35, 13.2, -.13], [.35, 13.2, -.13], [.35, 14.1, -.13], [-.35, 14.1, -.13], [0, 0, -1]); for (const s of [-1, 1]) k.quad('tile', [s * .85, 14.25, -.35], [0, 15.1, -.35], [0, 15.1, 1.2], [s * .85, 14.25, 1.2], [s, 1, 0]); k.poly('wood', [[-.85, 14.25, -.35], [.85, 14.25, -.35], [0, 15.1, -.35]], [0, 0, -1]); });

    // Timber gallery: deck on brackets, balustrade, posts and braces, on both streets.
    const gallery = (L, posts, corner) => { // frame: runs along +X from 0 to L, outward -Z
      k.block('wood', [L / 2, F2 - .12, -G / 2], [L, .34, G], { skip: 's' }); k.block('wood', [L / 2, F2 + 1.12, -G + .08], [L, .16, .2], { skip: '' }); k.block('wood', [L / 2, EAVE - .52, -G + .1], [L, .22, .22], { skip: '' });
      if (near) for (let i = 0, n = Math.round(L / .36); i < n; i++) k.lathe('wood', (i + .5) * L / n, -G + .08, [[.04, F2 + .05], [.085, F2 + .4], [.04, F2 + .75], [.06, F2 + 1.04]], 4); else k.quad('wood', [0, F2 + .05, -G + .08], [L, F2 + .05, -G + .08], [L, F2 + 1.04, -G + .08], [0, F2 + 1.04, -G + .08], [0, 0, -1]);
      for (let i = 0; i < posts; i++) { const x = .12 + i * (L - .24) / (posts - 1); k.block('wood', [x, (F2 + EAVE) / 2 - .2, -G + .1], [.2, EAVE - F2 - .7, .2], { skip: 'bt' }); if (near && i !== corner) for (const [y, d, h] of [[F2 - .5, .72, .42], [F2 - .88, .4, .36]]) k.block('wood', [x, y, -d / 2], [.24, h, d], { skip: 'st' }); }
      if (near) for (let i = 0; i < posts - 1; i++) { const x0 = .22 + i * (L - .24) / (posts - 1), x1 = .02 + (i + 1) * (L - .24) / (posts - 1); for (const [xa, s] of [[x0, 1], [x1, -1]]) k.quad('wood', [xa, EAVE - 1.25, -G + .06], [xa, EAVE - .63, -G + .06], [xa + s * .7, EAVE - .63, -G + .06], [xa + s * .55, EAVE - .63, -G + .06], [0, 0, -1]); }
    };
    k.within({ x: -1, z: 0, r: Math.PI }, () => gallery(3.35, 3, 0)); k.within({ x: 0, z: N, r: Math.PI / 2 }, () => gallery(-N - 1, near ? 7 : 4, near ? 6 : 3));

    // Corner oriel: corbelled foot, two storeys on five sides, green tiled spire.
    k.within({ x: .28, z: .28 }, () => {
      const oct = (r) => outward(circle(r, 8, 0, 0, Math.PI / 8)), R = 1.5, O = oct(R), P = oct(R + .12);
      k.lathe('oriel', 0, 0, [[.16, 1.7], [.4, 2.2], [.62, 2.45], [1, 3], [1.55, 3.45]], 8, { from: Math.PI / 8, facet: true });
      k.prism('oriel', P, 3.45, 3.65, { bottom: true }); k.walls('oriel', O, 3.65, 4.6);
      k.walls('oriel', O, 4.6, 6.35, () => [{ u: .575, w: .72, y0: 4.72, y1: 6.2, depth: .16, mull: 0 }]); k.prism('oriel', P, 6.35, 6.6, { bottom: true });
      k.walls('fresco2', O, 6.6, 7.5); k.prism('wood', P, 7.5, 7.7, { bottom: true });
      if (near) O.forEach((p, i) => { const q = O[(i + 1) % 8]; for (let j = 1; j < 4; j++) k.lathe('wood', p[0] + (q[0] - p[0]) * j / 4, p[1] + (q[1] - p[1]) * j / 4, [[.05, 7.7], [.09, 8], [.05, 8.35]], 4); }); else k.walls('wood', offset(O, -.1), 7.7, 8.35);
      O.forEach((p) => k.block('wood', [p[0] * .94, 8.75, p[1] * .94], [.18, 2.1, .18], { skip: 'bt' })); k.prism('wood', P, 8.35, 8.5, { bottom: true });
      k.prism('wood', oct(R + .5), 9.72, 9.95, { bottom: true });
      k.lathe('glaze', 0, 0, [[2.02, 9.95], [1.32, 10.3], [1.02, 10.85], [.62, 12.2], [.3, 13.7]], 8, { from: Math.PI / 8, facet: true }); k.lathe('copper', 0, 0, [[.3, 13.7], [.1, 14.75], [.26, 14.95], [.24, 15.15], [0, 15.35]], near ? 6 : 4);
    });
    // Stair tower: plain octagon with stepped slit windows, half-timbered lookout, tiled cone.
    k.within({ x: -5.95, z: .75 }, () => {
      const oct = (r) => outward(circle(r, 8, 0, 0, Math.PI / 8)), R = 1.62, B = oct(R), T = oct(R + .42);
      k.walls('render', B, 0, 13.1, (i, L) => (i === 1 || i === 2 || i === 3 ? [2.2, 5.1, 8, 11].map((y) => ({ u: L / 2, w: .62, y0: y + i * .45 - .5, y1: y + i * .45 + .6, depth: .18, side: 'sand' })) : []));
      k.loft('wood', B, 13.1, T, 13.65); k.walls('plaster', T, 13.65, 16.4, (i, L) => [{ u: L / 2, w: .8, y0: 14.95, y1: 16.1, depth: .1 }]);
      T.forEach((p, i) => { const q = T[(i + 1) % 8], a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.within({ x: p[0], z: p[1], r: a }, () => { k.block('wood', [0, 15.02, -.02], [.24, 2.75, .24], { skip: 'bt' }); if (near) { for (const [y, h] of [[13.76, .22], [14.82, .18], [16.28, .2]]) k.block('wood', [L / 2, y, -.05], [L - .2, h, .1], { skip: 's' }); for (const s of [-1, 1]) { const x = (f) => L / 2 + s * f * (L / 2 - .14); k.quad('wood', [x(-1) - .08, 13.87, -.07], [x(-1) + .08, 13.87, -.07], [x(1) + .08, 14.73, -.07], [x(1) - .08, 14.73, -.07], [0, 0, -1]); k.block('wood', [L / 2 + s * .47, 15.55, -.05], [.12, 1.3, .1], { skip: 'bts' }); } } }); });
      k.lathe('tile2', 0, 0, [[2.6, 16.2], [1.78, 16.75], [1.42, 17.2], [.22, 19.35]], 8, { from: Math.PI / 8, facet: true }); k.flat('wood', oct(2.6), 16.2, false, [[...T].reverse()]); k.lathe('copper', 0, 0, [[.22, 19.35], [.2, 19.6], [.05, 19.85], [.04, 20.6], [0, 20.7]], near ? 6 : 4);
    });
    k.block('sand', [-7.2, 16.9, -8.5], [.8, 2.6, 1.1]);
  });
  return k.finish();
}
