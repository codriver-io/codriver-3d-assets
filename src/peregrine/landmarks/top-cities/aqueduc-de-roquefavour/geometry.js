import { masonry } from './aqueduc-de-roquefavour-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs south along the 390 m deck from its north end, Z across it.
// Bays follow the measured 21.1 m rhythm: 12 lower, 15 middle and 53 upper arches.
// y = 0 is the river-level footing. The tiers end in solid abutments on two
// narrow rock outcrops that follow the measured valley sides, so the ends hold on the flat map too.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const PITCH = 21.1, FIRST = 41.2, P = (i) => FIRST + i * PITCH; // pier i, 0..15 are the real ones
  const LOW = 34.1, MID = 69, DECK = 82.3, END0 = -2, END1 = 392;
  const low = { z: 4.3, w: 6.1 }, mid = { z: 3.1, w: 5.1 }, up = { z: 2.05 };
  const steps = near ? 14 : 7;

  /** Both faces of one storey, its bays open right through. */
  const storey = (mat, x0, x1, y0, y1, z, bays) => { for (const s of [0, 1]) k.within(s ? { x: x0 + x1, r: Math.PI } : {}, () => { const list = bays.map((o) => ({ ...o, u: (s ? x1 - o.x : o.x - x0) })); k.wall(mat, [x0, -z], [x1, -z], y0, y1, list, { depth: s ? 0 : 2 * z, side: 'soffit' }); }); };

  k.within({ x: SPEC.north[0], z: SPEC.north[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const x0 = P(3) - 3, x1 = P(15) + 3, m0 = 12, m1 = 387; // lower and middle tier
    // Lower tier: 12 arches of 15 m between piers 3 and 15.
    const lower = [], middle = [];
    for (let i = 0; i < 15; i++) {
      const x = P(i) + PITCH / 2;
      if (i >= 3) lower.push({ x, w: 15, y0: 0, y1: 28.6, arch: true, glass: null, steps });
      middle.push({ x, w: 16, y0: LOW + .6, y1: 65.4, arch: true, glass: null, steps });
    }
    storey('stone', x0, x1, 0, LOW - .9, low.z, lower);
    storey('stone', m0, m1, LOW + .6, MID - .7, mid.z, middle);
    const slab = (mat, a, b, y, h, z, opt = {}) => k.block(mat, [(a + b) / 2, y + h / 2, 0], [b - a, h, 2 * z], { skip: '', ...opt });
    slab('trim', x0 - .4, x1 + .4, LOW - .9, .6, low.z + .5);
    slab('paving', x0, x1, LOW - .3, .9, low.z + .1);
    slab('trim', m0, m1, MID - .7, .7, mid.z + .55, { cap: 'paving' });
    for (const [x, z, y] of [[x0, low.z, 0], [x1, low.z, 0], [m0, mid.z, LOW + .6], [m1, mid.z, LOW + .6]]) k.quad('stone', [x, y, -z], [x, y, z], [x, y ? MID - .7 : LOW - .9, z], [x, y ? MID - .7 : LOW - .9, -z], [x < 200 ? -1 : 1, 0, 0]);
    // Stepped buttresses up every pier, rusticated in the near model.
    for (let i = 0; i <= 15; i++) for (const s of [-1, 1]) {
      const butt = (y0, y1, face, out, w) => { if (!near) return k.block('stone', [P(i), (y0 + y1) / 2, s * (face + out / 2)], [w, y1 - y0, out], { skip: s < 0 ? 'sb' : 'nb' }); const n = Math.round((y1 - y0) / 2.6), h = (y1 - y0) / n; for (let q = 0; q < n; q++) k.block(q % 2 ? 'trim' : 'stone', [P(i), y0 + (q + .5) * h, s * (face + out / 2 + (q % 2 ? .11 : 0))], [w + (q % 2 ? .3 : 0), h, out + (q % 2 ? .22 : 0)], { skip: s < 0 ? 's' : 'n' }); };
      if (i >= 3) { butt(0, 17, low.z, 2.1, 4.6); butt(17, LOW - .9, low.z, 1.25, 4); }
      if (i) butt(LOW + .6, 53, mid.z, 1.35, 3.6); /* the first pier rises out of the rock */ butt(53, MID - .7, mid.z, .8, 3.2);
    }
    if (near) for (let i = 0; i < 15; i++) for (const s of [0, 1]) k.within(s ? { x: 2 * (P(i) + PITCH / 2), r: Math.PI } : {}, () => { const x = P(i) + PITCH / 2; k.archivolt('trim', [x - 10, -mid.z], [x + 10, -mid.z], 10, 57.4, 8, 1.1, .2, { steps: 12 }); if (i >= 3) k.archivolt('trim', [x - 10, -low.z], [x + 10, -low.z], 10, 21.1, 7.5, 1.1, .2, { steps: 12 }); });
    // Upper tier: 53 arches of 5 m, three to a bay, then solid abutments.
    const p3 = PITCH / 3, upper = Array.from({ length: 53 }, (_, i) => ({ x: P(0) - 4 * p3 + (i + .5) * p3, w: 5, y0: MID, y1: 78.2, arch: true, glass: null, steps: near ? 8 : 5 }));
    storey('stone', END0, END1, MID, DECK - 1.5, up.z, upper);
    for (const x of [END0, END1]) k.quad('stone', [x, MID, -up.z], [x, MID, up.z], [x, DECK - 1.5, up.z], [x, DECK - 1.5, -up.z], [x === END0 ? -1 : 1, 0, 0]);
    // Bracketed cornice, channel cover and its two low parapets.
    slab('trim', END0 - .3, END1 + .3, DECK - 1.5, .55, up.z + .75);
    if (near) for (let x = END0 + 1; x < END1; x += p3 / 4) for (const s of [-1, 1]) k.block('stone', [x, DECK - 1.75, s * (up.z + .3)], [.55, .5, .6], { skip: s < 0 ? 'st' : 'nt' });
    slab('deck', END0 - .3, END1 + .3, DECK - .95, .55, up.z + .35);
    for (const s of [-1, 1]) k.block('trim', [(END0 + END1) / 2, DECK - .1, s * (up.z + .1)], [END1 - END0 + .6, .7, .5]);
    // Valley sides: [metres along the deck, height, half width at the top and at the foot], from the LiDAR ground.
    const hill = (rows) => {
      const list = near ? rows : rows.filter((_, i) => i % 2 === 0 || i === rows.length - 1), jag = (i, j) => Math.sin(i * 2.4 + j * 1.7) * 1.3;
      const cut = list.map(([x, y, t, f], i) => { const g = Math.min(1, y / 20); return [[x, 0, -f + jag(i, 1) * g], [x + jag(i, 2) * g, y * .5, -(t + (f - t) * .62) + jag(i, 3) * g], [x, y, -t + jag(i, 4) * .5 * g], [x, y, t + jag(i, 5) * .5 * g], [x + jag(i, 6) * g, y * .5, t + (f - t) * .62 + jag(i, 7) * g], [x, 0, f + jag(i, 8) * g]]; });
      for (let i = 0; i < cut.length - 1; i++) for (let j = 0; j < 5; j++) {
        const a = cut[i][j], b = cut[i + 1][j], c = cut[i + 1][j + 1], d = cut[i][j + 1], drop = Math.abs(list[i + 1][1] - list[i][1]) / (list[i + 1][0] - list[i][0]), hint = j === 2 ? [Math.sign(list[i][1] - list[i + 1][1]) * Math.min(3, drop), 1, 0] : [0, .5, j < 2 ? -1 : 1];
        for (const t of [[a, b, c], [a, c, d]]) k.poly(j === 0 || j === 4 || (j === 2 && drop < 1.4) ? 'scrub' : 'rock', t, hint); // wooded foot and crest, bare rock between
      }
    };
    hill([[-34, 0, 4, 9], [-22, 48, 5, 12], [-13, 80.6, 6, 15], [0, 80.4, 6, 17], [12, 75, 6, 18], [22, 67.5, 6, 18], [32, 61, 6.5, 18], [42, 54.5, 6.5, 18], [56, 47.5, 6.5, 17], [70, 40, 6.5, 16], [88, 32.5, 7, 15], [103, 26, 7, 14], [112, 12, 7, 12], [118, 0, 7, 10]]);
    hill([[352, 0, 6, 10], [354.6, 27, 6, 13], [359, 55, 6.5, 15], [366, 66.5, 6.5, 17], [378, 71.5, 6.5, 18], [387, 77.5, 5, 17], [393, 80.4, 3.2, 15], [397, 70, 3, 13.5], [403, 42, 3, 11], [412, 0, 3, 9]]);
  });
  return k.finish();
}
