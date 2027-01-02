import { masonry, rect, bays, outward, offset } from './abbaye-saint-victor-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the church runs along X with its apse to +X (east); -Z is the entrance side towards the port.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { worn: 'stone', dark: 'stone', bronze: 'void', roof2: 'roof' } }), { near } = k;
  const len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]), turn = (a, c) => Math.atan2(c[1] - a[1], c[0] - a[0]);
  /** Irregular coursed stone: a scatter of slightly paler and darker blocks, near only. */
  const grain = (a, c, y0, y1, seed, keep = []) => { if (!near) return; const L = len(a, c); k.within({ x: a[0], z: a[1], r: turn(a, c) }, () => { let s = seed * 7919 + 17; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const n = Math.round(L * (y1 - y0) / 17); for (let i = 0; i < n; i++) { const w = Math.min(L * .5, 2.2 + rnd() * 4), h = rnd() > .5 ? .5 : 1.12, u = .3 + w / 2 + rnd() * (L - w - .6), y = y0 + .3 + Math.floor(rnd() * ((y1 - y0 - 1) / .62)) * .62; if (u + w / 2 > L - .2 || keep.some(([p, q, r0, r1]) => u + w / 2 > p - .3 && u - w / 2 < q + .3 && y + h > r0 - .3 && y < r1 + .3)) continue; keep = [...keep, [u - w / 2, u + w / 2, y, y + h]]; k.quad(rnd() > .5 ? 'worn' : 'dark', [u - w / 2, y, -.1], [u + w / 2, y, -.1], [u + w / 2, y + h, -.1], [u - w / 2, y + h, -.1], [0, 0, -1]); } }); };
  /** Merlons along the top of a wall. */
  const merlons = (a, c, y, h = 1.25, t = .7, pitch = 2.1) => { const L = len(a, c), n = Math.max(1, Math.round((L + pitch * .45) / pitch)), p = (L + pitch * .45) / n; k.within({ x: a[0], z: a[1], r: turn(a, c) }, () => { for (let i = 0; i < n; i++) k.block('stone', [p * .275 + i * p, y + h / 2, t / 2], [p * .55, h, t]); }); };
  /** Defensive wall ring: battered foot, plain shaft, walkway and merlons. */
  const fort = (ring, foot, y1, floor, opts = {}) => {
    const r = outward(ring), o = offset(r, opts.by ?? .9), q = offset(r, -.7);
    r.forEach((a, i) => { if (opts.skip?.includes(i)) return; const j = (i + 1) % r.length, c = r[j], list = opts.open?.[i] || [];
      if (foot) k.quad('stone', [o[i][0], 0, o[i][1]], [o[j][0], 0, o[j][1]], [c[0], foot, c[1]], [a[0], foot, a[1]], [c[1] - a[1], 1, a[0] - c[0]]);
      k.wall('stone', a, c, foot, y1, list); merlons(a, c, y1); grain(a, c, foot, y1, i + (opts.seed || 1), [...(opts.hide?.[i] || []), ...list.map((q) => [q.u - q.w / 2, q.u + q.w / 2, q.y0, q.y1])]); k.wall('stone', q[j], q[i], floor, y1); k.quad('stone', [a[0], y1, a[1]], [c[0], y1, c[1]], [q[j][0], y1, q[j][1]], [q[i][0], y1, q[i][1]], [0, 1, 0]); });
    k.flat('roof', q, floor);
  };
  const slit = (u, y0, y1, w = .5) => ({ u, w, y0, y1, arch: true, depth: .5, glass: 'void' }), bell = (u, w, y0, y1) => ({ u, w, y0, y1, arch: true, depth: 1.4, glass: 'void', side: 'pale' });

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Bell tower over the north transept.
    const T = [[1.4, -13.7], [12.7, -13.5], [12.7, -4.6], [1.4, -4.6]];
    fort(T, 5.2, 24.6, 23.4, { by: .75, seed: 3, hide: { 0: [[5, 7.3, 9.6, 12.1]], 1: [[5, 9, 0, 20]], 2: [[0, 12, 0, 16]], 3: [[0, 7, 0, 12]] }, open: [[bell(4.1, 1.7, 17.6, 22.4), bell(7.3, 1.7, 17.6, 22.4)], [slit(4.4, 17.8, 21.8, 1.4)], [], [slit(4.4, 17.8, 21.8, 1.4)]] });
    if (near) { const c = [7.5, 10.9], n = 16, at = (r, i, by) => [c[0] + r * Math.cos(i * Math.PI * 2 / n), c[1] + r * Math.sin(i * Math.PI * 2 / n), -13.7 + .0177 * (c[0] + r * Math.cos(i * Math.PI * 2 / n) - 1.4) - by]; k.poly('void', Array.from({ length: n }, (_, i) => at(.62, i, .12)), [0, 0, -1]); for (let i = 0; i < n; i++) { k.quad('pale', at(.6, i, .24), at(.6, i + 1, .24), at(1, i + 1, .24), at(1, i, .24), [0, 0, -1]); const a = (i + .5) * Math.PI * 2 / n; k.quad('pale', at(1, i, .24), at(1, i + 1, .24), at(1, i + 1, -.05), at(1, i, -.05), [Math.cos(a), Math.sin(a), 0]); k.quad('pale', at(.6, i, .24), at(.6, i + 1, .24), at(.6, i + 1, .1), at(.6, i, .1), [-Math.cos(a), -Math.sin(a), 0]); } }
    if (near) for (const x of [5.5, 8.7]) k.lathe('bronze', x, -13, [[.62, 18.9], [.45, 19.6], [.32, 20.3], [0, 20.5]], 8);
    // Entrance tower with paired belfry windows.
    const W = [[-14.6, -18], [-4.7, -18], [-4.7, -7], [-14.6, -7]];
    fort(W, 0, 21.8, 20.6, { seed: 5, hide: { 1: [[6.4, 12, 0, 12]], 3: [[0, 11, 0, 12]] }, open: [[slit(3.7, 16.3, 19.5, 1.15), slit(6.4, 16.3, 19.5, 1.15), slit(6.6, 10.8, 12, .3), slit(4.8, 5.6, 7, .3)], [slit(3.6, 15.6, 19, 1.15), slit(6.9, 15.6, 19, 1.15)], [slit(5, 16, 19.2, 1.15)], [slit(5.5, 16, 19.2, 1.15)]] });
    if (near) k.block('pale', [-9.6, 6.9, -18.12], [9.9, .35, .3], { skip: 's' });
    // Recessed porch wall between the towers with the door.
    const door = { u: 2.9, w: 2.5, y0: 0, y1: 4.6, arch: true, depth: .7, glass: 'door', side: 'pale' };
    k.wall('stone', [-4.7, -10.6], [1.4, -10.6], 0, 11.6, [door, slit(3.1, 8.6, 9.6, .35)]); grain([-4.7, -10.6], [1.4, -10.6], 6.8, 11.4, 9); k.flat('roof', [[-4.7, -10.6], [1.4, -10.6], [1.4, -6.8], [-4.7, -6.8]], 11.6);
    k.archivolt('pale', [-4.7, -10.6], [1.4, -10.6], 2.9, 3.35, 1.25, .75, .22, { steps: near ? 8 : 4 }); if (!near) for (const s of [-1, 1]) k.block('pale', [-1.8 + s * 1.65, 1.7, -10.7], [.75, 3.4, .2], { skip: 'sb' });
    if (near) { k.block('pale', [-1.8, 5.85, -10.85], [5, .4, .5], { skip: 's' }); for (const s of [-1, 1]) k.block('pale', [-1.8 + s * 2.2, 2.8, -10.75], [.55, 5.6, .3], { skip: 'sb' }); k.block('pale', [-1.8, 7, -10.72], [1.1, 1.5, .24], { skip: 's' }); }

    // Western annexe under a tiled lean-to.
    k.wall('stone', [-26.6, -17.9], [-14.6, -18], 0, 7.4, bays(3, .8, 11.2, slit(0, 3.2, 5.4, 1))); k.wall('stone', [-26.8, -7], [-26.6, -17.9], 0, 7.4, [], { top: [[10.9, 7.4], [0, 11.6]] });
    k.quad('tile', [-27, 7.3, -18.5], [-14.6, 7.3, -18.5], [-14.6, 11.7, -7], [-27, 11.7, -7], [0, 1, -.4]); k.quad('stone', [-27, 7.3, -18.5], [-14.6, 7.3, -18.5], [-14.6, 7.1, -17.9], [-27, 7.1, -17.9], [0, -1, 0]);

    // Nave: vaulted roofs of pale stone falling to each side, plain buttressed south flank.
    const X0 = -28.3, prof = [[-7, 11.7], [-3.1, 11.9], [-3.1, 14.9], [0, 15.7], [2.4, 16.1], [4.6, 15.5], [6.9, 14.8], [6.9, 11.7], [11.2, 11.3], [11.2, 10.1], [16.8, 9.9]];
    for (let i = 1; i < prof.length; i++) { const [z0, a] = prof[i - 1], [z1, b] = prof[i]; if (z0 === z1) k.quad('stone', [X0, a, z0], [7, a, z0], [7, b, z0], [X0, b, z0], [0, 0, b > a ? -1 : 1]); else k.quad(i % 3 ? 'roof' : 'roof2', [X0, a, z0], [7, a, z0], [7, b, z1], [X0, b, z1], [0, 1, 0]); }
    k.wall('stone', [X0, -7], [-14.6, -7], 0, 11.7, []);
    { const west = [[-7, 0], [16.8, 0], [16.8, 9.9], [11.2, 10.1], [11.2, 11.3], [6.9, 11.7], [6.9, 14.8], [4.6, 15.5], [2.4, 16.1], [0, 15.7], [-3.1, 14.9], [-3.1, 11.9], [-7, 11.7]]; const P = west.map(([z, y]) => [X0, y, z]); k.poly('stone', P, [-1, 0, 0], [[0, 1, 2], [0, 2, 3], [0, 3, 12], [12, 3, 4], [12, 4, 5], [12, 5, 11], [11, 5, 6], [11, 6, 7], [11, 7, 10], [10, 7, 8], [10, 8, 9]]); for (const z of [-1, 6]) k.block('stone', [X0 - .5, 6, z], [1, 12, 1.2], { skip: 'eb' }); if (near) { k.block('void', [X0 - .1, 10.5, 2.4], [.2, 3.4, .9], { skip: 'e' }); k.block('pale', [X0 - .08, 12.4, 2.4], [.18, .3, 1.5], { skip: 'e' }); } }
    k.wall('stone', [7, 16.8], [X0, 16.8], 0, 9.9, bays(4, 3, 33, slit(0, 5.6, 8, .8))); grain([8, 16.8], [X0, 16.8], 0, 9.8, 13); for (let i = 0; i < 5; i++) k.block('stone', [X0 + 1 + i * 8.6, 4.4, 17.3], [1.2, 8.8, 1], { skip: 'nb' });
    if (near) for (let i = 1; i < 5; i++) for (const [z0, y0, z1, y1] of [[-3, 14.95, 2.4, 16.1], [2.4, 16.1, 6.8, 14.85]]) k.quad('dark', [X0 + i * 7 - .12, y0 + .1, z0], [X0 + i * 7 + .12, y0 + .1, z0], [X0 + i * 7 + .12, y1 + .1, z1], [X0 + i * 7 - .12, y1 + .1, z1], [0, 1, 0]);

    // Transept, closed by a high wall, and the choir ringed by tower-like buttresses.
    k.prism('stone', rect(3.4, 21.4, 8.7, 6.1), 0, 16.2, { cap: 'roof2' }); k.prism('stone', rect(1.6, 21.6, 11.2, 6.1), 0, 19.4, { cap: 'roof' }); merlons([12, 16.9], [12, -4.6], 19.4, 1, 1.6);
    const C = [[12.7, -7.1], [19.1, -7.1], [20.8, -10.9], [25.7, -8.8], [23.6, -4.8], [24.4, -3.6], [28.6, -5.2], [30.3, -.7], [26.1, .7], [26.1, 2.7], [29.7, 4.3], [28.1, 8], [23.6, 6.3], [22.6, 7.7], [23.4, 11.3], [20.5, 12.2], [20.8, 18.7], [11.3, 18.9]];
    fort(C, 3.4, 18.9, 14.9, { by: .85, seed: 21, skip: [17], open: { 0: [slit(3.2, 6.8, 9.6, .7), slit(5, 12.6, 14.2, .3)], 4: [slit(.75, 7, 9.8, .5)], 8: [slit(1, 7, 9.8, .6)], 15: [slit(3.2, 8, 11, .7)] } });
    k.prism('stone', rect(.7, 2.2, 11.65, 17.9), 0, 18.9);
  });
  return k.finish();
}
