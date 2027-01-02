// Château de Pau: slate-roofed wings and towers round a long court, the brick keep of
// Gaston Fébus at its open end and a three-arched portico between them. y = 0 is the
// court; the ground outside falls 5 to 11 m, so outer walls run down below zero.
// Plan coordinates are survey metres round a point 45 m east and 8 m south of the origin.
import { masonry, rect, circle, offset, bays } from './chateau-de-pau-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', ridge: 'slate', brickDark: 'brick' } }), { near } = k;
  const deg = Math.PI / 180, DEEP = -1;
  const win = (u, y0, w = 1.5, h = 2.4) => ({ u, w, y0, y1: y0 + h, depth: .35, mull: 1, bar: .1 });
  // Stone window dressings: hood and sill, near only.
  const dress = (list) => { if (near) for (const o of list) { k.block('trim', [o.u, o.y1 + .22, -.14], [o.w + .9, .22, .28], { skip: 's' }); k.block('trim', [o.u, o.y0 - .12, -.1], [o.w + .5, .2, .2], { skip: 's' }); } };
  // A wall drawn facing -Z from x = 0 to L.
  const wall = (mat, L, y0, y1, list) => { k.wall(mat, [0, 0], [L, 0], y0, y1, list); dress(list); };
  // Four walls of a w x d box centred here; storeys are [sill heights], n = bays on the long and short sides.
  function box(mat, w, d, y0, y1, [nl, ns], sills, skip = '') {
    const face = (L, n) => sills.flatMap((y) => bays(n, .6, L - .6, {}).map(({ u }) => win(u, y)));
    for (const [key, x, z, r, L, n] of [['n', -w / 2, -d / 2, 0, w, nl], ['e', w / 2, -d / 2, 90, d, ns], ['s', w / 2, d / 2, 180, w, nl], ['w', -w / 2, d / 2, 270, d, ns]]) if (!skip.includes(key)) k.within({ x, z, r: r * deg }, () => wall(mat, L, y0, y1, face(L, n)));
  }
  // Renaissance dormer in stone with a pointed gable and a finial, front on z, drawn facing -Z.
  function lucarne(x, z, y, w = 2.6, h = 3.4, d = 3.6) { k.dormer('stone', 'slate', x, z, y, w, h, d, { rise: 2.6 }); if (near) { k.pinnacle('trim', x, z + .15, .34, y + h + 2.5, y + h + 4.2, { shaft: .3 }); for (const s of [-1, 1]) k.pinnacle('trim', x + s * w / 2, z + .1, .32, y + h - .4, y + h + 1.6); } }
  const chimney = (x, z, y0, y1, w = 1.7, d = .95) => { k.block('brick', [x, (y0 + y1) / 2, z], [w, y1 - y0, d]); k.block('stone', [x, y1 + .15, z], [w + .3, .3, d + .3], { skip: '' }); };
  // Corbelled parapet round a tower: machicolation arches, wall walk, optional merlons.
  function crown(ring, y, h, by, merlon) {
    const o = offset(ring, by);
    k.flat('stone', o, y, false, [[...ring].reverse()]); k.walls('stone', o, y, y + h); if (merlon) k.flat('slate', o, y + h - .9);
    o.forEach((p, i) => {
      const q = o[(i + 1) % o.length], a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { const n = Math.round(l / (near ? 1.05 : 3)); for (let j = 0; j <= n; j++) k.block('trim', [j * l / n, y - .5, -by / 2], [near ? .38 : .9, 1, by], { skip: 't' }); });
      if (merlon) k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { const n = Math.max(2, Math.round(L / 2.3)); for (let j = 0; j < n; j++) k.block('stone', [(j + .5) * L / n, y + h + .55, .28], [1.25, 1.1, .56]); });
      else if (near) k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { const n = Math.round(L / 2.1); for (let j = 0; j < n; j++) k.block('void', [(j + .5) * L / n, y + h * .62, -.06], [.42, .62, .12], { skip: 's' }); });
    });
    return o;
  }
  function hipRoof(w, d, y, h, over = .3) { const along = w >= d, L = Math.max(w, d) + 2 * over, S = Math.min(w, d) + 2 * over; k.within({ r: along ? 0 : Math.PI / 2 }, () => k.roof('slate', L, S, y, h, { hip: Math.min(L / 2 - .3, S / 2 * .85) })); }
  const finial = (y, h = 2.4) => k.lathe('ridge', 0, 0, [[.14, y - .4], [.24, y + .3], [.07, y + .6], [.05, y + h]], near ? 6 : 3);

  k.within({ x: 45, z: 8 }, () => {
    // ================= south wing, over the river front =================
    k.within({ x: -92, z: -20, r: 21.5 * deg }, () => {
      const s0 = 13, s1 = 64.4, L = s1 - s0, zn = -4.9, zs = 5.1, eave = 15.4, top = 24.6, n = 10;
      const rows = (l, ys) => ys.flatMap((y) => bays(n, .8, l - .8, {}).map(({ u }) => win(u, y, 1.7, 2.6)));
      k.within({ x: s0, z: zn }, () => { wall('stone', L, -.5, eave, rows(L, [1, 5.8, 10.4])); for (const { u } of bays(6, 8, L - 3, {})) lucarne(u, .05, eave - .3); });
      k.within({ x: s1, z: zs, r: Math.PI }, () => { wall('stone', L, DEEP, eave, rows(L, [9.6])); for (const { u } of bays(7, 3, L - 3, {})) lucarne(u, .05, eave - .3); });
      k.within({ x: s1, z: zn, r: Math.PI / 2 }, () => wall('stone', zs - zn, DEEP, eave, [win(3, 5.8), win(7, 5.8), win(3, 10.4), win(7, 10.4)]));
      k.within({ x: (s0 + s1) / 2, z: .1 }, () => { k.roof('slate', L + .6, zs - zn + .7, eave, top - eave, { hipE: 4.6, hipW: 0 }); k.block('trim', [0, eave - .27, zn - .1], [L, .4, .5], { skip: 's' }); k.block('trim', [0, eave - .27, zs - .1], [L, .4, .5], { skip: 'n' }); if (near) k.block('ridge', [-2, top + .12, 0], [L - 5, .3, .3]); });
      for (const [x, z] of [[20, -1.6], [31, 1.7], [43, -1.6], [55, 1.6]]) chimney(x, z, 20, 27.2);
      // Balcony gallery and the lower terrace towards the Gave.
      k.within({ x: s1 - 2, z: zs + 2.6, r: Math.PI }, () => { const l = L - 6; k.wall('stone', [0, 0], [l, 0], DEEP, 8.2, bays(11, 1, l - 1, { w: 2.7, y0: 3.6, y1: 7.3, arch: true, depth: 1.1, glass: 'void', keepDepth: true })); k.balustrade('trim', [0, .2], [l, .2], 8.2, 1.05, { pitch: .7 }); for (const x of [0, l]) k.wall('stone', x ? [l, 0] : [0, 2.6], x ? [l, 2.6] : [0, 0], DEEP, 8.2); });
      k.flat('paving', [[s0 + 4, zs], [s1 - 2, zs], [s1 - 2, zs + 2.6], [s0 + 4, zs + 2.6]], 8.2);
      k.block('stone', [(s0 + s1) / 2 + 2, (DEEP + 3) / 2, zs + 3.7], [L - 6, 3 - DEEP, 2.2], { skip: 'bt' }); k.block('paving', [(s0 + s1) / 2 + 2, 2.95, zs + 3.7], [L - 6, .3, 2.6]);

      // ================= west range: two pavilions and the diagonal north-west block =================
      k.within({ x: 8.7, z: 5.1 }, () => { box('stone', 10.6, 10.8, DEEP, 19, [3, 3], [1, 5.8, 10.4, 15.2], 'n'); k.band('trim', rect(10.6, 10.8), 18.6, 19.05, .35, {}); hipRoof(10.6, 10.8, 19, 10); finial(29, 3); chimney(-3, 1.5, 21, 29.5); });
      k.within({ x: 8.9, z: -6 }, () => { box('stone', 10.2, 11.4, DEEP, 17, [3, 3], [1, 5.8, 10.4], 's'); hipRoof(10.2, 11.4, 17, 8.4); chimney(2.6, 1, 19.5, 27.2); k.within({ x: 5.1, r: Math.PI / 2 }, () => lucarne(-2.5, .05, 16.6)); });
      k.within({ x: 16.9, z: -16.3, r: -52.6 * deg }, () => { box('stone', 22.4, 10.6, DEEP, 17, [6, 3], [1, 5.8, 10.4], 'w'); hipRoof(22.4, 10.6, 17, 8.8); for (const x of [-5, 2.5]) { k.within({ z: 5.3, r: Math.PI }, () => lucarne(-x, .05, 16.6)); } k.within({ z: -5.3 }, () => { for (const x of [-6, 0, 6]) lucarne(x, .05, 16.6); }); chimney(-1, -1.4, 21, 28); chimney(7, 1.2, 20, 27.4); });
    });

    // ================= north wing with its square tower, the north-east pavilion and white tower =================
    k.within({ x: -20, z: -26, r: 7 * deg }, () => {
      const u0 = -40, u1 = 11, L = u1 - u0, zn = -6.8, zs = 5.4, eave = 11.8, top = 20.4;
      const list = (l, n) => [1, 5.6].flatMap((y) => bays(n, 1, l - 1, {}).map(({ u }) => win(u, y)));
      k.within({ x: u0, z: zn }, () => { wall('stone', L, DEEP, eave, list(L, 13)); for (const u of [5, 11, 17, 23, 43]) lucarne(u, .05, eave - .3); });
      k.within({ x: u1, z: zs, r: Math.PI }, () => { wall('stone', L, -.5, eave, list(L, 13)); for (const u of [4, 9, 29, 35, 41, 47]) lucarne(u, .05, eave - .3); });
      k.within({ x: (u0 + u1) / 2, z: (zn + zs) / 2 }, () => { k.roof('slate', L, zs - zn + .7, eave, top - eave, { hipW: 0, hipE: 0 }); if (near) k.block('ridge', [0, top + .12, 0], [L, .3, .3]); });
      for (const [x, z] of [[-34, 1], [-27, -2], [-20, 1.2], [3, -1.5]]) chimney(x, z, 16.5, 23.6);
      // Square stone tower, its crown in brick, under a tall hipped roof.
      k.within({ x: -7.6, z: .2 }, () => { const w = 13.2, d = 9.6; box('rubble', w, d + 1.6, DEEP, 21, [3, 2], [14.4], ''); crown(rect(w, d + 1.6), 21, 2.9, .56, false); k.band('brick', offset(rect(w, d + 1.6), .56), 22.6, 23.9, .1, { lid: true, under: true }); hipRoof(w + 1, d + 2.6, 23.9, 9.8, .15); k.within({ z: -d / 2 - 1.1 }, () => { for (const x of [-3, 3]) k.dormer('slate', 'slate', x, .2, 25, 1.7, 1.9, 2.4); }); k.within({ z: d / 2 + 1.1, r: Math.PI }, () => { for (const x of [-3, 3]) k.dormer('slate', 'slate', x, .2, 25, 1.7, 1.9, 2.4); }); chimney(5.6, 0, 24, 31, 1.2, 2); });
      // Round stair turret on the court side.
      k.lathe('stone', .8, 6.4, [[1.9, -.5], [1.9, 13]], near ? 14 : 8); k.lathe('slate', .8, 6.4, [[2.25, 12.9], [0, 19.6]], near ? 14 : 8);
      // North-east pavilion: three storeys, steep roof, a tall gabled dormer.
      k.within({ x: 13.4, z: 2.6 }, () => { box('stone', 6.6, 7.2, DEEP, 12.6, [2, 2], [1, 5.4, 9.2], 'n'); k.band('trim', rect(6.6, 7.2), 12.3, 12.75, .3, {}); hipRoof(6.6, 7.2, 12.7, 7.4); k.within({ x: 3.3, r: Math.PI / 2 }, () => lucarne(-.4, .05, 12.4, 3, 3.6, 3)); k.within({ z: 3.6, r: Math.PI }, () => lucarne(0, .05, 12.4, 2.6, 3.2, 3)); });
      // White tower: five storeys of cross-windows, corbelled parapet, pyramid roof.
      k.within({ x: 14, z: -4.6 }, () => {
        const w = 7.4, r = rect(w, w); { for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { const l = [1, 5.4, 9.8, 14.2, 18].map((y) => win(w / 2, y, 1.8, 2.5)); k.within({ x: -w / 2, z: -w / 2 }, () => wall('white', w, i === 0 || i === 1 ? DEEP : -.5, 22, i === 2 ? l.slice(3) : l)); }); }
        crown(r, 22, 2.2, .55, false); k.flat('slate', offset(r, .55), 24.2);
        k.spire('slate', rect(w + .5, w + .5), 24.25, 33.2); finial(33.2, 3); chimney(-2.6, 1.2, 24.2, 31.4, 1.1, 1.9);
        k.within({ z: -w / 2 }, () => k.dormer('stone', 'slate', 0, .9, 25.4, 1.6, 2, 1.9)); k.within({ x: w / 2, r: Math.PI / 2 }, () => k.dormer('stone', 'slate', 0, .9, 25.4, 1.6, 2, 1.9));
      });
    });

    // ================= portico across the entrance to the court =================
    k.within({ x: -14.6, z: -11.2, r: (104 - 90) * deg }, () => {
      const w = 6.2, l = 12.6, arches = [-1, 0, 1].map((i) => ({ u: l / 2 + i * 3, w: 2.45, y0: 0, y1: 5.4, arch: true, depth: .8, glass: null }));
      for (const r of [90, 270]) k.within({ r: r * deg }, () => k.within({ x: -l / 2, z: -w / 2 }, () => { k.wall('white', [0, 0], [l, 0], 0, 7, [...arches, ...[.95, l - .95].map((u) => ({ u, w: .85, y0: 2.3, y1: 4, depth: .3 }))]); k.block('trim', [l / 2, 7.05, -.2], [l, .4, .4], { skip: 's' }); k.balustrade('trim', [0, .2], [l, .2], 7.25, 1.1, { pitch: .65, post: 3.55 }); if (near) { for (const o of arches) k.archivolt('trim', [0, 0], [l, 0], o.u, 4.175, 1.225, .3, .14, { steps: 7 }); for (const u of [1.8, 4.8, 7.8, 10.8]) k.pilaster('trim', u, 0, .46, 0, 6.8, .24); } }));
      k.flat('paving', rect(w, l), 7.2); k.flat('white', rect(w - 1.6, l), 6.5, false);
      for (const z of [-l / 2, l / 2]) k.quad('white', [-w / 2, 0, z], [w / 2, 0, z], [w / 2, 7.2, z], [-w / 2, 7.2, z], [0, 0, z < 0 ? 1 : -1]);
      for (const z of [-1.8, 1.8]) k.block('white', [0, 3.2, z], [w - 1.5, .5, .5], { skip: '' });
    });

    // ================= the brick keep and the low chapel beside it =================
    k.within({ x: -19.9, z: 5.5, r: 31 * deg }, () => {
      const r = rect(12.9, 16.8); k.walls('brick', r, DEEP, 28.6, (i, L) => [8, 14.5, 20.5, 25].map((y) => ({ u: L * .62, w: 1, y0: y, y1: y + 1.7, depth: .5, side: 'stone', glass: 'void' })));
      if (near) for (const [x, z] of [[6.45, -4.4], [6.45, 6.6], [-6.45, -7]]) k.block('brickDark', [x, 13.5, z], [1.6, 29, 2.6]);
      k.block('brickDark', [-1.5, 12, -8.4], [3, 26, 1.6]);
      crown(r, 28.6, 2.2, .75, true);
      k.block('slate', [0, 30.4, 1], [2.6, 1.1, 2.6]); k.tube('ridge', [0, 30.8, 1], [0, 39, 1], near ? .07 : .14);
    });
    k.within({ x: -9.5, z: 14.5, r: 38 * deg }, () => {
      const w = 13.8, d = 6.8, l = bays(3, 1.5, w - 1, { w: 1.3, y0: 1.2, y1: 4.6, arch: true, depth: .35 });
      k.wall('white', [-w / 2, -d / 2], [w / 2, -d / 2], DEEP, 6, l); k.wall('white', [w / 2, d / 2], [-w / 2, d / 2], DEEP, 6, l);
      k.wall('white', [w / 2, -d / 2], [w / 2, d / 2], DEEP, 6, [{ u: d / 2, w: 1.8, y0: 1, y1: 4.8, arch: true, depth: .4 }], { top: [[d, 6], [d / 2, 10.4], [0, 6]] }); k.wall('white', [-w / 2, d / 2], [-w / 2, -d / 2], DEEP, 6);
      k.roof('slate', w + .5, d + .7, 5.9, 4.6, {});
    });
  });
  return k.finish();
}
