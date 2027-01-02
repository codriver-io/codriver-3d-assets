import { masonry, rect, circle, bays } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the wall between the towers; the temple porch faces -Z, the nave runs to +Z.
export const PORCH = 2, TOWER = 43.6;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'glass', relief: 'stone', dial: 'relief', door: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const F = PORCH;
    // Platform and the broad steps in front of the porch.
    k.walls('base', rect(26, 14, 0, -10.8), 0, F); k.flat('base', rect(26, 14, 0, -10.8), F); k.steps('base', 0, 24, -17.8, F, 8, .4, { wrap: true });
    // Ionic porch: six columns in front, two rows deep, under a carved pediment.
    const xs = k.spread(6, 21.4).map((x) => x * 1.035);
    for (const [z, list] of [[-16, xs], [-11.9, xs], [-7.9, [xs[0], xs[5]]]]) for (const x of list) {
      k.lathe('stone', x, z, near ? [[.92, F + .45], [.9, F + 4.5], [.76, 13.2]] : [[.9, F], [.8, 13.4]], near ? 12 : 6);
      if (near) { k.lathe('trim', x, z, [[1.15, F + .1], [1.15, F + .3], [.95, F + .5]], 12); k.block('trim', [x, F + .05, z], [2.3, .3, 2.3]); for (const s of [-1, 1]) k.within({ x: x + s * .82, y: 13.5, z }, () => { const c = circle(.38, 8); k.poly('trim', c.map(([a, b]) => [a, b, -.95]), [0, 0, -1]); k.poly('trim', c.map(([a, b]) => [a, b, .95]), [0, 0, 1]); c.forEach((p, i) => { const q = c[(i + 1) % 8]; k.quad('trim', [p[0], p[1], -.95], [q[0], q[1], -.95], [q[0], q[1], .95], [p[0], p[1], .95], [p[0] + q[0], p[1] + q[1], 0]); }); }); }
      k.block('trim', [x, 13.85, z], [2, near ? .4 : 1, 2], { skip: '' });
    }
    k.prism('stone', rect(22.8, 13.2, 0, -10.4), 14.05, 16, { bottom: true, top: false }); k.band('trim', rect(22.8, 13.2, 0, -10.4), 16, 16.7, .7, { under: true, lid: true });
    k.within({ z: -17 }, () => { k.pediment('trim', 0, 24.2, 16.7, 3.5, .7, 13.2, { field: 'relief', roof: 'zinc' }); const n = near ? 9 : 5; for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) / ((n - 1) / 2); k.figure('stone', t * 7.6, 17.45, -.45, 2.5 * (1 - Math.abs(t) * .62), -t * .3, { arm: i % 2 ? .5 : undefined }); } });
    // Wall behind the porch: painted panels round the great door.
    const wall = [[-11.4, -4], [11.4, -4]]; k.wall('stone', ...wall, 0, 20.4, [{ u: 11.4, w: 4.2, y0: F, y1: 11.4, depth: .5, glass: 'door' }]);
    for (const s of [-1, 1]) for (const [y, h] of [[4.6, 3.6], [8.7, 3.2]]) k.quad('panel', [s * 6.1 - 2.6, y, -4.22], [s * 6.1 + 2.6, y, -4.22], [s * 6.1 + 2.6, y + h, -4.22], [s * 6.1 - 2.6, y + h, -4.22], [0, 0, -1]);
    if (near) for (const x of [-10.2, -3.2, 3.2, 10.2]) k.block('trim', [x, 8.6, -4.25], [1.1, 10.8, .5], { skip: 'sb' });
    // Upper wall between the towers with a gallery and the four evangelists.
    k.wall('stone', ...wall, 20.4, 26.4, bays(5, 1, 21.8, { w: 1.9, y0: 21.7, y1: 25.2, depth: .4, glass: 'glass', arch: true })); k.within({ z: -4 }, () => { k.course('trim', 0, 22.8, 20, 20.6, .35); k.course('trim', 0, 22.8, 26.2, 27, .7); k.balustrade('trim', -11.3, 11.3, 27, .25, { pitch: 5.6 }); for (const x of [-8.4, -2.8, 2.8, 8.4]) { k.block('trim', [x, 27.8, .1], [1.3, 1.6, 1.2], { skip: 'b' }); k.figure('stone', x, 28.6, .1, 3, 0, { arm: x < 0 ? .5 : -.5 }); } });
    k.flat('zinc', rect(22.8, 7.4, 0, -.3), 27);
    // Twin square towers: a plain base, then two tiers of pilasters and an open crown.
    for (const s of [-1, 1]) k.within({ x: s * 14.75, z: -.3 }, () => {
      const W = 6.7, D = 7.3; k.walls('stone', rect(W, D), 0, 27, (i, L) => (i === 0 || i === (s > 0 ? 1 : 3) ? [{ u: L / 2, w: 1.8, y0: 5, y1: 9.4, depth: .4, glass: 'glass' }, { u: L / 2, w: 1.8, y0: 12, y1: 16, arch: true, depth: .4, glass: 'glass' }] : []));
      for (const [y, h, b] of [[10.4, .5, .3], [20, .6, .4], [26.2, .8, .7]]) k.band('trim', rect(W, D), y, y + h, b, { under: true });
      if (near) k.within({ z: -D / 2 }, () => { k.block('trim', [0, 20.9, -.35], [2.2, .4, .7], { skip: 's' }); for (const e of [-1, 1]) k.block('trim', [e * .85, 22.6, -.3], [.3, 3, .6], { skip: 's' }); k.pediment('trim', 0, 2.5, 24.1, .8, .7, 0, {}); k.figure('stone', 0, 21.1, -.35, 2.5, 0, { arm: 0 }); });
      const tier = (w, d, y0, y1, open) => { k.walls('stone', rect(w, d), y0, y1, (i, L) => (open ? [-1, 1].map((e) => ({ u: L / 2 + e * L * .16, w: L * .22, y0: open[0], y1: open[1], depth: near ? .7 : .3, glass: 'shade', keepDepth: true })) : [])); k.sides(w, d, (q, L) => k.pilasters('trim', near ? [-L * .43, L * .43] : [-L * .43, L * .43], L * .12, y0, y1 - .9, .28)); k.band('trim', rect(w, d), y1 - .9, y1, .6, { under: true, lid: true }); };
      tier(W - .4, D - .8, 27, 34.2, null); tier(W - 1.1, D - 1.5, 34.2, TOWER - 1, [35.6, 41]);
      k.within({ z: -(D - .8) / 2 }, () => { const c = circle(1.15, near ? 16 : 8).map(([x, y]) => [x, 30.6 + y, near ? -.22 : -.3]); k.poly('dial', c, [0, 0, -1]); if (near) { k.block('hand', [0, 31, -.3], [.14, .8, .14], { skip: 's' }); k.block('hand', [.3, 30.6, -.3], [.6, .14, .14], { skip: 's' }); } });
      k.railing('trim', W - 1.1, D - 1.5, TOWER - 1, { h: 1, pitch: 2.6, gap: .6 });
    });
    // Nave with a low slate roof, aisles with shed roofs, square chapel at the far end.
    const nave = [[-11.4, 3.4], [11.4, 3.4], [10.8, 64.5], [-11.4, 64.5]];
    k.walls('stone', nave, 0, 26.6, (i, L) => (L > 30 ? bays(near ? 11 : 11, 2, L - 2, { w: 2.3, y0: 19.2, y1: 24.6, arch: true, depth: .4, glass: 'glass' }) : i === 2 || i === 0 ? [] : [])); k.band('trim', nave, 26.1, 27, .5, { under: true }); k.within({ x: -.15, z: 34, r: Math.PI / 2 }, () => k.roof('slate', 62, 23.6, 27, 4.1, { gable: 'stone' }));
    for (const s of [-1, 1]) { const x0 = s * 11.2, x1 = s * 18, z0 = 3.4, z1 = 58, a = s > 0 ? [x1, z0] : [x1, z1], c = s > 0 ? [x1, z1] : [x1, z0]; k.wall('stone', a, c, 0, 15.4, bays(10, 2, 52.6, { w: 2.4, y0: 6.6, y1: 12, arch: true, depth: .4, glass: 'glass' }).map((o, i) => (i % 4 === 1 ? { ...o, glass: 'lit' } : o))); k.wall('stone', s > 0 ? [x1, z1] : [x0, z1], s > 0 ? [x0, z1] : [x1, z1], 0, 15.4); k.quad('slate', [x1 + s * .4, 15.4, z0], [x1 + s * .4, 15.4, z1], [x0, 17.6, z1], [x0, 17.6, z0], [s * .3, 1, 0]); k.poly('stone', [[x1, 15.4, z1], [x0, 15.4, z1], [x0, 17.6, z1]], [0, 0, 1]); k.within({ x: x1, z: (z0 + z1) / 2, r: s * Math.PI / 2 }, () => { k.course('trim', 0, z1 - z0, 14.6, 15.4, .45); k.course('trim', 0, z1 - z0, 4.6, 5, .25); }); }
    k.walls('stone', rect(14.6, 9, 0, 68.8), 0, 15.6, (i, L) => bays(3, .8, L - .8, { w: 1.7, y0: 7, y1: 12, arch: true, depth: .35 })); k.band('trim', rect(14.6, 9, 0, 68.8), 15, 15.8, .4, { under: true }); k.within({ z: 68.8, r: Math.PI / 2 }, () => k.roof('slate', 9.6, 15.2, 15.8, 2, { hipE: 4 }));
    k.lathe('stone', 0, 73.3, [[3.5, 0], [3.5, 3.8], [0, 4.6]], near ? 12 : 6, { from: 0, sweep: Math.PI });
  });
  return k.finish();
}
