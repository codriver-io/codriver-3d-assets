import { masonry, classic, rect, circle, outward, offset } from './beffroi-de-bethune-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass' } }), { near } = k, q = classic(k, { wall: 'stone', trim: 'dress', lead: 'lead' });
  const oct = (r, n = 8) => circle(r / Math.cos(Math.PI / n), n, 0, 0, Math.PI / n), sq = (h) => outward(rect(2 * h, 2 * h));
  k.within({ x: .4, z: -.9, r: -42.4 * Math.PI / 180 }, () => {
    // Massive foot with a battered face, then the shaft to the bell stage.
    const B = 4.7, C = 5.05, A = sq(B);
    k.loft('stone', sq(5.35), 0, A, 13.2); k.band('dress', A, 13.1, 13.5, .22);
    // Sides in ring order are read from their outward direction: the two square-side faces carry paired windows.
    A.forEach((a, i) => { const c = A[(i + 1) % 4], nx = c[1] - a[1], nz = a[0] - c[0], pair = nz > 1 || nx < -1; const op = { y0: 18.9, y1: 23.2, arch: true, pointed: true, depth: .7, glass: 'void', side: 'dress' };
      k.wall('stone', a, c, 13.2, 25.4, pair ? [{ ...op, u: B - 1.05, w: 1.45 }, { ...op, u: B + 1.05, w: 1.45 }] : [{ ...op, u: B, w: 1.7 }]);
      k.within({ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => {
        if (near) { for (const u of pair ? [-1.05, 1.05] : [0]) for (let j = 0; j < 5; j++) k.block('lead', [u, 19.4 + j * .62, .32], [pair ? 1.4 : 1.65, .12, .42], { skip: 'ew' }); k.block('dress', [0, 18.55, -.1], [4.2, .3, .28], { skip: 's' });
          for (const [u, y, w, h] of pair ? [[0, 15.2, .8, 1.1], [0, 11.7, .7, 1], [0, 8.4, 1.6, 2.3], [-1.9, 7.1, .7, 1.2]] : [[-.6, 15, .7, 1], [.8, 6.2, .7, 1.2]]) { const d = y < 13 ? -.65 * (1 - y / 13.2) - .16 : -.14; k.block('dress', [u, y, d / 2], [w + .3, h + .3, -d], { skip: 's' }); k.block('void', [u, y, d - .06], [w, h, .12], { skip: 's' }); } }
        // Pointed door in the battered foot.
        const D = near ? -.82 : -1.1, w = pair ? 1.15 : 1.3; k.poly('dress', [[-w - .35, 0, D], [w + .35, 0, D], [w + .35, 2, D], [0, 4, D], [-w - .35, 2, D]], [0, 0, -1]); k.poly('void', [[-w, 0, D - (near ? .12 : .5)], [w, 0, D - (near ? .12 : .5)], [w, 1.9, D - (near ? .12 : .5)], [0, 3.45, D - (near ? .12 : .5)], [-w, 1.9, D - (near ? .12 : .5)]], [0, 0, -1]);
        k.quad('dress', [w + .35, 0, 0], [w + .35, 0, D], [w + .35, 2, D], [w + .35, 2, 0], [1, 0, 0]); k.quad('dress', [-w - .35, 0, 0], [-w - .35, 0, D], [-w - .35, 2, D], [-w - .35, 2, 0], [-1, 0, 0]); for (const s of [-1, 1]) k.quad('dress', [s * (w + .35), 2, D], [0, 4, D], [0, 4, 0], [s * (w + .35), 2, 0], [s, 1, 0]);
      }); });
    k.band('dress', A, 17.7, 18, .16);
    // Corbelled crown: a ring of corbels, a breast-high parapet, solid corner turrets.
    const R = sq(C); if (near) for (let e = 0; e < 4; e++) k.within({ r: e * Math.PI / 2 }, () => { for (let i = 0; i < 9; i++) k.block('dress', [-3.4 + i * .85, 25.05, -B - .2], [.36, .75, .5], { skip: 's' }); }); k.loft('dress', A, 24.7, R, 25.5);
    k.walls('stone', R, 25.4, 31.6); k.flat('dress', R, 31.4); k.band('dress', R, 25.4, 25.75, .14);
    for (let e = 0; e < 4; e++) k.within({ r: e * Math.PI / 2 }, () => { k.within({ z: -C }, () => { q.clock(0, 29.6, 1.75, near ? .18 : .5, { face: 'void', rim: 'gold' }); if (near) for (let h = 0; h < 12; h++) { const t = h * Math.PI / 6; k.block('gold', [1.45 * Math.sin(t), 29.6 + 1.45 * Math.cos(t), -.27], [.2, .2, .1], { skip: 's' }); } if (near) for (const u of [-2.6, 2.6]) k.block('stone', [u, 32, .35], [1.3, .8, .7], { skip: 'b' }); k.block('stone', [0, 32, .35], [2.9, .8, .7], { skip: 'b' }); });
      const t = C - .75, O = circle(1.55, near ? 8 : 6, t, -t, Math.PI / 8); k.prism('stone', O, 25, 32.9, { bottom: true, cap: 'dress' }); if (near) { k.loft('dress', circle(.5, 8, t, -t, Math.PI / 8), 23.6, O, 25); k.band('dress', O, 25.5, 25.8, .12); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; k.block('stone', [t + 1.15 * Math.cos(a), 33.2, -t + 1.15 * Math.sin(a)], [.6, .6, .6], { skip: 'b' }); } for (const [x, z, w, d] of [[t + 2, -t, 1.3, .3], [t, -t - 2, .3, 1.3]]) k.block('dress', [x, 26.6, z], [w, .35, d], { skip: '' }); } });
    // Slate and lead steeple: gabled skirt, swelling gallery, needle.
    const up = [[2.9, 31.4], [2.35, 33], [1.55, 36.4], [1.3, 38.2], [2.25, 39.6], [2.25, 40.1]]; for (let i = 0; i + 1 < up.length; i++) k.loft('slate', oct(up[i][0]), up[i][1], oct(up[i + 1][0]), up[i + 1][1]); k.flat('lead', oct(2.25), 40.1);
    for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { k.within({ z: -2.75 }, () => { k.block('slate', [0, 32.7, .7], [1.5, 2.6, 1.4], { skip: 'bs' }); k.within({ z: .7 }, () => k.within({ r: Math.PI / 2 }, () => k.roof('slate', 1.8, 1.7, 34, 1.7, {}))); if (near) { k.block('void', [0, 32.9, -.06], [.7, 1.3, .12], { skip: 's' }); k.spire('gold', rect(.12, .12, 0, 0), 35.7, 36.5); } }); if (near) k.within({ r: Math.PI / 4 }, () => { k.block('slate', [0, 33, -2.7], [.5, 3.2, .5], { skip: 'b' }); k.spire('slate', rect(.62, .62, 0, -2.7), 34.6, 36.2); k.spire('gold', rect(.12, .12, 0, -2.7), 36.1, 36.8); }); });
    k.band('lead', oct(2.25), 39.7, 40.2, .2, { lid: true }); k.prism('void', oct(1.15), 40.1, 41.6, { top: false }); if (near) { for (const [x, z] of oct(1.95)) k.block('slate', [x, 40.85, z], [.18, 1.5, .18], { skip: 'bt' }); k.band('lead', oct(1.9), 40.75, 40.9, .12, { lid: true }); }
    const top = [[2.35, 41.5], [1.5, 42.4], [1.2, 43]]; k.flat('slate', oct(2.35), 41.5, false); for (let i = 0; i < 2; i++) k.loft('slate', oct(top[i][0]), top[i][1], oct(top[i + 1][0]), top[i + 1][1]); k.spire('slate', oct(1.2), 43, 46.2); if (near) k.band('lead', oct(1.2), 42.9, 43.1, .12, { lid: true });
    k.block('gold', [0, 46.6, 0], [near ? .12 : .3, 1.4, near ? .12 : .3], { skip: 'b' }); k.block('gold', [.15, 47.1, 0], [1.3, .5, near ? .12 : .3], { skip: '' }); if (near) { k.lathe('gold', 0, 0, [[0, 45.95], [.24, 46.2], [0, 46.45]], 6); k.block('gold', [.75, 47.4, 0], [.35, .3, .12], { skip: '' }); }
  });
  void offset;
  return k.finish();
}
