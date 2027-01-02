// Fontaine des Éléphants: the fore parts of four iron elephants coming out of a cross-shaped stone tower,
// iron trophies above them, a palm-trunk column and the bronze General de Boigne on top.
import { masonry, circle, rect } from './fontaine-des-elephants-parts.js';
import { PALETTES, SPEC } from './config.js';

const TURN = -36 * Math.PI / 180, C = [1.7, -1.05], TAU = Math.PI * 2;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { plaque: 'iron', leaf: 'shaft', paving: 'stone' } }), { near } = k;
  /** Smooth skin over closed rings of equal length; ends closed by fans when asked. */
  const skin = (mat, rings, { cap0 = false, cap1 = false } = {}) => {
    const m = rings[0].length, mid = rings.map((r) => [0, 1, 2].map((a) => r.reduce((s, p) => s + p[a], 0) / m));
    const nor = rings.map((r, i) => r.map((p, j) => { const u = sub(r[(j + 1) % m], r[(j + m - 1) % m]), v = sub(rings[Math.min(rings.length - 1, i + 1)][j], rings[Math.max(0, i - 1)][j]); let n = unit(cross(u, v)); const o = sub(p, mid[i]); if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0) n = n.map((w) => -w); return n; }));
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < m; j++) { const q = (j + 1) % m; k.smooth(mat, [rings[i][j], rings[i][q], rings[i + 1][q], rings[i + 1][j]], [nor[i][j], nor[i][q], nor[i + 1][q], nor[i + 1][j]]); }
    for (const [on, r, s] of [[cap0, 0, 1], [cap1, rings.length - 1, rings.length - 2]]) if (on) k.poly(mat, rings[r], sub(mid[r], mid[s]));
  };
  /** Tube along a path of [x, y, z, half width across, half height across], rings square to the path. */
  const tube = (mat, path, n, opt = {}) => skin(mat, path.map(([x, y, z, a, b = a], i) => { const p = path[Math.max(0, i - 1)], q = path[Math.min(path.length - 1, i + 1)], d = unit([q[0] - p[0], q[1] - p[1], q[2] - p[2]]), side = unit(cross(d, opt.up || (Math.abs(d[1]) > .85 ? [1, 0, 0] : [0, 1, 0]))), up = cross(side, d); return Array.from({ length: n }, (_, j) => { const t = (j + (opt.from || 0)) / n * TAU, c = Math.cos(t) * a, s = Math.sin(t) * b; return [x + side[0] * c + up[0] * s, y + side[1] * c + up[1] * s, z + side[2] * c + up[2] * s]; }); }), opt);

  /** Fore part of an elephant walking out along +X; feet at y = 0, 3 m to the crown. */
  const elephant = () => {
    const n = near ? 14 : 8;
    // Body: from inside the arch to the chest, sections upright across X.
    const barrel = (list, m) => skin('iron', list.map(([x, y, hw, hh]) => Array.from({ length: m }, (_, j) => { const t = j / m * TAU; return [x, y + Math.sin(t) * hh, Math.cos(t) * hw]; })), { cap1: true });
    barrel([[1.15, 1.92, .7, .86], [1.6, 1.94, .71, .87], [2, 1.93, .66, .82], [2.22, 1.92, .5, .66], [2.34, 1.94, .28, .4]], n);
    // Neck, domed head and trunk in one skin, set out from the side profile: [front x, y, back x, y, half width].
    const face = [[1.7, 2.7, 1.9, 1.45, .5], [2, 2.9, 2.1, 1.56, .54], [2.25, 3, 2.32, 1.6, .55], [2.5, 2.97, 2.45, 1.62, .53], [2.71, 2.8, 2.54, 1.64, .47], [2.85, 2.52, 2.6, 1.66, .4], [2.93, 2.22, 2.66, 1.67, .31], [3.01, 1.92, 2.7, 1.6, .22], [3.05, 1.58, 2.72, 1.38, .18], [2.99, 1.2, 2.71, 1.06, .15], [2.91, .82, 2.67, .74, .125], [2.84, .5, 2.64, .46, .11], [2.8, .3, 2.62, .27, .1], [2.86, .17, 2.68, .12, .095]];
    skin('iron', (near ? face : face.filter((_, i) => [0, 2, 4, 6, 7, 9, 13].includes(i))).map(([x, y, u, v, w]) => Array.from({ length: n }, (_, j) => { const t = j / n * TAU, c = Math.cos(t), e = Math.sin(t) / 2; return [(x + u) / 2 + (x - u) * e, (y + v) / 2 + (y - v) * e, c * w]; })), { cap1: true });
    // Lower jaw, eyes and tusks.
    if (near) tube('iron', [[2.3, 1.8, 0, .32, .26], [2.6, 1.62, 0, .2, .17], [2.76, 1.5, 0, .08, .07]], 8, { cap1: true });
    for (const s of [-1, 1]) {
      tube('iron', near ? [[2.78, 1.84, s * .2, .075], [2.98, 1.66, s * .3, .065], [3.16, 1.62, s * .35, .045], [3.28, 1.68, s * .36, .012]] : [[2.78, 1.84, s * .2, .09], [3.28, 1.66, s * .36, .04]], near ? 6 : 4, { cap1: true });
      if (near) tube('iron', [[2.7, 2.33, s * .3, .1], [2.7, 2.33, s * .42, .085], [2.71, 2.33, s * .46, .03]], 7, { cap1: true });
      // Ear: a flap that hangs back from the temple, thick enough to be seen from both sides.
      const E = [[2.44, 2.86, .44], [2.22, 2.93, .62], [1.98, 2.78, .82], [1.9, 2.42, .86], [2.02, 2.08, .78], [2.2, 1.84, .66], [2.34, 2.08, .5], [2.42, 2.45, .46]], c = [2.2, 2.42, .74];
      const at = ([x, y, z], d) => [x - d * .5, y, s * (z - d)];
      const F = E.map((p) => at(p, 0)), B = E.map((p) => at(p, .1)), cf = at(c, .08), cb = at(c, .18), nf = [.45, .05, s], nb = [-.45, 0, -s];
      F.forEach((p, i) => { const j = (i + 1) % F.length; k.poly('iron', [cf, p, F[j]], nf); k.poly('iron', [cb, B[i], B[j]], nb); k.quad('iron', p, F[j], B[j], B[i], [p[0] / 2 + F[j][0] / 2 - cf[0], (p[1] + F[j][1]) / 2 - cf[1], 0]); });
      // Forelegs: the left one a step ahead of the right.
      const x = s < 0 ? 2.02 : 1.72, z = s * .4;
      skin('iron', (near ? [[0, .27], [.1, .29], [.24, .235], [.55, .215], [.9, .24], [1.25, .29], [1.6, .32], [2, .28], [2.4, .16]] : [[0, .28], [.3, .23], [.8, .24], [1.5, .32], [2.3, .2]]).map(([y, r]) => Array.from({ length: near ? 10 : 6 }, (_, j) => { const t = j / (near ? 10 : 6) * TAU; return [x + Math.cos(t) * r * 1.08 + (y < .2 ? .04 : 0) + (y > 1 ? (1.85 - x) * .3 : 0), y, z + Math.sin(t) * r]; })));
    }
  };

  /** Iron trophy on one arm of the tower: cuirass and helmet between shields, lances fanned behind. */
  const trophy = () => {
    k.lathe('iron', 1, 0, [[.34, 0], [.26, .22], [.34, .62], [.3, .86], [.12, .95], [.12, 1.02], [.2, 1.08], [.19, 1.26], [.07, 1.42], [.03, 1.62], [0, 1.62]], near ? 10 : 6);
    for (const s of [-1, 1]) {
      const c = [1.18, .5, s * .42], n = near ? 12 : 6, u = unit([.8, .35, s * .45]), v = unit(cross(u, [0, 1, 0])), w = cross(v, u);
      const q = (r, d) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU; return [0, 1, 2].map((a) => c[a] + u[a] * d + (v[a] * Math.cos(t) + w[a] * Math.sin(t)) * r); });
      const rim = q(.34, 0), top = q(.12, .1); rim.forEach((p, i) => { const j = (i + 1) % n; k.quad('iron', p, rim[j], top[j], top[i], u); }); k.poly('iron', top, u); k.poly('iron', rim, u.map((a) => -a));
      const spears = near ? [[.42, 1.5, .95], [.72, 1.75, .6], [.95, 1.35, 1.25], [.2, 1.9, .35]] : [[.42, 1.55, .9], [.95, 1.3, 1.25]];
      for (const [z, y, tip] of spears) { const a = [.72, 0, s * z * .45], b = [1.02 + z * .1, y, s * tip]; tube('iron', [[...a, near ? .035 : .07], [...mix(a, b, .8), near ? .03 : .06], ...(near ? [[...mix(a, b, .84), .075]] : []), [...b, .004]], 4); }
      if (near) { // a flag gathered round its pole
        k.poly('iron', [[.85, .5, s * .6], [1, 1.35, s * .85], [1.05, .95, s * 1.12], [.95, .3, s * .98]], [1, .2, 0]); k.poly('iron', [[.83, .5, s * .6], [.98, 1.35, s * .85], [1.03, .95, s * 1.12], [.93, .3, s * .98]], [-1, -.2, 0]);
      }
    }
  };

  k.within({ x: C[0], z: C[1], r: TURN }, () => {
    const oct = (ap) => circle(ap / Math.cos(Math.PI / 8), 8, 0, 0, Math.PI / 8), arms = (fn) => { for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => fn(i)); };
    // Round podium and octagonal basin with its water.
    k.prism('paving', circle(6.5, near ? 48 : 20), -.4, .2);
    const O = oct(3.35), I = [...oct(3)].reverse();
    k.walls('stone', O, .2, .84, near ? (i, L) => [-1, 1].map((s) => ({ u: L / 2 + s * L * .24, w: L * .36, y0: .36, y1: .72, depth: .06, glass: 'leaf' })) : null);
    k.band('stone', O, .84, 1, near ? .07 : .1, { lid: false }); k.flat('stone', O, 1, true, [I]); k.walls('stone', I, .72, 1, null, { keep: true });
    // Cross-shaped plinth and tower. Half width and reach of the arms per storey.
    const plan = (h, r) => [[-h, -r], [h, -r], [h, -h], [r, -h], [r, h], [h, h], [h, r], [-h, r], [-h, h], [-r, h], [-r, -h], [-h, -h]];
    k.flat('water', oct(3), .72, true, [[...plan(.98, 2.42)].reverse()]); k.prism('stone', plan(.98, 2.42), .72, 1.18); k.band('stone', plan(.92, 1.52), 1.18, 1.42, .06);
    const arch = { w: 1.5, y0: 1.18, y1: 4.32, arch: true, depth: .3, glass: 'iron' };
    k.walls('stone', plan(.92, 1.52), 1.18, 4.72, (i) => (i % 3 === 0 ? [{ ...arch, u: .92 }] : []));
    k.loft('stone', plan(.92, 1.52), 4.72, plan(.84, 1.4), 4.86);
    k.walls('stone', plan(.84, 1.4), 4.86, 6.1, (i) => (i % 3 === 0 ? [{ u: .84, w: 1.24, y0: 4.98, y1: 5.86, depth: .08, glass: 'plaque' }] : []));
    k.band('stone', plan(.84, 1.4), 6.1, 6.24, .06); k.band('stone', plan(.84, 1.4), 6.24, 6.5, .17, { lid: true });
    arms(() => {
      k.within({ y: 1.18 }, elephant); k.within({ y: 6.5 }, trophy);
      if (near) { // arch moulding, blind quarter arches on the sides with their corbels, arcaded cornice
        k.archivolt('stone', [1.52, -.92], [1.52, .92], .92, 3.57, .75, .13, .07);
        for (const s of [-1, 1]) {
          for (let i = 0; i < 4; i++) { const q = (t, R) => [1.5 - Math.sin(t) * R, 3.05 + .62 - .62 * Math.cos(t) * 0 - (.62 - Math.cos(t) * R) , s * 1.0], a = i / 4 * Math.PI / 2, b = (i + 1) / 4 * Math.PI / 2; k.quad('stone', q(a, .48), q(b, .48), q(b, .6), q(a, .6), [0, 0, s]); const w = (p) => [p[0], p[1], s * .92]; k.quad('stone', q(a, .48), q(b, .48), w(q(b, .48)), w(q(a, .48)), [0, -1, 0]); }
          k.lathe('stone', .98, s * .98, [[0, 2.62], [.09, 2.72], [.06, 2.84], [.12, 3.06]], 6);
          for (let i = 0; i < 4; i++) k.block('stone', [1.43, 6.02, s * (.12 + i * .21)], [.1, .16, .08], { skip: 'tw' });
        }
      }
    });
    // Palm trunk, its crown of leaves and the drum under the statue.
    k.lathe('shaft', 0, 0, [[.86, 6.5], [.86, 6.62], [.74, 6.74], [.55, 13]], near ? 20 : 10);
    if (near) for (let r = 0; r < 17; r++) { const y = 6.8 + r * .36, R = .74 - (y - 6.74) / 6.26 * .19; for (let i = 0; i < 11; i++) { const t = (i + (r % 2) / 2) / 11 * TAU, h = .27, q = (a, yy, d) => [Math.cos(t + a) * (R - (yy - y) * .03 + d), yy, Math.sin(t + a) * (R - (yy - y) * .03 + d)], tip = q(0, y + .4, .075), out = [Math.cos(t), -.15, Math.sin(t)]; const L = q(-h, y + .2, .05), S = q(h, y + .2, .05), A = q(-h * .72, y - .04, .012), B = q(h * .72, y - .04, .012), M = q(0, y + .1, .07); k.poly('shaft', [A, M, L], out); k.poly('shaft', [B, M, S], out); k.poly('shaft', [A, B, M], out); k.poly('shaft', [L, M, tip], out); k.poly('shaft', [S, M, tip], out); k.poly('leaf', [L, tip, q(0, y + .38, -.02)], [Math.cos(t), 1, Math.sin(t)]); k.poly('leaf', [S, tip, q(0, y + .38, -.02)], [Math.cos(t), 1, Math.sin(t)]); } }
    k.lathe('shaft', 0, 0, [[.55, 13], [.63, 13.04], [.63, 13.12], [.56, 13.16], [.58, 13.6], [.7, 13.95], [.98, 14.16], [.98, 14.24], [.64, 14.27], [.64, 14.34], [.6, 14.38], [.6, 14.72], [.66, 14.76], [.66, 14.84], [0, 14.84]], near ? 20 : 10);
    if (near) for (let i = 0; i < 12; i++) { const t = i / 12 * TAU, q = (a, r, y) => [Math.cos(t + a) * r, y, Math.sin(t + a) * r], out = [Math.cos(t), -.4, Math.sin(t)]; k.poly('leaf', [q(-.12, .6, 13.18), q(.12, .6, 13.18), q(.16, .635, 13.6), q(0, .76, 13.93), q(-.16, .635, 13.6)], out); }
    // General de Boigne in a long cloak, looking down his street (-X). Half widths along X, then along Z.
    k.within({ y: 14.84, r: Math.PI }, () => {
      const n = near ? 10 : 6, up = [0, 0, 1], on = (path, m = n, o = {}) => tube('bronze', path, m, { up, ...o }); k.block('bronze', [0, .06, 0], [.8, .12, .84]);
      for (const s of [-1, 1]) on([[s > 0 ? .12 : -.08, .12, s * .15, .1, .1], [s > 0 ? .1 : -.05, .62, s * .15, .12, .12], [.01, 1.25, s * .14, .17, .16]], near ? 8 : 5);
      if (near) for (const s of [-1, 1]) k.block('bronze', [s > 0 ? .2 : 0, .17, s * .16], [.36, .1, .15]);
      on([[0, 1.05, 0, .22, .3], [.03, 1.35, 0, .2, .26], [.05, 1.75, 0, .22, .31], [.01, 2.08, 0, .19, .36], [0, 2.24, 0, .13, .2], [.02, 2.36, 0, .09, .09]]);
      on([[.02, 2.34, 0, .09, .09], [.05, 2.45, 0, .14, .12], [.03, 2.62, 0, .15, .135], [0, 2.76, 0, .09, .08], [0, 2.81, 0, .01, .01]]);
      // Cloak: from the shoulders down the back, gathered over the left arm.
      on([[-.24, .16, .12, .2, .42], [-.22, .9, .12, .2, .4], [-.16, 1.6, .08, .2, .42], [-.09, 2.02, .02, .19, .44], [-.05, 2.26, 0, .15, .28]], n, { cap1: true });
      on([[-.02, 2.16, .3, .12, .1], [-.05, 1.72, .46, .13, .11], [.1, 1.36, .48, .1, .1], [.2, 1.3, .44, .05, .05]], near ? 7 : 4, { cap0: true, cap1: true });
      on([[0, 2.16, -.3, .12, .1], [.02, 1.7, -.45, .1, .1], [.16, 1.25, -.5, .07, .07]], near ? 7 : 4, { cap0: true, cap1: true });
      if (near) { k.block('bronze', [.24, 1.12, -.5], [.24, .24, .05], { skip: '' }); on([[.24, 1.4, .4, .03, .03], [.3, .12, .46, .025, .025]], 5, { cap1: false }); }
    });
    // Stone bollards round the podium with their sagging chains.
    if (near) for (let i = 0; i < 8; i++) {
      const p = (a) => [Math.cos(a) * 4.75, Math.sin(a) * 4.75], t = i / 8 * TAU, e = t + TAU / 8, a = p(t), b = p(e);
      k.lathe('stone', ...a, [[.21, .2], [.2, .3], [.13, .85], [.15, .88], [.04, 1], [0, 1]], 8);
      let last; for (let s = 0; s <= 6; s++) { const f = s / 6, q = [a[0] + (b[0] - a[0]) * f, .8 - .34 * 4 * f * (1 - f), a[1] + (b[1] - a[1]) * f]; if (last) tube('iron', [[...last, .03], [...q, .03]], 3); last = q; }
    }
  });
  return k.finish();
}
