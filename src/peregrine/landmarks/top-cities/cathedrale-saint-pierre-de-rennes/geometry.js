import { masonry, classic, rect, circle, outward } from './cathedrale-saint-pierre-de-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'stone' }, far: { step: 'stone', door: 'void' } }), { near } = k, q = classic(k);
  const louvre = (y0, y1, w = 2) => ({ w, y0, y1, arch: true, depth: .5, glass: 'void', dress: 'full' }), slats = (u, y0, y1, w) => { if (near) for (let y = y0 + .4; y < y1 - w * .4; y += .62) k.block('slate', [u, y, .2], [w - .1, .12, .3], { skip: 's' }); };
  // X runs from the west front to the apse; -Z is the north side.
  k.within({ r: 4.8 * DEG }, () => {
    const F = -44, B = -33, T = [[0, 9.6], [9.6, 18.6], [18.6, 27.8]];
    const tower = (zc, s) => {
      const H = 5.4, S = rect(B - F, 2 * H, (B + F) / 2, zc);
      T.forEach(([y0, y1], t) => {
        const win = t ? louvre(y0 + 2.7, y0 + 7.1) : { w: 3.2, y0: 0, y1: 5.4, arch: true, depth: 1, glass: 'door', dress: 'full' };
        const side = (a, c, o) => q.front(a, c, y0, y1, { add: [{ ...win, c: 0, ...(t ? {} : { w: 1.8, y0: 2.6, y1: 6.6, glass: 'void' }) }], ...o });
        q.front([F, zc + H], [F, zc - H], y0, y1, { add: [{ ...win, c: 0 }], more: (L) => { if (t) slats(L / 2, y0 + 2.7, y0 + 7.1, 2); if (near && t) k.boss('trim', L / 2, y0 + 8, 0, .7, .6, .3); } });
        if (s < 0) { side([F, zc - H], [B, zc - H], {}); side([B, zc + H], [F, zc + H], { add: [] }); } else { side([B, zc + H], [F, zc + H], {}); side([F, zc - H], [B, zc - H], { add: [] }); }
        q.front([B, zc - H], [B, zc + H], y0, y1, {});
        // Coupled columns on plinths, carrying an entablature that breaks forward over them.
        const pairs = (L) => { for (const u of [1.65, L - 1.65]) { k.block('stone', [u, y0 + .55, -.5], [2.5, 1.1, 1], { skip: 'sb' }); for (const d of near ? [-.62, .62] : [0]) k.column('stone', u + d, -.55, near ? .4 : .8, y0 + 1.1, y1 - 1.3, { seg: 7 }); k.block('trim', [u, y1 - .6, -.55], [2.7, 1.25, 1.1], { skip: 's' }); } };
        q.along([F, zc + H], [F, zc - H], pairs); q.along(...(s < 0 ? [[F, zc - H], [B, zc - H]] : [[B, zc + H], [F, zc + H]]), pairs);
        k.band('trim', S, y1 - 1.2, y1, .45, { under: true, lid: t === 2 });
      });
      k.flat('lead', S, 27.75); if (near) q.balustrade([[F - .7, zc + H], [F - .7, zc - H]], 27.8, 1, { open: true, posts: 0, pitch: .6 }); for (const z of [-H + .4, H - .4]) q.pinnacle(F - .5, zc + z, .8, 27.8, 28.9, 29.8);
      // Fourth stage square, fifth with cut corners, both columned and louvred on every side.
      k.within({ x: -38.7, z: zc + s * .3 }, () => {
        const R = rect(9.6, 9.6), O = outward([[-4.6, -2.5], [-2.5, -4.6], [2.5, -4.6], [4.6, -2.5], [4.6, 2.5], [2.5, 4.6], [-2.5, 4.6], [-4.6, 2.5]]);
        k.walls('stone', R, 27.8, 36.8, (i, L) => [{ ...louvre(30, 34.8), side: 'trim', u: L / 2 }]);
        for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { q.along([-4.8, -4.8], [4.8, -4.8], (L) => { slats(L / 2, 30, 34.8, 2); if (near) k.archivolt('trim', [0, 0], [L, 0], L / 2, 33.8, 1, .4, .2, { lean: true }); for (const u of [1.25, L - 1.25]) { k.block('stone', [u, 28.4, -.35], [2.2, 1.2, .7], { skip: 'sb' }); for (const d of near ? [-.55, .55] : [0]) k.column('stone', u + d, -.4, near ? .34 : .7, 29, 35.6, { seg: 6 }); k.block('trim', [u, 36.2, -.4], [2.3, 1.2, .8], { skip: 's' }); } }); });
        k.band('trim', R, 35.7, 36.8, .4, { under: true, lid: true });
        const wide = (i) => { const a = O[i], c = O[(i + 1) % 8]; return Math.hypot(a[0] - c[0], a[1] - c[1]) > 4; };
        k.walls('stone', O, 36.8, 45, (i, L) => (wide(i) ? [{ ...louvre(39, 43), side: 'trim', u: L / 2 }] : []), { keep: true });
        for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { q.along([-2.5, -4.6], [2.5, -4.6], (L) => { slats(L / 2, 39, 43, 2); if (near) { k.archivolt('trim', [0, 0], [L, 0], L / 2, 42, 1, .35, .2, { lean: true }); q.balustrade([[.2, -.3], [L - .2, -.3]], 36.8, .95, { open: true, posts: 0, pitch: .6 }); } }); for (const x of [-1, 1]) k.column('stone', x * 2.55, -4.75, near ? .36 : .5, 37.2, 43.8, { seg: 6 }); });
        k.band('trim', O, 43.8, 45, .55, { under: true, lid: true }); q.balustrade(O, 45, 1.1, { posts: 0, pitch: .7 });
        for (const [x, z] of O) { if (near) k.lathe('trim', x, z, [[.32, 46.1], [.46, 46.7], [.24, 47.3], [.12, 47.7], [0, 48.1]], 6); else k.block('trim', [x, 46.7, z], [.6, 1.2, .6]); }
      });
    };
    tower(-10.8, -1); tower(7.7, 1);
    // Centre of the front: portal, tall arched window, curved relief panel.
    const a = [F + .7, 2.4], c = [F + .7, -5.5];
    q.front(a, c, 0, 27.8, { add: [{ c: 0, w: 3.4, y0: .3, y1: 7.4, depth: 1.2, glass: 'door', side: 'trim', keepDepth: true }, { c: 0, w: 5.2, y0: 10.9, y1: 25.4, arch: true, depth: .9, mull: 3, bar: .08, keepDepth: true }], more: (L) => {
      k.archivolt('trim', [0, 0], [L, 0], L / 2, 22.8, 2.6, .6, .3); if (near) { for (let y = 12.2; y < 23; y += 1.3) k.block('trim', [L / 2, y, .4], [5.1, .09, .12], { skip: 's' }); k.boss('trim', L / 2, 26.4, 0, 1, .8, .4); }
      for (const s of [-1, 1]) for (const d of near ? [2.3, 3.3] : [2.8]) k.column('trim', L / 2 + s * d, -1.2, near ? .46 : .9, .3, 8.2, { seg: 8 });
      k.block('trim', [L / 2, 8.9, -.9], [L, 1.4, 1.8], { skip: 's' }); q.balustrade([[L / 2 - 3.6, -1.6], [L / 2 + 3.6, -1.6]], 9.6, 1, { open: true, posts: 3.6, pitch: .6 }); k.block('stone', [L / 2, .15, -1.7], [11, .3, 3.4], { skip: 'sb' });
      k.block('trim', [L / 2, 27.2, -.4], [L, 1.2, .8], { skip: 's' }); k.block('stone', [L / 2, 28.6, .4], [L, 1.6, 2.2]); k.block('trim', [L / 2, 31.2, .4], [6.4, 4, 1.2]); q.hood('arc', L / 2, 33, 6.8, .7); k.block('trim', [L / 2, 33.7, .7], [6.2, 1, 1], { skip: 'b' });
      if (near) { k.block('relief', [L / 2, 31.1, -.35], [4.9, 3, .3], { skip: 's' }); k.block('trim', [L / 2, 31, -.65], [1.3, 1.7, .3], { skip: 's' }); k.block('trim', [L / 2, 32.1, -.65], [1.7, .4, .3], { skip: 's' }); for (const s of [-1, 1]) k.block('trim', [L / 2 + s * 1.55, 30.9, -.6], [.7, 1.3, .2], { skip: 's' }); }
    } });
    k.block('stone', [(F + B) / 2 + 1.5, 29.2, -1.55], [B - F - 3, 3.8, 7.6], { cap: 'lead', skip: 'b' });
    // Nave under a low slate roof, with lean-to aisles.
    const N = -8.4, S = 6.6, MID = (N + S) / 2, WID = S - N, arched = (w, y0, y1) => ({ w, y0, y1, arch: true, depth: .4, dress: 'full', mull: 1 });
    const range = (x0, x1, n) => { q.front([x0, N], [x1, N], 9, 18.8, { n, rows: [arched(2, 13.4, 17)], belts: [[18.5, .6, .45, true]] }); q.front([x1, S], [x0, S], 9, 18.8, { n, rows: [arched(2, 13.4, 17)], belts: [[18.5, .6, .45, true]] }); }; k.within({ x: (B + 32) / 2, z: MID }, () => k.roof('slate', 32 - B, WID + 1, 18.8, 4.4));
    range(B, -.6, 7); range(14.2, 32, 4);
    const aisle = (x0, x1, z, zi, h, hi, n) => { const s = Math.sign(z); q.front(...(s < 0 ? [[x0, z], [x1, z]] : [[x1, z], [x0, z]]), 0, h, { n, rows: [arched(2.1, 2.8, h - 1.7)], pil: { w: .8, by: .3, y0: 0, y1: h - .6 }, belts: [[1.2, .25, .15], [h - .3, .6, .4, true]] }); k.quad('slate', [x0, h, z + s * .45], [x1, h, z + s * .45], [x1, hi, zi], [x0, hi, zi], [0, 1, s]); };
    aisle(B, -.6, -18.6, N, 8.1, 12.2, 7); aisle(B, -.6, 15.9, S, 8.2, 12.2, 7); aisle(14.2, 32.4, -14.2, N, 8.8, 11.6, 4); aisle(14.2, 32.4, 14.8, S, 9.4, 12, 4);
    k.wall('stone', [B, 15.9], [B, 13], 0, 8.1); k.wall('stone', [B, -16.2], [B, -18.6], 0, 8.1);
    for (const [x, z, w, d, h, r] of [[23, -16.2, 18.4, 4.2, 7.2, 1], [21.8, 18.8, 11, 8, 10.6, 1.8]]) q.wing({ x, z, L: w, D: d, h, n: 4, m: 1, rows: [arched(1.7, 2.6, h - 2)], skip: z < 0 ? 's' : 'n', roof: { kind: 'hip', h: r } });
    // Transept with pedimented ends, low lantern over the crossing.
    const end = { n: 0, rows: [], add: [{ c: 0, w: 2.4, y0: 0, y1: 4.8, arch: .5, glass: 'door', depth: .5, dress: 'full' }, { c: 0, w: 6, y0: 10.6, y1: 15.4, arch: 2.4, depth: .5, mull: 2, dress: 'full' }], pil: { w: 1, by: .35, at: [1, 4, 10.6, 13.6], y0: .6, y1: 17.4, far: true }, belts: [[8.4, .5, .35, true], [18.3, .7, .5, true]] };
    q.wing({ x: 6.8, z: -.9, r: 90, L: 54, D: 14.6, h: 18.6, n: 7, m: 0, rows: [{ ...arched(2, 13.4, 17), skip: [2, 3, 4] }, { ...arched(2, 3, 7), skip: [1, 2, 3, 4, 5] }], f: { e: end, w: end }, cornice: [.6, .45], roof: { kind: 'gable', h: 4.3 } });
    const D = outward(circle(6, 8, 6.8, -.9, Math.PI / 8)); k.walls('stone', D, 19, 25.6, (i, L) => [{ u: L / 2, w: 1.8, y0: 22.8, y1: 24.9, arch: true, depth: .3 }]); k.band('trim', D, 25.1, 25.7, .4, { under: true }); k.lathe('slate', 6.8, -.9, [[6.6, 25.7], [1.3, 28.6]], 8, { from: Math.PI / 8, facet: true }); k.lathe('lead', 6.8, -.9, [[1.1, 28.4], [1.1, 29.4], [0, 30.4]], 8);
    // Apse and ambulatory.
    k.within({ x: 32, z: MID }, () => {
      const n = near ? 12 : 8, arc = (r, i) => { const t = (-90 + 180 * i / n) * DEG; return [r * Math.cos(t), r * Math.sin(t)]; }, sweep = { from: -Math.PI / 2, sweep: Math.PI };
      const ring = (r, y0, y1, w) => { for (let i = 0; i < n; i++) { const p = arc(r, i), v = arc(r, i + 1), L = Math.hypot(p[0] - v[0], p[1] - v[1]); k.wall('stone', p, v, y0, y1, i % 2 ? [{ ...w, w: Math.min(w.w, L * .7), u: L / 2 }] : [], { side: 'trim' }); } k.lathe('trim', 0, 0, [[r, y1 - .6], [r + .4, y1 - .5], [r + .4, y1]], n, { ...sweep, facet: true }); };
      ring(12.7, 0, 8.6, arched(1.8, 2.8, 6.8)); k.lathe('slate', 0, 0, [[13.1, 8.6], [7.4, 11.8]], n, { ...sweep, facet: true }); ring(7.5, 10, 18.4, arched(1.7, 13.2, 16.8)); k.lathe('slate', 0, 0, [[8, 18.8], [0, 23.2]], n, { ...sweep, facet: true });
      if (near) for (let i = 0; i <= 6; i++) { const t = (-90 + 30 * i) * DEG; k.block('stone', [12.9 * Math.cos(t), 4, 12.9 * Math.sin(t)], [.8, 8, .9], { r: t }); }
    });
  });
  return k.finish();
}
