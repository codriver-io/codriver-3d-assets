import { masonry, classic, outward, rect } from './gare-de-versailles-chateau-rive-gauche-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', trim: 'stone' } }), { near } = k, q = classic(k, { trim: 'stone', wall: 'brickwall', roof: 'zinc', lead: 'zinc' });
  const [cx, cz, r] = [-28.4, -28.2, -66.8];
  k.within({ x: cx, z: cz, r: r * DEG }, () => {
    const EAVE = 6.4, RISE = 2.3;
    /** Iron and glass gable between two stone piers: a fan light over a deep entrance. */
    const gable = (w) => {
      const X = w / 2 - 1.3, pier = (s) => { const x = s * (w / 2 - .5); k.block('stone', [x, 3.9, .3], [1.5, 7.8, 1.9]); k.block('stone', [x, .5, .3], [1.8, 1, 2.2]); k.block('stone', [x, 7.5, .3], [1.9, .4, 2.3], { skip: '' }); k.block('stone', [x, 8.05, .3], [2.1, .5, 2.5], { skip: '' }); if (near) k.block('stone', [x, 6, -.7], [.9, 1.4, .2], { skip: 's' }); };
      pier(-1); pier(1);
      k.wall('iron', [-X, 0], [X, 0], 0, 7.2, [{ u: X, w: 2 * X - 1, y0: 4.05, y1: 7.3, arch: X - .5, depth: .3, steps: near ? 10 : 6 }, { u: X, w: 2 * X - 1.2, y0: 0, y1: 3.4, depth: 1.6, glass: 'void', keepDepth: true }], { top: [[2 * X, 7.2], [X, 9.5], [0, 7.2]] });
      if (near) { const Y = 4.05; for (let i = 1; i < 8; i++) { const t = (i / 8) * Math.PI, R = X - .55; k.quad('iron', [-Math.cos(t) * .8 - Math.sin(t) * .05, Y + Math.sin(t) * .8 - Math.cos(t) * .05, .12], [-Math.cos(t) * .8 + Math.sin(t) * .05, Y + Math.sin(t) * .8 + Math.cos(t) * .05, .12], [-Math.cos(t) * R + Math.sin(t) * .05, Y + Math.sin(t) * R * .98 + Math.cos(t) * .05, .12], [-Math.cos(t) * R - Math.sin(t) * .05, Y + Math.sin(t) * R * .98 - Math.cos(t) * .05, .12], [0, 0, -1]); } }
      for (const s of [-1, 1]) { const H = 7.3, P = 9.75; k.quad('iron', [s * (X + .3), H, -.7], [0, P, -.7], [0, P, .6], [s * (X + .3), H, .6], [s, 1.4, 0]); k.quad('iron', [s * (X + .3), H - .55, -.7], [0, P - .55, -.7], [0, P, -.7], [s * (X + .3), H, -.7], [0, 0, -1]); k.quad('iron', [s * (X + .3), H - .55, -.7], [0, P - .55, -.7], [0, P - .55, 0], [s * (X + .3), H - .55, 0], [-s, -1.4, 0]); if (near) k.block('iron', [s * (X - .2), 6.5, -.35], [.35, 1.6, .7], { skip: 's' }); }
      k.lathe('iron', 0, -.2, [[.35, 9.5], [.2, 10.1], [.38, 10.4], [0, 11]], near ? 6 : 4);
    };
    // Twin brick ranges running back beside the tracks, each ending in an iron gable on the avenue.
    for (const [x, L] of [[-19.75, 33.8], [19.7, 33]]) {
      const inner = x < 0 ? 'n' : 's', outer = x < 0 ? 's' : 'n', row = { y0: 1.7, y1: 4.8, w: 2, arch: .7, mull: 1, dress: 'full' };
      q.wing({ x, z: L / 2 + .4, r: 90, L: L - .8, D: 9.1, h: EAVE, n: 8, m: 2, rows: [], skip: 'w', side: [row], f: { [outer]: { n: 8, rows: [row] }, [inner]: { n: 8, rows: [{ ...row, only: [4, 5, 6, 7] }] } }, belts: [[1.1, .3, .15, true], 5.3], pil: { w: .6, by: .15, y0: 0, y1: 5.9, plain: true, mat: 'brickwall' }, cornice: [.6, .4], roof: { kind: 'gable', h: RISE } });
      if (near) for (const s of [-1, 1]) for (let i = 0; i < 24; i++) k.block('stone', [x + s * 4.72, 5.62, 1.4 + i * (L - 2.4) / 23], [.3, .3, .42], { skip: s > 0 ? 'wt' : 'et' });
      k.within({ x }, () => gable(9.2));
    }
    // Concourse between them: a glazed iron screen of eight flat arches on a stone plinth, a low metal roof behind.
    const a = [-15.1, .9], b = [15.1, .9], n = 8, st = 30.2 / n;
    k.wall('iron', a, b, 1.2, 7, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * st, w: st - .4, y0: 1.5, y1: 5.9, arch: .7, depth: .25, mull: 5, bar: .06, steps: near ? 6 : 3 }))); k.block('stone', [0, .6, .75], [30.2, 1.2, .9], { skip: 'bsew' });
    k.block('iron', [0, 6.75, .7], [30.2, .5, .5], { skip: 'sew' }); if (near) { for (let i = 1; i < n; i++) k.block('iron', [-15.1 + i * st, 3.9, .75], [.24, 5.2, .3], { skip: 'sbt' }); for (const y of [2.6, 3.7, 4.8]) k.block('iron', [0, y, .86], [30, .07, .08], { skip: 'sew' }); for (let i = 0; i < 30; i++) k.block('iron', [-14.6 + i, 7.45, .7], [.05, .9, .05], { skip: 'b' }); for (const [x, w] of [[-8.3, 2.4], [-5.9, 1.1], [-2.2, 5], [3.1, 4], [8, 4.2]]) k.block('stone', [x, 7.75, .66], [w, .5, .16], { skip: '' }); }
    k.quad('zinc', [-15.2, 7, .9], [15.2, 7, .9], [15.2, 7.7, 8.6], [-15.2, 7.7, 8.6], [0, 1, -.1]); k.quad('zinc', [-15.2, 6.2, 15.6], [15.2, 6.2, 15.6], [15.2, 7.7, 8.6], [-15.2, 7.7, 8.6], [0, 1, .2]); k.wall('iron', b.map((v, i) => (i ? 15.4 : v)), a.map((v, i) => (i ? 15.4 : v)), 0, 6.1, Array.from({ length: 6 }, (_, i) => ({ u: (i + .5) * 30.2 / 6, w: 4.2, y0: .1, y1: 4.6, depth: .4, glass: i % 2 ? 'glass' : 'void' })));
    // Flat platform canopy at the head of the tracks.
    k.prism('zinc', outward([[-15.1, 15.6], [15.1, 15.6], [15.1, 18.6], [-15.1, 18.6]]), 4.6, 5, { bottom: true }); for (const x of [-10, 0, 10]) k.block('iron', [x, 2.3, 18], [.3, 4.6, .3], { skip: 'bt' });
  });
  return k.finish();
}
