import { masonry, rect, bays } from './palais-du-pharo-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X along the middle range (east-north-east), +Z the garden front with its open court, -Z the sea front.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', iron: 'glass' } }), { near } = k;
  const W0 = -37.1, W1 = -27.4, E0 = 20.2, E1 = 30, S = 24.4, N = -9.6, M = 6.15;
  const ground = { w: 2.1, y0: 1.6, y1: 6.7, arch: true, depth: .5, side: 'trim', mull: 1, bar: .07 }, first = { w: 1.5, y0: 8.5, y1: 12.5, arch: .3, depth: .4, side: 'trim', mull: 1, bar: .06 };
  const attic = { w: 1.15, y0: 14.9, y1: 16.7, arch: .25, depth: .3, side: 'trim' }, second = { w: 1.5, y0: 15.4, y1: 19, arch: true, depth: .4, side: 'trim', mull: 1, bar: .06 };
  /** One dressed face from a to c: `n` bays (or explicit centres), storeys, string courses, cornice; `tall` for the wings. */
  const face = (a, c, us, tall, o = {}) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]), top = tall ? 20.6 : 17.1, U = Array.isArray(us) ? us : bays(us, .9, L - .9, {}).map((b) => b.u);
    const low = U.map((u) => ({ ...ground, u, ...(o.door?.(u) ? { glass: 'door', y0: 1.62 } : {}) })), mid = U.map((u) => ({ ...first, u })), up = U.flatMap((u) => (tall ? (o.triple ? [{ ...second, u, w: 2 }, { ...second, u: u - 1.9, w: .8, y0: 15.6, y1: 18, arch: false, mull: 0 }, { ...second, u: u + 1.9, w: .8, y0: 15.6, y1: 18, arch: false, mull: 0 }] : [{ ...second, u }]) : [{ ...attic, u }]));
    k.wall('stone', a, c, 0, top, [...low, ...mid, ...up]);
    if (near) { k.courses('joint', a, c, 1.5, 6.9, low, { pitch: .92, h: .46, by: .1, rim: .35 }); k.surround('trim', a, c, mid, .26, .16, { jambs: true }); if (tall) k.surround('trim', a, c, up, .22, .14, { jambs: true, steps: 6 }); else k.surround('trim', a, c, up, .2, .14, { jambs: true }); }
    k.within({ x: a[0], z: a[1], r }, () => {
      const bar = (y, h, by) => k.block('trim', [L / 2, y, -by / 2], [L + (o.lap ? 2 * by : 0), h, by], { skip: o.lap ? 's' : 'sew' });
      bar(.7, 1.4, .22); bar(7.35, .5, .3); if (near) bar(8.05, .22, .16); bar(13.75, .75, tall ? .4 : .6); if (tall) { bar(20.15, .5, .4); bar(20.75, .7, .95); if (near) for (const { u } of bays(Math.round(L / .95), 0, L, {})) k.block('trim', [u, 20.2, -.62], [.3, .4, .5], { skip: 'st' }); } else bar(17.2, .5, .45);
      for (const u of U) { if (!near) k.quad('iron', [u - 1, 8.5, -.2], [u + 1, 8.5, -.2], [u + 1, 9.15, -.2], [u - 1, 9.15, -.2], [0, 0, -1]); if (near) { k.block('iron', [u, 8.86, -.42], [2, .72, .5], { skip: 's' }); k.block('trim', [u, 8.4, -.4], [2.4, .22, .8], { skip: 's' }); k.block('trim', [u, 6.75, -.2], [.5, .8, .4], { skip: 's' }); k.block('trim', [u, 13.05, -.22], [1.9, .22, .44], { skip: 's' }); } }
      if (near && !tall) for (const { u } of bays(U.length, .9, L - .9, {})) { k.block('trim', [u + 1.45, 15.7, -.12], [.4, 2.4, .24], { skip: 's' }); k.block('trim', [u - 1.45, 15.7, -.12], [.4, 2.4, .24], { skip: 's' }); }
    });
  };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Middle range: eleven bays, the middle three brought forward under a pediment.
    const P0 = -9.9, P1 = 2.7, F = M + .5;
    face([P0, M], [W1, M], 4, false); face([E0, M], [P1, M], 4, false); face([P1, F], [P0, F], [2.55, 6.3, 10.05], false, { door: () => true }); for (const x of [P0, P1]) k.quad('stone', [x, 0, M], [x, 0, F], [x, 17.1, F], [x, 17.1, M], [x === P0 ? -1 : 1, 0, 0]);
    face([W1, N], [E0, N], 11, false);
    const mx = (W1 + E0) / 2, mz = (N + M) / 2; k.roof('tile', E0 - W1, M - N + 1.1, 17.45, 2.15, { x: mx, z: mz }); for (const s of [-1, 1]) k.quad('trim', [W1, 17.45, mz + s * (M - N + 1.1) / 2], [E0, 17.45, mz + s * (M - N + 1.1) / 2], [E0, 17.2, mz + s * (M - N) / 2], [W1, 17.2, mz + s * (M - N) / 2], [0, -1, s * .2]);
    { const c = (P0 + P1) / 2, h = (P1 - P0) / 2, y = 17.45, z = F + .1; k.poly('stone', [[c - h, y, z], [c + h, y, z], [c, y + 2.5, z]], [0, 0, 1]);
      for (const s of [-1, 1]) { const q = (d, up, zz) => [c + s * d, y + 2.5 * (1 - d / h) + up, zz], o = z + .5; k.quad('trim', q(h + .5, .5, o), q(0, .5, o), q(0, 0, o), q(h + .5, 0, o), [0, 0, 1]); k.quad('trim', q(h + .5, 0, o), q(0, 0, o), q(0, 0, z), q(h + .5, 0, z), [0, -1, 0]); k.quad('tile', q(h + .5, .5, o), q(0, .5, o), q(0, .5, mz), q(h + .5, .5, mz), [s * .4, 1, 0]); k.quad('stone', [c + s * h, y - .3, M], [c + s * h, y - .3, z], [c + s * h, y + .5, z], [c + s * h, y + .5, M], [s, 0, 0]); }
      k.block('trim', [c, y - .02, z + .22], [P1 - P0 + 1, .4, .6], { skip: 'n' }); if (near) for (const [x, w, r] of [[0, .8, 0], [-1.3, .7, 1], [1.3, .7, 2], [-2.4, .55, 3], [2.4, .55, 4]]) k.within({ x: c + x, z, r: Math.PI }, () => k.boss('trim', 0, y + .95 - Math.abs(x) * .16, 0, w, .7 - Math.abs(x) * .14, .3, r)); }
    // End wings, one storey higher, with canted sea ends and hipped tile roofs.
    for (const [x0, x1, out] of [[W0, W1, -1], [E0, E1, 1]]) {
      const c = (x0 + x1) / 2, cant = [[x0, -10.3], [c - 2.3, -13.4], [c + 2.3, -13.4], [x1, -10.3]];
      face([x1, S], [x0, S], [(x1 - x0) / 2], true, { triple: true, lap: true });
      cant.slice(0, 3).forEach((p, i) => { const q = cant[i + 1]; face(p, q, [Math.hypot(q[0] - p[0], q[1] - p[1]) / 2], true, { lap: true }); });
      const O = out < 0 ? x0 : x1, I = out < 0 ? x1 : x0;
      if (out < 0) { face([O, S], [O, -10.3], 9, true); face([I, M], [I, S], 5, true); k.wall('stone', [I, -10.3], [I, M], 0, 20.6, []); } else { face([O, -10.3], [O, S], 9, true); face([I, S], [I, M], 5, true); k.wall('stone', [I, M], [I, -10.3], 0, 20.6, []); }
      const e = 1, y = 21.1, h = 1.65, A = [[x0 - e, S + e], [x1 + e, S + e], [x1 + e, -10.8], [c + 2.7, -14.4], [c - 2.7, -14.4], [x0 - e, -10.8]], r0 = [c, y + h, S - 5], r1 = [c, y + h, -8.2], at = (p) => [p[0], y, p[1]];
      k.poly('tile', [at(A[0]), at(A[1]), r0], [0, 1, 1]); k.quad('tile', at(A[1]), at(A[2]), r1, r0, [1, 3, 0]); k.quad('tile', at(A[0]), at(A[5]), r1, r0, [-1, 3, 0]); k.poly('tile', [at(A[2]), at(A[3]), r1], [1, 2, -1]); k.poly('tile', [at(A[3]), at(A[4]), r1], [0, 1, -1]); k.poly('tile', [at(A[4]), at(A[5]), r1], [-1, 2, -1]);
      k.flat('trim', A, y, false);
    }
    // Sea terrace and the two flights of steps.
    k.prism('trim', SPEC.terrace, 0, 1.55); const steps = near ? 5 : 2;
    for (let i = 0; i < steps; i++) { const y = 1.55 * (steps - i) / (steps + 1), d = .55 * 5 / steps * (i + 1); k.block('trim', [-3.6, y / 2, F + (d + 1.4) / 2], [13 + d * 1.5, y, d + 1.4], { skip: 'nb' }); k.block('trim', [-3.3, y / 2, -12 - (d + .4) / 2], [25 + d, y, d + .4], { skip: 'sb' }); }
    k.block('trim', [-3.6, .775, F + .7], [12.8, 1.55, 1.4], { skip: 'nb' });
  });
  return k.finish();
}
