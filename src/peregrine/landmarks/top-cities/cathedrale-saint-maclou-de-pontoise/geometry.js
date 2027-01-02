import { masonry, classic, rect, circle, outward } from './cathedrale-saint-maclou-de-pontoise-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { void: 'glass', step: 'trim', lead: 'slate' } }), { near } = k, q = classic(k, { roof: 'slate' });
  // X runs from the west front to the apse; -Z is the north side.
  k.within({ r: 16 * DEG }, () => {
    const NZ = 4.2, WEST = -25.3, big = (w, y0, y1, o = {}) => ({ w, y0, y1, arch: true, depth: .5, mull: 2, dress: 'full', ...o }), lancet = (w, y0, y1, o = {}) => ({ w, y0, y1, arch: w * .9, pointed: true, depth: .5, mull: 1, ...o });
    // Tall nave between two rows of cross-roofed aisles.
    q.wing({ x: -6.6, z: NZ, L: 37.2, D: 8.6, h: 17.2, n: 8, m: 1, side: [], rows: [lancet(1.6, 14.2, 16.4)], cornice: [.6, .4], roof: { kind: 'flat', mat: 'lead' } }); k.within({ x: -6.6, z: NZ }, () => k.roof('slate', 38, 9.4, 17.2, 6.4, { hip: 0 }));
    const bays = (a, c, depthAt, h, ridge) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), p = L / 8; q.front(a, c, 0, h, { n: 8, e: 0, rows: [big(3, 2.6, h - 1.5)], belts: [[2, .3, .2]], pil: { w: .8, by: .4, y0: 0, y1: h - .8, far: true }, cornice: [.6, .5] });
      q.along(a, c, () => { for (let i = 0; i < 8; i++) { const D = depthAt(i); k.within({ x: (i + .5) * p, z: D / 2, r: Math.PI / 2 }, () => { k.roof('slate', D, p, h, ridge - h, { hip: 2.4 }); }); if (near) k.block('trim', [i * p + (i ? 0 : .5), h - .4, -1.1], [.4, .4, 1.8], { skip: 's' }); } }); };
    // North aisle and chapels, rebuilt in the Renaissance: broad round-headed windows between pilasters.
    const nA = [10.4, -14], nB = [-24.8, -14.2]; bays(nB, nA, () => 14, 10, 14.4); k.wall('stone', [-24.8, -8], [-24.8, -14.2], 0, 10, [{ ...big(2.8, 2.6, 8.4), u: 3 }], { side: 'trim' }); k.wall('stone', [10.4, -14], [10.4, 0], 0, 10); k.flat('lead', rect(35.2, 14.2, -7.2, -7.1), 9.9);
    // South aisle, widening eastwards along the street.
    const sA = [-26.6, 13.4], sB = [10.8, 21], fall = (x) => sA[1] + (x - sA[0]) * (sB[1] - sA[1]) / (sB[0] - sA[0]); bays(sB, sA, (i) => Math.max(4.8, (fall(sB[0] - (i + .5) * 37.4 / 8) - NZ - 3.9) * .98), 10.4, 15);
    k.wall('stone', sA, [WEST, 8], 0, 10.4, [{ ...big(2.2, 5.4, 9), u: 2.8 }, { u: 2.8, w: 1.4, y0: 0, y1: 3.2, arch: true, depth: .6, glass: 'door' }], { side: 'trim' }); k.wall('stone', [10.8, 8], sB, 0, 10.4); k.flat('lead', outward([[WEST, 8], sA, sB, [10.8, 8]]), 10.3);
    // Transept: tall northern arm, low southern one.
    q.wing({ x: 13.6, z: -1.6, r: 90, L: 17.4, D: 6.8, h: 15.6, n: 3, m: 1, side: [], rows: [], f: { w: { add: [lancet(2.6, 7, 14)] } }, cornice: [.6, .4], roof: { kind: 'flat', mat: 'lead' } }); k.within({ x: 13.6, z: -1.6, r: Math.PI / 2 }, () => k.roof('slate', 18, 7.6, 15.6, 6.4, { hip: 0 })); for (const s of [-1, 1]) q.round(13.6 + s * 3.5, -10.2, 1.1, 0, 17, { n: 8, far: 5, rows: [], cone: 3, roof: 'slate' });
    q.wing({ x: 14.6, z: 13.8, r: 90, L: 12, D: 8.4, h: 10.4, n: 3, m: 2, rows: [lancet(1.6, 4, 8)], cornice: [.6, .4], roof: { kind: 'hip', h: 4.6, hip: 4 } });
    // Romanesque and early Gothic east end: high apse over a ring of chapels with brown tiled cones.
    k.within({ x: 17.6, z: 5 }, () => { const seg = near ? 14 : 8, arc = { from: -100 * DEG, sweep: 200 * DEG };
      const ring = (r, y0, y1, open, mat = 'stone') => { const P = Array.from({ length: seg + 1 }, (_, i) => { const t = (-100 + 200 * i / seg) * DEG; return [r * Math.cos(t), r * Math.sin(t)]; }); for (let i = 0; i < seg; i++) k.wall(mat, P[i], P[i + 1], y0, y1, open && i % 2 ? [{ ...open, u: Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / 2 }] : [], { side: 'trim' }); return P; };
      ring(9.6, 0, 8.4); k.lathe('tile', 0, 0, [[9.9, 8.4], [5.4, 11.4]], seg, { ...arc, facet: true }); ring(5.6, 8, 16.6, lancet(1.5, 11.8, 15.6)); k.lathe('trim', 0, 0, [[5.6, 16.1], [6.1, 16.6]], seg, arc); k.lathe('slate', 0, 0, [[6.2, 16.6], [0, 24]], seg, { from: 0, facet: true });
      if (near) for (let i = 0; i <= 4; i++) { const t = (-80 + 40 * i) * DEG; k.block('trim', [5.9 * Math.cos(t), 13, 5.9 * Math.sin(t)], [.9, 7, .8], { r: t, skip: 'b' }); }
      for (const t of [-62, -20, 20, 60]) { const c = [9.4 * Math.cos(t * DEG), 9.4 * Math.sin(t * DEG)]; q.round(c[0], c[1], 3.2, 0, 8, { n: 14, far: 8, rows: [lancet(1.1, 3.4, 6.2, { glass: 'glass' })], every: 3, first: 1, cornice: .5, ov: .4, cone: 3.6, roof: 'tile' }); } });
    k.block('stone', [20.4, 4.6, -5.6], [5.4, 9.2, 5.6], { skip: 'b' }); k.within({ x: 20.4, z: -5.6 }, () => k.roof('slate', 6, 6.2, 9.2, 4, { hip: 2.8 }));

    // West front: a deep Flamboyant portal under the great rose, beside the tower.
    q.front([WEST, 8.6], [WEST, 0], 0, 17.2, { top: [[8.6, 17.2], [4.3, 24.6], [0, 17.2]], add: [{ c: 0, w: 4.8, y0: 0, y1: 9.4, arch: 3.6, pointed: true, depth: 2.2, glass: 'door', side: 'trim', keepDepth: true }], more: (L) => { q.rose(L / 2, 14.4, 2.7, { petals: 12 }); for (const s of [-1, 1]) q.beam('trim', [L / 2 + s * 3.3, 8.2, -.6], [L / 2, 12.4, -.6], .5, .6); if (near) { k.block('trim', [L / 2, 11.2, -.3], [L, .4, .6], { skip: 'sew' }); q.balustrade([[0, 0], [L, 0]], 11.4, .9, { open: true, posts: 0, pitch: .6 }); k.quad('void', [L / 2 - .4, 20, -.12], [L / 2 + .4, 20, -.12], [L / 2 + .4, 20.8, -.12], [L / 2 - .4, 20.8, -.12], [0, 0, -1]); } q.pinnacle(L / 2, .3, .5, 24, 24.8, 26.4); } });
    for (const s of [-1, 1]) k.quad('trim', [WEST, 17.2, NZ + s * 4.3], [WEST, 24.6, NZ], [WEST + .6, 24.6, NZ], [WEST + .6, 17.2, NZ + s * 4.3], [0, 1, s]);
    for (const [y0, y1, d] of [[0, 9.6, 3.2], [9.6, 16, 2.4], [16, 21, 1.6]]) k.block('stone', [WEST - d / 2 + .6, (y0 + y1) / 2, 9], [d, y1 - y0, 1.7], { skip: 'b' }); q.pinnacle(WEST, 9, 1.2, 21, 23, 27);
    // Tower: square, richly buttressed, two storeys of paired louvred lancets, an open Renaissance crown.
    k.within({ x: -21.2, z: -3.8 }, () => { const H = 4.1, TOP = 37.4, S = rect(2 * H, 2 * H);
      k.walls('stone', S, 0, TOP, (i, L) => { const r = outward(S), p = r[i], c = r[(i + 1) % 4], west = p[0] < 0 && c[0] < 0; return [...[.31, .69].flatMap((f) => [{ ...lancet(1.25, 29.2, 35.8, { glass: 'void', depth: .7, mull: 0 }), u: L * f }, { ...lancet(1.25, 21.6, 27.2, { glass: 'void', depth: .7, mull: 0 }), u: L * f }]), ...(west ? [.31, .69].map((f) => ({ ...lancet(1.1, 14.4, 18.2, { glass: 'void', depth: .4, mull: 0 }), u: L * f })).concat([{ u: L / 2, w: 2.2, y0: 5, y1: 9, arch: 1.7, pointed: true, depth: .5, mull: 1 }, { u: L / 2, w: 1.7, y0: 0, y1: 3.9, arch: true, depth: .6, glass: 'door' }]) : [])]; }, { side: 'trim' });
      for (const [y, b] of near ? [[11.6, .3], [19.8, .4], [28, .4], [36.6, .6]] : [[19.8, .6], [36.6, .7]]) k.band('trim', S, y, y + .5, b, { under: true });
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * H, z = sz * H; for (const [y0, y1, w] of [[0, 12, 3.4], [12, 20, 2.9], [20, 28.4, 2.4], [28.4, 35.4, 1.9]]) { k.block('stone', [x + sx * w * .22, (y0 + y1) / 2, z + sz * w * .22], [w, y1 - y0, w], { skip: 'b' }); if (near) for (const [a, b] of [[sx, 0], [0, sz]]) k.block('trim', [x + sx * w * .22 + a * w * .5, y0 + (y1 - y0) * .55, z + sz * w * .22 + b * w * .5], [a ? .3 : .55, (y1 - y0) * .55, b ? .3 : .55], { skip: 'b' }); } q.pinnacle(x + sx * .4, z + sz * .4, 1.1, 35.4, 37.6, 39.6); }
      if (near) for (const y of [22.4, 23.4, 24.4, 25.4, 30.2, 31.3, 32.4, 33.5]) for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { for (const x of [-1.56, 1.56]) k.block('slate', [x, y, -H + .25], [1.2, .14, .5], { skip: 's' }); });
      k.flat('lead', S, TOP); q.balustrade(S, TOP, 1.1, { posts: 0, pitch: .7 });
      const O = outward(circle(2.7, 8, 0, 0, Math.PI / 8)); k.walls('stone', O, TOP, 41, (i, L) => i % 2 ? [{ u: L / 2, w: 1.1, y0: 38, y1: 40.2, arch: true, glass: 'void', depth: .3 }] : [], { side: 'trim' }); k.band('trim', O, 40.8, 41.2, .3, { under: true }); k.dome('stone', 0, 0, 2.7, 41.2, 1.9, near ? 12 : 8, near ? 4 : 2);
      k.lathe('stone', 0, 0, [[1.05, 42.6], [1.05, 44.8]], near ? 10 : 6); k.lathe('trim', 0, 0, [[1.3, 44.8], [1.3, 45.1], [.8, 45.9], [0, 46.2]], near ? 10 : 6); if (near) for (let i = 0; i < 5; i++) { const t = i * 72 * DEG; k.block('void', [1.02 * Math.cos(t), 43.9, 1.02 * Math.sin(t)], [.16, 1.3, .5], { r: t, skip: 'b' }); }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { k.lathe('stone', sx * 3, sz * 3, [[.75, TOP], [.75, 41.6]], near ? 8 : 5); k.lathe('trim', sx * 3, sz * 3, [[.95, 41.6], [.95, 41.9], [.6, 42.5], [0, 42.8]], near ? 8 : 5); q.beam('trim', [sx * 2.8, 41.6, sz * 2.8], [sx * .9, 44.4, sz * .9], .45, .5); }
      k.lathe('lead', 0, 0, [[.09, 46.1], [.06, 48.6], [0, 48.7]], 4); k.block('lead', [0, 47.6, 0], [.12, .12, 1.1], { skip: '' }); });
    // Stair turret at the back of the tower.
    q.round(-16.2, -8.6, 1.7, 0, 33, { n: 8, far: 6, rows: [], belts: [], cone: 2.2, roof: 'stone' });
  });
  return k.finish();
}
