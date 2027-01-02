import { masonry, rect, offset } from './arenes-d-arles-parts.js';
import { SPEC, PALETTES } from './config.js';

const TAU = Math.PI * 2;
/** `n` points at equal walking distance round an ellipse, a bay centred on each end of the long axis. */
function stations(a, b, n) {
  const N = 2880, pt = (i) => [a * Math.cos(i * TAU / N), b * Math.sin(i * TAU / N)], d = [0];
  for (let i = 1; i <= N; i++) { const p = pt(i - 1), q = pt(i); d.push(d[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); }
  let j = 0; return Array.from({ length: n }, (_, i) => { const want = d[N] * (i + .5) / n; while (d[j + 1] < want) j++; return pt(j + (want - d[j]) / (d[j + 1] - d[j])); });
}

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k, A = SPEC.semi[0], B = SPEC.semi[1], D = 6.2, n = 60;
  const EAVE = 15.7, SPRING = 14.2, R = 3.15, STEPS = near ? 8 : 5;

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const O = stations(A, B, n), I = offset(O, -D);
    /** Scalloped top edge of a bay: the bare extrados of its arch, as the lost attic leaves it. */
    const crest = (L, u) => { const t0 = Math.asin((EAVE - SPRING) / R), r = Math.min(R * Math.cos(t0), L / 2 - .02) / Math.cos(t0), out = [[L, EAVE]]; for (let i = 0; i <= STEPS; i++) { const t = t0 + (Math.PI - 2 * t0) * i / STEPS; out.push([Math.min(L - .01, Math.max(.01, u + r * Math.cos(t))), SPRING + R * Math.sin(t)]); } out.push([0, EAVE]); return out; };
    O.forEach((a, i) => {
      const c = O[(i + 1) % n], ia = I[i], ic = I[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, LI = Math.hypot(ic[0] - ia[0], ic[1] - ia[1]);
      const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], ui = (m[0] - ia[0]) * ux + (m[1] - ia[1]) * uz, gate = i % 15 === 14; // the four axial entrances
      const w = gate ? 4.5 : 3.7, up = { w: 3.8, y0: 10.2, y1: SPRING + 1.9, arch: true, steps: STEPS };
      k.wall('stone', a, c, 0, EAVE, [{ u: L / 2, w, y0: 0, y1: gate ? 6.7 : 5.9, arch: true, depth: 2.4, glass: 'void', side: 'shade', steps: STEPS, keepDepth: true }, { ...up, u: L / 2, depth: D, glass: null, side: 'shade' }], { top: crest(L, L / 2) });
      // Inner face of the gallery: the same arch, seen from the seats.
      k.wall('stone', ic, ia, 9.6, EAVE, [{ ...up, u: LI - ui, depth: 0, glass: null }], { top: crest(LI, LI - ui) });
      // Stone back of the vault between both crests.
      const co = crest(L, L / 2), ci = crest(LI, ui), at = (p, [u, y]) => [p[0] + ux * u, y, p[1] + uz * u];
      for (let j = 0; j < co.length - 1; j++) { const h = [ux * (co[j][1] - co[j + 1][1]) * -1, co[j][0] - co[j + 1][0], uz * (co[j][1] - co[j + 1][1]) * -1]; k.quad('stone', at(a, co[j]), at(a, co[j + 1]), at(ia, ci[j + 1]), at(ia, ci[j]), h[1] > .05 ? [0, 1, 0] : h); }
      // Pilaster below, engaged column above, with the cornice breaking forward over them.
      const face = Math.atan2(uz, ux); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - O[(i + n - 1) % n][1], c[0] - O[(i + n - 1) % n][0]) }, () => {
        k.block('stone', [0, 4, -.25], [1.25, 8, .75], { skip: 'sbt' }); k.block('trim', [0, 8.5, -.5], [1.75, 1, 1.3], { skip: 's' });
        if (near) { k.block('trim', [0, 7.6, -.3], [1.5, .4, 1], { skip: 's' }); k.block('trim', [0, 9.6, -.35], [1.35, 1.2, .9], { skip: 'sb' }); k.lathe('stone', 0, -.2, [[.48, 10.2], [.44, 14.2]], 6, { from: Math.PI, sweep: Math.PI }); k.block('trim', [0, 14.6, -.35], [1.3, .8, .9], { skip: 's' }); k.block('stone', [0, 15.4, -.2], [1.1, .9, .7], { skip: 'sb' }); }
        else k.block('stone', [0, 12.4, -.2], [1, 6.8, .7], { skip: 'sb' });
      });
      k.within({ x: m[0], z: m[1], r: face }, () => { k.block('trim', [0, 8.55, -.22], [L - 1.6, .9, .55], { skip: near ? 'sew' : 'sewb' }); });
      if (near) { k.archivolt('trim', a, c, L / 2, (gate ? 6.7 : 5.9) - w / 2, w / 2 + .02, .55, .14, { steps: 8 }); k.archivolt('trim', a, c, L / 2, SPRING, 1.92, .75, .14, { steps: 8 }); }
    });

    // Seating bowl: walk behind the arcade, the raised ring of steel stands, then stone tiers down to the ring wall.
    const seg = near ? 60 : 40, ell = (d) => { const s = d > 31 ? [A - 31 - (d - 31) * 1.45, B - 31 - (d - 31) * .72] : [A - d, B - d]; return s; }, at = (d, y, t) => { const [p, q] = ell(d); return [p * Math.cos(t), y, q * Math.sin(t)]; };
    const strip = (mat, d0, y0, d1, y1) => { for (let i = 0; i < seg; i++) { const t = i * TAU / seg, u = t + TAU / seg, v = t + TAU / seg / 2, s = y1 > y0 ? 1 : -1; k.quad(mat, at(d0, y0, t), at(d0, y0, u), at(d1, y1, u), at(d1, y1, t), Math.abs(d1 - d0) < .05 ? [s * Math.cos(v), 0, s * Math.sin(v)].map((x) => (y1 > y0 ? x : -x)) : [0, 1, 0]); } };
    strip('stone', D - .1, 10.3, 13.8, 10.3); for (let i = 0; i < seg; i++) { const t = i * TAU / seg, u = t + TAU / seg, v = t + TAU / seg / 2; k.quad(i % 4 === 1 ? 'void' : 'stand', at(13.8, 10.3, t), at(13.8, 10.3, u), at(13.8, 13.3, u), at(13.8, 13.3, t), [Math.cos(v), 0, Math.sin(v)]); } strip('stand', 13.8, 13.3, 14.6, 13.3);
    const tiers = (mat, d0, y0, d1, y1, rows) => { for (let r = 0; r < rows; r++) { const p = d0 + (d1 - d0) * r / rows, q = d0 + (d1 - d0) * (r + 1) / rows, h = y0 + (y1 - y0) * r / rows, g = y0 + (y1 - y0) * (r + 1) / rows; if (near) { strip(r % 2 && mat === 'seat' ? 'step' : mat, p, h, q, h); for (let i = 0; i < seg; i++) { const t = i * TAU / seg, u = t + TAU / seg, v = t + TAU / seg / 2; k.quad(mat, at(q, g, t), at(q, g, u), at(q, h, u), at(q, h, t), [-Math.cos(v), 0, -Math.sin(v)]); } } else strip(r % 2 ? 'step' : mat, p, h, q, g); } };
    tiers('stand', 14.6, 13.3, 21.6, 9.4, near ? 9 : 3); tiers('seat', 21.6, 9.4, 31, 3.4, near ? 11 : 4); tiers('seat', 31, 3.4, 37, 1.9, near ? 4 : 2);
    for (let i = 0; i < seg; i++) { const t = i * TAU / seg, u = t + TAU / seg, v = t + TAU / seg / 2, h = [-Math.cos(v), 0, -Math.sin(v)]; k.quad('stone', at(37, .12, t), at(37, .12, u), at(37, 1.9, u), at(37, 1.9, t), h); }
    if (near) for (let i = 0; i < seg; i++) { const t = i * TAU / seg, u = t + TAU / seg, v = t + TAU / seg / 2, h = [-Math.cos(v), 0, -Math.sin(v)]; k.quad('red', at(38.4, .12, t), at(38.4, .12, u), at(38.4, 1.4, u), at(38.4, 1.4, t), h); k.quad('red', at(38.2, .12, t), at(38.2, .12, u), at(38.2, 1.4, u), at(38.2, 1.4, t), h.map((x) => -x)); k.quad('red', at(38.4, 1.4, t), at(38.4, 1.4, u), at(38.2, 1.4, u), at(38.2, 1.4, t), [0, 1, 0]); } else strip('red', 38, .35, 38.9, .35);
    k.flat('sand', Array.from({ length: seg }, (_, i) => { const p = at(37, 0, i * TAU / seg); return [p[0], p[2]]; }), .12);
    // Stairways cut the tiers into wedges.
    for (let i = 0; i < 16; i++) { const t = (i + .5) * TAU / 16, w = near ? .75 : .95; for (const [p, h, q, g] of [[21.6, 9.4, 31, 3.4], [14.6, 13.3, 21.6, 9.4]]) { const a = at(p, h + .75, t), b = at(q, g + .75, t), l = Math.hypot(a[0] - b[0], a[2] - b[2]), nx = -(b[2] - a[2]) / l * w, nz = (b[0] - a[0]) / l * w; k.quad('trim', [a[0] - nx, a[1], a[2] - nz], [a[0] + nx, a[1], a[2] + nz], [b[0] + nx, b[1], b[2] + nz], [b[0] - nx, b[1], b[2] - nz], [0, 1, 0]); } }
  });

  // Three medieval towers standing on the arcade.
  for (const [x, z, w, d, top, turn, open] of SPEC.towers) k.within({ x, z, r: turn * Math.PI / 180 }, () => {
    const r = rect(w, d), slit = (u, y) => ({ u, w: .6, y0: y, y1: y + 1.7, arch: true, depth: .5, side: 'shade', glass: 'void' });
    k.walls('stone', r, 15.2, top, (i, L) => [slit(L / 2, 18), ...(top > 24 ? [slit(L * .28, top - 3.4), slit(L * .74, top - 3.4)] : [])]);
    if (open) { const q = offset(r, -1.1); k.flat('stone', r, top, true, [[...q].reverse()]); q.forEach((p, i) => { const e = q[(i + 1) % 4]; k.wall('shade', e, p, top - 3.5, top); }); k.flat('shade', q, top - 3.5); } else { k.flat('stone', r, top); if (near) k.block('trim', [0, top + .25, 0], [w * .6, .5, d * .6]); }
    if (near) k.courses('trim', [-w / 2, -d / 2], [w / 2, -d / 2], 16, top - .5, [slit(w / 2, 18), slit(w * .28, top - 3.4), slit(w * .74, top - 3.4)], { pitch: 2.6, h: .5, by: .06, rim: .3 });
  });
  return k.finish();
}
