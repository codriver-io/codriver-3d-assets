// Bank of Montreal, Place d'Armes: open Corinthian portico, attic, and a flat copper dome on a drum.
import { masonry, rect } from './bank-of-montreal-head-office-parts.js';
import { SPEC, PALETTES } from './config.js';

export const BAY = 4.2, HALF = 14.75; // window and column pitch; half the width of the front
const PLINTH = 1.5, NECK = 13.9, CORNICE = 16.6, ATTIC = 22.4, OUT = 4.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', column: 'stone', door: 'glass', gild: 'relief' } }), { near } = k;
  k.within({ x: -32, z: 37, r: 29.5 * Math.PI / 180 }, () => {
    // Body: back and sides, the narrow link to the next building, flat roof round the drum.
    const [x0, x1, z0, z1] = [-17.2, 7.8, -12.85, 16.65], mid = (z0 + z1) / 2;
    const plain = (n, L, w = 1.5) => [3.4, 9.2, 15].flatMap((y) => Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w, y0: y, y1: y + 2.4, depth: .25 })));
    k.wall('stone', [x1, z1], [x0, z1], 0, ATTIC, plain(5, x1 - x0)); k.wall('stone', [x0, z1], [x0, z0], 0, ATTIC, plain(6, z1 - z0)); k.wall('stone', [x0, z0], [x1, z0], 19.2, ATTIC);
    k.wall('stone', [x0, -15.4], [9.6, -15.4], 0, 19.2); k.wall('stone', [9.6, -15.4], [9.6, z0], 0, 19.2, [2.6, 6.4, 10, 13.4, 16.4].map((y) => ({ u: 1.27, w: 1.2, y0: y, y1: y + 1.9, depth: .2 }))); k.wall('stone', [9.6, z0], [x1, z0], 0, 19.2); k.flat('roof', rect(9.6 - x0, 2.55, (9.6 + x0) / 2, -14.125), 19.2); k.wall('stone', [x0, z0], [x0, -15.4], 0, 19.2);
    k.flat('roof', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, mid), ATTIC);

    // ---- Front, in its own frame: X along the street, -Z out towards the square.
    k.within({ x: x1, z: mid, r: Math.PI / 2 }, () => {
      const W = 2 * HALF, us = [-3, -2, -1, 0, 1, 2, 3].map((i) => HALF + i * BAY), list = [...us.filter((u) => u !== HALF).map((u) => ({ u, w: 1.5, y0: 2.9, y1: 5.9, depth: .35, mull: 1, bar: .06 })), ...us.map((u) => ({ u, w: 1.4, y0: 8.9, y1: 11.7, depth: .35, mull: 1, bar: .06 })), { u: HALF, w: 2.3, y0: PLINTH, y1: 6.4, depth: .4, glass: 'door' }];
      k.wall('shade', [-HALF, 0], [HALF, 0], 0, NECK, list); if (near) k.surround('trim', [-HALF, 0], [HALF, 0], list, .28, .18, { jambs: true });
      if (near) for (const u of us) { const x = u - HALF, y = u === HALF ? 7.1 : 6.6, w = u === HALF ? 2.1 : 1.5; k.block('trim', [x, y, -.25], [w * 2 - .6, .25, .5], { skip: 's' }); k.poly('trim', [[x - w + .3, y + .13, -.4], [x + w - .3, y + .13, -.4], [x, y + .75, -.4]], [0, 0, -1]); for (const e of [-1, 1]) k.quad('trim', [x + e * (w - .3), y + .13, -.4], [x, y + .75, -.4], [x, y + .75, 0], [x + e * (w - .3), y + .13, 0], [e * .4, 1, 0]); }
      // Pilasters on the wall behind the columns and at both corners.
      for (const x of [-13.7, -10.5, ...(near ? [-6.3, -2.1, 2.1, 6.3] : []), 10.5, 13.7]) { k.block('trim', [x, (PLINTH + 12.5) / 2, -.2], [1.4, 12.5 - PLINTH, .4], { skip: 'sbt' }); k.block('trim', [x, 13.2, -.32], [1.8, 1.4, .64], { skip: 'st' }); }
      k.block('stone', [0, PLINTH / 2, -.25], [W + .4, PLINTH, .5], { skip: 'sb' });
      // Entablature and attic of the full front; near, a row of upright leaves makes the cresting.
      k.block('stone', [0, (NECK + CORNICE) / 2 - .3, -.3], [W + .6, CORNICE - NECK - .6, .6], { skip: 's' }); k.block('trim', [0, CORNICE - .3, -.75], [W + 1.8, .6, 1.5], { skip: 's' });
      k.wall('stone', [-HALF, 0], [HALF, 0], CORNICE, ATTIC); k.block('trim', [0, ATTIC - .9, -.35], [W + .9, .7, .7], { skip: 's' }); k.block('stone', [0, ATTIC - .15, .25], [W, .8, .5], { skip: 'b' });
      if (near) for (let i = 0; i < 20; i++) { const x = -HALF + .75 + i * (W - 1.5) / 19; k.poly('trim', [[x - .6, ATTIC - .55, -.55], [x + .6, ATTIC - .55, -.55], [x + .35, ATTIC + .25, -.5], [x, ATTIC + .6, -.5], [x - .35, ATTIC + .25, -.5]], [0, 0, -1]); k.poly('trim', [[x - .6, ATTIC - .55, -.55], [x + .6, ATTIC - .55, -.55], [x + .35, ATTIC + .25, -.5], [x, ATTIC + .6, -.5], [x - .35, ATTIC + .25, -.5]], [0, 0, 1]); }
      // Attic returns so the front reads as a block over the roofs beside it.
      for (const e of [-1, 1]) k.block('trim', [e * (HALF + .2), ATTIC - .9, 12.5], [.4, .7, 25], { skip: e > 0 ? 'w' : 'e' });

      // ---- Portico: six columns on tall plinths, steps between them, entablature, ceiling and pediment.
      const z = -(OUT - 1.05), P = 5 * BAY + 1.9;
      k.block('trim', [0, .6, -OUT / 2 + .3], [P, 1.2, OUT - 1.6], { skip: 'sb' }); if (near) for (let i = 0; i < 4; i++) k.block('trim', [0, .15 + i * .3, -OUT + 1.1 - (3 - i) * .32], [P - 2, .3, .34], { skip: 'sbew' });
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * BAY; k.block('trim', [x, PLINTH / 2, z], [2.1, PLINTH, 2.1]);
        if (near) { k.lathe('column', x, z, [[.95, PLINTH], [.95, PLINTH + .3], [.74, PLINTH + .55], [.72, 6], [.62, 12.4]], 14); k.lathe('trim', x, z, [[.7, 12.4], [.68, 12.9], [.86, 13.2], [.78, 13.3], [1.05, 13.68]], 8, { crisp: true }); k.block('trim', [x, 13.79, z], [1.75, .22, 1.75], { skip: 't' }); }
        else { k.lathe('column', x, z, [[.75, PLINTH], [.68, 12.5]], 6); k.lathe('column', x, z, [[.7, 12.5], [1.05, NECK]], 4, { from: Math.PI / 4 }); }
      }
      const depth = OUT - .6, zc = -.6 - depth / 2 - .02; k.block('stone', [0, (NECK + 16) / 2, zc], [P, 16 - NECK, depth], { skip: 'st' }); k.block('trim', [0, 16.3, zc - .3], [P + 1.2, .6, depth + .6], { skip: 's' });
      const front = zc - depth / 2 - .6, tip = 20.8, foot = P / 2 + .6; k.poly('stone', [[-foot + 1.6, 16.6, front + .75], [foot - 1.6, 16.6, front + .75], [0, tip - .95, front + .75]], [0, 0, -1]);
      for (const e of [-1, 1]) { k.quad('trim', [e * foot, 16.6, front], [0, tip, front], [0, tip - .75, front], [e * (foot - 2), 16.6, front], [0, 0, -1]); k.quad('trim', [e * (foot - 2), 16.6, front], [0, tip - .75, front], [0, tip - .75, front + .75], [e * (foot - 2), 16.6, front + .75], [0, -1, 0]); k.quad('roof', [e * foot, 16.6, front], [0, tip, front], [0, tip, 0], [e * foot, 16.6, 0], [e * .4, 1, 0]); }
      // Gable relief: a shield between standing figures, then seated and reclining ones towards the corners.
      k.within({ z: front + .74 }, () => {
        k.poly('gild', [[-8, 16.72, -.02], [8, 16.72, -.02], [0, 19.5, -.02]], [0, 0, -1]); if (!near) return;
        k.boss('relief', 0, 18.15, -.02, .75, .95, .3, .2, 10);
        const person = (x, y, h, lean) => { k.lathe('relief', x, -.2, [[.36, y], [.3, y + h * .3], [.38, y + h * .62], [.12, y + h * .8]], 7); k.lathe('relief', x + lean * .12, -.24, [[0, y + h * .76], [.16, y + h * .84], [.17, y + h * .92], [0, y + h]], 6); k.block('relief', [x + lean * .38, y + h * .55, -.3], [.5, .16, .2], { skip: 's' }); };
        for (const e of [-1, 1]) { person(e * 1.35, 16.72, 2, -e); person(e * 2.75, 16.72, 1.55, e); person(e * 4.1, 16.72, 1.2, -e); person(e * 5.05, 16.9, .75, e); k.block('relief', [e * 5.75, 16.92, -.2], [1.3, .4, .4], { skip: 'sb' }); k.block('relief', [e * 6.95, 16.84, -.14], [.9, .24, .28], { skip: 'sb' }); }
      });
    });

    // ---- Dome: a square copper-edged base, stone drum with small windows, two set-backs and ribbed copper.
    const cx = -4.3, cz = 2.2, s = near ? 40 : 16;
    k.prism('stone', rect(23.4, 23.4, cx, cz), ATTIC - .7, 23.2, { cap: 'patina' });
    k.lathe('stone', cx, cz, [[11.3, 23.2], [11.3, 25]], s); k.lathe('patina', cx, cz, [[11.3, 25], [11.45, 25.2], [10.3, 25.6], [10.3, 26.1], [9.6, 26.3], [9.6, 26.9], [9, 27.1]], s, { crisp: true });
    k.lathe('copper', cx, cz, [[9, 27.1], [7.6, 28.6], [6, 29.8], [4, 30.9], [2, 31.5], [0, 31.7]], s);
    if (near) { for (let i = 0; i < 20; i++) { const t = i / 20 * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t); [[9, 27.1], [7.6, 28.6], [6, 29.8], [4, 30.9], [2, 31.5]].slice(0, 5).reduce((p, n) => { const w = .09, P = (r, y, e, up) => [cx + r * c - e * w * sn, y + up, cz + r * sn + e * w * c]; k.quad('copper', P(p[0], p[1], -1, .14), P(p[0], p[1], 1, .14), P(n[0], n[1], 1, .14), P(n[0], n[1], -1, .14), [c * .4, 1, sn * .4]); return n; }); } for (let i = 0; i < 12; i++) { const t = (i + .5) / 12 * Math.PI * 2; k.within({ x: cx + Math.cos(t) * 11.42, z: cz + Math.sin(t) * 11.42, r: t + Math.PI / 2 }, () => k.quad('glass', [-.7, 23.7, 0], [.7, 23.7, 0], [.7, 24.5, 0], [-.7, 24.5, 0], [0, 0, -1])); } }
    k.lathe('copper', cx, cz, [[1.3, 31.45], [1.3, 31.75], [0, SPEC.height]], near ? 16 : 6);
  });
  return k.finish();
}
