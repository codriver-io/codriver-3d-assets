// Basilique Saint-Michel, Bordeaux, with its free-standing hexagonal bell tower.
// Local frame: u (+X) along the nave towards the choir, origin at the crossing,
// turned 6.5 degrees. y = 0 is the square at the west door; the choir end stands
// on ground about 3 m lower, so its walls run down below zero.
import { masonry, rect, circle, bays } from './basilique-saint-michel-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { door: 'void', tile: 'tile' } }), { near } = k;
  const W = 6.2, EAVE = 24, RIDGE = 31, FOOT = -3.2, WEST = -42.8, EAST = 28.9, NORTH = -22.4, SOUTH = 21.4;
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: w * .95, pointed: true, depth: .5, mull: w > 2.4 ? 2 : 1, bar: .1, ...o });

  // Gabled Flamboyant front facing -Z on the plane z = 0: portal, rose in a deep pointed recess, turrets.
  function front(foot, door) {
    k.wall('stone', [-W - .2, 0], [W + .2, 0], foot, EAVE, [
      { u: W + .2, w: 6, y0: foot, y1: 9.4 + foot * .5, arch: 4.4, pointed: true, depth: 1.5, glass: 'trim', keepDepth: true },
      { u: W + .2, w: 8.8, y0: 11.4, y1: 22.6, arch: 5.6, pointed: true, depth: .8, glass: 'stone', keepDepth: true },
    ]);
    // Inner orders of the portal and its door.
    k.wall('trim', [-2.95, 1.42], [2.95, 1.42], foot, 8 + foot * .5, [{ u: 2.95, w: 3.5, y0: foot, y1: foot + 5.6, depth: .5, glass: 'door', arch: .7 }]);
    k.archivolt('trim', [-W, 0], [W, 0], W, 5 + foot * .5, 3.05, .55, .3, { rise: 4.6, steps: near ? 10 : 5 });
    // Rose: glass disc, ring and tracery.
    const ring = circle(3.05, near ? 24 : 10, 0, 16.6);
    k.poly('glass', ring.map(([x, y]) => [x, y, .74]), [0, 0, -1]);
    if (near) {
      for (let i = 0; i < 24; i++) { const [a, c] = [ring[i], ring[(i + 1) % 24]]; k.bar('trim', [a[0], a[1], .62], [c[0], c[1], .62], .3, .3); }
      for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; k.bar('trim', [Math.cos(t) * .5, 16.6 + Math.sin(t) * .5, .63], [Math.cos(t + .25) * 3, 16.6 + Math.sin(t + .25) * 3, .63], .13, .16); }
      k.archivolt('trim', [-W, 0], [W, 0], W, 17, 4.4, .4, .28, { rise: 5.6, steps: 10 });
      k.balustrade('trim', [-W, -.25], [W, -.25], 10, 1.1, { pitch: .6, w: .16 });
      k.balustrade('trim', [-W, -.2], [W, -.2], EAVE, 1.1, { pitch: .6, w: .16 });
    }
    k.block('trim', [0, 9.85, -.3], [2 * W, .3, .6], { skip: 's' });
    k.block('trim', [0, EAVE - .15, -.25], [2 * W, .35, .5], { skip: 's' });
    k.pediment('stone', 0, .9, 2 * W - .6, EAVE, RIDGE - EAVE + .5, .3, { edge: .5, over: .25, back: .3 });
    k.pinnacle('trim', 0, .75, .7, RIDGE + .9, RIDGE + 3.6, { shaft: .3 });
    for (const s of [-1, 1]) {
      const x = s * (W + 1.5), o = circle(1.95, 8, x, .8, Math.PI / 8);
      k.walls('stone', o, foot, 26.6);
      for (const y of near ? [7.5, 15.2, 21.4, 26.4] : [26.4]) k.band('trim', o, y, y + .35, .2, { lid: y > 26 });
      k.spire('trim', circle(1.75, 8, x, .8, Math.PI / 8), 26.7, 36);
      if (near) for (let i = 0; i < 8; i++) { const t = Math.PI / 8 + i * Math.PI / 4; k.pinnacle('trim', x + Math.cos(t) * 1.75, .8 + Math.sin(t) * 1.75, .34, 26.7, 29.4); for (let j = 1; j < 6; j++) { const f = 1 - j / 6.4; k.block('trim', [x + Math.cos(t) * 1.8 * f, 26.7 + 9.3 * j / 6.4, .8 + Math.sin(t) * 1.8 * f], [.3, .3, .3], { skip: '' }); } }
      k.block('stone', [s * (W + .3), (foot + 21) / 2, -.45], [1, 21 - foot, .9], { skip: 'sb' });
    }
  }

  // Buttress pier with a pinnacle and its flyer against the high wall.
  function buttress(u, v, side, foot, top, reach) {
    k.block('stone', [u, (foot + top) / 2, v + side * .4], [1.25, top - foot, 2.6]);
    if (near) k.block('trim', [u, (foot + 6.6), v + side * 1], [1.4, .35, 2.2], { skip: '' });
    k.pinnacle('trim', u, v + side * .7, 1.05, top, top + 7);
    k.within({ x: u, z: v, r: side < 0 ? 0 : Math.PI }, () => {
      const n = near ? 5 : 2, arc = (t) => [0, top - .6 + (22.4 - top) * Math.sin(t * Math.PI / 2 * .86) / Math.sin(Math.PI / 2 * .86), .9 + t * reach];
      for (let i = 0; i < n; i++) k.bar('stone', arc(i / n), arc((i + 1) / n), .55, 1.1);
    });
  }

  k.within({ r: 6.5 * Math.PI / 180 }, () => {
    // ---- nave and choir vessel ----
    const north = [-38, -29.3, -21.4, -10.2], south = [-41.2, -32, -23.2, -13];
    const clere = (list) => list.map((u) => lancet(u, 3, 16.4, 23));
    k.wall('stone', [WEST + 1, -W], [-W, -W], 13, EAVE, clere([7.8, 16, 26, 33]));
    k.wall('stone', [W, -W], [EAST, -W], 13, EAVE, clere([4.4, 11.6, 18.8]));
    k.wall('stone', [-W, W], [WEST + 1, W], 13, EAVE, clere([4, 11.8, 21, 30]));
    k.wall('stone', [EAST, W], [W, W], 13, EAVE, clere([4.4, 11.6, 18.8]));
    k.wall('stone', [EAST, -W], [EAST, W], 11, EAVE, [lancet(W, 4.6, 14.6, 23)], { top: [[2 * W, EAVE], [W, RIDGE - .1], [0, EAVE]] });
    const slope = (x0, x1) => { for (const s of [-1, 1]) k.quad('slate', [x0, EAVE - .15, s * (W + .35)], [x1, EAVE - .15, s * (W + .35)], [x1, RIDGE, 0], [x0, RIDGE, 0], [0, W, s * 7]); };
    slope(WEST + .9, EAST + .2);
    for (const s of [-1, 1]) { k.quad('slate', [s * (W + .35), EAVE - .15, NORTH + .9], [s * (W + .35), EAVE - .15, SOUTH - .9], [0, RIDGE + .04, SOUTH - .9], [0, RIDGE + .04, NORTH + .9], [s * 7, W, 0]); }
    if (near) { k.bar('trim', [WEST + 1, RIDGE + .1, 0], [EAST, RIDGE + .1, 0], .3, .3); k.bar('trim', [0, RIDGE + .14, NORTH + 1], [0, RIDGE + .14, SOUTH - 1], .3, .3); }
    // Transept flanks.
    const flank = [lancet(4.6, 3, 15.8, 23), lancet(11, 2.6, 15.8, 23)];
    k.wall('stone', [W, NORTH + .8], [W, -W], 13, EAVE, flank); k.wall('stone', [-W, -W], [-W, NORTH + .8], 13, EAVE, flank);
    k.wall('stone', [W, W], [W, SOUTH - .8], 13, EAVE, flank); k.wall('stone', [-W, SOUTH - .8], [-W, W], 13, EAVE, flank);
    k.wall('stone', [W, NORTH + .8], [W, -17.6], FOOT, 13); k.wall('stone', [W, 18.7], [W, SOUTH - .8], FOOT, 13);

    // ---- nave chapels: each bay under its own slate roof with a gable to the street ----
    const chapels = (edges, v, side, y0) => {
      const a = [edges[0], side * v], n = edges.length - 1;
      for (let i = 0; i < n; i++) {
        const [p, q] = [edges[i], edges[i + 1]], m = (p + q) / 2, w = q - p, top = 14.6, peak = 19.2, L = w;
        const ends = side < 0 ? [[p, -v], [q, -v]] : [[q, v], [p, v]];
        k.wall('stone', ends[0], ends[1], y0, top, [lancet(L / 2, Math.min(3.9, w * .5), 4, 13.2, { mull: 3 })], { top: [[L, top], [L / 2, peak], [0, top]] });
        for (const s of [-1, 1]) k.quad('slate', [m + s * w / 2, top - .05, side * (v - .2)], [m, peak - .1, side * (v - .2)], [m, peak - .1, side * W], [m + s * w / 2, top - .05, side * W], [s * 4, w / 2, 0]);
        if (near) { k.within({ x: m, z: side * v, r: side < 0 ? 0 : Math.PI }, () => { for (const s of [-1, 1]) k.bar('trim', [s * w / 2, top + .2, 0], [0, peak + .2, 0], .45, .4); k.pinnacle('trim', 0, .1, .5, peak, peak + 2.4, { shaft: .3 }); k.block('trim', [0, 3.6, -.12], [w, .35, .24], { skip: 's' }); }); }
      }
      edges.slice(0, -1).forEach((u) => buttress(u + (u === edges[0] ? .6 : 0), side * v, side, y0, 17.4, v - W - .4));
      return a;
    };
    chapels([-41.4, -29.3, -21.4, -10.2, -W], 20.6, -1, -.4);
    chapels([-41.4, -32, -23.2, -13, -W], 20, 1, -.4);
    k.wall('stone', [WEST + 1.4, -W], [WEST + 1.4, -20.6], -.4, 14.6, [lancet(7.2, 3.4, 4, 12.4)]);
    k.wall('stone', [WEST + 1.4, 20], [WEST + 1.4, W], -.4, 14.6, [lancet(7, 3.4, 4, 12.4)]);

    // ---- choir aisles: low tiled roofs, balustrade, pinnacled buttresses ----
    for (const [v, side, edges] of [[17.4, -1, [W, 14.6, 21.8, EAST]], [18.5, 1, [W, 12.6, 20.4, EAST]]]) {
      const pts = side < 0 ? [[W, -v], [EAST, -v]] : [[EAST, v], [W, v]], L = EAST - W;
      k.wall('stone', pts[0], pts[1], FOOT, 14.4, edges.slice(0, -1).map((e, i) => { const m = (e + edges[i + 1]) / 2; return lancet(side < 0 ? m - W : EAST - m, 3.2, 2.6, 12.2, { mull: 2 }); }));
      k.quad('tile', [W, 14.3, side * (v - .4)], [EAST, 14.3, side * (v - .4)], [EAST, 16.2, side * W], [W, 16.2, side * W], [0, 1, side * .15]);
      if (near) k.balustrade('trim', [W + .5, side * (v - .1)], [EAST, side * (v - .1)], 14.4, 1, { pitch: .7, w: .18 }); else k.block('stone', [(W + EAST) / 2, 14.9, side * (v - .2)], [L, 1, .4]);
      for (const u of edges.slice(1)) buttress(u - (u === EAST ? .5 : 0), side * v, side, FOOT, 16.4, v - W - .4);
      k.wall('stone', side < 0 ? [EAST, -v] : [EAST, W], side < 0 ? [EAST, -W] : [EAST, v], FOOT, 14.4, [lancet((v - W) * (side < 0 ? .22 : .78), 2.4, 3, 11.8)]);
      k.poly('stone', [[EAST, 14.4, side * v], [EAST, 14.4, side * W], [EAST, 16.2, side * W]], [1, 0, 0]);
    }
    // Three polygonal chapels round the east end.
    for (const [cz, r] of [[-9.1, 4.4], [0, 4.6], [9.1, 4.4]]) {
      const ring = circle(r, 8, 31.2, cz, Math.PI / 8);
      k.walls('stone', ring, FOOT, 13.8, (i, L) => [lancet(L / 2, 1.7, 2.6, 11.6)]);
      k.band('trim', ring, 13.4, 13.9, .25, {});
      k.spire('tile', circle(r + .1, 8, 31.2, cz, Math.PI / 8), 13.85, 16.8);
      for (let i = 0; i < 8; i++) { const t = Math.PI / 8 + i * Math.PI / 4; if (Math.cos(t) < 0) continue; const x = 31.2 + Math.cos(t) * (r + .45), z = cz + Math.sin(t) * (r + .45); k.within({ x, z, r: t }, () => { k.block('stone', [0, (FOOT + 13.2) / 2, 0], [1.5, 13.2 - FOOT, .8]); }); if (near) k.pinnacle('trim', x, z, .6, 13.2, 17.4); }
    }

    // ---- the three fronts ----
    k.within({ x: WEST, r: -Math.PI / 2 }, () => front(0));
    k.within({ z: NORTH }, () => front(-1.6));
    k.within({ z: SOUTH, r: Math.PI }, () => front(-.6));
    if (near) k.within({ x: WEST, r: -Math.PI / 2 }, () => k.stairs('trim', 0, -.95, 9, -.05, .62, 4, .4));

    // ================= the bell tower ("la Flèche") =================
    k.within({ x: -72.2, z: 10.3 }, () => {
      const hex = (r) => circle(r, 6, 0, 0, Math.PI / 6);
      k.walls('stone', hex(8.5), -.3, 19.4, (i, L) => [{ u: L / 2, w: 4.3, y0: 1.2, y1: 15.6, arch: 4, pointed: true, depth: 1.5, glass: 'void', keepDepth: true }]);
      k.walls('stone', hex(7.7), 19.4, 37, (i, L) => [-1, 1].flatMap((s) => [lancet(L / 2 + s * 1.35, 1.5, 21.4, 27.4, { glass: 'void', mull: 0, depth: .7 }), lancet(L / 2 + s * 1.35, 1.5, 29.2, 35.4, { glass: 'void', mull: 0, depth: .7 })]));
      k.walls('stone', hex(7.2), 37, 54, (i, L) => [lancet(L / 2, 3, 39.2, 50.8, { glass: 'void', mull: 1, bar: .2, depth: .9 })]);
      for (const [r, y, by] of [[8.5, 19, .5], [7.7, 28, .22], [7.7, 36.6, .45], [7.2, 53.6, .6]]) k.band('trim', hex(r), y, y + .6, by, { lid: true, under: true });
      // Stepped buttresses on the six corners, each step ending in a pinnacle.
      for (let i = 0; i < 6; i++) k.within({ r: Math.PI / 6 + i * Math.PI / 3 }, () => {
        k.block('stone', [9.7, 10.2, 0], [3.8, 21, 2.1]); k.block('stone', [8.6, 28.8, 0], [2.8, 16.2, 1.7]); k.block('stone', [7.7, 45, 0], [1.9, 16.2, 1.3]);
        if (near) for (const [x, y, w, d] of [[9.7, 6, 4.1, 2.4], [9.7, 13, 4.1, 2.4], [8.6, 28, 3.1, 2], [7.7, 44, 2.2, 1.6]]) k.block('trim', [x, y, 0], [w, .35, d], { skip: '' });
        k.pinnacle('trim', 10.9, 0, 1.1, 20.7, 28.6); k.pinnacle('trim', 9.4, 0, .95, 36.9, 45.6); k.pinnacle('trim', 7.7, 0, 1.25, 53.1, 65);
        if (near) for (const s of [-1, 1]) { k.pinnacle('trim', 9.6, s * .85, .5, 20.7, 25.6); k.pinnacle('trim', 6.8, s * 1.6, .6, 54.1, 60.4); }
      });
      // Gablets over the belfry openings.
      for (let i = 0; i < 6; i++) k.within({ r: i * Math.PI / 3 + Math.PI / 2 }, () => { const z = -7.2 * Math.cos(Math.PI / 6); k.pediment('trim', 0, z, 3.8, 49.8, 6.6, .3, { edge: .35, over: .15 }); if (near) k.balustrade('trim', [-3.2, z + .2], [3.2, z + .2], 54.2, 1.3, { pitch: .6, w: .16 }); });
      // Crocketed spire with pierced bands.
      const S0 = 54.2, S1 = 111.4, R = 5.7, at = (y) => R * (S1 - y) / (S1 - S0);
      k.spire('stone', hex(R), S0, S1);
      for (let i = 0; i < 6; i++) {
        const t = Math.PI / 6 + i * Math.PI / 3, p = (y, o = .12) => [Math.cos(t) * (at(y) + o), y, Math.sin(t) * (at(y) + o)];
        k.bar('trim', p(S0), p(S1 - 1), near ? .42 : .6, near ? .42 : .6);
        if (near) for (let y = 58; y < 109; y += 2.6) { const c = p(y, .4), s = .28 + .3 * at(y) / R; k.block('trim', c, [s, s, s], { skip: '' }); }
      }
      for (const y of near ? [63, 71.5, 80, 88.5, 97] : [63, 80, 97]) k.band('trim', hex(at(y)), y, y + (near ? .55 : 1.1), near ? .22 : .4, { lid: true, under: true });
      if (near) {
        for (let i = 0; i < 6; i++) k.within({ r: i * Math.PI / 3 }, () => { for (const y of [57, 65.5, 74, 82.5, 91]) { const c = Math.cos(Math.PI / 6), h = 4.2, w = at(y + h) * .34, z0 = -at(y) * c - .1, z1 = -at(y + h) * c - .1; k.quad('void', [-w, y, z0], [w, y, z0], [w * .5, y + h, z1], [-w * .5, y + h, z1], [0, .1, -1]); } });
      }
      k.lathe('trim', 0, 0, [[.25, 110.8], [.62, 111.5], [.2, 112.2], [.12, 114]], near ? 8 : 4);
      if (near) k.block('trim', [0, 113.2, 0], [1.1, .22, .22], { skip: '' });
    });
  });
  return k.finish();
}
