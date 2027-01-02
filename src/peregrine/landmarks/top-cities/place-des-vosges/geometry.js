import { masonry, rect, bays } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: centre of the square, X along the north and south fronts. Pavilion limits are the roof valleys in the LiDAR.
export const FACE = 70, SOUTH = 74.4, NORTH = -66.6, DEPTH = 10.4;
export const ROWS = {
  south: [-70, -53, -37.5, -22.5, -7.2, 8.2, 23.5, 38.8, 54.6, 70],
  north: [-72, -56.5, -40, -24, -9, 7.2, 23.5, 39, 54.4, 72],
  west: [-57, -41.5, -26.5, -12, 2, 17, 32, 46.4, 60.6, 74.4],
  east: [-59, -44, -29.5, -14.5, 0, 15.5, 30.5, 45.2, 60, 74.4],
};
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'void', joinery: 'stone' } }), { near } = k, T = Math.PI / 2;
  const EAVE = 13.6, RIDGE = 19.6;

  /** One hôtel: four arches, two brick storeys dressed in stone, its own steep hipped roof. */
  function pavilion(x0, x1, seed) {
    const w = x1 - x0, n = 4, step = (w - 1.1) / n, D = DEPTH, a = [-w / 2, 0], c = [w / 2, 0];
    k.within({ x: (x0 + x1) / 2 }, () => {
      const arches = bays(n, .55, w - .55, { w: step - 1, y0: 0, y1: 4.35, arch: true, depth: .75, glass: near ? null : 'void' });
      k.wall('stone', a, c, 0, 5.1, arches);
      if (near) {
        k.wall('shade', [w / 2, .75], [-w / 2, .75], 0, 5.1, arches.map((o) => ({ ...o, u: w - o.u, depth: 0 })));
        k.wall('shade', [-w / 2, 4.4], [w / 2, 4.4], 0, 5.1, bays(n, .55, w - .55, { w: step - 1.3, y0: .3, y1: 3.3, depth: .12, glass: 'void' }));
        k.flat('shade', [[-w / 2, .75], [w / 2, .75], [w / 2, 4.4], [-w / 2, 4.4]], 5.1, false);
      }
      const lit = (i, f) => ((i * 7 + f * 3 + seed * 5) % 4 === 0 ? 'lit' : 'glass');
      const first = bays(n, .55, w - .55, { w: 1.5, y0: 5.75, y1: 8.8, depth: .22, mull: 1, bar: .07, side: 'joinery' }).map((o, i) => ({ ...o, glass: lit(i, 1) }));
      const second = bays(n, .55, w - .55, { w: 1.45, y0: 9.95, y1: 12.4, depth: .22, mull: 1, bar: .07, side: 'joinery' }).map((o, i) => ({ ...o, glass: lit(i, 2) }));
      k.wall('brick', a, c, 5.1, EAVE, [...first, ...second]);
      if (near) { k.surround('stone', a, c, first, .36, .13, { jambs: true, nosill: true }); k.surround('stone', a, c, second, .36, .13, { jambs: true, nosill: true }); }
      k.pilasters('stone', near ? [-w / 2 + .32, w / 2 - .32] : [-w / 2 + .32], near ? .64 : 1.1, 5.1, EAVE - .5, .15, { plain: true });
      k.course('stone', 0, w, 5.1, 5.45, .22); if (near) k.course('stone', 0, w, 9.15, 9.42, .2); k.course('stone', 0, w, EAVE - .5, EAVE, .45, 0, { skip: 's' });
      k.wall('stone', [w / 2, D], [-w / 2, D], 0, EAVE, [...(near ? bays(n, .5, w - .5, { w: 1.3, y0: 1, y1: 3.6, depth: .12 }) : []), ...bays(n, .5, w - .5, { w: 1.3, y0: 5.9, y1: 8.6, depth: .12 }), ...bays(n, .5, w - .5, { w: 1.3, y0: 10, y1: 12.3, depth: .12 })].map((o, i) => ({ ...o, glass: (i + seed) % 6 === 2 ? 'lit' : 'glass' })));
      k.roof('slate', w, D, EAVE, RIDGE - EAVE, { hip: 3.3, z: D / 2 });
      for (const [i, x] of k.spread(n, w - 1.1).entries()) {
        const big = i === 1 || i === 2, h = big ? 2.3 : 1.25;
        if (big || near) k.dormer('stone', 'slate', x, EAVE + .1, .3, big ? 1.75 : 1.2, h, big ? 2.4 : 1.35, { round: seed % 2, rise: big ? .7 : .35, arch: big ? undefined : .3 });
      }
      k.block('brick', [w / 2 - .02, 18, D / 2 + 1.6], [1, 6.2, 2.4], { skip: 'b', cap: 'stone' });
    });
  }
  /** The King's and Queen's pavilions: three arches to the street behind, a storey taller. */
  function royal(x0, x1, eave, ridge, out, D) {
    const w = x1 - x0, a = [-w / 2, -out], c = [w / 2, -out];
    k.within({ x: (x0 + x1) / 2 }, () => {
      const arches = [-1, 0, 1].map((i) => ({ u: w / 2 + i * w * .32, w: i ? 3 : 3.6, y0: 0, y1: i ? 4.9 : 5.6, arch: true, depth: .8, glass: near ? null : 'void' }));
      k.wall('stone', a, c, 0, 6.4, arches);
      if (near) for (const o of arches) k.within({ x: o.u - w / 2, z: -out }, () => k.tunnel('shade', { ...o, u: 0 }, .8, D));
      k.wall('stone', [w / 2, D - out], [-w / 2, D - out], 0, 6.4, arches.map((o) => ({ ...o, u: w - o.u, depth: .3 })));
      const up = [-2, -1, 0, 1, 2].flatMap((i) => [{ u: w / 2 + i * w * .19, w: 1.4, y0: 7.2, y1: 10.9, depth: .25, mull: 1, bar: .07, side: 'joinery', glass: i ? 'glass' : 'lit' }, { u: w / 2 + i * w * .19, w: 1.3, y0: 12.1, y1: eave - 1.6, depth: .25, mull: 1, bar: .08, side: 'joinery', glass: 'glass' }]);
      k.wall('brick', a, c, 6.4, eave, up); if (near) k.surround('stone', a, c, up, .42, .14, { jambs: true, nosill: true });
      for (const s of [-1, 1]) k.wall('brick', s < 0 ? [-w / 2, D - out] : c, s < 0 ? a : [w / 2, D - out], 0, eave, []);
      k.wall('brick', [w / 2, D - out], [-w / 2, D - out], 6.4, eave, near ? up.map((o) => ({ ...o, u: w - o.u })) : []);
      k.within({ z: -out }, () => {
        if (near) { k.block('stone', [0, 6.75, -.5], [3.2, .22, 1], { skip: 's' }); k.block('stone', [0, 7.35, -.94], [3.2, .9, .12], { skip: 'b' }); }
        k.pilasters('stone', [-w / 2 + .5, w / 2 - .5], .9, 6.4, eave - .7, .17, { plain: true });
        k.course('stone', 0, w, 6.2, 6.6, .3); if (near) k.course('stone', 0, w, 11.3, 11.6, .24);
      });
      k.within({ z: D / 2 - out }, () => { k.band('stone', rect(w, D), eave - .65, eave, .5, { under: true }); k.roof('slate', w, D, eave, ridge - eave, { hip: 5 }); for (const s of [-1, 1]) k.block('brick', [s * (w / 2 - 1.1), (eave + ridge) / 2 + .4, 1.2], [1.3, ridge - eave - 1.6, 3], { cap: 'stone' }); });
      for (const x of [-w * .3, 0, w * .3]) k.dormer('stone', 'slate', x, eave + .05, -out + .35, x ? 1.8 : 2.4, x ? 2.4 : 3.1, x ? 2.2 : 2.7, { round: !x, rise: .9 });
    });
  }
  function row(limits, special) {
    limits.slice(1).forEach((x1, i) => { const x0 = limits[i]; if (special && i === special.at) royal(x0, x1, special.eave, special.ridge, special.out, special.D); else pavilion(x0, x1, i + limits.length); });
    const D = DEPTH, l = limits[0], r = limits.at(-1), side = [6, 10.1].flatMap((y) => bays(3, 1.2, D - 1.2, { w: 1.35, y0: y, y1: y + 2.4, depth: .2 }));
    for (const [a, c] of [[[l, D], [l, 0]], [[r, 0], [r, D]]]) { k.wall('brick', a, c, 0, EAVE, side); k.within({ x: a[0], z: D / 2, r: a[0] === l ? -T : T }, () => { if (near) k.surround('stone', [-D / 2, 0], [D / 2, 0], side, .32, .12, { jambs: true, nosill: true }); k.pilasters('stone', [-D / 2 + .35, D / 2 - .35], .68, 0, EAVE - .5, .15, { plain: true }); k.course('stone', 0, D, 5.1, 5.45, .2); k.course('stone', 0, D, EAVE - .5, EAVE, .4, 0, { skip: 's' }); }); }
  }
  k.within({ r: SPEC.axisDeg * Math.PI / 180 }, () => {
    k.within({ z: SOUTH }, () => row(ROWS.south, { at: 4, eave: 16.6, ridge: 26, out: 1.2, D: 13.4 }));
    k.within({ z: NORTH, r: Math.PI }, () => row([...ROWS.north].reverse().map((v) => -v), { at: 4, eave: 15.4, ridge: 23, out: .8, D: 11.4 }));
    k.within({ x: -FACE, r: T }, () => row(ROWS.west));
    k.within({ x: FACE, r: -T }, () => row([...ROWS.east].reverse().map((v) => -v)));
    // South-east corner house, closing the two fronts.
    k.within({ x: FACE + DEPTH / 2, z: SOUTH + DEPTH / 2 }, () => { const S = DEPTH - .1; k.walls('brick', rect(S, S), 0, EAVE); k.sides(S, S, () => { const o = [1.4, 6, 10.1].flatMap((y) => bays(3, 1.2, S - 1.2, { u: 0, w: 1.35, h: 2.4, y })); for (const p of o) { const x = p.u - S / 2; k.quad('glass', [x - .67, p.y, -.21], [x + .67, p.y, -.21], [x + .67, p.y + 2.4, -.21], [x - .67, p.y + 2.4, -.21], [0, 0, -1]); if (near) for (const e of [-1, 1]) k.block('stone', [x + e * .85, p.y + 1.2, -.14], [.34, 2.9, .28], { skip: 's' }); } k.pilasters('stone', [-S / 2 + .35, S / 2 - .35], .68, 0, EAVE - .5, .15, { plain: true }); k.course('stone', 0, S, EAVE - .5, EAVE, .4, 0, { skip: 's' }); }, 'es'); k.roof('slate', DEPTH - .1, DEPTH - .1, EAVE, 5.4, { hip: 5 }); });
  });
  return k.finish();
}
