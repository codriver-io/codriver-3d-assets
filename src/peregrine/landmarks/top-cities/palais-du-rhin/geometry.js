// Palais du Rhin: the former imperial palace, a rusticated sandstone block round two courts
// with a columned, pedimented centre under a square red-tiled dome, corner pavilions and a
// half-round hall on the garden side. The main front faces -Z.
import { masonry, rect, bays } from './palais-du-rhin-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', rust: 'stone', copper: 'tile', statue: 'stone' } }), { near } = k;
  const CO = 18, RI = 22;
  const rows = (u, w = 1.7) => [{ u, w: w * .9, y0: 2.3, y1: 4.9, depth: .4, mull: 1, bar: .1 }, { u, w, y0: 7.4, y1: 11.6, arch: true, depth: .4, mull: 1, bar: .12 }, { u, w: w * .95, y0: 13.7, y1: 15.7, depth: .4, mull: 1, bar: .1 }];
  // One front, drawn facing -Z from x = 0, with rustication, strings, surrounds and cornice.
  function front(L, n, opt = {}) {
    const us = opt.us || bays(n, .9, L - .9, {}).map((o) => o.u), list = us.flatMap((u) => rows(u, opt.w));
    k.wall('stone', [0, 0], [L, 0], 0, CO, list);
    k.block('trim', [L / 2, .7, -.18], [L + .36, 1.4, .36], { skip: 's' }); k.block('trim', [L / 2, 6.3, -.2], [L + .4, .55, .4], { skip: 's' }); k.block('trim', [L / 2, 12.7, -.16], [L + .32, .4, .32], { skip: 's' }); k.block('trim', [L / 2, 16.6, -.12], [L + .24, .4, .24], { skip: 's' }); k.block('trim', [L / 2, CO - .25, -.5], [L + 1, .5, 1], { skip: 's' });
    if (!near) return us;
    k.courses('rust', [0, 0], [L, 0], 1.5, 6, list, { pitch: .75, by: .1, rim: .15 }); k.courses('rust', [0, 0], [L, 0], 6.7, 12.4, list, { pitch: .95, by: .08, rim: .35 });
    for (const u of us) { k.archivolt('trim', [0, 0], [L, 0], u, 10.75, .85, .42, .18, { steps: 8 }); k.boss('trim', u, 12.05, -.2, .3, .42, .2); for (const s of [-1, 1]) { k.block('trim', [u + s * 1.08, 9.1, -.1], [.36, 3.4, .2], { skip: 's' }); k.block('trim', [u + s * 1.02, 14.7, -.09], [.3, 2.3, .18], { skip: 's' }); } k.block('trim', [u, 7.2, -.2], [2.9, .35, .4], { skip: 's' }); k.block('trim', [u, 15.98, -.1], [2.6, .3, .2], { skip: 's' }); k.block('trim', [u, 5.15, -.14], [2.3, .4, .28], { skip: 's' }); }
    for (let i = 0; i < L / .9; i++) k.block('trim', [.45 + i * .9, CO - .72, -.32], [.34, .42, .64], { skip: 'st' });
    for (let i = 0; i + 1 < us.length; i++) k.boss('trim', (us[i] + us[i + 1]) / 2, 14.7, -.05, .5, .75, .2);
    return us;
  }
  const side = (x, z, r, L, n, opt) => k.within({ x, z, r: r * Math.PI / 180 }, () => front(L, n, opt));

  k.within({ r: 112 * Math.PI / 180 }, () => {
    const W = 35.5, F = -23, B = 22.4;
    // ================= outer fronts between the corner pavilions =================
    side(-27.8, F, 0, 20.4, 4); side(9.4, F, 0, 18.4, 4);
    side(W, F + 7.4, 90, B - F - 14.8, 6, { w: 1.6 }); side(-W, B - 7.4, 270, B - F - 14.8, 6, { w: 1.6 });
    side(27.8, B, 180, 17.2, 4); side(-10.4, B, 180, 17.4, 4);
    // Corner pavilions, a little proud, with a parapet, trophies and a crest.
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.within({ x: x * 31.8, z: (z < 0 ? F : B) + -z * 3.5 }, () => {
      const w = 8.2, d = 8.2, out = { n: z < 0, s: z > 0, e: x > 0, w: x < 0 };
      [['n', 0], ['e', 90], ['s', 180], ['w', 270]].forEach(([key, r]) => k.within({ r: r * Math.PI / 180 }, () => k.within({ x: -w / 2, z: -d / 2 }, () => { if (out[key]) front(w, 1, { us: [w / 2], w: 1.9 }); else k.wall('stone', [0, 0], [w, 0], 0, CO); if (out[key] && near) for (const u of [.95, w - .95]) k.block('trim', [u, 9.6, -.22], [.8, 5.9, .4], { skip: 's' }); })));
      k.walls('stone', rect(w - .3, d - .3), CO - .02, CO + 1.7); k.band('trim', rect(w - .3, d - .3), CO + 1.4, CO + 1.75, .2, { lid: true, solid: true });
      k.roof('tile', w - 1, d - 1, CO + 1.7, 3.2, { hip: 3.4 });
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.lathe('trim', a * 3.5, b * 3.5, [[.5, CO + 1.7], [.3, CO + 2.1], [.55, CO + 2.7], [.1, CO + 3.4]], near ? 6 : 3); k.lathe('copper', 0, 0, [[.7, CO + 4.6], [.4, CO + 5.2], [.55, CO + 5.8], [.05, CO + 7]], near ? 6 : 3);
    });
    // Ranges round the two courts: sloping red roofs outside, grey ones inside.
    const ridge = (a, b, w, mat = 'tile') => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => k.roof(mat, L, w, CO, RI - CO, {})); };
    ridge([-32, F + 5.8], [32, F + 5.8], 12.2); ridge([-29.2, F + 6], [-29.2, B - 6], 12.8); ridge([29.2, F + 6], [29.2, B - 6], 12.8); ridge([-32, B - 5.8], [32, B - 5.8], 12.2);
    if (near) for (const z of [F + 5.8, B - 5.8]) for (let i = 0; i < 58; i++) if (Math.abs(-29 + i) > 9) k.block('copper', [-29 + i, RI + .22, z], [.12, .5, .5], { skip: 'b' });
    // Court walls and the central hall between them with its glazed roof.
    for (const s of [-1, 1]) { const c = rect(11.6, 13, s * 16.8, -.8); const q = [...c].reverse(); q.forEach((p, i) => { const e = q[(i + 1) % 4], L = Math.hypot(e[0] - p[0], e[1] - p[1]); k.wall('render', p, e, 0, CO - 1.6, [2.2, 7.6, 12.6].flatMap((y) => bays(near ? 4 : 2, .6, L - .6, { w: 1.5, y0: y, y1: y + 2.8, depth: .25 }))); }); k.flat('gravel', rect(13, 14.4, s * 16.8, -.8), .3); for (const [z0, z1] of [[-12, -7.3], [5.7, 11.2]]) k.flat('zinc', rect(13.4, z1 - z0, s * 16.9, (z0 + z1) / 2), CO - 1.5); for (const [a, b, d, e] of [[-11.6 / 2 - .2, 0, .3, 13.4], [11.6 / 2 + .2, 0, .3, 13.4]]) k.block('zinc', [s * 16.8 + a, CO - 1.5, -.8 + b], [d, .3, e]); }
    k.within({ z: 1 }, () => { const h = [[-10.6, -10], [10.6, -10], [10.6, 9], [-10.6, 9]]; k.walls('render', h, 12, 18); k.within({ r: Math.PI / 2 }, () => k.roof('zinc', 19, 21.4, 18, 4.2, {})); const sl = 4.2 / 10.7; for (const s of [-1, 1]) k.quad('glass', [s * .8, 22.3 - .8 * sl, -4], [s * 4, 22.3 - 4 * sl, -4], [s * 4, 22.3 - 4 * sl, 4], [s * .8, 22.3 - .8 * sl, 4], [s * .4, 1, 0]); if (near) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.bar('trim', [s * .8, 22.36 - .8 * sl, -4 + i * 1.6], [s * 4, 22.36 - 4 * sl, -4 + i * 1.6], .12, .1); });

    // ================= garden side: half-round hall under a cone roof =================
    k.within({ z: B - .6 }, () => {
      const r = 10.3, n = near ? 14 : 8, p = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return [r * Math.cos(a), r * .86 * Math.sin(a)]; });
      for (let i = 0; i < n; i++) { const a = p[i], b = p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('stone', a, b, 0, 19.4, i % 2 || n < 10 ? [{ u: L / 2, w: 1.4, y0: 2.3, y1: 4.9, depth: .3 }, { u: L / 2, w: 1.6, y0: 7.6, y1: 13.4, arch: true, depth: .4, mull: 1, bar: .12 }] : []); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { for (const [y, h, by] of [[.7, 1.4, .36], [6.3, .55, .4], [16.4, .5, .3], [18.9, .7, .8]]) k.block(y > 18 ? 'trim' : 'trim', [L / 2, y, -by / 2], [L + by * .5, h, by], { skip: 's' }); if (near) k.block('trim', [0, 11.4, -.2], [.7, 9.4, .5], { skip: 's' }); }); }
      const o = p.map(([x, z]) => [x * 1.04, z * 1.04]); for (let i = 0; i < n; i++) k.poly('tile', [[o[i][0], 19.4, o[i][1]], [o[i + 1][0], 19.4, o[i + 1][1]], [0, 24.8, -1]], [0, 1, 0]);
      k.within({ z: -6, r: Math.PI / 2 }, () => { k.block('stone', [0, 19.6, 0], [12, 3.2, 17.4], { skip: 'b' }); k.roof('tile', 12.4, 18.4, 21.1, 4.8, {}); for (const s of [-1, 1]) k.poly('stone', [[s * 6, 21.1, -8.7], [s * 6, 21.1, 8.7], [s * 6, 25.6, 0]], [s, 0, 0]); });
    });

    // ================= centre: portico, attic with the great arch, square dome =================
    k.within({ x: 1 }, () => {
      const w = 16.8, x0 = -w / 2, P = -29.2, Q = -27;
      // Ground storey with three doors between heavy piers, forming the terrace.
      k.within({ x: x0, z: P }, () => { k.wall('stone', [0, 0], [w, 0], 0, 6.5, [3.2, 8.4, 13.6].map((u) => ({ u, w: u === 8.4 ? 3.2 : 2.3, y0: 1, y1: 5.2, depth: 1.6, glass: 'void', mull: 1, bar: .14 }))); if (near) k.courses('rust', [0, 0], [w, 0], 1.5, 6, [3.2, 8.4, 13.6].map((u) => ({ u, w: 3.4, y0: 0, y1: 5.4 })), { pitch: .75, by: .1, rim: .1 }); k.block('trim', [w / 2, 6.35, -.25], [w + .5, .5, .5], { skip: 's' }); k.stairs('trim', w / 2, -.4, 10, 0, 1, 6, .4); k.block('trim', [w / 2, .5, -.2], [10, 1, .4], { skip: 'sb' }); });
      for (const s of [-1, 1]) k.wall('stone', s > 0 ? [w / 2, P] : [x0, -23], s > 0 ? [w / 2, -23] : [x0, P], 0, CO, [{ u: 3.1, w: 1.6, y0: 7.6, y1: 11.6, arch: true, depth: .35 }]);
      k.flat('trim', rect(w, 6.2, 0, P + 3.1), 6.5);
      // Recessed upper front with the great arched window, columns before it.
      k.within({ x: x0, z: Q }, () => k.wall('stone', [0, 0], [w, 0], 6.5, 16, [{ u: w / 2, w: 4.6, y0: 7, y1: 14.6, arch: true, depth: .6, mull: 3, bar: .16 }]));
      k.archivolt('trim', [x0, Q], [w / 2, Q], w / 2, 12.3, 2.3, .55, .25, { steps: near ? 12 : 6 });
      for (const x of [-7.4, -4.1, 4.1, 7.4]) { k.block('trim', [x, 7.3, P + 1], [1.6, 1.6, 1.6], { skip: 'b' }); k.lathe('trim', x, P + 1, near ? [[.75, 8.1], [.75, 8.35], [.6, 8.6], [.52, 14.8], [.62, 15], [.88, 16]] : [[.62, 8.1], [.52, 15], [.85, 16]], near ? 14 : 7); if (near) { for (const s of [-1, 1]) k.block('stone', [x + s * .95, 11, Q - .1], [.4, 8.6, .2], { skip: 's' }); k.block('trim', [x, 11.9, P + 1], [1.35, 1, 1.35], { skip: '' }); } }
      if (near) for (const [a, b] of [[-6.5, -5], [-3.2, 3.2], [5, 6.5]]) k.balustrade('trim', [a, P + .5], [b, P + .5], 6.5, 1.1, { pitch: .4 });
      k.block('trim', [0, 17.1, P + 1.6], [w + .5, 2.2, 3.4], { skip: '' }); k.block('trim', [0, 18.15, P + 1.4], [w + 1.3, .3, 4.2], { skip: '' });
      k.pediment('trim', 0, P + .3, w + .6, 18.3, 4, .5, { over: .5, back: 1.6, tymp: 'stone' }); if (near) { k.boss('trim', 0, 20, P + .1, 1.5, 1.2, .5); for (const s of [-1, 1]) k.boss('trim', s * 3.6, 19.3, P + .1, 1.7, .6, .35); }
      // Attic block.
      const cz = -17.4, D = 15.6; k.within({ z: cz }, () => {
        const r = rect(w - 1.4, D); k.walls('stone', r, 16, 25.6); k.band('trim', r, 18.2, 18.7, .3, {}); k.band('trim', r, 25, 25.7, .7, { under: true, lid: true, solid: true });
        if (near) for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (const q of [0, 1]) k.block('trim', [x * (6.6 - q * .4), 21.8, z * (D / 2)], [1.6, 6, .5], { skip: '' });
        // Square cloister dome in red tiles with ribs and a crown.
        const prof = [[7.1, 25.7], [6.95, 27.6], [6.3, 29.8], [5.1, 31.6], [3.5, 32.9], [2.3, 33.4]], R = (h) => rect(h * 2, h * 2 * (D / (w - 1.4)));
        for (let i = 0; i + 1 < prof.length; i++) k.loft('tile', R(prof[i][0]), prof[i][1], R(prof[i + 1][0]), prof[i + 1][1]);
        for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const f = D / (w - 1.4); for (let i = 0; i + 1 < prof.length; i++) k.bar('tile', [x * prof[i][0], prof[i][1], z * prof[i][0] * f], [x * prof[i + 1][0], prof[i + 1][1], z * prof[i + 1][0] * f], near ? .42 : .5, .3); k.lathe('statue', x * 7.2, z * 7.3, [[1.15, 25.7], [1.15, 27.1], [.75, 27.15], [.95, 28.3], [.6, 29.5], [.1, 30]], near ? 7 : 4); }
        k.prism('trim', rect(4.8, 4.9), 33.2, 33.85, {}); k.walls('stone', rect(3.6, 3.7), 33.85, 35.6, (i, L) => (near ? bays(3, .2, L - .2, { w: .7, y0: 34.2, y1: 35.12, depth: .3, glass: 'void' }) : [])); k.band('trim', rect(3.6, 3.7), 35.4, 35.9, .35, { under: true, lid: true, solid: true }); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.lathe('copper', x * 1.7, z * 1.7, [[.25, 35.9], [.3, 36.3], [.05, 37]], near ? 6 : 3);
        k.tube('iron', [0, 35.9, 0], [0, 43.5, 0], near ? .09 : .16, near ? .05 : .1);
        // Great thermal window breaking into the dome, front and back.
        for (const q of [0, 1]) k.within({ r: q * Math.PI }, () => k.within({ z: -D / 2 - .15 }, () => {
          const n = near ? 16 : 8, y = 24.4, pt = (r, i, z = 0) => [r * Math.cos(i * Math.PI / n), y + r * Math.sin(i * Math.PI / n), z]; k.block('trim', [0, 23.6, -.1], [11.2, 1.6, .7], { skip: 's' });
          k.poly('glass', Array.from({ length: n + 1 }, (_, i) => pt(3.7, i, -.05)), [0, 0, -1]);
          for (let i = 0; i < n; i++) { const m = [Math.cos((i + .5) * Math.PI / n), Math.sin((i + .5) * Math.PI / n), 0]; k.quad('trim', pt(3.7, i, -.45), pt(5, i, -.45), pt(5, i + 1, -.45), pt(3.7, i + 1, -.45), [0, 0, -1]); k.quad('trim', pt(5, i, -.45), pt(5, i, 3.6), pt(5, i + 1, 3.6), pt(5, i + 1, -.45), m); k.quad('trim', pt(3.7, i, -.45), pt(3.7, i, -.05), pt(3.7, i + 1, -.05), pt(3.7, i + 1, -.45), m.map((v) => -v)); }
          if (near) for (const a of [1, 2, 3, 4]) { const t = a * Math.PI / 5; k.bar('trim', [0, y, -.15], [3.8 * Math.cos(t), y + 3.8 * Math.sin(t), -.15], .3, .24); }
        }));
      });
    });
  });
  return k.finish();
}
