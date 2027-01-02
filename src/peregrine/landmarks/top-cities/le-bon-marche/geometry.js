import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the block at grade; the front on rue de Sèvres faces +Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { gilt: 'trim' }, far: { trim: 'stone', shop: 'glass', gilt: 'stone', lead: 'slate' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const H = 16, front = (a, c, doors = []) => k.edge(a, c, (L) => {
      const e = 1, n = Math.round((L - 2 * e) / (near ? 4.9 : 7.4)), p = (L - 2 * e) / n, A = [-L / 2, 0], C = [L / 2, 0], lit = (i, f) => ((i * 7 + f * 5) % 6 === 0 ? 'lit' : 'glass');
      k.wall('stone', A, C, 0, H, [...bays(n, e, L - e, { w: p - 1.2, y0: 0, y1: 4.4, depth: .5, glass: 'shop' }), ...bays(n, e, L - e, { w: p - 2, y0: 6.1, y1: 9.3, depth: .35, mull: near ? 1 : 0, bar: .08 }).map((o, i) => ({ ...o, glass: lit(i, 0) })), ...bays(n, e, L - e, { w: p - 2.2, y0: 10.9, y1: 13.5, depth: .35, mull: near ? 1 : 0, bar: .08 }).map((o, i) => ({ ...o, glass: lit(i, 1) }))]);
      if (near) { k.pilasters('trim', Array.from({ length: n - 1 }, (_, i) => -L / 2 + e + (i + 1) * p), .6, 5.7, 14.2, .2, { plain: true }); k.course('trim', 0, L, 10, 10.35, .25); }
      k.course('trim', 0, L, 5.1, 5.6, near ? .35 : .55); k.course('trim', 0, L, 14.3, H, .75);
      // Glass and iron awning along the shopfronts.
      k.quad('awning', [-L / 2, 5, -.2], [L / 2, 5, -.2], [L / 2, 4.7, -2.7], [-L / 2, 4.7, -2.7], [0, 1, -.1]); k.quad('awning', [-L / 2, 4.6, -.2], [L / 2, 4.6, -.2], [L / 2, 4.6, -2.7], [-L / 2, 4.6, -2.7], [0, -1, 0]); k.quad('awning', [-L / 2, 4.25, -2.7], [L / 2, 4.25, -2.7], [L / 2, 4.75, -2.7], [-L / 2, 4.75, -2.7], [0, 0, -1]);
      for (let i = 0; i < n; i++) { const x = -L / 2 + e + (i + .5) * p; if (doors.some((d) => Math.abs(d - x) < p * 1.4)) continue; k.dormer('slate', 'slate', x, H + .25, .75, 1.7, 1.9, 1.5, { round: true, rise: .5, arch: near ? .5 : 0 }); }
      for (const x of doors) { // entrance bays: broad giant order and a tall round dormer above
        for (const s of [-1, 1]) k.block('trim', [x + s * 3.3, 9.9, -.35], [1, 9, .7], { skip: 's' }); k.block('trim', [x, 14.9, -.6], [8.4, 1, 1.2], { skip: 's' }); k.dormer('slate', 'slate', x, H + .1, -.1, 5, 2.9, 3, { round: true, rise: 1.2 }); if (near) for (const s of [-1, 1]) k.dormer('slate', 'slate', x + s * 3.6, H + .1, .2, 1.6, 2, 2, { round: true, rise: .5 });
      }
    });
    // Each front runs on to the point where it touches the corner tower, so no slot stays open beside it.
    const FRONTS = [[[55.8, 46.6], [-15.4, 42.5], [0]], [[-19.9, 36], [24.6, -89.4], [0]], [[31.2, -92], [88.4, -55.1], []], [[90.9, -49.8], [60.5, 43.2], [0]]]; for (const f of FRONTS) front(...f);
    // Tower bays that lie against the end of a front stay solid: their glass would sit a few centimetres from its stone.
    const against = (x, z) => FRONTS.some(([a, c]) => { const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz), t = ((x - a[0]) * dx + (z - a[1]) * dz) / L; return t > -.3 && t < L + .3 && Math.abs((x - a[0]) * dz - (z - a[1]) * dx) / L < 1.2; });
    // Steep slate roof all round, then the low zinc roofs and glazed courts inside.
    const R = outward([[25.4, -92], [29.1, -93.1], [89.3, -54.6], [91, -50.2], [59.3, 46.9], [-18.8, 42.2], [-20.1, 38]]), top = offset(R, -3.4), T = 20; k.slope('slate', offset(R, -.3), H, top, T); k.flat('zinc', top, T); k.flat('trim', R, H, true, [[...offset(R, -.5)].reverse()]);
    k.within({ x: 35, z: -22, r: .33 }, () => { const sky = (x, z, w, d, h) => { k.walls('zinc', rect(w, d, x, z), T, T + .9); const g = h || 2; if (d >= w) k.within({ x, z, r: Math.PI / 2 }, () => k.roof('sky', d, w, T + .9, g, { hip: w / 2 })); else k.within({ x, z }, () => k.roof('sky', w, d, T + .9, g, { hip: d / 2 })); }; for (const [x, z, w, d, h] of [[-1, 22, 14, 34, 3], [20, 34, 9, 32], [-17, 26, 9, 20], [-1, -27, 14, 28, 2.6], [19, -23, 13, 15], [21, 0, 12, 12, 2.6], [-17, -10, 10, 11], [-16, 52, 14, 13, 3.4], [-14, -44, 9, 12]]) sky(x, z, w, d, h); });
    for (const [x, z] of [[26, 38.8], [42, 40], [6, 37.6], [2, -8], [12, -36], [74, -14], [68, 6], [50, -71], [66, -61]]) k.block('trim', [x, T + 1, z], [2.4, 2.2, 1.1], {});
    // Round corner towers: windowed drum, slate attic, ribbed dome with round lights, lantern and needle.
    for (const [x, z, r] of [[-15.1, 37.7, 5.25], [56.1, 41.8, 5.1], [86, -51.4, 5.35], [28.6, -88, 5]]) k.within({ x, z }, () => {
      const n = near ? 20 : 10, ring = outward(circle(r, n, 0, 0, Math.PI / n)); ring.forEach((a, i) => { const c = ring[(i + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]), on = (i % 2 === 0 || !near) && !against(x + (a[0] + c[0]) / 2, z + (a[1] + c[1]) / 2); k.wall('stone', a, c, 0, H + .3, on ? [[.3, 4.2, 'shop'], [6.1, 9.3, 'glass'], [10.9, 13.6, 'glass']].map(([y0, y1, glass]) => ({ u: l / 2, w: l * (near ? .86 : .5), y0, y1, depth: .3, glass })) : []); });
      k.band('trim', ring, 5.1, 5.6, near ? .35 : .55, { under: true }); k.band('trim', ring, 14.3, H + .3, .8, { under: true, lid: true }); k.lathe('awning', 0, 0, [[r + 2.6, 4.3], [r + 2.6, 4.75], [r + .2, 5.05]], n, { crisp: true });
      const q = r - .7; k.lathe('slate', 0, 0, [[q, H + .3], [q - .15, 19.1]], n); if (near) for (let i = 0; i < 6; i++) k.within({ r: i / 6 * Math.PI * 2 }, () => { k.block('lead', [0, 17.3, -q - .05], [1.5, 2.9, .5], { skip: 's' }); k.quad('glass', [-.48, 16.2, -q - .34], [.48, 16.2, -q - .34], [.48, 18.3, -q - .34], [-.48, 18.3, -q - .34], [0, 0, -1]); }); k.lathe('lead', 0, 0, [[q - .15, 19.1], [q + .3, 19.2], [q + .3, 19.6], [q - .3, 19.7]], n, { crisp: true });
      k.lathe('slate', 0, 0, [[q - .3, 19.7], [q * .86, 21.2], [q * .62, 22.5], [q * .3, 23.3], [.35, 23.6]], n); if (near) for (let i = 0; i < 6; i++) k.within({ r: (i + .5) / 6 * Math.PI * 2 }, () => { k.block('lead', [0, 21.1, -q * .85], [1.25, 1.35, .9], { skip: 's' }); k.quad('glass', [-.4, 20.7, -q * .85 - .65], [.4, 20.7, -q * .85 - .65], [.4, 21.5, -q * .85 - .65], [-.4, 21.5, -q * .85 - .65], [0, 0, -1]); });
      k.lathe('lead', 0, 0, [[.7, 23.4], [.7, 24.1], [.35, 24.8], [.09, 25], [.04, 29]], near ? 8 : 4);
    });
  });
  return k.finish();
}
