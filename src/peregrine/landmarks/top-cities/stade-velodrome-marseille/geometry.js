import { masonry } from './stade-velodrome-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// The roof surface as measured, every 7.5° from east round by south over half a turn; the other half
// repeats it. [inner radius, outer radius, heights at 3, 25, 50, 75, 90 and 97 % of the way out].
const ROOF = SPEC.roof;
const STOPS = [0, .25, .5, .75, .9, 1];
/** Lower edge of the white skin: high arches east and west, down to the podium between them. */
const HEM = [32, 27, 21, 14, 9, 8, 9, 11, 13, 14, 13, 11, 9, 8, 9, 14, 21, 27, 32, 35, 36.5, 37, 36.5, 35];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { seam: 'membrane2', stair: 'concrete', white: 'membrane' }, far: { skin: 'membrane', seam: 'membrane', seat: 'membrane', white: 'membrane', soffit: 'steel', stair: 'concrete', seatBlue: 'blue', grass2: 'grass', track: 'grass' } }), { near } = k, TAU = Math.PI * 2;
  const mix = (table, t, pick = (v) => v) => { const f = ((t / TAU) * 48 % 48 + 48) % 48, i = Math.floor(f), s = f - i, [p, a, b, c] = [23, 0, 1, 2].map((d) => pick(table[(i + d) % 24])); return a + .5 * s * (b - p + s * (2 * p - 5 * a + 4 * b - c + s * (3 * (a - b) + c - p))); }; // smooth closed curve through the measured sections
  const rIn = (t) => mix(ROOF, t, (v) => v[0]), rOut = (t) => mix(ROOF, t, (v) => v[1]);
  const top = (t, j) => (j === 5 ? 1.6 * mix(ROOF, t, (v) => v[7]) - .6 * mix(ROOF, t, (v) => v[6]) : mix(ROOF, t, (v) => v[2 + j]));
  const at = (r, y, t) => [r * Math.cos(t), y, r * Math.sin(t)], hem = (t) => mix(HEM, t);

  // Membrane: narrow radial pleats running from the opening to the rim.
  const P = near ? 80 : 48, rings = near ? [0, 1, 2, 3, 4, 5] : [0, 2, 3, 5], step = TAU / P, fold = .7;
  const skin = (t, j, up) => { const f = STOPS[j], ri = rIn(t), ro = rOut(t) - 1.6; return at(ri + (ro - ri) * f, top(t, j) + (up ? fold : -fold) * [.6, 1.5, 1.6, 1.4, .9, 0][j], t); };
  for (let i = 0; i < P; i++) for (const h of [0, 1]) { const w = step / 2, t0 = i * step + h * w, t1 = t0 + w, u0 = !!h, u1 = !h; for (let j = 0; j < rings.length - 1; j++) k.quad(h ? 'membrane2' : 'membrane', skin(t0, rings[j], u0), skin(t1, rings[j], u1), skin(t1, rings[j + 1], u1), skin(t0, rings[j + 1], u0), [0, 1, 0]); }
  // Concentric seams quilt the pleats.
  if (near) for (let i = 0; i < P; i++) for (const h of [0, 1]) for (let j = 1; j < 5; j++) { const w = step / 2, t0 = i * step + h * w, t1 = t0 + w, p = (t, f, u) => { const a = skin(t, j, u), b = skin(t, j - 1, u); return a.map((v, q) => v + (b[q] - v) * f + (q === 1 ? .24 : 0)); }; k.quad('seam', p(t0, .05, !!h), p(t1, .05, !h), p(t1, 0, !h), p(t0, 0, !!h), [0, 1, 0]); }

  const N = near ? 96 : 32, S = TAU / N, DEPTH = 3.6;
  const strip = (mat, a, b, hint, n = N) => { const s = TAU / n; for (let i = 0; i < n; i++) { const t = i * s, u = t + s, m = t + s / 2; k.quad(mat, a(t), a(u), b(u), b(t), hint(Math.cos(m), Math.sin(m))); } };
  const out = (x, z) => [x, 0, z], inn = (x, z) => [-x, 0, -z];
  const under = (t, j) => { const ri = rIn(t), ro = rOut(t) - 3; return at(ri + .4 + (ro - ri) * STOPS[j], top(t, j) - (j ? DEPTH : 2.4), t); };
  // Edge of the opening, underside, and the steel lattice that hangs just below it.
  const lip = (t) => at(rIn(t), top(t, 0) + (Math.round(t / (step / 2)) % 2 ? .6 : -.6) * fold, t); // follows every pleat
  strip('steel', (t) => at(rIn(t), top(t, 0) - 2.4, t), lip, inn, 2 * P);
  const F = [0, 2, 3, 4, 5]; for (let j = 0; j < 4; j++) strip('soffit', (t) => under(t, F[j]), (t) => under(t, F[j + 1]), () => [0, -1, 0]);
  if (near) {
    const drop = ([x, y, z]) => [x, y - .3, z], bar = (p, q, w) => { const d = [q[0] - p[0], q[2] - p[2]], l = Math.hypot(...d) || 1, n = [-d[1] / l * w, d[0] / l * w]; k.quad('steel', [p[0] - n[0], p[1], p[2] - n[1]], [p[0] + n[0], p[1], p[2] + n[1]], [q[0] + n[0], q[1], q[2] + n[1]], [q[0] - n[0], q[1], q[2] - n[1]], [0, -1, 0]); };
    const M = 48, s = TAU / M;
    for (let i = 0; i < M; i++) for (let j = 0; j < 4; j++) { const t = i * s, a = drop(under(t, F[j])), b = drop(under(t, F[j + 1])), c = drop(under(t + s, F[j])), d = drop(under(t + s, F[j + 1])); bar(a, b, .35); bar(b, d, .3); bar((i + j) % 2 ? a : c, (i + j) % 2 ? d : b, .22); }
  }

  // White outer skin: rolls over the rim, bellies out and ends in the hem.
  const R = (t, by) => rOut(t) - by, E = (t) => top(t, 5), low = (t, f) => E(t) + (hem(t) - E(t)) * f;
  const roll = [(t) => at(R(t, 1.6), E(t), t), (t) => at(R(t, .5), E(t) - .5, t), (t) => at(R(t, 0), low(t, .25) - .6, t), (t) => at(R(t, .1), low(t, .6), t), (t) => at(R(t, 1.3), hem(t), t)];
  const C = near ? 160 : 96;
  for (let j = 0; j < 4; j++) if (near || j) strip('skin', near || j > 1 ? roll[j] : roll[0], roll[j + 1], (x, z) => [x, j ? .2 : 1, z], C);
  strip('skin', roll[4], (t) => at(R(t, 4.5), hem(t) + .2, t), () => [0, -1, 0], C); strip('steel', (t) => at(R(t, 4.5), hem(t) + .2, t), (t) => at(R(t, 4.5), Math.max(hem(t) + .3, E(t) - DEPTH), t), inn, C);
  if (near) for (let i = 0; i < 60; i++) { const t = i * TAU / 60, d = .0016; for (let j = 1; j < 4; j++) { const a = roll[j], b = roll[j + 1], p = (f, e) => { const [x, y, z] = f(t + e); return [x + .12 * Math.cos(t), y, z + .12 * Math.sin(t)]; }; k.quad('seam', p(a, -d), p(a, d), p(b, d), p(b, -d), [Math.cos(t), 0, Math.sin(t)]); } }

  // Stand backs under the arches: dark louvred glazing with pale fins and blue floors.
  const back = (t) => R(t, 13), roofAt = (t) => { const r = back(t), ri = rIn(t), f = (r - ri) / (rOut(t) - 1.6 - ri); return top(t, 3) + (top(t, 4) - top(t, 3)) * (f - .75) / .15 - DEPTH - .4; };
  strip('louvre', (t) => at(back(t), 6, t), (t) => at(back(t), roofAt(t) - .6, t), out);
  const fins = near ? 240 : 60; for (let i = 0; i < fins; i++) { const t = (i + .5) * TAU / fins, h = hem(t) + 1; if (hem(t) < 12) continue; const w = near ? .0045 : .012, r = back(t) + .35; k.quad('fin', at(r, 7.6, t - w), at(r, 7.6, t + w), at(r, h, t + w), at(r, h, t - w), out(Math.cos(t), Math.sin(t))); }
  for (const y of near ? [13.8, 18.8, 23.8] : [15, 23]) { const n = near ? 96 : 48; for (let i = 0; i < n; i++) { const t = i * TAU / n, u = t + TAU / n; if (Math.abs(((t + u) / 2 / Math.PI * 180 - 153.75 + 450) % 180 - 90) > 20) continue; /* three bands, centred under each arch */ const r = (q) => back(q) + .7; k.quad('blue', at(r(t), y, t), at(r(u), y, u), at(r(u), y + 1.7, u), at(r(t), y + 1.7, t), out(Math.cos(t), Math.sin(t))); } }

  // Concrete podium with its battered stairs.
  const pod = [[4, 0], [4, 1.2], [-3, 6.2], [-3, 7.4], [-13.2, 7.4]], solid = (by, y) => (t) => at(R(t, -by), y, t);
  for (let j = 0; j < pod.length - 1; j++) strip(j === 1 ? 'stair' : 'concrete', solid(...pod[j]), solid(...pod[j + 1]), (x, z) => [x, j === 3 ? 9 : .5, z]);
  if (near) for (let i = 1; i < 6; i++) { const f = i / 6, y = 1.2 + 5 * f, by = 4 - 7 * f; strip('concrete', solid(by + .16, y - .16), solid(by + .02, y + .02), (x, z) => [x, 1, z]); }
  for (let i = 0; i < 16; i++) { const t = (i + .5) * TAU / 16; k.within({ x: R(t, -1.6) * Math.cos(t), z: R(t, -1.6) * Math.sin(t), r: t + Math.PI / 2 }, () => { k.block('concrete', [0, 2.7, .6], [15, 5.4, 6.2], { skip: 'bs' }); k.quad('steel', [-6.3, 0, -2.85], [6.3, 0, -2.85], [6.3, 3.9, -2.85], [-6.3, 3.9, -2.85], [0, 0, -1]); }); }

  // Bowl: two tiers of white seats, blue bands, stair aisles, then the pitch.
  const axis = SPEC.axisDeg * Math.PI / 180, PX = 57, PZ = 40;
  const sup = (a, b, e, y) => (t) => { const q = t - axis, c = Math.cos(q), s = Math.sin(q), r = (Math.abs(c / a) ** e + Math.abs(s / b) ** e) ** (-1 / e); return at(r, y, t); };
  const rim = (t) => at(back(t) - 1, Math.min(28 + 8 * Math.sin(t - axis) ** 2, roofAt(t) - 1.6), t), lerp = (f, g, w) => (t) => { const p = f(t), q = g(t); return p.map((v, i) => v + (q[i] - v) * w); };
  const wall0 = sup(PX, PZ, 6, .15), wall1 = sup(PX, PZ, 6, 1.8), mid = sup(83, 66, 4, 12.5), mid2 = sup(84, 67, 4, 15.2), up = (x, z) => [-x, 2, -z];
  strip('concrete', wall0, wall1, inn); strip('seat', wall1, lerp(wall1, mid, .72), up); strip('seatBlue', lerp(wall1, mid, .72), mid, up); strip('concrete', mid, mid2, inn); strip('seatBlue', mid2, lerp(mid2, rim, .1), up); strip('seat', lerp(mid2, rim, .1), rim, up);
  strip('louvre', rim, (t) => at(back(t) - 1, roofAt(t) - .8, t), inn);
  if (near) for (let i = 0; i < 44; i++) { const t = (i + .5) * TAU / 44, d = .005; for (const [f, g] of [[wall1, mid], [mid2, rim]]) { const p = (h, e) => { const v = h(t + e); return [v[0], v[1] + .22, v[2]]; }; k.quad('concrete', p(f, -d * 1.4), p(f, d * 1.4), p(g, d), p(g, -d), [-Math.cos(t), 2, -Math.sin(t)]); } }
  k.within({ r: axis }, () => {
    k.flat('track', Array.from({ length: 48 }, (_, i) => { const p = sup(PX, PZ, 6, 0)(i * TAU / 48 + axis), c = Math.cos(axis), s = Math.sin(axis); return [p[0] * c + p[2] * s, -p[0] * s + p[2] * c]; }), .15);
    const L = 105, W = 68, n = near ? 14 : 7; for (let i = 0; i < n; i++) k.quad(i % 2 ? 'grass' : 'grass2', [-L / 2 + i * L / n, .26, -W / 2], [-L / 2 + (i + 1) * L / n, .26, -W / 2], [-L / 2 + (i + 1) * L / n, .26, W / 2], [-L / 2 + i * L / n, .26, W / 2], [0, 1, 0]);
    if (near) { const line = (x0, z0, x1, z1, w = .2) => { const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), nx = -dz / l * w, nz = dx / l * w; k.quad('white', [x0 - nx, .37, z0 - nz], [x0 + nx, .37, z0 + nz], [x1 + nx, .37, z1 + nz], [x1 - nx, .37, z1 - nz], [0, 1, 0]); };
      const box = (x0, z0, x1, z1) => { line(x0, z0, x1, z0); line(x1, z0, x1, z1); line(x1, z1, x0, z1); line(x0, z1, x0, z0); };
      box(-L / 2 + .3, -W / 2 + .3, L / 2 - .3, W / 2 - .3); line(0, -W / 2, 0, W / 2); for (const s of [-1, 1]) { box(s * (L / 2 - .3), -20.15, s * (L / 2 - 16.5), 20.15); box(s * (L / 2 - .3), -9.16, s * (L / 2 - 5.5), 9.16); }
      for (let i = 0; i < 24; i++) { const a = i * TAU / 24, b = a + TAU / 24; line(9.15 * Math.cos(a), 9.15 * Math.sin(a), 9.15 * Math.cos(b), 9.15 * Math.sin(b)); } }
  });
  return k.finish();
}
