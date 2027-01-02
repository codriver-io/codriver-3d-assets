import { masonry, rect, circle, outward, bays } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: under the dome; the front on the square faces -Z, the college court lies to +X.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', shade: 'glass', relief: 'stone', dial: 'relief', hand: 'stone', gold: 'lead' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const niche = (u, y0, y1) => ({ u, w: 1.7, y0, y1, arch: true, depth: near ? .7 : .3, glass: 'shade', keepDepth: true });
    // Lower storey: six free Corinthian columns in front of the great door.
    k.within({ z: -23.2 }, () => {
      const W = 23.6, u = (x) => x + W / 2;
      k.wall('stone', [-W / 2, 0], [W / 2, 0], 0, 12.2, [{ u: u(0), w: 2.6, y0: 1, y1: 5.9, depth: .6, glass: 'door' }, niche(u(-3.95), 2.4, 6.4), niche(u(3.95), 2.4, 6.4), ...[-9.3, 9.3].map((x) => ({ u: u(x), w: 1.9, y0: 3, y1: 7.6, arch: true, depth: .4, glass: 'glass' }))]);
      k.block('trim', [0, .5, -1.1], [15.4, 1, 2.2], { skip: 'bs' }); k.steps('trim', 0, 8, -2.2, 1, 5, .38, { wrap: true });
      for (const s of [-1, 1]) for (const x of [2.6, 5.2, 6.75]) k.column('stone', s * x, -1.15, .56, 1, 9.8, { seg: 12, base: .5, cap: 1.15, bell: true, keep: true });
      if (near) { k.pediment('trim', 0, 3.9, 6.5, 1, .5, 0, {}); k.course('trim', 0, 3.6, 5.95, 6.5, .35); for (const s of [-1, 1]) k.figure('relief', s * 3.95, 2.45, .35, 3.1, 0, { arm: 0 }); }
      k.block('stone', [0, 10.35, -1.05], [15.2, 1.1, 2.1], { skip: 's' }); k.course('trim', 0, 15.8, 10.9, 12.2, 2.75); for (const s of [-1, 1]) { k.course('trim', s * 9.7, 4.3, 11.3, 12.2, .7); k.pilasters('trim', [s * 11.1], 1, .6, 11.2, .25); }
      for (const s of [-1, 1]) { k.balustrade('trim', s > 0 ? 8.6 : -11.7, s > 0 ? 11.7 : -8.6, 12.2, .1, { h: 1, t: .35, pitch: 3.1, gap: .7 }); for (const x of [9, 11.3]) k.urn('trim', s * x, 13.3, .1, 1.7); }
    });
    // Upper storey: clock in a round arch, two saints, pilasters and pediment, joined to the sides by scrolls.
    k.within({ z: -22.8 }, () => {
      const W = 15.2, u = (x) => x + W / 2;
      k.wall('stone', [-W / 2, 0], [W / 2, 0], 12.2, 22.8, [{ u: u(0), w: 3.7, y0: 14.7, y1: 20.9, arch: true, depth: .5, glass: 'relief', keepDepth: true, steps: near ? 12 : 6 }, niche(u(-3.95), 15.2, 19.2), niche(u(3.95), 15.2, 19.2)]);
      k.quad('shade', [-1.35, 18.95, near ? .42 : -.05], [1.35, 18.95, near ? .42 : -.05], [.95, 20.2, near ? .42 : -.05], [-.95, 20.2, near ? .42 : -.05], [0, 0, -1]);
      const c = circle(.95, near ? 16 : 8, 0, 17); k.poly('dial', c.map(([x, y]) => [x, y, near ? .1 : -.1]), [0, 0, -1]); if (near) { c.forEach((p, i) => { const q = c[(i + 1) % 16]; k.quad('relief', [...p, .1], [...q, .1], [...q, .5], [...p, .5], [p[0], p[1] - 17, 0]); }); k.block('hand', [0, 17.3, .03], [.1, .65, .1], { skip: 's' }); k.block('hand', [.22, 17, .03], [.45, .1, .1], { skip: 's' }); for (const s of [-1, 1]) { k.figure('trim', s * 1.4, 14.8, .15, 2.9, 0, { arm: 0 }); k.figure('trim', s * 3.95, 15.25, .35, 3, 0, { arm: 0 }); k.boss('trim', s * 3.95, 14.4, 0, .8, .4, .25, s, 8); } }
      k.course('trim', 0, W + .3, 13.6, 14.3, .35); k.pilasters('trim', [-7, -5.6, -2.55, 2.55, 5.6, 7], .95, 14.3, 21.2, .28, { cap: 1 }); k.course('trim', 0, W + .3, 21.2, 21.6, .35); k.course('trim', 0, W + 1.2, 22.1, 22.8, .95);
      k.pediment('trim', 0, W + 1.8, 22.8, 3, .95, 1.6, { field: 'stone', roof: 'slate', closed: true }); if (near) k.block('trim', [0, 24, -.7], [1, .8, .3], { skip: 's' });
      for (const s of [-1, 1]) { const pts = [[7.6, 12.2], [10.2, 12.2], [10, 13.1], [9, 13.5], [8.4, 14.6], [8, 16.4], [7.6, 17]].map(([x, y]) => [s * x, y]); for (const [z, h] of [[0, -1], [1, 1]]) k.poly('trim', pts.map(([x, y]) => [x, y, z]), [0, 0, h], [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5], [0, 5, 6]]); for (let i = 1; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; k.quad('trim', [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], 1], [p[0], p[1], 1], [s, .6, 0]); } }
    });
    // Nave and choir with their lower chapels.
    const win = { w: 2, y0: 15, y1: 19, arch: true, depth: .4, glass: 'glass' }, low = { w: 1.8, y0: 4, y1: 8.4, arch: true, depth: .4, glass: 'glass' };
    for (const [z0, z1, half] of [[-22.8, -8, 11.8], [8, 24.6, 10]]) {
      const L = z1 - z0, m = (z0 + z1) / 2; for (const s of [-1, 1]) k.within({ x: s * 7, z: m, r: s * Math.PI / 2 }, () => { k.wall('stone', [-L / 2, 0], [L / 2, 0], 10.6, 20.4, bays(3, .8, L - .8, win)); k.course('trim', 0, L, 19.8, 20.5, .4); k.within({ z: 7 - half }, () => { k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, 10.6, bays(3, .8, L - .8, low).map((o, i) => (i === 1 ? { ...o, glass: 'lit' } : o))); k.course('trim', 0, L, 9.9, 10.7, .35); k.quad('lead', [-L / 2, 10.7, -.3], [L / 2, 10.7, -.3], [L / 2, 12.6, half - 7], [-L / 2, 12.6, half - 7], [0, 1, -.3]); }); });
      k.within({ z: m, r: Math.PI / 2 }, () => k.roof('slate', L, 14.8, 20.5, 4.7, {}));
    }
    k.wall('stone', [10, 24.6], [-10, 24.6], 0, 10.6); k.wall('stone', [7, 24.6], [-7, 24.6], 10.6, 20.5, [], { top: [[14, 20.5], [7, 25.2], [0, 20.5]] }); for (const s of [-1, 1]) k.poly('stone', [[s * 10, 10.6, 24.6], [s * 7, 10.6, 24.6], [s * 7, 12.6, 24.6]], [0, 0, 1]);
    const ap = [...Array((near ? 8 : 5) + 1)].map((_, i, a) => { const t = Math.PI * i / (a.length - 1); return [-2.4 + 5.5 * Math.cos(t), 24.6 + 5.6 * Math.sin(t)]; }); ap.slice(1).forEach((q, i) => { const p = ap[i]; k.wall('stone', p, q, 0, 19.4, near && i % 2 ? [{ u: Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, w: 1.1, y0: 13.4, y1: 17.4, arch: true, depth: .3 }] : []); k.poly('slate', [[p[0], 19.4, p[1]], [q[0], 19.4, q[1]], [-1.2, 24.5, 24.7]], [p[0] + 2.4, 8, p[1] - 24]); });
    // Transept under the dome, with the temple porch on the court side.
    const T = outward([[-14.2, -8], [13.4, -8], [13.4, 8], [-14.2, 8]]); k.walls('stone', T, 0, 20.4, (i, L) => (i === 1 || i === 3 ? [{ u: L / 2, w: 6.4, y0: 14.4, y1: 18.6, arch: 3.2, depth: .5, glass: 'glass', mull: near ? 2 : 0 }, ...(i === 3 ? [{ u: L / 2, w: 2.6, y0: 0, y1: 5.4, arch: true, depth: .5, glass: 'door' }] : [])] : [])); k.band('trim', T, 19.7, 20.5, .5, { under: true }); k.within({ x: -.4 }, () => k.roof('slate', 28, 16.6, 20.5, 4.5, { hip: 5 }));
    k.within({ x: 13.4, r: Math.PI / 2 }, () => {
      const w = 13.4; k.steps('trim', 0, w, -5.6, 1.9, 8, .36, {}); k.block('trim', [0, .95, -2.8], [w, 1.9, 5.6], { skip: 'bs' });
      for (const [z, xs] of [[-4.8, k.spread(6, 13)], [-2.2, [-5.42, 5.42]]]) for (const x of xs) k.column('stone', x, z, .52, 1.9, 9.7, { seg: 10, base: .4, cap: 1.05, bell: true, keep: true });
      k.quad('door', [-1.5, 1.9, -.25], [1.5, 1.9, -.25], [1.5, 7, -.25], [-1.5, 7, -.25], [0, 0, -1]); if (near) for (const s of [-1, 1]) k.block('trim', [s * 1.75, 4.6, -.2], [.5, 5.4, .4], { skip: 'bs' });
      k.prism('stone', rect(w, 5.5, 0, -2.75), 9.7, 10.8, { bottom: true, top: false }); k.band('trim', rect(w, 5.5, 0, -2.75), 10.6, 11.2, .5, { under: true }); k.pediment('trim', 0, w + 1, 11.2, 2.8, 5.95, 0, { field: 'relief', roof: 'lead', set: .35 });
    });
    // Drum, ribbed slate dome, lantern and cross.
    const n = near ? 32 : 16, R = 8.1; k.lathe('stone', 0, 0, [[R + .5, 20.6], [R + .5, 25.4]], n); k.lathe('trim', 0, 0, [[R + .5, 25.4], [R + .8, 25.5], [R + .8, 26], [R, 26.1]], n, { crisp: true }); k.lathe('stone', 0, 0, [[R, 26], [R, 32.2]], n); k.lathe('trim', 0, 0, [[R, 31.8], [R + .8, 32.3], [R + .8, 33.1], [R + .2, 33.3]], n, { crisp: true });
    for (let i = 0; i < 8; i++) for (const [t, w] of [[i * Math.PI / 4 + Math.PI / 8, 0], [i * Math.PI / 4, 1]]) k.within({ x: Math.sin(t) * R, z: -Math.cos(t) * R, r: t }, () => {
      if (w) { const by = near ? -.12 : -.4, s = k.openingShape({ u: 0, w: 2.2, y0: 26.9, y1: 31, arch: true, steps: near ? 8 : 4 }); k.poly(i % 2 ? 'glass' : 'lit', s.map(([x, y]) => [x, y, by]), [0, 0, -1]); if (near) { for (const e of [-1, 1]) k.block('trim', [e * 1.3, 28.6, -.1], [.36, 3.8, .5], { skip: 's' }); k.archivolt('trim', [-3, -.05], [3, -.05], 3, 29.9, 1.1, .4, .3, {}); } }
      else for (const e of [-1, 1]) { k.block('stone', [e * .8, 29, -.35], [.8, 5.8, .9], { skip: near ? 'st' : 's' }); if (near) k.block('trim', [e * .8, 31.6, -.45], [1.05, .6, 1.1], { skip: 's' }); }
    });
    const prof = (r) => [...Array(near ? 8 : 5)].map((_, i, a) => { const t = i / (a.length - 1) * 1.36; return [r * Math.cos(t), 33.3 + 8.6 * Math.sin(t)]; }); k.lathe('slate', 0, 0, prof(8.25), n);
    if (near) for (let i = 0; i < 16; i++) { const t = (i + .5) * Math.PI / 8, w = i % 2 ? .035 : .06; k.lathe('lead', 0, 0, prof(8.25).map(([r, y]) => [r + .22, y + .1]), 1, { from: t - w, sweep: w * 2 }); }
    if (near) for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; k.within({ x: Math.sin(t) * 7.6, z: -Math.cos(t) * 7.6, r: t }, () => k.dormer('lead', 'slate', 0, 35.2, -.15, 1, 1.1, 1.2, { rise: .4 })); }
    k.lathe('lead', 0, 0, [[2.2, 41.4], [2.2, 42.2], [1.45, 42.3]], near ? 12 : 8, { crisp: true }); k.lathe('stone', 0, 0, [[1.35, 42.2], [1.35, 46]], 8, { facet: true, from: Math.PI / 8 }); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; k.within({ x: Math.sin(t) * 1.28, z: -Math.cos(t) * 1.28, r: t }, () => k.quad('shade', [-.32, 42.7, -.22], [.32, 42.7, -.22], [.32, 45.2, -.22], [-.32, 45.2, -.22], [0, 0, -1])); }
    k.lathe('lead', 0, 0, [[1.8, 46], [1.8, 46.4], [1.3, 47.3], [.5, 48], [.35, 48.9], [0, 49.6]], near ? 12 : 8); k.block('gold', [0, 50.7, 0], [near ? .16 : .25, 2.8, near ? .16 : .25], { skip: 'b' }); k.block('gold', [0, 51.1, 0], [1.2, near ? .16 : .25, near ? .16 : .25], { skip: '' });
    // Four small stone lanterns at the corners of the crossing.
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.within({ x: a * 8.4, z: b * 8.4 }, () => { k.walls('stone', rect(2.2, 2.2), 11, 26.2, (i, L) => [{ u: L / 2, w: .9, y0: 23, y1: 25.4, arch: true, depth: .3, glass: 'shade' }]); k.band('trim', rect(2.2, 2.2), 25.8, 26.3, .3, { under: true, lid: true }); k.dome('lead', 0, 0, 1.15, 26.3, 1.5, near ? 10 : 6, near ? 4 : 2); k.urn('lead', 0, 27.6, 0, .9); });
  });
  return k.finish();
}
