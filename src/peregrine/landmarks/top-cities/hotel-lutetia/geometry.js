import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the block at grade; the long front on boulevard Raspail faces -X, rue de Sèvres is at the north end.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', carving: 'stone', rail: 'glass', awning: 'glass', shade: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const H = 22, RT = 29.2, F = [[6.7, 9], [10, 12.2], [13.3, 15.5], [16.6, 18.8]];
    // Bays alternate between flat windows and bowed bays that end in round stone gables with a loggia.
    const front = (a, c) => k.edge(a, c, (L) => {
      const n = Math.max(2, Math.round(L / 5.3)), p = L / n, list = [];
      for (let i = 0; i < n; i++) { const u = (i + .5) * p; list.push({ u, w: 3.3, y0: .3, y1: 5.2, arch: true, depth: .5, glass: 'glass' }); for (const s of near ? [-1, 1] : [1]) F.forEach(([y0, y1], f) => list.push({ u: u + s * p / 2 - (s > 0 ? .55 : -.55), w: near ? .95 : 1.7, y0, y1, depth: .3, glass: (i * 5 + f * 3) % 7 === 0 ? 'lit' : 'glass' })); }
      k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, H, list.filter((o) => o.u > .7 && o.u < L - .7)); k.course('trim', 0, L, 5.7, 6.2, near ? .35 : .55);
      for (let i = 0; i < n; i++) k.within({ x: -L / 2 + (i + .5) * p }, () => {
        // Bow: three-sided oriel from the second floor to the cornice, iron balconies at every floor.
        const b = .95, w = 1.55, wi = 1, ring = [[-w, 0], [-wi, -b], [wi, -b], [w, 0]];
        for (let j = 0; j < 3; j++) { const l = Math.hypot(ring[j + 1][0] - ring[j][0], ring[j + 1][1] - ring[j][1]); k.wall('stone', ring[j], ring[j + 1], 6.2, H, j === 1 ? F.map(([y0, y1], f) => ({ u: l / 2, w: 1.55, y0, y1, depth: .2, glass: (i + f * 3) % 5 === 0 ? 'lit' : 'glass' })) : []); }
        k.poly('stone', ring.map(([x, z]) => [x, 6.2, z]), [0, -1, 0]);
        if (near) for (const [y0] of F) { k.block('rail', [0, y0 + .35, -b - .3], [2.3, .75, .08], { skip: 'b' }); k.block('trim', [0, y0 - .12, -b - .2], [2.5, .2, .4], { skip: 's' }); }
        k.block('trim', [0, H + .2, -.75], [3.6, .6, 1.7], { skip: 's' }); // cornice swells over the bow
        // Round-headed gable with a loggia, carved swags either side.
        const g = 1.95; k.wall('stone', [-g, -.35], [g, -.35], H + .5, 25.4, [{ u: g, w: 2.2, y0: H + 1, y1: 25.2, arch: .7, depth: .6, glass: 'glass', keepDepth: true }]); k.segment('stone', 0, 2 * g, 25.4, 1.5, .35, 1.9, { roof: 'slate', rim: near ? 'trim' : null });
        for (const s of [-1, 1]) k.quad('stone', [s * g, H + .5, -.35], [s * g, 25.4, -.35], [s * g, 25.4, 1.9], [s * g, H + .5, 1.9], [s, 0, 0]); if (near) for (const s of [-1, 1]) k.boss('carving', s * 2.05, H + 1.2, -.6, .5, .85, .4, s, 7);
      });
      k.course('trim', 0, L, H - .3, H + .5, .7); if (near) for (let i = 0; i <= n; i++) { const x = -L / 2 + i * p; if (i && i < n) { k.dormer('trim', 'slate', x, H + .7, .8, 1.15, 2, 1.7, { round: true, rise: .35 }); k.block('stone', [x, 28.4, 3.4], [1.5, 2.6, .9], {}); } }
    });
    front([-22.7, 34.5], [-22.5, -32.2]); front([-17.9, -39.6], [-3.7, -49.9]); front([-14.3, 47.1], [-22.6, 34.7]);
    // Steep slate roofs over the wings round two courts.
    const wing = (ring, plain, y = H, t = RT, by = 3) => { const r = outward(ring); r.forEach((a, i) => { if (!plain.includes(i)) return; const c = r[(i + 1) % r.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('court', a, c, 0, y, L > 6 ? [1.4, ...F.map((f) => f[0])].filter((q) => q < y - 2.4).flatMap((q) => bays(Math.max(1, Math.round(L / (near ? 3.2 : 5))), .4, L - .4, { w: near ? 1.2 : 1.9, y0: q, y1: q + 2.1, depth: .25 })) : []); }); const q = offset(r, -by); k.slope('slate', r, y, q, t); k.flat('slate', q, t); };
    wing([[-22.5, -34.1], [-20.7, -37.6], [-3.7, -49.9], [1.6, -34], [-9.4, -27], [-9.4, 30], [-4.6, 40.6], [-14.3, 47.1], [-22.7, 34.6]], [2, 3, 4, 5, 6]);
    wing([[-9.4, -2], [21.4, -1.4], [24.6, 7.6], [8, 10.4], [-9.4, 13]], [0, 1, 2, 3]); wing([[5.1, -23], [12.6, -25.9], [21.4, -1.4], [11.2, -2]], [0, 1, 3], H, 27.2, 2.6);
    k.prism('court', [[-9.4, -22], [5.6, -21.4], [7.6, -15.4], [-9.4, -15.4]], 0, H, { cap: 'zinc' }); k.flat('zinc', outward([[-9.4, -15.4], [7.6, -15.4], [11.2, -2], [-9.4, -2]]), 5.4); k.flat('zinc', outward([[-9.4, -27], [3.8, -27.4], [5.6, -21.4], [-9.4, -22]]), 4); k.wall('court', [3.8, -27.4], [5.1, -23], 0, 4, []);
    { const low = outward([[-9.4, 13], [8, 10.4], [10.8, 16.3], [.6, 19.9], [3.5, 27.2], [-2.7, 29.7], [1.7, 36.7], [-4.6, 40.6], [-9.4, 30]]); low.forEach((a, i) => { if (i === 0 || i > 6) return; k.wall('court', a, low[(i + 1) % low.length], 0, 7.4, []); }); k.flat('zinc', low, 7.4); }
    // Prow of the block: a round stone tower with stacked balconies, crowned by a great arched gable and flagstaff.
    k.within({ x: -17.8, z: -34.4 }, () => {
      const r = 5.4, n = near ? 24 : 12, ring = outward(circle(r, n, 0, 0, Math.PI / n)); ring.forEach((a, i) => { const c = ring[(i + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]), on = near ? i % 3 === 0 : i % 2 === 0; k.wall('stone', a, c, 0, 24.6, on ? [[.6, 5], ...F, [21.6, 23.8]].map(([y0, y1], f) => ({ u: l / 2, w: l * (near ? .9 : .62), y0, y1, depth: .3, glass: (i + f) % 4 === 0 ? 'lit' : 'glass' })) : []); });
      k.band('trim', ring, 5.7, 6.2, near ? .4 : .55, { under: true }); k.band('trim', ring, H - .4, H + .4, .8, { under: true }); k.band('trim', ring, 24.3, 24.9, .5, { under: true, lid: true });
      k.within({ r: -.93 }, () => { // faces the crossroads between the two fronts
        if (near) for (const [y0] of F) k.lathe('rail', 0, 0, [[r + .55, y0 - .1], [r + .55, y0 + .75]], 8, { from: -Math.PI / 2 - .5, sweep: 1 });
        const g = 4.85, z = -3.4, m = near ? 16 : 8, arch = Array.from({ length: m + 1 }, (_, i) => { const t = Math.PI * i / m; return [g * Math.cos(t), 25.6 + 5 * Math.sin(t)]; }), face = [[-g, 24.9], [g, 24.9], ...arch];
        k.poly('stone', face.map(([x, y]) => [x, y, z]), [0, 0, -1]); k.poly('stone', face.map(([x, y]) => [x, y, z + 3.4]), [0, 0, 1]); for (let i = 0; i < m; i++) { const [a, b] = [arch[i], arch[i + 1]]; k.quad('stone', [a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + 3.4], [a[0], a[1], z + 3.4], [a[0] + b[0], 6, 0]); if (near) k.quad('trim', [a[0], a[1], z - .3], [b[0], b[1], z - .3], [b[0] * .86, 25.6 + (b[1] - 25.6) * .86, z - .3], [a[0] * .86, 25.6 + (a[1] - 25.6) * .86, z - .3], [0, 0, -1]), k.quad('trim', [a[0], a[1], z - .3], [b[0], b[1], z - .3], [b[0], b[1], z], [a[0], a[1], z], [a[0] + b[0], 6, 0]); }
        for (const s of [-1, 1]) k.quad('stone', [s * g, 24.9, z], [s * g, 25.6, z], [s * g, 25.6, z + 3.4], [s * g, 24.9, z + 3.4], [s, 0, 0]);
        const o = [[-2.1, 27], [2.1, 27], [2.1, 28.7], [1.2, 29.2], [-1.2, 29.2], [-2.1, 28.7]]; k.poly('shade', o.map(([x, y]) => [x, y, z - (near ? .2 : .5)]), [0, 0, -1]); if (near) for (const [x, y, a, b] of [[-3.4, 25.9, .8, 1], [3.4, 25.9, .8, 1], [0, 26, 1.7, .5], [-3.1, 28, .5, .8], [3.1, 28, .5, .8]]) k.boss('carving', x, y, z - .02, a, b, .45, x, 8);
        k.limb('stone', [0, 30.4, z + 2], [0, 36, z + 2], .1, .06); if (near) ['blue', 'trim', 'red'].forEach((c, i) => { for (const s of [-1, 1]) k.quad(c, [.08 + i * .85, 34.2, z + 2], [.93 + i * .85, 34.2, z + 2], [.93 + i * .85, 35.9, z + 2], [.08 + i * .85, 35.9, z + 2], [0, 0, s]); });
      });
    });
    if (near) k.within({ x: -22.7, z: -2, r: -Math.PI / 2 }, () => { for (let i = 0; i < 6; i++) k.quad('awning', [-26 + i * 5.27, 4.9, -.1], [-22.7 + i * 5.27, 4.9, -.1], [-22.7 + i * 5.27, 3.4, -1.5], [-26 + i * 5.27, 3.4, -1.5], [0, 1, -1]); });
  });
  return k.finish();
}
