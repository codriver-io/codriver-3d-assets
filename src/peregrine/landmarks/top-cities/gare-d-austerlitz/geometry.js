import { masonry, rect } from './gare-d-austerlitz-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x across the train hall (+x towards the Seine), z along it (+z where the tracks leave). Heights from LiDAR.
const HALL = { x0: -25.5, x1: 27.5, z0: -120.5, z1: 162, ridge: 1, eave: 17.6, top: 28.6 };
const roofY = (x) => HALL.top - (HALL.top - HALL.eave) * Math.abs(x - HALL.ridge) / (x < HALL.ridge ? HALL.ridge - HALL.x0 : HALL.x1 - HALL.ridge);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', red: 'dark', flag: 'dark' } }), { near } = k;
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list.map((o) => ({ ...o, u: o.x - x0 })), { left: true, ...opt });
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const row = (n, x0, x1, o) => Array.from({ length: n }, (_, i) => ({ ...o, x: x0 + (i + .5) * (x1 - x0) / n }));
  const disc = (mat, x, y, z, r, n = 14) => k.poly(mat, Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r, z]; }), [0, 0, 1]);
  const gablet = (x, w, y, h, z, d) => { k.poly('trim', [[x - w, y, z + d], [x + w, y, z + d], [x, y + h, z + d]], [0, 0, 1]); for (const s of [-1, 1]) k.quad('trim', [x + s * w, y, z + d], [x, y + h, z + d], [x, y + h, z - .3], [x + s * w, y, z - .3], [s, 1.2, 0]); };
  const figure = (x, y, z, h) => { const at = (r, t) => [r * h, y + t * h]; k.lathe('trim', x, z, near ? [at(.21, 0), at(.185, .3), at(.135, .55), at(.18, .74), at(.055, .84)] : [at(.2, 0), at(.16, .74), at(.055, .84)], near ? 7 : 4); if (near) for (const s of [-1, 1]) k.block('trim', [x + s * h * .165, y + h * .58, z + h * .05], [h * .075, h * .3, h * .09], { r: s * .3, skip: '' }); k.lathe('trim', x, z, [at(.045, .84), at(.07, .91), at(0, 1)], near ? 6 : 4); };
  const panes = (o, z) => { if (!near) return; const h = o.y1 - o.y0; for (const f of [-.17, .17]) k.block('red', [o.x + f * o.w * 1, o.y0 + h * .48, z - .2], [.2, h * .94, .2], { skip: 'nb' }); k.block('red', [o.x, o.y0 + h * .62, z - .2], [o.w, .24, .2], { skip: 'new' }); };

  k.within({ x: 50, z: 60, r: -28.6 * Math.PI / 180 }, () => {
    // ---- The iron train hall of 1867: zinc slopes with two glazed bands and a raised lantern on the ridge.
    const strip = (mat, x0, x1, z0 = HALL.z0, z1 = HALL.z1) => k.quad(mat, [x0, roofY(x0), z0], [x1, roofY(x1), z0], [x1, roofY(x1), z1], [x0, roofY(x0), z1], [x0 < 1 ? -.4 : .4, 1, 0]);
    for (const [m, a, b] of [['zinc', -25.5, -13.5], ['glass', -13.5, -8.8], ['zinc', -8.8, -4], ['zinc', 6, 17.4], ['glass', 17.4, 22], ['zinc', 22, 27.5]]) strip(m, a, b);
    const ly = roofY(-4), lt = 31.2; for (const [x, s] of [[-4, -1], [6, 1]]) { k.quad('glass', [x, roofY(x), HALL.z0], [x, roofY(x), HALL.z1], [x, ly + 2.2, HALL.z1], [x, ly + 2.2, HALL.z0], [s, 0, 0]); k.quad('zinc', [x + s * .8, ly + 2, HALL.z0], [x + s * .8, ly + 2, HALL.z1], [1, lt, HALL.z1], [1, lt, HALL.z0], [s * .4, 1, 0]); }
    if (near) { const n = 40; for (let i = 0; i <= n; i++) { const z = HALL.z0 + .5 + (HALL.z1 - HALL.z0 - 1) * i / n; for (const [a, b] of [[-25.5, -4.1], [6.1, 27.5]]) { const c = [[a, z - .16], [b, z - .16], [b, z + .16], [a, z + .16]]; k.quad('iron', ...c.map(([x, q]) => [x, roofY(x) + .27, q]), [0, 1, 0]); } for (const x of [-4.06, 6.06]) k.block('iron', [x, ly + 1.1, z], [.2, 2.2, .3], { skip: 'tb' }); } }
    // End screens: a glazed gable between two stone piers, open below at the track end.
    for (const [z, s, y0] of [[HALL.z0, -1, 9.5], [HALL.z1, 1, 8.6]]) k.within({ z, r: s > 0 ? 0 : Math.PI }, () => {
      const m = s, X = (x) => x * m, pts = [[-21.5, y0], [23.5, y0], [23.5, roofY(23.5) - .4], [1, HALL.top - .2], [-21.5, roofY(-21.5) - .4]]; k.poly('glass', pts.map(([x, y]) => [X(x), y, 0]), [0, 0, 1]); k.poly('zinc', [[X(-4), roofY(-4) - .1, .02], [X(1), HALL.top - .1, .02], [X(6), roofY(6) - .1, .02], [X(6.8), ly + 2, .02], [X(1), lt, .02], [X(-4.8), ly + 2, .02]], [0, 0, 1]);
      for (const [a, b] of [[-25.5, -21.5], [23.5, 27.5]]) { box('stone', Math.min(X(a), X(b)), Math.max(X(a), X(b)), -3, .6, 0, 20, 'bn'); box('trim', Math.min(X(a), X(b)) - .4, Math.max(X(a), X(b)) + .4, -3.3, 1, 20, 21, ''); box('stone', Math.min(X(a), X(b)) + .5, Math.max(X(a), X(b)) - .5, -2.6, .4, 21, 22.6); }
      if (near) { for (let i = 0; i <= 15; i++) { const x = -21.5 + i * 3; k.block('iron', [X(x), (y0 + roofY(x) - .5) / 2, .1], [.24, roofY(x) - .5 - y0, .2], { skip: 'ntb' }); } for (const y of [y0 + .3, 13, 16.6, 20.5, 24.4]) { const w = y < 18 ? 22.5 : (HALL.top - y) * 2.35; k.block('iron', [X(1), y, .12], [2 * w, .32, .24], { skip: 'n' }); } } for (const e of [-1, 1]) { const a = [X(1 + e * 24), roofY(1 + e * 24) - .2], b = [X(1), HALL.top - .2]; k.quad('iron', [a[0], a[1] - .9, .26], [b[0], b[1] - .9, .26], [b[0], b[1] + .1, .26], [a[0], a[1] + .1, .26], [0, 0, 1]); }
      if (s < 0) k.quad('stone', [-23.5, 0, 0], [21.5, 0, 0], [21.5, y0, 0], [-23.5, y0, 0], [0, 0, 1]); else { k.quad('dark', [-21.5, 0, -2], [23.5, 0, -2], [23.5, y0, -2], [-21.5, y0, -2], [0, 0, 1]); k.quad('dark', [-21.5, y0, 0], [23.5, y0, 0], [23.5, y0, -2], [-21.5, y0, -2], [0, -1, 0]); if (near) for (let i = 1; i < 5; i++) k.block('iron', [-21.5 + i * 9, y0 / 2, -.4], [.5, y0, .5], { skip: 'tb' }); }
    });

    // ---- West side: clerestory, low aisle with a lean-to roof, taller annexe towards the tracks.
    k.quad('glass', [-25.5, 13.6, HALL.z0], [-25.5, 13.6, HALL.z1], [-25.5, HALL.eave, HALL.z1], [-25.5, HALL.eave, HALL.z0], [-1, 0, 0]);
    k.within({ r: Math.PI / 2 }, () => { // local x = +z, local z = -x
      if (near) for (let i = 0; i <= 47; i++) k.block('iron', [-120 + i * 6, 15.6, 25.6], [.4, 4, .2], { skip: 'ntb' }); k.block('trim', [20.7, 17.5, 25.7], [282.5, .5, .4], { skip: 'n' });
      const bay = (n, a, b, y0, y1, w) => row(n, a, b, { w, y0, y1, arch: .8, glass: 'glass', depth: .35 });
      south('stone', -118.6, -65, 38.6, 0, 9.4, bay(near ? 9 : 6, -118, -66, 2.4, 7.2, near ? 2.8 : 4)); south('stone', -52, 52, 38.6, 0, 9.4, bay(near ? 18 : 11, -51, 51, 2.4, 7.2, near ? 2.8 : 4)); south('stone', 52, 162, 48, 0, 11.6, bay(near ? 18 : 11, 53, 161, 2.6, 8.8, near ? 3 : 4.6));
      for (const [a, b, z, y] of [[-118.6, -52, 38.6, 9.4], [-52, 52, 38.6, 9.4], [52, 162, 48, 11.6]]) { k.quad('zinc', [a, y, z], [b, y, z], [b, 13.6, 25.5], [a, 13.6, 25.5], [0, 1, .3]); k.block('trim', [(a + b) / 2, y - .2, z + .15], [b - a, .5, .5], { skip: 'n' }); }
      for (const [x, z, y, s] of [[-118.6, 38.6, 9.4, -1], [52, 48, 11.6, -1], [162, 48, 11.6, 1]]) k.quad('stone', [x, 0, z], [x, 0, 25.5], [x, 13.6, 25.5], [x, y, z], [s, 0, 0]);
      box('stone', 0, 11, 25.5, 38.9, 0, 17, 'bn'); box('trim', -.3, 11.3, 25.5, 39.2, 17, 17.6, 'bn');
    });

    // ---- East side seen from the quay: local x runs north (to the right), local z towards the river.
    k.within({ r: -Math.PI / 2 }, () => {
      const portal = (x0, x1, z) => {
        const c = (x0 + x1) / 2, w = x1 - x0; k.quad('dark', [x0, 0, z - 2.4], [x1, 0, z - 2.4], [x1, 11, z - 2.4], [x0, 11, z - 2.4], [0, 0, 1]); k.quad('dark', [x0, 11, z - 2.4], [x1, 11, z - 2.4], [x1, 11, z], [x0, 11, z], [0, -1, 0]); for (const [x, s] of [[x0, 1], [x1, -1]]) k.quad('dark', [x, 0, z - 2.4], [x, 0, z], [x, 11, z], [x, 11, z - 2.4], [s, 0, 0]);
        box('teal', x0, x1, z - .3, z + .25, 10.4, 11.2, 'n'); box('teal', x0, x0 + 1, z - .3, z + .25, 0, 10.4, 'nb'); box('teal', x1 - 2.4, x1, z - .3, z + .25, 0, 10.4, 'nb');
        south('teal', x0, x1, z, 11.2, 21, [{ x: c, w: w - 1.6, y0: 11.25, y1: 15.2, arch: 3.4, glass: 'glass', depth: .35, steps: near ? 10 : 6 }, ...(near ? row(10, x0 + .3, x1 - .3, { w: .95, y0: 15.9, y1: 17.8, arch: true, glass: 'glass', depth: .25, steps: 5 }) : [])]);
        if (near) for (let i = 1; i < 12; i++) { const x = x0 + .8 + (w - 1.6) * i / 12, t = (x - c) / (w / 2 - .8); k.block('teal', [x, 11.2 + (.55 + 3.35 * Math.sqrt(1 - t * t)) / 2, z - .16], [.13, .55 + 3.35 * Math.sqrt(1 - t * t), .2], { skip: 'ntb' }); }
        box('teal', x0, x1, z - .3, z + .6, 18.6, 19.2, 'n'); box('teal', x0, x1, z - .3, z + .85, 20.4, 21, 'n'); if (near) { for (let i = 0; i < 18; i++) k.block('teal', [x0 + .4 + i * (w - .8) / 17, 18.3, z + .25], [.28, .5, .5], { skip: 'nt' }); disc('trim', c, 16.4, z + .5, .9, 10); k.block('teal', [c, 16.4, z + .3], [1.2, 2.6, .34], { skip: 'n' }); }
      };
      portal(52, 66, 49.6); k.within({ r: Math.PI }, () => portal(-65, -52, 38.6));
      box('zinc', 52, 66, 27.5, 49.4, 17, 20.6, 'bnew'); k.quad('zinc', [52, 13.6, -25.5], [65, 13.6, -25.5], [65, 15.5, -38.4], [52, 15.5, -38.4], [0, 1, 0]);

      // Two-storey ranges: arched windows under gablets alternating with medallions, slate roofs with round dormers.
      const range = (x0, x1, z, zb, units, canopy) => {
        const p = (x1 - x0) / units, up = [], low = []; for (let i = 0; i < units; i++) { const x = x0 + (i + .32) * p; up.push({ x, w: 4, y0: 9, y1: 15.2, arch: .9, glass: 'glass', depth: .4 }); low.push({ x, w: 3.8, y0: .3, y1: 5.8, arch: .8, glass: 'glass', depth: .4 }); if (near && canopy) low.push({ x: x + p / 2, w: 2.2, y0: .3, y1: 5, glass: 'glass', depth: .3 }); }
        south('stone', x0, x1, z, 0, 17.2, [...low, ...up]); box('trim', x0, x1, z, z + .35, 7.1, 7.7, 'n'); if (near) box('trim', x0, x1, z, z + .15, 0, 1, 'nb');
        up.forEach((o) => { panes(o, z); gablet(o.x, 3.3, 16.1, 1.9, z, .55); box('trim', o.x - 3.3, o.x + 3.3, z, z + .55, 15.7, 16.1, 'n'); if (near) { for (const s of [-1, 1]) box('trim', o.x + s * 2.75 - .38, o.x + s * 2.75 + .38, z, z + .3, 7.7, 15.7, 'nbt'); const mx = o.x + p / 2; disc('trim', mx, 12, z + .14, 1.15); k.within({ x: mx, z: z + .14, r: Math.PI }, () => k.boss('trim', 0, 12, 0, .75, .8, .2, .3, 8)); box('trim', mx - 2, mx + 2, z, z + .12, 8.6, 9, 'n'); box('trim', mx - 2, mx + 2, z, z + .12, 14.8, 15.1, 'n'); } });
        k.band('trim', [[x0, zb], [x1, zb], [x1, z], [x0, z]], 16.9, 17.6, .4, { lid: true }); const D = z - zb, b = near ? 17.6 : 17.6; k.quad('slate', [x0, b, z - .2], [x1, b, z - .2], [x1, 21.4, z - D * .32], [x0, 21.4, z - D * .32], [0, .6, 1]); k.quad('zinc', [x0, 21.4, z - D * .32], [x1, 21.4, z - D * .32], [x1, 21.4, z - D * .72], [x0, 21.4, z - D * .72], [0, 1, 0]); k.quad('slate', [x0, b, zb], [x1, b, zb], [x1, 21.4, z - D * .72], [x0, 21.4, z - D * .72], [0, .6, -1]);
        for (const [x, s] of [[x0, -1], [x1, 1]]) { k.quad('stone', [x, 0, zb], [x, 0, z], [x, 17.6, z], [x, 17.6, zb], [s, 0, 0]); k.quad('slate', [x, b, zb], [x, b, z - .2], [x, 21.4, z - D * .32], [x, 21.4, z - D * .72], [s, 0, 0]); }
        if (near) for (let i = 0; i < units * 2; i++) { const x = x0 + (i + .5) * p / 2, y = 19.6, zz = z - .2 - D * .32 * (y - 17.6) / 3.8; k.block('zinc', [x, y, zz - .3], [1.15, 1.15, 1.3], { skip: 'nb' }); disc('dark', x, y, zz + .47, .42, 8); }
      };
      range(-50, 10.5, 52.4, 32.5, 6, true); range(69.6, 120.5, 49.6, 30, 5, false);
      // Glazed canopy along the departure side.
      k.quad('glass', [-50, 6.3, 61], [10.5, 6.3, 61], [10.5, 7, 52.7], [-50, 7, 52.7], [0, 1, .1]); k.quad('dark', [-50, 6.1, 61], [10.5, 6.1, 61], [10.5, 6.8, 52.7], [-50, 6.8, 52.7], [0, -1, 0]); k.block('teal', [-19.75, 6.2, 61.05], [60.5, .6, .2], { skip: '' }); for (let i = 0; i <= (near ? 10 : 5); i++) k.block('teal', [-49.6 + i * (near ? 5.97 : 11.94), 3.05, 60.6], [.28, 6.1, .28], { skip: 'tb' }); if (near) for (let i = 0; i <= 30; i++) { const x = -49.8 + i * 2; k.quad('teal', [x, 6.42, 61], [x + .16, 6.42, 61], [x + .16, 7.12, 52.7], [x, 7.12, 52.7], [0, 1, 0]); }
      // Tall stone pier beside the metro portal.
      box('stone', 66, 69.6, 45.6, 50.6, 0, 19.4, 'b'); box('trim', 65.5, 70.1, 45.2, 51.1, 19.4, 20.4, ''); box('stone', 66.4, 69.2, 46, 50.2, 20.4, 22.6, 'b'); box('trim', 66.1, 69.5, 45.7, 50.5, 22.6, 23.1, '');

      // ---- Central departure pavilion with clock, corner groups and a high hipped slate roof.
      const P0 = 10.5, P1 = 51.8, FZ = 58.2, C = (P0 + P1) / 2, hi = row(5, P0 + 6.2, P1 - 6.2, { w: 4.1, y0: 9, y1: 15.6, arch: 1, glass: 'glass', depth: .5 }), lo = row(5, P0 + 6.2, P1 - 6.2, { w: 4, y0: .3, y1: 6, arch: 1, glass: 'glass', depth: .5 });
      south('stone', P0, P1, FZ, 0, 19, [...lo, ...hi]); for (const [x, s] of [[P0, -1], [P1, 1]]) { k.quad('stone', [x, 0, 33], [x, 0, FZ], [x, 19, FZ], [x, 19, 33], [s, 0, 0]); for (const [y0, y1] of [[7.2, 7.9], [16.6, 17]]) box('trim', s < 0 ? x - .35 : x, s < 0 ? x : x + .35, 34, FZ, y0, y1, s < 0 ? 'e' : 'w'); }
      k.quad('stone', [P0, 0, 33], [P1, 0, 33], [P1, 19, 33], [P0, 19, 33], [0, 0, -1]); hi.forEach((o) => panes(o, FZ));
      box('trim', P0, P1, FZ, FZ + .4, 7.2, 7.9, 'n'); if (near) for (let i = 0; i <= 5; i++) { const x = P0 + 6.2 + i * (P1 - P0 - 12.4) / 5; box('trim', x - .55, x + .55, FZ, FZ + .32, 7.9, 16.6, 'nbt'); box('trim', x - .7, x + .7, FZ, FZ + .55, 14.9, 16.6, 'nb'); }
      if (near) { box('red', C - 11, C + 11, FZ, FZ + .14, 17.25, 18.05, 'n'); for (const o of lo) panes({ ...o }, FZ); }
      for (const s of [-1, 1]) { const x = C + s * (C - P0 - 3); box('stone', x - 3, x + 3, FZ, FZ + .7, 0, 19, 'nb'); box('trim', x - 1.9, x + 1.9, FZ + .7, FZ + 1.7, 0, 8.2, 'nb'); figure(x + .1, 8.2, FZ + 1.25, 5.6); box('trim', x - 1.6, x - .5, FZ + .7, FZ + 1.7, 8.2, 9.7, 'nb'); if (near) figure(x - 1.05, 9.6, FZ + 1.15, 1.9); box('trim', x - 2.4, x + 2.4, FZ + .7, FZ + .95, 13.6, 14, 'n'); }
      const ring = [[P0, 33], [P1, 33], [P1, FZ + .7], [P0, FZ + .7]]; k.band('trim', ring, 18.4, 19.1, .75, { lid: true, under: true }); k.walls('stone', ring, 19.1, 20.3, null); k.flat('zinc', ring, 20.3); if (near) { k.band('trim', ring, 20.1, 20.4, .15); for (let i = 0; i < 34; i++) k.block('stone', [P0 + .6 + i * 1.22, 18.15, FZ + .95], [.5, .5, .7], { skip: 'nt' }); }
      for (const s of [-1, 1]) { const x = C + s * (C - P0 - 2.6); box('stone', x - 1.9, x + 1.9, FZ - 1.4, FZ + .6, 20.3, 21.4); k.lathe('trim', x, FZ - .3, [[1.5, 21.4], [1.6, 22.2], [1, 23], [.35, 23.5], [0, 23.7]], near ? 8 : 5); }
      const R = [[P0 + 1.2, 35], [P1 - 1.2, 35], [P1 - 1.2, FZ - .8], [P0 + 1.2, FZ - .8]], T = [[P0 + 8.6, 43.6], [P1 - 8.6, 43.6], [P1 - 8.6, 49.6], [P0 + 8.6, 49.6]]; k.loft('slate', R, 20.3, T, 29); k.flat('zinc', T, 29); if (near) { k.band('zinc', T, 28.8, 29.25, .2); for (const i of [0, 1, 2, 3, 4, 5]) { const x = P0 + 8 + i * 5.1 + (i > 2 ? 5 : 0), y = 25.4, t = (y - 20.3) / 8.7, zz = FZ - .8 + (49.6 - FZ + .8) * t; k.block('zinc', [x, y, zz], [1.1, 1.1, 1.1], { skip: 'nb' }); disc('dark', x, y, zz + .67, .4, 8); } }
      box('stone', C - 4.2, C + 4.2, FZ - 3.6, FZ + .9, 20.3, 22, 'b'); box('trim', C - 4.6, C + 4.6, FZ - 3.8, FZ + 1.2, 22, 22.4, ''); box('stone', C - 2.2, C + 2.2, FZ - 3.4, FZ + .5, 22.4, 26.2, 'b'); box('trim', C - 2.7, C + 2.7, FZ - 3.7, FZ + .9, 26.2, 26.7, ''); k.within({}, () => { const n = near ? 8 : 4, q = (i, z) => { const a = i / n * Math.PI; return [C + Math.cos(a) * 2.5, 26.7 + Math.sin(a) * 1.5, z]; }; k.poly('trim', Array.from({ length: n + 1 }, (_, i) => q(i, FZ + .7)), [0, 0, 1]); for (let i = 0; i < n; i++) k.quad('trim', q(i, FZ + .7), q(i + 1, FZ + .7), q(i + 1, FZ - 3.4), q(i, FZ - 3.4), [Math.cos((i + .5) / n * Math.PI), Math.sin((i + .5) / n * Math.PI), 0]); k.poly('trim', Array.from({ length: n + 1 }, (_, i) => q(i, FZ - 3.4)), [0, 0, -1]); });
      disc('dark', C, 24.4, FZ + (near ? .58 : .95), 1.45); disc('clock', C, 24.4, FZ + (near ? .7 : 1.4), 1.2); if (near) { k.block('slate', [C, 24.8, FZ + .8], [.14, .8, .08], { skip: 'n' }); k.block('slate', [C - .28, 24.2, FZ + .8], [.6, .12, .08], { r: 0, skip: 'n' }); for (const s of [-1, 1]) { box('trim', C + s * 3.2 - .6, C + s * 3.2 + .6, FZ - 1, FZ + .4, 22.4, 24, 'b'); k.lathe('iron', C + s * 13, 46.6, [[.07, 29], [.05, 32.3]], 5); for (const [i, m] of ['flag', 'clock', 'red'].entries()) for (const e of [-1, 1]) k.quad(m, [C + s * 13 + .05 + i * .55, 30.7, 46.6 + e * .015], [C + s * 13 + .6 + i * .55, 30.7, 46.6 + e * .015], [C + s * 13 + .6 + i * .55, 32.2, 46.6 + e * .015], [C + s * 13 + .05 + i * .55, 32.2, 46.6 + e * .015], [0, 0, e]); } }

      // ---- Roofs and walls between the fronts and the hall, and the open eastern side towards the tracks.
      k.flat('zinc', [[-50, 27.5], [10.5, 27.5], [10.5, 32.5], [-50, 32.5]], 16.8); k.flat('zinc', [[10.5, 27.5], [51.8, 27.5], [51.8, 33], [10.5, 33]], 16.8); k.flat('zinc', [[66, 27.5], [120.5, 27.5], [120.5, 30], [66, 30]], 16.8); k.quad('stone', [120.5, 0, 27.5], [120.5, 0, 30], [120.5, 16.8, 30], [120.5, 16.8, 27.5], [1, 0, 0]);
      south('stone', -162, -50, 33, 0, 16.4, row(near ? 18 : 11, -161, -51, { w: near ? 3.4 : 5, y0: 3, y1: 11, arch: 1, glass: 'glass', depth: .4 })); box('trim', -162, -50, 33, 33.5, 15.9, 16.6, 'n'); k.quad('zinc', [-162, 16.6, 33.2], [-50, 16.6, 33.2], [-50, 17.6, 27.5], [-162, 17.6, 27.5], [0, 1, .2]); k.quad('stone', [-162, 0, 27.5], [-162, 0, 33], [-162, 16.5, 33], [-162, 17.5, 27.5], [-1, 0, 0]);
      // Low two-storey wing on the north, towards Place Valhubert.
      const wing = [[111.6, 50], [121.6, 50], [122, 74.8], [111.8, 77.4]]; k.walls('stone', wing, 0, 10.4, (i, L) => row(Math.max(2, Math.round(L / (near ? 3.4 : 5))), 0, L, { w: near ? 1.5 : 2.2, y0: 5.8, y1: 8.6, glass: 'glass', depth: .3 }).map((o) => ({ ...o, u: o.x })).concat(near ? row(Math.max(2, Math.round(L / 3.4)), 0, L, { w: 1.5, y0: .6, y1: 4, glass: 'glass', depth: .3 }).map((o) => ({ ...o, u: o.x })) : [])); k.band('trim', wing, 10.2, 10.8, .35, { lid: false }); k.flat('zinc', wing, 10.8);
    });
  });
  return k.finish();
}
