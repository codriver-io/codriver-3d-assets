import { masonry, rect, outward, offset, bays, circle } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame = asset frame: the building stands on the meridian, north is -Z. y = 0 is the north court.
const oct = (x, z, r, r2 = r) => circle(r, 8, x, z, Math.PI / 8, r2);
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', copper: 'roof', door: 'glass' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: 0 }, () => {
    const TOP = 22.6, CREST = 25.1;
    // One plan: a square block, a projection to the north and octagonal towers on the south corners.
    const plan = outward([[-14, -17], [-4.5, -17], [-4.5, -25], [8, -25], [8, -17], [17.2, -17], [17.2, 0], [22.8, 0], [26.6, 4], [26.6, 9], [22.8, 13], [17, 13], [14, 10], [-10.8, 10], [-13.8, 13], [-19, 13], [-22.8, 9], [-22.8, 4], [-19, 0], [-14, 0]]);
    const window = (L, i) => { const m = L > 20 ? 5 : L > 14 ? 3 : L > 8.5 ? (i % 2 ? 1 : 2) : L > 5 ? 1 : 0, e = (L - m * 5.2) / 2; return m ? { m, e: Math.max(.4, e) } : null; };
    k.walls('stone', plan, 0, TOP, (i, L) => { const w = window(L, i); if (!w) return []; const at = (o) => bays(w.m, w.e, L - w.e, o); return [...at({ w: 1.7, y0: 1.2, y1: 4, arch: .5, depth: .4, glass: 'glass' }), ...at({ w: 2.1, y0: 6.6, y1: 12.2, arch: true, depth: .45, mull: near ? 1 : 0, bar: .07, glass: 'glass' }), ...at({ w: 2.1, y0: 14.6, y1: 20.4, arch: true, depth: .45, mull: near ? 1 : 0, bar: .07, glass: i % 3 ? 'glass' : 'lit' })]; });
    for (const [y, h, by] of [[5.2, .45, .28], [13.3, .4, .26]]) k.band('trim', plan, y, y + h, by, {});
    k.band('trim', plan, TOP - .5, TOP + .3, .65, { under: true, lid: true });
    const rim = offset(plan, -.25), inn = offset(plan, -.85); k.walls('stone', rim, TOP + .3, CREST - .25, near ? (i, L) => (L > 5 ? bays(Math.max(1, Math.round(L / 4)), .8, L - .8, { w: 2.2, y0: TOP + 1, y1: CREST - .6, depth: .25, glass: 'shade' }) : []) : null);
    if (near) k.walls('stone', [...inn].reverse(), TOP + 1.4, CREST - .25, null, { keep: true });
    k.band('trim', rim, CREST - .25, CREST, .15, {}); k.flat('trim', rim, CREST, true, near ? [[...inn].reverse()] : []);
    if (near) k.flat('roof', inn, TOP + 1.4);
    // Clock pediment on the north projection.
    k.within({ z: -25 }, () => { k.pediment('trim', 1.75, 13.1, TOP + .3, 2.9, .75, .5, { field: 'stone' }); k.within({ x: 1.75, y: TOP + 1.5, z: -.65 }, () => { const c = circle(.75, near ? 14 : 8).map(([x, y]) => [x, y, -.12]); k.poly('door', c, [0, 0, -1]); const f = circle(.62, near ? 14 : 8).map(([x, y]) => [x, y, near ? -.33 : -.62]); k.poly('white', f, [0, 0, -1]); if (near) { f.forEach((p, i) => { const q = f[(i + 1) % f.length]; k.quad('white', p, q, [q[0], q[1], -.12], [p[0], p[1], -.12], [p[0], p[1], 0]); }); k.limb('door', [0, 0, -.36], [.1, .45, -.36], .035, .03); k.limb('door', [0, 0, -.36], [-.3, .08, -.36], .035, .03); } }); });
    k.within({ z: -25 }, () => { k.block('trim', [1.75, 2.6, -.2], [3.2, 5.2, .4], { skip: 'bs' }); k.quad('door', [.65, 0, -.64], [2.85, 0, -.64], [2.85, 3.9, -.64], [.65, 3.9, -.64], [0, 0, -1]); });
    // White dome of the Arago telescope on the east tower; low octagonal platform on the west one.
    k.walls('white', circle(6.2, near ? 24 : 12, 21.3, 6.5), CREST, 29); k.band('trim', circle(6.2, near ? 24 : 12, 21.3, 6.5), 28.7, 29.1, .3, {});
    k.dome('white', 21.3, 6.5, 6.4, 29.05, 6.9, near ? 28 : 14, near ? 8 : 4);
    if (near) k.within({ x: 21.3, z: 6.5, r: .5 }, () => { const q = (t, e, R) => [e, 29.05 + (6.9 + R) * Math.sin(t), -(6.4 + R) * Math.cos(t)]; for (let i = 0; i < 6; i++) { const a = i / 6 * 1.45, b = (i + 1) / 6 * 1.45; k.quad('shade', q(a, -.65, .22), q(a, .65, .22), q(b, .65, .22), q(b, -.65, .22), [0, Math.sin(a) + .1, -Math.cos(a)]); for (const s of [-1, 1]) k.quad('shade', q(a, s * .65, 0), q(b, s * .65, 0), q(b, s * .65, .22), q(a, s * .65, .22), [s, 0, 0]); } });
    k.prism('stone', oct(-16.4, 6.8, 4.6), near ? TOP + 1.4 : CREST, 26.2, { cap: 'roof' });
    // Stair turret, little copper domes and the meridian room on the roof.
    const F = near ? TOP + 1.4 : CREST;
    k.walls('stone', circle(1.9, near ? 14 : 8, -.8, -15.6), F, 28.4); k.dome('copper', -.8, -15.6, 2.1, 28.4, 1.9, near ? 14 : 8, near ? 4 : 2);
    k.walls('stone', circle(2.7, near ? 14 : 8, 3.4, -10.6), F, 29); k.band('trim', circle(2.7, near ? 14 : 8, 3.4, -10.6), 28.7, 29.05, .2, {}); k.dome('copper', 3.4, -10.6, 2.8, 29.05, 2.4, near ? 14 : 8, near ? 4 : 2);
    { const cab = outward(rect(6, 3, 3.6, -15.4)); k.walls('stone', cab, F, 28.5, near ? (i, L) => (L > 4 ? bays(2, .5, 5.5, { w: 1, y0: F + 1.5, y1: F + 3.4, arch: true, depth: .25, glass: 'glass' }) : []) : null); k.flat('roof', cab, 28.5); if (near) k.within({ x: 3.6, z: -15.4 }, () => k.sides(5.8, 2.8, (s, L) => { for (const y of [28.95, 29.4]) k.block('shade', [0, y, .04], [L, .06, .06], { skip: '' }); for (const x of k.spread(4, L)) k.block('shade', [x, 28.95, .04], [.06, .9, .06], { skip: 'b' }); })); } k.block('stone', [-9.6, (F + 28.6) / 2, -11], [2.4, 28.6 - F, 7], { skip: 'b' });
    // Wings of the 1830s with rounded ends, and the terrace garden wall on the south side.
    const WEST = outward([[-26.5, 2], [-26.5, 1.8], [-41.5, 1.8], [-44, 2.6], [-45.7, 4.6], [-46, 6.4], [-45.4, 8.4], [-43.6, 10], [-41.8, 10.3], [-41.8, 20.3], [-24.4, 20.3], [-24, 8], [-22.7, 8], [-22.7, 4.6], [-26.5, 4.6]].slice(1));
    const EAST = outward([[29, 2.2], [45, 2.2], [47.6, 3.4], [49, 5.6], [49, 7.8], [47.6, 10], [45.2, 11.4], [33, 11.4], [33, 16.2], [45.3, 16.2], [45.3, 21.1], [28, 21.1], [27.3, 9], [26.5, 9], [26.5, 4.4], [29, 4.4]]);
    for (const [ring, H] of [[WEST, 10.6], [EAST, 10.4]]) {
      k.walls('stone', ring, 0, H, (i, L) => (L < 4.6 ? L > 2 ? [{ u: L / 2, w: 1.2, y0: 6.3, y1: 9, arch: true, depth: .3 }] : [] : bays(Math.round(L / 3.4), .5, L - .5, { w: 1.5, y0: 6.1, y1: 9.1, arch: true, depth: .35, glass: i % 2 ? 'glass' : 'lit' })));
      k.band('trim', ring, 5.1, 5.4, .22, {}); k.band('trim', ring, H - .1, H + .5, .4, { under: true }); k.flat('roof', offset(ring, .4), H + .5);
    }
    k.within({ x: -33.2, z: 11 }, () => k.roof('roof', 15, 16, 11.1, 1.5, { hip: 7 }));
    const terrace = outward([[-24, 13], [-24, 20.4], [-4.5, 20.4], [-4.5, 23.4], [8.2, 23.4], [8.2, 20.4], [28, 20.4], [28, 10], [-24, 10]]);
    k.walls('base', terrace, 0, 5.1); k.flat('paving', terrace, 5.1); 
    k.within({ z: 23.4, r: Math.PI }, () => k.balustrade('trim', -8.2, 4.5, 5.1, .2, { pitch: 3.2 })); for (const [x0, x1] of [[-28, -8.2], [4.5, 24]]) k.within({ z: 20.4, r: Math.PI }, () => k.balustrade('trim', x0, x1, 5.1, .2, { pitch: 3.8 }));
  });
  return k.finish();
}
