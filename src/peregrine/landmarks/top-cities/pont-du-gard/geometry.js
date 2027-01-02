import { masonry, rect } from './pont-du-gard-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs along the aqueduct from the north-west bank to the south-east bank, +Z faces upstream.
// y = 0 is the low-water level the published heights are counted from. The banks at both ends are short rock outcrops
// following the measured ground, so the tiers do not end in the air on the flat map.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { pale: 'stone', dark: 'stone', trim: 'stone', paving: 'channel' } }), { near } = k;
  const LOW = 21.9, MID = 41.4, TOP = 48.8, PIER = [-127, -111, -94, -72, -46, -17.5, 6.5, 30.2, 52.5, 71, 90, 106], END = 133.5, CZ = .5;
  const steps = near ? 18 : 9;
  /** Both faces of one storey between z0 and z1, its bays open right through. */
  const storey = (x0, x1, y0, y1, z0, z1, list) => { const c = (z0 + z1) / 2, z = (z1 - z0) / 2; for (const s of [0, 1]) k.within(s ? { x: x0 + x1, z: c, r: Math.PI } : { z: c }, () => k.wall('stone', [x0, -z], [x1, -z], y0, y1, list.map((o) => ({ ...o, u: s ? x1 - o.x : o.x - x0 })), { depth: s ? 0 : 2 * z, side: 'soffit' })); };
  const slab = (mat, x0, x1, y0, y1, z0, z1, o = {}) => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip: '', ...o });
  let seed = 4711; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  /** A few paler and darker courses on one face; `free(x, w, y)` keeps them off the openings. */
  const grain = (x0, x1, y0, y1, z, s, n, free) => { if (!near) return; const done = []; for (let i = 0; i < n; i++) { const w = 1.2 + rnd() * 2.6, h = .55, x = x0 + w / 2 + .3 + rnd() * (x1 - x0 - w - .6), y = y0 + .3 + Math.floor(rnd() * (y1 - y0 - 1) / .75) * .75; if (!free(x, w, y + h) || !free(x, w, y) || done.some(([p, q, r]) => Math.abs(p - x) < (q + w) / 2 + .2 && r === y)) continue; done.push([x, w, y]); const u = z + s * .12; k.quad(rnd() > .45 ? 'pale' : 'dark', [x - w / 2, y, u], [x + w / 2, y, u], [x + w / 2, y + h, u], [x - w / 2, y + h, u], [0, 0, s]); } };
  const clear = (list, ring) => (x, w, y) => list.every((o) => { const r = o.w / 2 + ring, cy = o.y1 - o.w / 2, dx = Math.max(0, Math.abs(x - o.x) - w / 2); return y < cy ? dx > r : dx * dx + (y - cy) ** 2 > r * r; });

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const bay = (i, y0, crown, pier) => ({ x: (PIER[i] + PIER[i + 1]) / 2, w: PIER[i + 1] - PIER[i] - pier, y0, y1: crown, arch: true, glass: null, steps });
    const lower = [3, 4, 5, 6, 7, 8].map((i) => bay(i, 0, 19.1, 4.8)), middle = PIER.slice(1).map((_, i) => bay(i, LOW, 38.5, 4.5));
    // Lower tier: six Roman arches and, on the downstream side, the 1743-47 bridge with the same arches.
    const L0 = PIER[3] - 3.4, L1 = PIER[9] + 3.4, B = -9.2, R = 3.7;
    storey(L0, L1, 0, LOW - .55, B, R, lower);
    for (const [x, s] of [[L0, -1], [L1, 1]]) k.quad('stone', [x, 0, B], [x, 0, R], [x, LOW - .55, R], [x, LOW - .55, B], [s, 0, 0]);
    slab('trim', L0 - .3, L1 + .3, LOW - .55, LOW, B - .4, R + .45, { cap: 'paving' });
    slab('trim', L0 - .3, L1 + .3, LOW, LOW + .95, B - .35, B + .1, { skip: 'b' });
    // Pointed upstream cutwaters and plain downstream piers, both under a moulded cap.
    for (let i = 3; i <= 9; i++) {
      const x = PIER[i], w = 2.35, cut = [[x - w, R - .1], [x + w, R - .1], [x + w, R + .9], [x, R + 2.9], [x - w, R + .9]];
      k.prism('stone', cut, 0, 13, { skip: [0] }); k.spire('trim', cut, 13, 14.6, [x, R]);
      if (near) { k.band('trim', cut, 12.5, 13.1, .22, { under: true, solid: true }); for (const y of [8.6]) k.block('trim', [x, y, B - .12], [4.9, .5, .4], { skip: 's' }); }
    }
    // Middle tier: eleven arches, the outer ones partly buried in the banks.
    const M0 = PIER[0] - 2.2, M1 = PIER[11] + 2.2, z0 = CZ - 2.28, z1 = CZ + 2.28;
    storey(M0, M1, LOW, MID - .5, z0, z1, middle);
    for (const [x, s] of [[M0, -1], [M1, 1]]) k.quad('stone', [x, LOW, z0], [x, LOW, z1], [x, MID - .5, z1], [x, MID - .5, z0], [s, 0, 0]);
    slab('trim', M0 - .3, M1 + .3, MID - .5, MID, z0 - .45, z1 + .45);
    // Upper tier: small arches keeping step with the big piers below, then the covered channel.
    const cuts = [-END, ...PIER.slice(1), 122], upper = [], u0 = CZ - 1.53, u1 = CZ + 1.53;
    for (let i = 0; i < cuts.length - 1; i++) { const L = cuts[i + 1] - cuts[i], n = Math.max(1, Math.round(L / 8)); for (let j = 0; j < n; j++) upper.push({ x: cuts[i] + (j + .5) * L / n, w: 4.6, y0: MID, y1: MID + 3.6, arch: true, glass: null, steps: near ? 10 : 6 }); }
    storey(-END, END, MID, TOP - .35, u0, u1, upper);
    for (const s of [-1, 1]) k.quad('stone', [s * END, MID, u0], [s * END, MID, u1], [s * END, TOP - .35, u1], [s * END, TOP - .35, u0], [s, 0, 0]);
    slab('trim', -END - .2, END + .2, TOP - .35, TOP, u0 - .3, u1 + .3, { cap: 'channel' });
    if (near) {
      for (const [a, b] of [[-131, -104], [91, 131]]) slab('dark', a, b, TOP + .02, TOP + .1, CZ - .32, CZ + .32, { skip: 'b' }); // cover slabs missing
      // Voussoir rings, imposts, scaffold stones left standing out, and stained courses.
      const face = (s, z, fn) => k.within(s < 0 ? { z } : { z, r: Math.PI }, () => fn((x) => (s < 0 ? x : -x)));
      for (const s of [-1, 1]) {
        face(s, s < 0 ? B : R, (X) => { for (const o of lower) k.archivolt('trim', [X(o.x) - 15, 0], [X(o.x) + 15, 0], 15, o.y1 - o.w / 2, o.w / 2, 1.5, .18, { steps: 14 }); });
        face(s, s < 0 ? z0 : z1, (X) => { for (const o of middle) k.archivolt('trim', [X(o.x) - 15, 0], [X(o.x) + 15, 0], 15, o.y1 - o.w / 2, o.w / 2, 1.5, .18, { steps: 14 }); });
        const zm = s < 0 ? z0 : z1, zu = s < 0 ? u0 : u1, zl = s < 0 ? B : R;
        for (let i = 1; i < 11; i++) { const x = PIER[i]; k.block('trim', [x, 27, zm + s * .14], [5, .45, .5], { skip: s < 0 ? 's' : 'n' }); for (const [dx, y] of [[-1.3, 24.4], [1.4, 25.8], [-1.5, 28.9], [1.2, 30.2], [-1.2, 32], [1.6, 33.3], [-2.4, 34.6], [2.6, 36.4]]) k.block('dark', [x + dx * s, y, zm + s * .3], [.75, .6, .75], { skip: s < 0 ? 's' : 'n' }); }
        for (const o of upper) for (const d of [-1, 1]) k.block('trim', [o.x + d * (o.w / 2 + .75), MID + 1.25, zu + s * .1], [1.6, .32, .35], { skip: s < 0 ? 's' : 'n' });
        grain(L0, L1, 0, LOW - 1, zl, s, 170, clear(lower, 1.7)); grain(M0, M1, LOW + 1, MID - .8, zm, s, 260, (x, w, y) => clear(middle, 1.7)(x, w, y) && PIER.every((p) => Math.abs(x - p) > w / 2 + 3 || y > 37.4)); grain(-END, END, MID + 3.9, TOP - .5, zu, s, 170, () => true);
      }
    }
    // Banks: [metres along the bridge, height, half width at the top and at the foot].
    const hill = (rows) => {
      const list = near ? rows : rows.filter((_, i) => i % 2 === 0 || i === rows.length - 1), jag = (i, j) => Math.sin(i * 2.4 + j * 1.7) * 1.3, Z = -2.6, low = (x) => .27 + .09 * Math.sin(x * .23); // the rock shows only low at the water, scrub covers the rest
      const cut = list.map(([x, y, t, f], i) => { const g = Math.min(1, y / 20); return [[x, 0, Z - f + jag(i, 1) * g], [x + jag(i, 2) * g, y * low(x), Z - (t + (f - t) * .8) + jag(i, 3) * g], [x, y, Z - t + jag(i, 4) * .5 * g], [x, y, Z + t + jag(i, 5) * .5 * g], [x + jag(i, 6) * g, y * low(x + 9), Z + t + (f - t) * .8 + jag(i, 7) * g], [x, 0, Z + f + jag(i, 8) * g]]; });
      for (let i = 0; i < cut.length - 1; i++) for (let j = 0; j < 5; j++) {
        const a = cut[i][j], b = cut[i + 1][j], c = cut[i + 1][j + 1], d = cut[i][j + 1], drop = Math.abs(list[i + 1][1] - list[i][1]) / (list[i + 1][0] - list[i][0]), hint = j === 2 ? [Math.sign(list[i][1] - list[i + 1][1]) * Math.min(3, drop), 1, 0] : [0, .5, j < 2 ? -1 : 1];
        [[a, b, c], [a, c, d]].forEach((t) => { const x = (t[0][0] + t[1][0] + t[2][0]) / 3, h = Math.sin(x * .21 + j * 2.6); k.poly(j === 0 || j === 4 ? 'rock' : h > .1 ? 'scrub2' : 'scrub', t, hint); });
      }
    };
    hill([[-171, 0, 3, 7], [-164, 11, 3.6, 9], [-156, 25, 4.4, 11.5], [-146, 38.5, 5.4, 14], [-137, 45.5, 6, 15], [-129, 41.5, 7, 16], [-118, 37, 8, 17], [-106, 31, 9, 18], [-98, 25, 10.5, 19], [-92, 21.7, 11.5, 20], [-76, 21.4, 11.5, 19], [-69, 16, 11, 18], [-60, 9, 11, 16.5], [-52, 5, 11, 15], [-45, 0, 11, 14]]);
    hill([[54, 0, 11, 13], [62, 5, 11, 15], [69, 10, 11, 17], [75, 21.4, 11.5, 19], [89, 21.7, 11.5, 20], [95, 25, 10.5, 19], [103, 32, 9, 18], [112, 37, 8, 17], [122, 42, 7, 16], [130, 45.5, 6, 15], [137, 45.5, 5.5, 14], [146, 38.5, 5, 13], [156, 25, 4.4, 11], [164, 11, 3.6, 9], [171, 0, 3, 7]]);
  });
  return k.finish();
}
