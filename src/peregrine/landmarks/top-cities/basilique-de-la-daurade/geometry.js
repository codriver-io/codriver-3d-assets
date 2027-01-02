// Basilique de la Daurade: a stone temple front of six giant columns towards the Garonne,
// set between two plain stone pavilions, before a big brick church whose choir and two
// transept arms all end in half-round apses under low tiled roofs. Entrance faces -Z.
import { masonry, rect, bays } from './basilique-de-la-daurade-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', brickDark: 'brick', pale: 'brick' } }), { near } = k;
  const EAVE = 25.4, TOP = 29, big = (n, u0, u1, y0 = 17.6, y1 = 23.6, w = 2.9) => bays(n, u0, u1, { w, y0, y1, arch: true, depth: .45, mull: 1, bar: .16 });
  // Brick cornice with a row of dentils under the eaves.
  const cornice = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { k.block('brickDark', [L / 2, EAVE - .25, -.3], [L, .5, .6], { skip: 's' }); if (near) for (let i = 0; i < L / 1.05; i++) k.block('brickDark', [.5 + i * 1.05, EAVE - .75, -.18], [.5, .5, .36], { skip: 'st' }); }); };
  // Tall wall with arched windows in pale surrounds.
  const high = (a, c, y0, list) => { k.wall('brick', a, c, y0, EAVE, list); for (const o of list) k.archivolt('pale', a, c, o.u, o.y1 - o.w / 2, o.w / 2, .5, .12, { steps: near ? 8 : 4, legs: 1 }); if (near) for (const o of list) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), t = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; for (const s of [-1, 1]) { const u = o.u + s * (o.w / 2 + .25); k.block('pale', [a[0] + t[0] * u + t[1] * .06, (o.y0 + o.y1 - o.w / 2) / 2, a[1] + t[1] * u - t[0] * .06], [.5, o.y1 - o.w / 2 - o.y0, .12], { r: Math.atan2(t[1], t[0]), skip: '' }); } } cornice(a, c); };
  // Half-round apse: centre, radius, start angle; walls from y0, half-cone roof.
  function apse(x, z, r, from, y0) {
    const n = near ? 15 : 9, p = Array.from({ length: n + 1 }, (_, i) => { const a = from + Math.PI * i / n; return [x + r * Math.cos(a), z + r * Math.sin(a)]; });
    for (let i = 0; i < n; i++) { const a = p[i], c = p[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]), w = [Math.floor(n / 6), Math.floor(n / 2), n - 1 - Math.floor(n / 6)].includes(i); high(a, c, y0, w ? [{ u: L / 2, w: Math.min(2, L * .82), y0: 17.8, y1: 23.4, arch: true, depth: .4, mull: 1, bar: .14 }] : []); }
    const o = Array.from({ length: n + 1 }, (_, i) => { const a = from + Math.PI * i / n; return [x + (r + .75) * Math.cos(a), z + (r + .75) * Math.sin(a)]; });
    for (let i = 0; i < n; i++) k.poly('tile', [[o[i][0], EAVE, o[i][1]], [o[i + 1][0], EAVE, o[i + 1][1]], [x, TOP, z]], [0, 1, 0]);
  }
  const gableRoof = (x, z, w, l, along) => k.within({ x, z, r: along === 'z' ? Math.PI / 2 : 0 }, () => k.roof('tile', l, w + 1.5, EAVE, TOP - EAVE, {}));

  k.within({ r: 232 * Math.PI / 180 }, () => {
    k.within({ x: .7 }, () => {
      // ================= church: nave, crossing arms and choir =================
      const H = 9.1, z0 = -20, zc = 16, zq = 36.2, R = 11.2, ax = 8;
      high([-H, zc - R], [-H, z0], 12, big(4, 2, zc - R - z0 - 1)); high([H, z0], [H, zc - R], 12, big(4, 1, zc - R - z0 - 2));
      high([-H, zq], [-H, zc + R], 6, big(1, 1, zq - zc - R - 1, 17.6, 23.6, 2.6)); high([H, zc + R], [H, zq], 6, big(1, 1, zq - zc - R - 1, 17.6, 23.6, 2.6));
      gableRoof(0, (z0 + zq) / 2, H * 2, zq - z0, 'z'); k.within({ x: 0, z: zc }, () => k.roof('tile', ax * 2, R * 2 + 1.5, EAVE, TOP - EAVE, {}));
      apse(0, zq, H, 0, 5.5); apse(ax, zc, R, -Math.PI / 2, 8); apse(-ax, zc, R, Math.PI / 2, 8);
      // Tall brick wall closing the nave behind the temple front.
      k.block('brick', [0, 20.7, z0 - .7], [19.6, 17.4, 1.4], { skip: 'b' }); k.block('brickDark', [0, 29.35, z0 - .7], [20.1, .4, 1.9], { skip: '' });
      if (near) for (const x of [-9.2, 9.2]) k.block('brick', [x, 29.8, z0 - .7], [1.4, .8, 1.6]);

      // ================= side chapels and vestries, lower and lean-to =================
      for (const s of [-1, 1]) {
        const x1 = s * 16.6, a = [x1, -12], c = [x1, zc - R + .6], win = bays(5, .8, 15.8, { w: 1.7, y0: 4, y1: 8.4, arch: true, depth: .35 });
        s > 0 ? k.wall('brick', a, c, 0, 14.6, win) : k.wall('brick', c, a, 0, 14.6, win);
        k.poly('tile', [[x1 + s * .5, 14.6, -12], [x1 + s * .5, 14.6, c[1]], [s * H, 17, c[1]], [s * H, 17, -12]], [0, 1, 0]);
        if (near) for (let i = 0; i < 4; i++) k.block('brick', [s * 12.4, 17.4, -9.2 + i * 4.1], [6.2, 2.2, 1.1]);
      }
      // River-side vestry wing (two storeys over a base) wrapped round the north arm.
      k.within({ x: 19.4, z: -1.2 }, () => { const w = 6.4, d = 22; k.walls('brick', rect(w, d), 0, 11.6, (i, L) => (near || i === 1 ? [1.2, 5, 8.7] : []).flatMap((y, j) => bays(i % 2 ? 6 : 2, .6, L - .6, { w: 1.2, y0: y, y1: y + 2.1, depth: .3, side: 'pale' })), { skip: [3] }); k.within({ r: Math.PI / 2 }, () => k.roof('tile', d + .8, w + .8, 11.6, 1.4, { hip: 3 })); });
      k.walls('brick', [[9, 24], [21, 20], [21.8, 27], [10.2, 34.5]], 0, 8.4); k.flat('tile', [[9, 24], [21, 20], [21.8, 27], [10.2, 34.5]], 8.4);
      k.walls('brick', [[-21, 14], [-9, 24], [-10, 33], [-21.4, 27]], 0, 9.6); k.flat('tile', [[-21, 14], [-9, 24], [-10, 33], [-21.4, 27]], 9.6);
      // Curved stair turret in the south angle.
      k.lathe('brick', -16.6, 27.6, [[1.3, 8], [1.3, 28.6]], near ? 12 : 6); k.lathe('tile', -16.6, 27.6, [[1.6, 28.5], [0, 31]], near ? 12 : 6);

      // ================= stone front: two pavilions and the portico =================
      const PZ = -25.2, PB = -12, PW = 9.5, PX = 16.55, HP = 21.2;
      for (const s of [-1, 1]) k.within({ x: s * PX, z: (PZ + PB) / 2 }, () => {
        const d = PB - PZ, r = rect(PW, d);
        k.walls('stone', r, -.3, HP, (i) => i === 2 ? [] : (i === 0 ? [PW / 2] : [d * .27, d * .73]).flatMap((u) => [{ u, w: 2, y0: 13.6, y1: 17.4, depth: .3, mull: 1, bar: .12 }, { u, w: 2.2, y0: 3, y1: 8, depth: .3, mull: 1, bar: .12 }]));
        k.band('stone', r, -.3, 1.6, .25, { lid: true }); k.band('trim', r, 11.5, 12.2, .3, { lid: false }); k.band('trim', r, HP - 1.3, HP - .5, .35, {}); k.band('trim', r, HP - .5, HP, .8, { under: true, lid: true });
        if (near) { for (const x of [-PW / 2 + .9, PW / 2 - .9]) k.pilaster('trim', x, -d / 2, 1.3, 1.6, HP - 1.4, .18); k.block('trim', [0, 18, -d / 2 - .25], [3, .35, .5], { skip: 's' }); k.block('trim', [0, 13.2, -d / 2 - .2], [2.8, .3, .4], { skip: 's' }); k.block('trim', [0, 9.1, -d / 2 - .25], [3.4, .35, .5], { skip: 's' }); k.block('trim', [0, 2.7, -d / 2 - .2], [3, .3, .4], { skip: 's' }); }
        k.within({ r: Math.PI / 2 }, () => k.roof('tile', d + 1.2, PW + 1.2, HP, 2.5, { hip: 4.6 }));
      });
      // Portico: wall, six Tower-of-the-Winds columns, entablature, pediment.
      const W = 23.6, WZ = -25.15, CZ = -28.4, YC = 17.2, YE = 21.4;
      const door = { u: W / 2, w: 3.4, y0: .6, y1: 8.6, depth: .5, glass: 'door' };
      const wins = [-8.6, -4.3, 4.3, 8.6].flatMap((x) => [{ u: W / 2 + x, w: 1.6, y0: 1.6, y1: 5.6, depth: .4 }, { u: W / 2 + x, w: 1.7, y0: 12.6, y1: 16.2, depth: .35, mull: 1, bar: .12 }]);
      k.wall('stone', [-W / 2, WZ], [W / 2, WZ], 0, YC, [door, ...wins]);
      k.block('trim', [0, 10.9, WZ - .15], [W, .5, .3], { skip: 's' }); k.block('trim', [0, 9.4, WZ - .3], [5.4, .5, .6], { skip: 's' });
      if (near) { for (const s of [-1, 1]) k.block('trim', [s * 2.2, 4.8, WZ - .15], [.8, 8.6, .3], { skip: 's' }); const ring = (x, y, r) => k.within({ y, z: WZ }, () => { const n = 14; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n; k.poly('trim', [[x + r * Math.cos(a), r * Math.sin(a), -.16], [x + r * Math.cos(b), r * Math.sin(b), -.16], [x + r * .72 * Math.cos(b), r * .72 * Math.sin(b), -.16], [x + r * .72 * Math.cos(a), r * .72 * Math.sin(a), -.16]], [0, 0, -1]); } k.poly('void', Array.from({ length: n }, (_, i) => [x + r * .72 * Math.cos(i * 2 * Math.PI / n), r * .72 * Math.sin(i * 2 * Math.PI / n), -.1]), [0, 0, -1]); }); for (const x of [-8.6, -4.3, 4.3, 8.6]) ring(x, 9.1, .95); ring(0, 13.4, 1.35); k.boss('trim', 0, 13.1, WZ - .1, .5, 1, .3); k.boss('trim', 0, 10.3, WZ - .5, .8, .6, .25); }
      k.block('stone', [0, .3, (WZ + CZ) / 2 - .6], [W + .8, .6, WZ - CZ + 1.6], { skip: 'b' });
      for (let i = 0; i < 6; i++) { const x = -10.5 + i * 4.2, s = near ? 18 : 8; k.lathe('stone', x, CZ, near ? [[1.05, .6], [1.05, .95], [.88, 1.2], [.83, 1.35], [.83, 6], [.7, YC - 1.9], [.78, YC - 1.75], [.72, YC - 1.6], [1.02, YC - .55], [1.12, YC - .4]] : [[.85, .6], [.72, YC - 1.6], [1.08, YC - .4]], s); k.block('trim', [x, YC - .2, CZ], [2.4, .4, 2.4], { skip: 't' }); }
      const ent = rect(W, 7, 0, CZ + 2.4); k.prism('stone', ent, YC, YE - .9, { bottom: true, top: false }); k.band('trim', ent, YC + 1.5, YC + 1.8, .14, {}); k.band('trim', ent, YE - .9, YE - .35, .55, { under: true, lid: true, solid: true });
      if (near) for (let i = 0; i < 24; i++) k.block('trim', [-11.39 + i * .99, YE - 1.15, CZ - 1.45], [.5, .42, .62], { skip: 's' });
      k.pediment('trim', 0, CZ - 1.2, W + .4, YE - .35, 4.7, .6, { over: .6, back: 1.2, tymp: 'stone' });
      k.within({ z: CZ + 2.4, r: Math.PI / 2 }, () => k.roof('zinc', 7, W + 1.2, YE - .35, 4.7, {}));
      if (near) for (const s of [-1, 1]) for (let i = 1; i < 10; i++) { const t = i / 10; k.block('trim', [s * (1 - t) * (W / 2), YE - .55 + 4.7 * t, CZ - 1.5], [.5, .4, .6], { skip: 's' }); }
      // Railing on a low wall before the steps.
      k.block('stone', [0, .3, CZ - 4.6], [W + 10, .6, .4]); if (near) for (let i = 0; i < 34; i++) k.block('iron', [-16.5 + i, 1.2, CZ - 4.6], [.07, 1.2, .07]); k.block('iron', [0, 1.8, CZ - 4.6], [W + 10, .08, .08], { skip: '' });
    });
  });
  return k.finish();
}
