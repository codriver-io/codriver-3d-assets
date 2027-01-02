import { masonry, circle } from './cirque-d-hiver-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: the entrance looks towards -x; twenty equal sides round a centre at (6, 0.5). Heights from LiDAR.
const N = 20, R = 20.6, HALF = Math.PI / N;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { white: 'trim', gold: 'trim', marble: 'green', dark: 'bronze', stone: 'trim' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // The kit's bosses point to -z; here they point outwards, to +z.
  const boss = (mat, x, y, z, ...rest) => k.within({ x, z, r: Math.PI }, () => k.boss(mat, 0, y, 0, ...rest));
  const oval = (x, z, rx, rz, n = 8) => Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * Math.PI * 2; return [x + Math.cos(a) * rx, z + Math.sin(a) * rz]; });
  const stack = (mat, parts) => parts.slice(1).forEach((p, i) => k.loft(mat, oval(...parts[i].slice(1)), parts[i][0], oval(...p.slice(1)), p[0]));
  // Horse and rider, facing local -x, plinth level at y.
  const rider = (y, z, s) => k.within({ x: -1.2, z }, () => {
    const h = (list) => stack('bronze', list.map(([t, x, zz, a, b]) => [y + t, x, zz, a, b]));
    h([[1.35, 0, 0, .7, .2], [1.6, 0, 0, 1.05, .4], [2.0, 0, 0, 1.1, .42], [2.3, .05, 0, .8, .22]]);
    for (const [x, zz, bend] of [[-.75, -.24, s < 0 ? -.45 : 0], [-.75, .24, s > 0 ? -.45 : 0], [.75, -.24, 0], [.75, .24, 0]]) h([[bend ? .55 : 0, x + bend * .6, zz, .15, .13], [bend ? 1 : .75, x + bend, zz, .17, .15], [1.65, x, zz, .32, .2]]);
    h([[1.8, -.75, 0, .46, .3], [2.35, -1.05, 0, .4, .22], [2.85, -1.25, 0, .3, .16]]); h([[2.3, -1.75, 0, .13, .1], [2.5, -1.62, 0, .25, .15], [2.85, -1.32, 0, .28, .17], [3.08, -1.2, 0, .06, .06]]);
    h([[.7, 1.35, 0, .06, .05], [1.5, 1.4, 0, .14, .1], [2.05, 1.05, 0, .12, .1]]);
    h([[2.2, .05, 0, .26, .3], [2.75, .02, 0, .2, .22], [3.15, -.02, 0, .24, .32], [3.32, 0, 0, .1, .12], [3.45, -.03, 0, .16, .15], [3.72, 0, 0, .14, .13], [3.86, 0, 0, .03, .03]]);
    for (const e of [-1, 1]) h([[1.25, -.2, e * .46, .1, .07], [1.7, -.32, e * .48, .13, .1], [2.35, 0, e * .24, .16, .12]]);
  });

  k.within({ x: 8, z: -14, r: -15 * Math.PI / 180 }, () => {
    k.within({ x: 6, z: .5 }, () => {
      const ring = (r) => circle(r, N, 0, 0, HALF), W = 2 * R * Math.sin(HALF), at = (i, r) => { const a = i * 2 * HALF + HALF; return [Math.cos(a) * r, Math.sin(a) * r]; };
      const pair = (w, y0, y1, o) => [-1, 1].map((s) => ({ u: W / 2 + s * W * .2, w, y0, y1, ...o }));
      // Podium, wall with its painted frieze, paired windows, entablature with the red garland band.
      k.walls('stone', ring(R + .35), 0, 4.9, (i) => { const front = Math.abs(((i * 2 * HALF + 2 * HALF) % (2 * Math.PI)) - Math.PI) < .1; return front ? [] : [{ u: W / 2 + .05, w: 1.2, y0: .3, y1: 3, glass: 'dark', depth: .3 }]; });
      k.band('trim', ring(R + .35), 0, .9, .12, { lid: true }); k.band('trim', ring(R), 4.6, 5.2, .6, { lid: true });
      k.walls('cream', ring(R), 5.2, 13.9, () => pair(near ? 1.75 : 2.1, 10.95, 13.15, { glass: 'glass', depth: .22 }));
      k.band('trim', ring(R), 13.6, 14, .3, { lid: true, under: true }); k.walls('red', ring(R + .1), 14, 15.05, null); k.band('trim', ring(R + .1), 15.05, 15.75, .75, { lid: true, under: true });
      for (let i = 0; i < N; i++) {
        const a = (i + 1) * 2 * HALF, d = R * Math.cos(HALF), back = Math.cos(a) > .82;
        k.within({ x: Math.cos(a) * d, z: Math.sin(a) * d, r: a - Math.PI / 2 }, () => { // local +z points outwards
          k.quad('yellow', [-W / 2 + .5, 8.75, .12], [W / 2 - .5, 8.75, .12], [W / 2 - .5, 10.45, .12], [-W / 2 + .5, 10.45, .12], [0, 0, 1]);
          if (!near) { // Riders and walkers of the frieze, reduced to pale figures on the yellow ground.
            for (let j = 0; j < 5; j++) { const x = -W / 2 + 1.05 + j * (W - 2.1) / 4, horse = (j + i) % 3 === 0, hw = horse ? .5 : .2, top = horse ? 9.85 : 10.2; k.quad('trim', [x - hw, 8.95, .66], [x + hw, 8.95, .66], [x + hw * .7, top, .66], [x - hw * .7, top, .66], [0, 0, 1]); }
            return;
          }
          for (const [y0, y1, o] of [[8.5, 8.75, .22], [10.45, 10.75, .24], [13.2, 13.45, .18], [6.7, 6.8, .1]]) k.block('trim', [0, (y0 + y1) / 2, o / 2], [W - .4, y1 - y0, o], { skip: 'new' });
          for (const s of [-1, 1]) for (const e of [-1, 0, 1]) k.block('dark', [s * W * .2 + e * .55, 12.05, -.12], [.09, 2.2, .1], { skip: 'ntb' });
          for (const y of [11.6, 12.4]) for (const s of [-1, 1]) k.block('dark', [s * W * .2, y, -.12], [1.75, .09, .1], { skip: 'new' });
          if (back) return;
          // Riders and walkers of the frieze, garlands with heads in the red band.
          for (let j = 0; j < 6; j++) { const x = -W / 2 + 1 + j * (W - 2) / 5, horse = (j + i) % 3 === 0; if (horse) { boss('white', x, 9.35, .12, .52, .28, .16, .5, 7); boss('white', x - .5, 9.72, .12, .2, .26, .12, .5, 6); } boss('white', x + .08, horse ? 9.85 : 9.4, .12, .17, horse ? .32 : .52, .16, .5, 6); boss('white', x + .08, horse ? 10.24 : 10.06, .12, .1, .12, .14, .6, 6); if (horse) for (const e of [-.35, .3]) k.block('white', [x + e, 8.96, .17], [.1, .4, .1], { skip: 'ntb' }); }
          for (let j = 0; j < 4; j++) { const x = -W / 2 + .85 + j * (W - 1.7) / 3; boss('white', x, 14.55, .1, .24, .3, .15, .5, 7); if (j < 3) for (const t of [.25, .5, .75]) boss('white', x + t * (W - 1.7) / 3, 14.62 - .34 * Math.sin(t * Math.PI), .1, .24, .12, .1, .5, 6); }
        });
        // Corinthian columns on every corner, except where the yard buildings hide them.
        const [cx, cz] = at(i, R + .12), aa = i * 2 * HALF + HALF;
        if (near) { k.lathe('trim', cx, cz, [[.62, 5.2], [.62, 5.5], [.47, 5.7], [.4, 12.6], [.46, 12.8], [.68, 13.5]], 10); k.block('trim', [cx, 13.62, cz], [1.35, .22, 1.35], { r: aa, skip: '' }); k.block('stone', [cx * 1.02, 2.4, cz * 1.02], [1.3, 4.8, 1.5], { r: aa, skip: 'b' }); if (!back) { const [gx, gz] = at(i, R + .8); k.lathe('green', gx, gz, [[.3, 15.75], [.42, 16.1], [.2, 16.5], [.26, 16.75], [0, 17]], 6); } }
        else { k.block('trim', [cx, 9.3, cz], [.95, 8.4, 1.1], { r: aa, skip: 'tb' }); if (!back) { const [gx, gz] = at(i, R + .8); k.lathe('green', gx, gz, [[.4, 15.75], [.5, 16.3], [0, 17]], 5); } }
      }
      // Green cresting and the ribbed zinc roof with its glazed lantern.
      k.walls('green', ring(R + .7), 15.75, 16.15, null); k.flat('green', ring(R + .7), 16.15);
      const eave = 16.1, top = 23.2, r0 = R + .1, r1 = 3.9; k.loft('zinc', ring(r0), eave, ring(r1), top);
      if (near) for (let i = 0; i < 2 * N; i++) { const a = i * HALF, c = i % 2 ? 1 : Math.cos(HALF), t = [-Math.sin(a) * .1, Math.cos(a) * .1], p = (r, y, s) => [Math.cos(a) * r * c + t[0] * s, y + .16, Math.sin(a) * r * c + t[1] * s]; k.quad('rib', p(r0, eave, -1), p(r1, top, -1), p(r1, top, 1), p(r0, eave, 1), [0, 1, 0]); }
      const lan = (r) => circle(r, near ? 16 : 10, 0, 0); k.prism('zinc', lan(4.1), 22.6, 23.9, {}); k.walls('glass', lan(3.7), 23.9, 25.9, null); if (near) for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; k.block('rib', [Math.cos(a) * 3.75, 24.9, Math.sin(a) * 3.75], [.2, 2, .2], { r: a, skip: 'tb' }); }
      k.prism('zinc', lan(4.05), 25.9, 26.3, { bottom: true, top: false }); k.lathe('zinc', 0, 0, [[4.05, 26.3], [2, 27], [.5, 27.4]], near ? 16 : 10); k.lathe('trim', 0, 0, [[.5, 27.4], [.62, 27.9], [.25, 28.6], [.12, 29.2], [.02, 31]], near ? 8 : 5);

      // Entrance: steps of the porch, two pedestals with riders, dark doors, blank marble tablet, gilded eagle.
      const d = R * Math.cos(HALF); k.within({ x: -d, r: Math.PI / 2 }, () => { // local +z = outwards (-x of the frame)
          for (const s of [-1, 1]) { const x = s * 3.7; box('stone', x - 1.6, x + 1.6, .2, 2.1, 0, 5.1); box('trim', x - 1.78, x + 1.78, .2, 2.3, 5.1, 5.55, ''); box('trim', x - 1.75, x + 1.75, .2, 2.25, 0, .7, 'b'); k.within({ x: x + s * .25, z: 1.35, r: s > 0 ? Math.PI : 0 }, () => k.within({ x: 1.2 }, () => rider(5.55, 0, s))); }
          box('trim', -2.05, 2.05, .3, .75, 0, 8.9, 'b'); box('dark', -1.65, 1.65, .75, 1.1, .1, 6.4, 'nb'); box('marble', -1.75, 1.75, .75, near ? .9 : 1.3, 6.8, 8.4, 'n');
          if (!near) box('red', -1.4, 1.4, 1.1, 1.65, .15, 3.6, 'nb');
          if (near) { box('red', -1.4, 1.4, 1.1, 1.22, .15, 3.3, 'nb'); for (const x of [-.7, 0, .7]) box('bronze', x - .04, x + .04, 1.22, 1.32, .15, 3.3, 'nb'); boss('gold', 0, 9.45, .5, .28, .55, .3, .5, 8); for (const s of [-1, 1]) { boss('gold', s * .6, 9.6, .5, .5, .2, .16, .5, 7); boss('gold', s * 1.05, 9.75, .5, .3, .14, .12, .5, 6); box('bronze', s * 2.6 - .05, s * 2.6 + .05, .02, .16, 5.55, 8.75, 'n'); for (let j = 0; j < 4; j++) boss('bronze', s * 2.6, 8.3 - j * .75, .1, .34, .34, .2, .5, 8); } }
      });
    });

    // Plain service buildings round the back yard, part of the same mapped building.
    box('cream', 26.4, 36.4, -26.6, 27, 0, 10.4); box('zinc', 26.2, 36.6, -26.8, 27.2, 10.4, 10.8, 'b');
    box('cream', 7.3, 26.4, -26.4, -17, 0, 4.4, 'b'); box('cream', 16.4, 26.4, 12, 18.9, 0, 3.4, 'b');
    box('cream', 4.4, 12, -54.4, -26.4, 0, 9, 'b'); box('zinc', 4.2, 12, -54.6, -26.2, 9, 9.4, 'b');
    box('cream', 12, 36.3, -54.2, -26.6, 0, 10, 'b'); k.within({ x: 24.15, z: -40.4 }, () => k.roof('zinc', 24.3, 27.6, 10, 3.6, { gable: 'cream', eave: .3 }));
    box('cream', 3, 12, -65.6, -54.4, 0, 9, 'b'); box('zinc', 2.8, 12.2, -65.8, -54.4, 9, 9.4, 'b');
    if (near) for (let i = 0; i < 12; i++) for (const y of [2, 6]) k.quad('glass', [36.55, y, -23.5 + i * 4.2], [36.55, y, -22 + i * 4.2], [36.55, y + 1.9, -22 + i * 4.2], [36.55, y + 1.9, -23.5 + i * 4.2], [1, 0, 0]);
  });
  return k.finish();
}
