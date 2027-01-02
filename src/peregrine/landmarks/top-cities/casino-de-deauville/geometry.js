import { masonry, classic, outward, rect, circle } from './casino-de-deauville-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { iron: 'glass', awning: 'cream', hedge: 'glass', plant: 'roof' } }), { near } = k, q = classic(k, { wall: 'cream' });
  k.within({ r: -42.2 * DEG }, () => {
    const W = -40.5, E = 41.5, G = 4.4, CO = 11.3, T = 12.7;
    // Rusticated base, tall round-arched windows with keystones, a full entablature and a balustrade.
    const big = { y0: 5.3, y1: 9.9, arch: true, w: 2.3, dress: 'full', mull: 2, depth: .4 }, base = { y0: .4, y1: 3.4, w: 2.2, depth: .3 };
    const crown = (L) => { k.block('trim', [L / 2, 10.95, -.14], [L + .3, .5, .28], { skip: 's' }); k.block('trim', [L / 2, 11.5, -.4], [L + .8, .4, .8], { skip: 's' }); };
    const face = (a, c, n, o = {}) => {
      q.front(a, c, 0, T - 1, { n, e: o.e ?? .6, rows: n ? [{ ...base, ...o.base }, { ...big, ...o.big }] : [], belts: [[G, .4, .25, true]] });
      q.along(a, c, (L) => { crown(L); if (n) { const P = (L - 2 * (o.e ?? .6)) / n; for (let i = 0; i < n; i++) { const u = (o.e ?? .6) + (i + .5) * P; if (near) { k.block('trim', [u, 10, -.22], [.5, .8, .44], { skip: 's' }); if (!o.plain) k.block('iron', [u, 5.6, -.45], [2.5, .8, .1], { skip: '' }); } } } });
      q.balustrade([a, c], T - 1, 1.1, { open: true, posts: 0, pitch: near ? .55 : 1 }); if (near && n) q.along(a, c, (L) => { const m = Math.max(1, Math.round(L / 9)); for (let i = 0; i <= m; i++) { const u = .5 + i * (L - 1) / m; k.block('trim', [u, T - .4, .1], [.9, 1.3, .8], { skip: 'b' }); k.lathe('trim', u, .1, [[.2, T + .2], [.55, T + .6], [.5, T + .9], [.12, T + 1.2]], 6); } });
    };
    // Two round corner pavilions towards the sea, a little taller, each with five tall windows between plain piers.
    const drum = (cx, cz, a0, a1) => {
      const R = 7.8, p = (r, t) => [cx + r * Math.cos(t * DEG), cz + r * Math.sin(t * DEG)], y = T + .9, pw = 12.5, ww = ((a1 - a0) - 6 * pw) / 5, A = [a0]; for (let i = 0; i < 5; i++) A.push(A.at(-1) + pw, A.at(-1) + pw + ww); A.push(a1);
      for (let i = 0; i < A.length - 1; i++) { const a = p(R, A[i]), c = p(R, A[i + 1]), L = Math.hypot(a[0] - c[0], a[1] - c[1]), win = i % 2 === 1;
        k.wall('cream', a, c, 0, y - 1, win ? [{ u: L / 2, w: L - .5, y0: .6, y1: 3.3, glass: 'glass', depth: .3 }, { u: L / 2, w: L - .3, y0: 5.3, y1: 10.5, arch: true, glass: 'glass', depth: .4 }] : [], { side: 'trim' });
        q.along(a, c, () => { k.block('trim', [L / 2, G, -.12], [L + .1, .4, .24], { skip: 'sew' }); k.block('trim', [L / 2, 11.5, -.14], [L + .1, .5, .28], { skip: 'sew' }); k.block('trim', [L / 2, 12.3, -.4], [L + .3, .4, .8], { skip: 'sew' }); if (near && win) { for (const d of [-.5, .5]) k.block('trim', [L / 2 + d, 7.7, .2], [.09, 4.8, .14], { skip: 'sbt' }); for (const h of [6.9, 8.8]) k.block('trim', [L / 2, h, .2], [L - .4, .1, .12], { skip: 's' }); k.block('iron', [L / 2, 5.6, -.4], [L - .2, .8, .1], { skip: '' }); k.block('trim', [L / 2, 10.7, -.2], [.55, .8, .4], { skip: 's' }); } }); q.balustrade([a, c], y - 1, 1.1, { open: true, posts: 0, pitch: near ? .55 : 1 }); }
      if (near) for (let i = 0; i < 6; i++) { const [x, z] = p(R - .2, A[2 * i] + pw / 2); k.lathe('trim', x, z, [[.25, y], [.6, y + .5], [.5, y + .9], [.12, y + 1.2]], 6); }
      k.flat('roof', outward([...A.map((t) => p(R - .05, t)), [cx, cz]]), y - 1.1);
    };
    const L0 = [-32.7, -35.6], R0 = [33.7, -35.4]; drum(...R0, -168, 0); drum(...L0, -180, -12);
    // Sea front behind the terrace, with a bowed portico in the middle.
    const Z = -37.2, lx = L0[0] + 7.8 * Math.cos(-15 * DEG), rx = R0[0] - 7.8 * Math.cos(-15 * DEG);
    face([lx - .3, Z], [-8.6, Z], 3, { plain: true, big: { w: 2.9 }, base: { skip: [0, 1, 2] } }); face([8.6, Z], [rx + .3, Z], 3, { plain: true, big: { w: 2.9 }, base: { skip: [0, 1, 2] } });
    // Its flat middle is one tall glazed recess behind four columns, under a raised attic.
    const bow = [[-8.6, Z], [-7.8, -41], [-5.2, -43.6], [5.2, -43.6], [7.8, -41], [8.6, Z]], AT = 14.3;
    for (let i = 0; i < 5; i++) {
      const a = bow[i], c = bow[i + 1], L = Math.hypot(a[0] - c[0], a[1] - c[1]), mid = i === 2;
      k.wall('cream', a, c, 0, AT, [mid ? { u: L / 2, w: 9.2, y0: 4.7, y1: 10.9, glass: 'glass', depth: 1.1, keepDepth: true } : { u: L / 2, w: 1.9, y0: 5, y1: 9.9, arch: true, glass: 'glass', depth: .6 }], { side: 'trim' });
      q.along(a, c, () => {
        k.block('trim', [L / 2, 11.35, -.3], [L + .4, .8, .6], { skip: 's' }); k.block('trim', [L / 2, 12.1, -.6], [L + .9, .5, 1.2], { skip: 's' }); k.block('trim', [L / 2, AT - .2, -.2], [L + .3, .4, .4], { skip: 's' });
        if (mid) { for (const d of near ? [-1.75, 1.75] : []) k.block('cream', [L / 2 + d, 7.8, .85], [.5, 6.2, .5], { skip: 'sbt' }); if (near) { for (const d of [-3.1, 0, 3.1]) k.block('trim', [L / 2 + d, 7.8, .98], [.12, 6.2, .16], { skip: 'sbt' }); for (const y of [6.8, 9]) k.block('trim', [L / 2, y, .98], [9.2, .12, .16], { skip: 's' }); q.hood('arc', L / 2, 9.6, 3, .9); } } else if (near) { k.block('trim', [L / 2, 7.3, .35], [.14, 4.7, .14], { skip: 'sbt' }); k.block('trim', [L / 2, 8.6, .35], [1.8, .14, .14], { skip: 's' }); }
      }); q.balustrade([a, c], AT, .9, { open: true, posts: 0, pitch: near ? .55 : 1 });
    }
    for (const x of [-4.5, -1.75, 1.75, 4.5]) k.column('trim', x, -43.35, .46, 4.7, 10.95, { seg: near ? 10 : 6 }); k.flat('roof', outward(bow), AT - .1);
    // Low terrace building with a curved canopy and a planted balustrade.
    const C = [[-23, -38], [-23, -57], [-20.3, -57.2], [-17.3, -52.2], [-7.4, -56.8], [-1.8, -53.4], [1.9, -53.4], [6.4, -56.6], [16, -52.3], [20.1, -56.8], [23.8, -45.2], [23.8, -38]]; k.prism('trim', C, 3, 3.6, { bottom: true });
    q.balustrade(C.slice(1, -1), 3.6, .95, { open: true, posts: 0, pitch: near ? .6 : 1, mat: 'iron' }); k.walls('glass', [[-21, -38], [-21, -47], [21, -47], [21, -38]], 0, 3); if (near) for (let x = -20; x <= 20; x += 2.5) k.block('trim', [x, 1.5, -47.08], [.18, 3, .16], { skip: 'sbt' });
    for (const [x, z] of [[-21.6, -55.6], [-14, -52.4], [-7.4, -55], [0, -52], [6.4, -54.8], [13.6, -52.4], [19.4, -54.4], [-22, -48], [22, -48]]) k.column('trim', x, z, .45, 0, 3, { seg: near ? 8 : 4 });
    if (near) for (const [x, z] of [[-18, -50], [-9.6, -54.6], [0, -52.6], [9.6, -54.2], [18, -51.4]]) k.block('hedge', [x, 4, z], [2.4, .7, .8], { skip: 'b' });
    // Long sides: an arcade of tall windows between end pavilions.
    face([E, R0[1]], [E, -20], 3); face([E, -20], [E, 22], 9); face([E, 22], [E, 37.4], 3); face([W, 37.4], [W, 22], 3); face([W, 22], [W, -20], 9); face([W, -20], [W, L0[1]], 3);
    for (const [x, d] of [[E, 1], [W, -1]]) for (const z of [-20, 22]) k.block('trim', [x + d * .2, 5.9, z], [.7, 11.6, 1.1], { skip: 'b' });
    // Town front: stepped back in three planes over shop fronts.
    const V = 37.4, V1 = 41.3, V2 = 46.8, shop = { base: { w: 3.4, y0: .3, y1: 3.3 } }; face([E, V], [20.8, V], 4, shop); face([20.8, V], [20.8, V1], 0); face([20.8, V1], [9.6, V1], 3, { base: { w: 2.6 }, big: { arch: false, y1: 9.4 } }); face([9.6, V1], [9.6, V2], 1, { base: { w: 2.4 } }); face([9.6, V2], [-8, V2], 3, { base: { w: 3.4 }, big: { y1: 9.8, w: 2.6 } }); face([-8, V2], [-8, V1], 1, { base: { w: 2.4 } }); face([-8, V1], [-19.6, V1], 3, { base: { w: 2.6 }, big: { arch: false, y1: 9.4 } }); face([-19.6, V1], [-19.6, V], 0); face([-19.6, V], [W, V], 4, shop);
    for (const [a, c] of [[21.4, 39.6], [-38.6, -20.2]]) { k.quad('awning', [a, 3.7, V], [c, 3.7, V], [c, 3, V + 3.6], [a, 3, V + 3.6], [0, 1, .2]); k.quad('awning', [a, 3.6, V], [c, 3.6, V], [c, 2.9, V + 3.6], [a, 2.9, V + 3.6], [0, -1, -.2]); k.quad('awning', [a, 2.6, V + 3.62], [c, 2.6, V + 3.62], [c, 3, V + 3.62], [a, 3, V + 3.62], [0, 0, 1]); }
    // Roofs: grey terraces, stage and theatre block, the round gaming hall and plant.
    k.flat('roof', outward([[W, L0[1]], [-24.4, Z], [24.4, Z], [E, R0[1]], [E, V], [20.8, V], [20.8, V1], [9.6, V1], [9.6, V2], [-8, V2], [-8, V1], [-19.6, V1], [-19.6, V], [W, V]]), 11.95);
    const box = (x0, x1, z0, z1, y, mat = 'cream') => { const P = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); k.walls(mat, P, 11.9, y); k.flat('lead', P, y); };
    k.walls('cream', rect(25.6, 31, 2.8, 18.6), 11.9, 16.1); k.within({ x: 2.8, z: 18.6, r: Math.PI / 2 }, () => k.roof('lead', 31.4, 26.2, 16.1, .9, { hipW: 0, hipE: 0 })); for (const [z, d] of [[2.9, -1], [34.3, 1]]) k.poly('cream', [[-10.3, 16.05, z], [15.9, 16.05, z], [2.8, 17, z]], [0, 0, d]);
    box(4.4, 20, -17.5, -10, 16); box(-23.6, -3.6, -9.6, 2.4, 15); box(-11, 4, -33.5, -22, 13.6); box(-39.4, -24, 26.6, 34.6, 14);
    const Q = outward(circle(9.4, near ? 24 : 12, 29.8, 17.4)); k.walls('cream', Q, 11.9, 16.2, null, { keep: true }); k.band('trim', Q, 15.9, 16.2, .25, { under: true }); k.lathe('lead', 29.8, 17.4, [[9.42, 16.2], [5, 16.8], [.01, 17]], near ? 24 : 12);
    if (near) for (const [x, z, w, d, h] of [[-14, -20, 7, 4, 1.8], [14, -28, 6, 3, 1.4], [30, -18, 3, 8, 1.2], [-32, 6, 3, 14, 1], [-18, 20, 3, 6, 1.4], [32, -4, 8, 2, 1.2]]) k.block('plant', [x, 11.9 + h / 2, z], [w, h, d], { skip: 'b' });
  });
  return k.finish();
}
