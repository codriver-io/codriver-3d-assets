import { masonry, classic, outward, circle } from './chateau-de-sceaux-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { door: 'glass' }, far: { door: 'glass', void: 'glass', brick: 'brickwall' } }), { near } = k, q = classic(k);
  // X runs along the house from north to south, -Z is the entrance court.
  const [cx, cz, r] = [0.4, 3.2, 77.1];
  k.within({ x: cx, z: cz, r: r * DEG }, () => {
    const EAVE = 13.2, base = { y0: .4, y1: 1.2, w: 1.3 }, ground = { y0: 2, y1: 5.9, w: 1.6, dress: 'full', mull: 1 }, upper = { y0: 7.9, y1: 11.6, w: 1.6, dress: 'full', mull: 1, hood: 'arc' };
    const belts = [[1.6, .35, .22, true], [6.8, .5, .28, true]], brick = { mat: 'brickwall', dw: .4, belts, cornice: [.9, .6], rows: [base, ground, upper] }, DOR = { w: 1.8, h: 2.3, inset: .2, style: 'arc' };
    // Main range between the pavilions.
    q.wing({ z: 2.6, L: 28.4, D: 11, h: EAVE, n: 9, ...brick, rows: brick.rows.map((v) => ({ ...v, skip: [3, 4, 5] })), pil: { w: .7, by: .2, y0: 1.8, y1: 12.3, plain: true }, skip: 'ew', roof: { kind: 'hip', h: 9.4, hip: 0 }, dor: { n: { n: 9, ...DOR, skip: [3, 4, 5] }, s: { n: 9, ...DOR, skip: [3, 4, 5] } }, chim: [[-2.9, -.6, 1.1, 2.1, 25.2], [2.9, -.6, 1.1, 2.1, 25.2], [-12.1, 0, 1.3, 2.6, 25.2], [12.1, 0, 1.3, 2.6, 25.2]] });
    // Pale quoins and a mid band on the four chimney stacks.
    if (near) for (const [x, w, d] of [[-2.9, 1.1, 2.1], [2.9, 1.1, 2.1], [-12.1, 1.3, 2.6], [12.1, 1.3, 2.6]]) for (const a of [-1, 1]) for (const b of [-1, 1]) k.block('trim', [x + a * (w / 2 - .1), 22.6, 2 + b * (d / 2 - .1)], [.46, 5, .46], { skip: 'bt' });
    // End pavilions, one bay wide, pushed forward on the court side.
    for (const s of [-1, 1]) {
      q.wing({ x: s * 17.45, z: -.5, r: 90, L: 18.8, D: 7.3, h: EAVE, ...brick, rows: [], f: { n: { n: 4, rows: s > 0 ? brick.rows : brick.rows.map((v) => ({ ...v, only: [0] })) }, s: { n: 4, rows: s < 0 ? brick.rows : brick.rows.map((v) => ({ ...v, only: [3] })) }, w: { n: 1, rows: [base, { ...ground, w: 1.8 }, { ...upper, w: 1.8, hood: 'tri' }] }, e: { n: 1, rows: [base, { ...ground, w: 1.8 }, { ...upper, w: 1.8, hood: 'tri' }] } }, quoins: true, roof: { kind: 'hip', h: 9.6, hip: 4.4 }, dor: { e: { n: 1, w: 2, h: 2.7, inset: .1, style: 'arc' }, w: { n: 1, w: 2, h: 2.7, inset: .1, style: 'arc' } } });
      for (const z of [-5.4, 4.4]) k.lathe('lead', s * 17.45, z, [[.3, EAVE + 9.4], [.12, EAVE + 10.2], [.32, EAVE + 10.6], [.06, EAVE + 11], [0, EAVE + 12]], near ? 6 : 4);
      if (near) for (const y of [4.2, 9.8]) for (const u of [-2.4, 2.4]) k.block('trim', [s * 17.45 + u, y, -10.1], [.8, 1.8, .4], { skip: 's' });
    }
    // Entrance pavilion under a tall cut-off roof, its garden side breaking out in three faces.
    q.wing({ z: 1.4, L: 8, D: 12, h: EAVE, n: 3, m: 1, mat: 'trim', rows: [{ ...upper, w: 1.4 }], side: [], skip: 's', belts, pil: { w: .8, by: .35, y0: 1.6, y1: 12.2, far: true }, cornice: [.9, .6], f: { n: { n: 3, rows: [{ y0: 1.2, y1: 6, w: 2, arch: true, only: [1], dress: 'full', depth: .5, glass: 'door' }, { ...upper, w: 1.4 }] } }, dor: { n: { n: 1, w: 2.4, h: 3, inset: 0, style: 'arc' } } });
    const bay = [[4, 7.4], [4, 8.1], [1.9, 10.8], [-1.9, 10.8], [-4, 8.1], [-4, 7.4]], ex = (p) => [p[0] * 1.13, 1.4 + (p[1] - 1.4) * 1.07];
    for (let i = 0; i < 5; i++) q.front(bay[i], bay[i + 1], 0, EAVE, { mat: 'trim', add: i > 0 && i < 4 ? [{ ...ground, y0: 1.7, w: i === 2 ? 2 : 1.5, c: 0 }, { ...upper, w: i === 2 ? 2 : 1.5, c: 0 }] : [], belts: i > 0 && i < 4 ? [...belts, [EAVE - .45, .9, .5, true]] : [] });
    const foot = [[-4.6, -5.2], [4.6, -5.2], ex(bay[1]), ex(bay[2]), ex(bay[3]), ex(bay[4])], top = [[-1.5, -.4], [1.5, -.4], [1.5, 3.2], [1.3, 3.8], [-1.3, 3.8], [-1.5, 3.2]];
    k.loft('slate', foot, EAVE, top, 23.4); k.flat('lead', outward(top), 23.4); k.flat('trim', outward(foot), EAVE - .01, false);
    k.within({ z: 9.4, r: Math.PI }, () => q.dormer(0, EAVE + .3, -1, 2.4, 3, 1.4, { style: 'arc' }));
    // Lantern.
    k.within({ z: 1.7 }, () => { const O = outward(circle(1.25, 8)); k.prism('lead', O, 23.4, 24.2); for (const [a, b] of O) k.block('lead', [a * .86, 25.3, b * .86], [.28, 2.2, .28], { skip: 'bt' }); if (near) k.lathe('void', 0, 0, [[.7, 24.2], [.7, 26.4]], 8); k.prism('lead', outward(circle(1.4, 8)), 26.4, 26.75, { bottom: true }); k.lathe('slate', 0, 0, [[1.3, 26.75], [1, 27.6], [.35, 28.2], [.2, 29], [.06, 30.2], [0, 30.6]], near ? 8 : 6); });
    // Stairs on both fronts.
    k.within({ z: -4.6 }, () => q.steps(0, -.4, 4.4, 1.2, 3, near ? 6 : 3, 'trim', .8)); k.within({ z: 10.8, r: Math.PI }, () => q.steps(0, 0, 6, 1.6, 4.4, near ? 8 : 3, 'trim', 1.2));
  });
  return k.finish();
}
