import { masonry, classic, rect } from './viaduc-de-nogent-sur-marne-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Centre line between the two tracks, north to south, local metres east and south. */
const LINE = [[-161.5, -470], [-157, -440], [-145.5, -377], [-128, -309], [-106, -247], [-79, -181], [-35, -78], [-1.5, -1.5], [34, 80], [78.5, 179], [101, 229.5], [124.5, 273], [143, 305], [159, 330.5]];
const RUN = LINE.reduce((r, p, i) => { r.push(i ? r[i - 1] + Math.hypot(p[0] - LINE[i - 1][0], p[1] - LINE[i - 1][1]) : 0); return r; }, []);
const pos = (s) => { let i = 0; while (i < LINE.length - 2 && s > RUN[i + 1]) i++; const t = (s - RUN[i]) / (RUN[i + 1] - RUN[i]); return [LINE[i][0] + (LINE[i + 1][0] - LINE[i][0]) * t, LINE[i][1] + (LINE[i + 1][1] - LINE[i][1]) * t]; };
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rail: 'ballast', mast: 'ballast' } }), { near } = k, q = classic(k, {});
  const W = 4.7, DECK = 24, FOOT = -3.6;
  /** Local frame of a stretch: X along the line to the south, -Z its east side. */
  const reach = (s0, s1, fn) => { const a = pos(s0), b = pos(s1), dx = b[0] - a[0], dz = b[1] - a[1]; k.within({ x: a[0], z: a[1], r: Math.atan2(dz, dx) }, () => fn(Math.hypot(dx, dz))); };
  const sides = (L, fn) => { fn([0, -W], [L, -W], -1); fn([L, W], [0, W], 1); };
  // Deck common to the whole length: cornice, parapet, ballast, two tracks.
  const top = (s0, s1, mat = 'trim') => reach(s0, s1, (L) => {
    for (const s of [-1, 1]) { k.block(mat, [L / 2, DECK - .45, s * (W + .2)], [L, .9, .9], { skip: 'ew' }); k.block(mat, [L / 2, DECK + .5, s * (W + .3)], [L, 1, .5], { skip: 'ewb' }); }
    k.quad('ballast', [0, DECK + .15, -W], [L, DECK + .15, -W], [L, DECK + .15, W], [0, DECK + .15, W], [0, 1, 0]);
    if (near) for (const c of [-1.9, 1.9]) for (const g of [-.72, .72]) k.quad('rail', [0, DECK + .32, c + g - .08], [L, DECK + .32, c + g - .08], [L, DECK + .32, c + g + .08], [0, DECK + .32, c + g + .08], [0, 1, 0]); });
  // Round masonry arches on tall piers.
  const arches = (s0, s1, n) => { const p = (s1 - s0) / n, w = p - 3.7; for (let i = 0; i < n; i++) reach(s0 + i * p, s0 + (i + 1) * p, (L) => {
    const o = { u: L / 2, w, y0: FOOT, y1: 21.7, arch: true, depth: W, glass: null, side: 'rubble', steps: near ? 14 : 8 };
    sides(L, (a, c) => { k.wall('stone', a, c, FOOT, DECK - .8, [o]); k.archivolt('trim', a, c, L / 2, 21.7 - w / 2, w / 2, near ? .75 : 1.1, near ? .14 : .5); });
    for (const x of [0, L]) { const u = x ? L - 1.05 : 1.05, spring = 21.7 - w / 2; k.block('trim', [u, spring, 0], [2.1, .55, 2 * W + .7], { skip: x ? 'e' : 'w' }); if (near) for (const s of [-1, 1]) k.block('trim', [x ? L - .1 : .1, spring + 4.6, s * (W + .06)], [.2, 8.4, .3], { skip: 'bt' }); } }); };
  // Reinforced-concrete arches of 1945 over the Marne: one deep rib carrying the deck on cross walls.
  const river = (s0, s1) => reach(s0, s1, (L) => { const h = L / 2 - 2.7, n = near ? 22 : 10, B = 3.8, lo = [], hi = []; for (let i = 0; i <= n; i++) { const t = Math.PI * i / n, c = -Math.cos(t), e = Math.sin(t); lo.push([L / 2 + c * h, -.4 + 20.4 * e]); hi.push([L / 2 + c * (h + 1.6 - 1.6 * e), 2.4 + 20.4 * e]); }
    lo[0][1] = lo[n][1] = FOOT; for (let i = 0; i < n; i++) { const [a, b, c, d] = [lo[i], lo[i + 1], hi[i + 1], hi[i]]; for (const s of [-1, 1]) k.quad('concrete', [a[0], a[1], s * B], [b[0], b[1], s * B], [c[0], c[1], s * B], [d[0], d[1], s * B], [0, 0, s]); k.quad('concrete', [a[0], a[1], -B], [b[0], b[1], -B], [b[0], b[1], B], [a[0], a[1], B], [b[1] - a[1], -(b[0] - a[0]), 0]); k.quad('concrete', [d[0], d[1], -B], [c[0], c[1], -B], [c[0], c[1], B], [d[0], d[1], B], [-(c[1] - d[1]), c[0] - d[0], 0]); }
    const crown = (x) => { const u = (x - L / 2) / h; return 2 + 20.4 * Math.sqrt(Math.max(0, 1 - u * u)); };
    for (const x of near ? [3.6, 5.6, 10.6, 12.2, 17.4] : [4.6, 11.4]) for (const u of [x, L - x]) for (const z of near ? [-2.6, 2.6] : [0]) { const y = crown(u) - .6; if (22.6 - y > .3) k.block('concrete', [u, (y + 22.6) / 2, z], [near ? .9 : 1.6, 22.6 - y, near ? 1.9 : 7], { skip: 'bt' }); }
    k.block('concrete', [L / 2, 22.85, 0], [L, 1.1, 2 * W], { skip: 'ewt' });
    for (const x of [0, L]) { k.block('stone', [x ? L - 1.25 : 1.25, (FOOT + 22.2) / 2, 0], [2.5, 22.2 - FOOT, 2 * W + 1.8], { skip: x ? 'be' : 'bw' }); k.block('trim', [x ? L - 1.4 : 1.4, 22.5, 0], [2.8, 1, 2 * W + 2.4], { skip: x ? 'e' : 'w' }); k.block('trim', [x ? L - 1.5 : 1.5, 1.4, 0], [3, .8, 2 * W + 2.6], { skip: x ? 'e' : 'w' }); } });
  const N0 = 14, R0 = 470, R1 = 690, S1 = 744, END = RUN.at(-1);
  reach(0, N0, (L) => { sides(L, (a, c) => k.wall('stone', a, c, FOOT, DECK - .8)); k.quad('stone', [0, FOOT, -W], [0, FOOT, W], [0, DECK, W], [0, DECK, -W], [-1, 0, 0]); });
  arches(N0, R0, 25); for (let i = 0; i < 4; i++) river(R0 + i * 55, R0 + (i + 1) * 55); arches(R1, S1, 3);
  // Later concrete spans over the motorway.
  { const n = 5, p = (END - S1) / n; for (let i = 0; i < n; i++) reach(S1 + i * p, S1 + (i + 1) * p, (L) => { k.block('concrete', [L / 2, 22.1, 0], [L, 2.2, 7.2], { skip: 'ewt' }); k.block('concrete', [L / 2, 23.3, 0], [L, .5, 2 * W], { skip: 'ewt' }); for (const z of [-2.2, 2.2]) k.block('concrete', [L - (i === n - 1 ? 1 : 0), (FOOT + 21) / 2, z], [1.6, 21 - FOOT, 1.6], { skip: 'bt' }); k.block('concrete', [L - (i === n - 1 ? 1.1 : 0), 20.4, 0], [2.2, 1.4, 7.2], { skip: '' }); if (!i) k.quad('stone', [.02, FOOT, W], [.02, FOOT, -W], [.02, 23.2, -W], [.02, 23.2, W], [1, 0, 0]); if (i === n - 1) k.quad('concrete', [L, 21, -W], [L, 21, W], [L, DECK, W], [L, DECK, -W], [1, 0, 0]); }); }
  const cuts = [0, N0]; for (let i = 1; i <= 25; i++) if (near || i % 2 === 0 || i === 25) cuts.push(N0 + i * (R0 - N0) / 25); for (let i = 1; i <= 4; i++) cuts.push(R0 + i * 55); for (let i = 1; i <= 3; i++) if (near || i === 3) cuts.push(R1 + i * 18); for (let i = 1; i <= 5; i++) cuts.push(S1 + i * (END - S1) / 5);
  for (let i = 0; i + 1 < cuts.length; i++) top(cuts[i], cuts[i + 1], cuts[i] >= R0 && cuts[i] < R1 || cuts[i] >= S1 ? 'concrete' : 'trim');
  // Overhead-line masts on the parapet.
  for (let s = 23, i = 0; s < END; s += 54.7, i++) reach(s, s + 1, () => { const e = i % 2 ? 1 : -1; k.block('mast', [0, DECK + 3.8, e * (W + .1)], [near ? .28 : .5, 6.6, near ? .28 : .5], { skip: 'b' }); if (near) k.block('mast', [0, DECK + 6.4, e * (W - 1.5)], [.14, .14, 3], { skip: '' }); });
  return k.finish();
}
