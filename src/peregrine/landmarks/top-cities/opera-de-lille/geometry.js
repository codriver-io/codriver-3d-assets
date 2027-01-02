import { masonry, classic, rect, circle, outward, offset } from './opera-de-lille-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { step: 'trim', void: 'glass', iron: 'glass' } }), { near } = k, q = classic(k, { roof: 'zinc' });
  // +Z faces the Place du Théâtre; the stage house rises at the back.
  k.within({ x: 3.5, z: -1, r: 28.8 * Math.PI / 180 }, () => {
    const H = 18.2, TOP = 22.6, PAV = -13;
    // Side and rear walls of the long body: base, tall first floor, low attic windows.
    const body = (a, c, n) => q.front(a, c, 0, 20.4, { n, rows: [{ y0: 1.6, y1: 4.6, w: 1.5, dress: 'head' }, { y0: 8, y1: 12.6, w: 1.6, dress: 'full', mull: 1, hood: 'flat' }, { y0: 14.4, y1: 16, w: 1.4, dress: 'head' }], belts: [[6.4, .6, .3, true], [H - 1, 1, .8, true], [19.9, .5, .3]] });
    body([18.8, -66.9], [18.8, PAV], 13); body([-19, PAV], [-19, -66.9], 13); body([-19, -66.9], [18.8, -66.9], 9); k.flat('zinc', outward([[-19, PAV + 1], [18.8, PAV + 1], [18.8, -66.9], [-19, -66.9]]), 20.4);
    // Front pavilion: a rusticated base, a giant order round three arched windows, a high attic.
    const P = outward([[-19.6, PAV], [19.6, PAV], [19.6, 0], [16.3, 0], [16.3, 1], [-15.9, 1], [-15.9, 0], [-19.6, 0]]);
    const F = (a, c, o) => q.front(a, c, 0, H, { belts: [[1.2, .6, .3, true], [6.3, .8, .45, true], [H - 1.9, 1.9, .9, true]], ...o });
    F([16.3, 1], [-15.9, 1], { add: [-5.8, 0, 5.8].flatMap((c) => [{ c, w: 2.6, y0: .9, y1: 5.2, dress: 'full', glass: 'void', depth: .5 }, { c, w: 3.4, y0: 7.4, y1: 14.2, arch: true, dress: 'full', depth: .8, mull: 2, side: 'trim', keepDepth: true }]) });
    F([19.6, 0], [16.3, 0], {}); F([-15.9, 0], [-19.6, 0], {}); F([16.3, 0], [16.3, 1], {}); F([-15.9, 1], [-15.9, 0], {});
    for (const [a, c] of [[[19.6, PAV], [19.6, 0]], [[-19.6, 0], [-19.6, PAV]]]) { F(a, c, { add: [{ c: 0, w: 2.2, y0: .4, y1: 4.8, dress: 'full', glass: 'void', depth: .4 }, { c: 0, w: 3.4, y0: 7.4, y1: 14, arch: true, dress: 'full', mull: 2, depth: .6 }], pil: { w: 1.1, by: .35, y0: 7.1, y1: 16.2, at: [2.6, 5.6], far: true } }); q.along(a, c, (L) => { q.pediment(L / 2, H, L / 2 - .6, 2.7, .7, 1.2); if (near) { k.block('trim', [L / 2, 6.95, -.8], [5, .3, 1.6], { skip: 's' }); q.balustrade([[L / 2 - 2.4, -1.45], [L / 2 + 2.4, -1.45]], 7.1, .9, { posts: 0, pitch: .5 }); } }); }
    q.along([16.3, 1], [-15.9, 1], (L) => { const m = L / 2;
      for (const s of [-1, 1]) { for (const u of [2.9, 8.6, 15.1]) { k.column ? k.column('trim', m + s * u, -.35, .55, 7.1, 16.2, { keep: true }) : k.block('trim', [m + s * u, 11.6, -.3], [1, 9, .6], { skip: 's' }); }
        // Relief groups between the outer columns, on carved consoles.
        k.block('trim', [m + s * 11.9, 10.8, -.25], [3.6, 7.4, .5], { skip: 's' }); q.figure(m + s * 11.6, -.75, 7.8, 5.6); if (near) { q.figure(m + s * 12.5, -.7, 9.6, 3.6); k.block('trim', [m + s * 11.9, 5.1, -.35], [2.8, 2.6, .7], { skip: 's' }); q.figure(m + s * 11.9, -.8, 7.2, 1.4); k.block('trim', [m + s * 12.6, 20.4, -.2], [4.4, 1.8, .4], { skip: 's' }); q.figure(m + s * 12.6, -.35, 19.6, 1.7); } }
      if (near) for (const u of [-5.8, 0, 5.8]) { k.block('trim', [m + u, 7.1, -.5], [4, .25, 1], { skip: 's' }); q.balustrade([[m + u - 1.9, -.95], [m + u + 1.9, -.95]], 7.2, .8, { posts: 0, pitch: .4 }); }
      // Apollo and the Muses over the cornice.
      k.poly('trim', [[m - 6.4, H, .3], [m + 6.4, H, .3], [m + 5.5, 21.4, .3], [m + 3, 24.6, .3], [m, 26, .3], [m - 3, 24.6, .3], [m - 5.5, 21.4, .3]], [0, 0, -1]); k.poly('trim', [[m - 6.4, H, 1.3], [m + 6.4, H, 1.3], [m + 5.5, 21.4, 1.3], [m + 3, 24.6, 1.3], [m, 26, 1.3], [m - 3, 24.6, 1.3], [m - 5.5, 21.4, 1.3]], [0, 0, 1]); { const p = [[-6.4, H], [-5.5, 21.4], [-3, 24.6], [0, 26], [3, 24.6], [5.5, 21.4], [6.4, H]]; for (let i = 0; i < 6; i++) { const [a, y] = p[i], [b, t] = p[i + 1]; k.quad('trim', [m + a, y, .3], [m + b, t, .3], [m + b, t, 1.3], [m + a, y, 1.3], [y - t, b - a, 0]); } }
      for (const [u, z, y, h] of [[0, .2, 23.4, 5.4], [-1.7, -.2, 20.6, 4.2], [1.8, -.2, 20.4, 4.2], [-4, 0, 19, 4.6], [4.1, 0, 19, 4.4], ...(near ? [[-.7, -.6, 18.4, 3.4], [.9, -.6, 18.4, 3.2], [-5.6, .1, 18.3, 2.8], [5.7, .1, 18.3, 2.8], [-2.4, -.6, 18.3, 2.8], [2.6, -.6, 18.3, 2.8]] : [])]) q.figure(m + u, z, y, h); });
    k.walls('stone', offset(P, -.3), H, TOP); k.band('trim', offset(P, -.3), TOP - .6, TOP, .4, { lid: false }); k.flat('zinc', offset(P, -.3), TOP - .1); if (near) k.band('trim', offset(P, -.3), H, H + .5, .25);
    for (const [x, z] of [[-18.6, -.8], [-15.4, .3], [-9, .3], [9.4, .3], [15.8, .3], [18.6, -.8], [-18.6, -12.4], [18.6, -12.4]]) { k.block('trim', [x, TOP + .3, z], [1.2, .7, 1.2], { skip: 'b' }); k.lathe('trim', x, z, [[.3, TOP + .6], [.62, TOP + 1.3], [.5, TOP + 2], [.18, TOP + 2.5], [0, TOP + 2.9]], near ? 7 : 4); }
    // Broad front steps.
    for (let i = 0, n = near ? 8 : 3; i < n; i++) k.block('step', [.2, 1.1 * (n - i) / n / 2, 1.6 + i * 3.4 / n], [35 + i * 2 * 1.2 / n, 1.1 * (n - i) / n, 3.4 / n + .02], { skip: 'bn' }); k.block('step', [.2, .55, 1.3], [35, 1.1, .7], { skip: 'bn' });
    // Roofs: foyer, shallow auditorium cone with its lantern, steep stage house.
    { const R = outward(rect(17.4, 17, -1, -11.6)); k.loft('zinc', R, 22.4, offset(R, -.3), 25); const Y = (z) => 25.4 + (z < -11.6 ? 2.9 : 2.9 * (-3.1 - z) / 8.5); const c = (x, z) => [x, Y(z), z]; k.quad('zinc', c(-9.4, -3.4), c(7.4, -3.4), c(7.4, -11.6), c(-9.4, -11.6), [0, 1, .3]); k.quad('zinc', c(-9.4, -11.6), c(7.4, -11.6), c(7.4, -19.8), c(-9.4, -19.8), [0, 1, 0]); for (const [x, s] of [[-9.4, -1], [7.4, 1]]) k.poly('zinc', [[x, 25, -3.4], c(x, -3.4), c(x, -11.6), c(x, -19.8), [x, 25, -19.8]], [s, 0, 0]); k.quad('zinc', [-9.4, 25, -19.8], [7.4, 25, -19.8], c(7.4, -19.8), c(-9.4, -19.8), [0, 0, -1]); }
    { const R = outward(rect(26.4, 26, .2, -26.6)); k.walls('stone', R, 20.4, 23.4); k.band('trim', R, 23, 23.5, .3); k.flat('zinc', R, 23.4); k.within({ x: .2, z: -27.4 }, () => { const n = near ? 28 : 14; k.lathe('zinc', 0, 0, [[12.4, 23.5], [12.4, 24.3], [3.4, 27.6]], n); k.lathe('zinc', 0, 0, [[3.3, 27.3], [3.3, 30], [3.6, 30.2], [0, 31.4]], near ? 18 : 10); }); }
    { const S = outward(rect(26, 21.6, .2, -50.6)); k.walls('stone', S, 20.4, 31, (i, L) => near ? [.2, .4, .6, .8].map((f) => ({ u: L * f, w: 1.5, y0: 27.4, y1: 28.9, arch: true, glass: 'void', depth: .25, side: 'trim' })) : [], { side: 'trim' }); k.band('trim', S, 26, 26.5, .3); k.band('trim', S, 30.2, 31, .6, { lid: false, under: true });
      const lv = [[.55, 31], [-1.2, 34], [-3.2, 36.7], [-5.8, 38.8], [-7, 39.4]]; for (let i = 0; i + 1 < lv.length; i++) k.loft('mauve', offset(S, lv[i][0]), lv[i][1], offset(S, lv[i + 1][0]), lv[i + 1][1]); const T = offset(S, -7); k.walls('zinc', T, 39.2, 40.2); k.flat('zinc', T, 40.2); k.block('zinc', [.2, 40.6, -50.6], [8, .9, 3.4], { skip: 'b' });
      if (near) { q.balustrade(T, 40.2, .7, { mat: 'zinc', posts: 0, pitch: .8 }); for (let i = 0; i < 4; i++) { const p = lv.map(([d, y]) => { const c = offset(S, d)[i]; return [c[0], y + .18, c[1]]; }); for (let j = 0; j + 1 < p.length; j++) q.beam('zinc', p[j], p[j + 1], .7, .4); } } }
  });
  return k.finish();
}
