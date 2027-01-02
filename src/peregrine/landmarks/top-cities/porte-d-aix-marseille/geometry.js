import { masonry, rect, bays, offset } from './porte-d-aix-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X along the 18.8 m front, -Z the north front. One front is authored facing -Z and turned half a circle for the other.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'soffit' } }), { near } = k;
  const X = 9.35, Z = 4.45, W = 6, CROWN = 11.2, SPRING = CROWN - W / 2, PED = 4.5, CAP = 13.1, CORN = 15, TOP = 18.7, COL = [-8, -4.05, 4.05, 8], OUT = 1.68;
  const passage = { u: X, w: W, y0: 0, y1: CROWN, arch: true, glass: null, steps: near ? 16 : 8 };
  const slab = (mat, x0, x1, y0, y1, by, skip = 's', z = Z) => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -z - by / 2], [x1 - x0, y1 - y0, by], { skip });
  /** A standing figure in low relief: skirt, torso, head and one arm as ridges; suggested, not copied. */
  const figure = (x, y, h, z, lean, d, flip) => {
    const at = (u, v) => [x + (u * flip + lean * v) * h, y + v * h];
    const ridge = (u0, w0, v0, u1, w1, v1, o) => { const [a, b, c, e, m, t] = [at(u0 - w0, v0), at(u0 + w0, v0), at(u1 + w1, v1), at(u1 - w1, v1), at(u0, v0), at(u1, v1)]; k.quad('relief', [...a, z], [...m, z - o], [...t, z - o], [...e, z], [-flip, 0, -1.2]); k.quad('relief', [...m, z - o], [...b, z], [...c, z], [...t, z - o], [flip, 0, -1.2]); if (near) k.poly('relief', [[...e, z], [...t, z - o], [...c, z]], [0, 1, -.4]); };
    ridge(0, .17, 0, .02, .1, .52, d); ridge(.02, .1, .5, 0, .19, .83, d * 1.15); if (!near) return;
    k.boss('relief', ...at(.02, .93), z, .085 * h, .1 * h, d, flip, 6); ridge(.13, .05, .74, .36, .04, 1.02, d * .8); ridge(-.13, .05, .8, -.3, .045, .45, d * .8);
  };
  /** Carved panel: a framed field with a crowd of overlapping figures, a shield or a horse's flank among them. */
  const carving = (x, y, w, h, seed, z = Z) => { slab('field', x - w / 2 + .04, x + w / 2 - .04, y - h / 2 + .04, y + h / 2 - .04, .1, 's', z); const y0 = y - h / 2 + .08, n = Math.max(near ? 4 : 3, Math.round(w / (near ? .62 : 1.3)));
    for (let i = 0; i < n; i++) { const q = Math.sin(seed * 7 + i * 3.7), s = Math.min(h * (.8 + .1 * q), 2.7); figure(x - w / 2 + .3 + (i + .5) * (w - .6) / n, y0 + (h > 2.8 && i % 2 ? h * .14 : 0), s, -z - .1 - (i % 2) * .02, .16 * q, .26 + .07 * q, i % 2 ? 1 : -1); }
    if (!near) return; for (let i = 0; i < Math.max(1, Math.round(w / 2.6)); i++) { const c = x - w / 2 + (i + .5) * w / Math.max(1, Math.round(w / 2.6)); k.boss('relief', c + .25 * Math.sin(seed + i), y0 + h * .2, -z - .14, w > 3 ? .75 : .42, w > 3 ? .42 : .42, .36, seed + i, 7); }
    for (const [a, b, c, e] of [[-w / 2, w / 2, h / 2 - .14, h / 2], [-w / 2, w / 2, -h / 2, -h / 2 + .14], [-w / 2, -w / 2 + .14, -h / 2 + .14, h / 2 - .14], [w / 2 - .14, w / 2, -h / 2 + .14, h / 2 - .14]]) k.block('trim', [x + (a + b) / 2, y + (c + e) / 2, -z - .16], [b - a, e - c, .32], { skip: 's' }); };

  k.within({ x: SPEC.arch[0], z: SPEC.arch[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    for (const turn of [0, Math.PI]) k.within({ r: turn }, () => {
      k.wall('stone', [-X, -Z], [X, -Z], 0, CAP, [passage], { depth: turn ? 0 : 2 * Z, side: 'soffit' });
      k.wall('stone', [X, -Z], [X, Z], 0, CAP);
      k.archivolt('trim', [-X, -Z], [X, -Z], X, SPRING, W / 2, .85, .22, { steps: near ? 16 : 8 });
      k.block('trim', [0, CROWN + .5, -Z - .3], [1, 1.5, .6], { skip: 's' });
      for (const s of [-1, 1]) {
        const lo = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)];
        // Impost under the arch, plinth between the pedestals, carved panels in two registers.
        slab('trim', ...lo(W / 2, 3.35), SPRING - .45, SPRING, .24); slab('trim', ...lo(4.9, 7.15), 0, .9, .4, 'sew'); slab('trim', ...lo(4.9, 7.15), PED - .35, PED, .3, 'sew');
        carving(s * 6.02, 6.6, 2.15, 3.3, s + turn); slab('trim', ...lo(4.85, 7.2), 8.75, 9.1, .3); carving(s * 6.02, 10.4, 2.15, 2, s * 2 + turn);
        if (near) { slab('trim', ...lo(4.85, 7.2), 11.65, 11.85, .22); for (const d of [-.66, 0, .66]) k.boss('relief', s * 6.02 + d, 12.35, -Z, .26, .26, .16, d, 8); }
        // Winged victories in the spandrels.
        k.poly('shade', [[s * 3.3, 9.3, -Z - .12], [s * 3.3, 12.5, -Z - .12], [s * .75, 12.5, -Z - .12], [s * 1.5, 11.85, -Z - .12], [s * 2.5, 11.05, -Z - .12]], [0, 0, -1]);
        if (near) for (const [x, y, a, b, t] of [[2.75, 11.7, .5, .32, .5], [2.05, 12.05, .5, .24, .2], [2.95, 10.8, .26, .55, .1], [1.35, 12.25, .32, .16, .1]]) k.boss('relief', s * x, y, -Z - .12, a, b, .28, t, 6);
      }
      // Four pedestals, fluted columns with capitals, and the broken-forward entablature.
      for (const x of COL) {
        const z = -Z - OUT / 2, foot = (y0, y1, w, by) => k.block('trim', [x, (y0 + y1) / 2, -Z - by / 2], [w, y1 - y0, by], { skip: 'sb' });
        foot(0, 1, 1.95, OUT + .16); k.block('stone', [x, (1 + PED - .3) / 2, -Z - OUT / 2], [1.62, PED - 1.3, OUT], { skip: 'stb' }); foot(PED - .3, PED, 1.9, OUT + .13);
        if (near) k.flat('trim', [[x - .95, -Z - OUT - .13], [x + .95, -Z - OUT - .13], [x + .95, -Z], [x - .95, -Z]], PED - .3, false);
        k.lathe('stone', x, z - .12, [[.66, PED], [.56, PED + .4], [.48, CAP - 1.1]], near ? 14 : 6); k.lathe('trim', x, z - .12, [[.48, CAP - 1.15], [.62, CAP - .55], [.86, CAP - .12]], near ? 8 : 4, { facet: true, from: Math.PI / 8 }); if (near) { k.lathe('trim', x, z - .12, [[.72, PED], [.76, PED + .16], [.6, PED + .34]], 10); for (let i = 0; i < 8; i++) k.within({ x, z: z - .12, r: i * Math.PI / 4 }, () => k.boss('relief', 0, CAP - .72, -.5, .15, .3, .16, i, 5)); }
        k.block('stone', [x, (PED + CAP) / 2, -Z - .15], [1.05, CAP - PED, .3], { skip: 'sbt' });
      }
      // Ends: carved band above a string course.
      k.within({ r: Math.PI / 2 }, () => { slab('trim', -Z, Z, PED - .3, PED, .25, 's', X); slab('trim', -Z, Z, 8.75, 9.1, .25, 's', X); slab('trim', -Z, Z, 0, .9, .3, 's', X); carving(0, 10.9, 7.2, 3.1, 4 + turn, X); });
      // Attic: framed panels between four pilasters; statues stand on the north front only.
      const A = X - .25, ZA = Z - .1, at = 15.5;
      const pan = [[-8.0 + .75, -4.05 - .6], [-4.05 + .7, 4.05 - .7], [4.05 + .6, 8 - .75]].map(([a, b]) => ({ u: (a + b) / 2 + A, w: b - a, y0: at + .3, y1: 17.7, depth: .12, glass: 'pale', keepDepth: true }));
      k.wall('stone', [-A, -ZA], [A, -ZA], CORN, 18, pan); k.wall('stone', [A, -ZA], [A, ZA], CORN, 18, [{ u: ZA, w: 6.6, y0: at + .3, y1: 17.7, depth: .12, glass: 'pale', keepDepth: true }]);
      for (const x of COL) { slab('stone', x - .5, x + .5, CORN, 18, .22, 'stb', ZA); if (!turn) k.within({ x, z: -Z - .95 }, () => { k.block('trim', [0, CORN + .35, 0], [1.15, .7, 1]); k.lathe('trim', 0, 0, [[.4, CORN + .7], [.33, CORN + 1.25], [.23, CORN + 1.72], [.37, CORN + 2.16], [.31, CORN + 2.3], [.09, CORN + 2.38]], near ? 7 : 5); k.dome('trim', 0, 0, .18, CORN + 2.4, .4, near ? 7 : 5, 2); if (near) { k.block('trim', [.4, CORN + 1.95, -.1], [.15, .55, .2], { skip: '' }); k.block('trim', [.24, CORN + 1.72, -.3], [.42, .15, .16], { skip: '' }); k.block('trim', [-.36, CORN + 1.45, -.08], [.16, 1.1, .3], { skip: '' }); } }); }
    });
    // Entablature and cornices follow the ressauts over the columns.
    const ress = (by) => { const h = .72 + by, z = Z + OUT * .85 + by, side = (s) => COL.flatMap((x) => [[x - h, -(Z + by)], [x - h, -z], [x + h, -z], [x + h, -(Z + by)]]); const n = [[-X - by, -Z - by], ...side().filter(([x]) => Math.abs(x) < X + by), [X + by, -Z - by]]; return [...n, ...n.map(([x, z2]) => [-x, -z2])]; };
    const ring = (by) => ress(by);
    k.walls('stone', ring(.02), CAP, CAP + .95, null, { keep: true }); k.flat('trim', ring(.02), CAP, false, [rect(2 * X - .02, 2 * Z - .02).reverse()]);
    const lip = (y0, y1, b0, b1, mat = 'trim') => { const a = ring(b0), b = ring(b1); a.forEach((p, i) => { const j = (i + 1) % a.length, q = a[j], dx = q[0] - p[0], dz = q[1] - p[1]; if (Math.hypot(dx, dz) < .01) return; k.quad(mat, [p[0], y0, p[1]], [q[0], y0, q[1]], [b[j][0], y1, b[j][1]], [b[i][0], y1, b[i][1]], [dz, b1 > b0 ? -.5 : .5, -dx]); }); };
    lip(CAP + .95, CAP + 1.3, .02, .5, 'shade'); lip(CAP + 1.3, CAP + 1.65, .5, .62); k.flat('trim', ring(.62), CAP + 1.65); 
    k.prism('trim', rect(2 * X, 2 * Z), CAP + 1.65, CORN + .02);
    const body = rect(2 * X - .5, 2 * Z - .2); k.band('trim', body, 18, 18.35, .38); k.prism('pale', offset(body, .55), 18.35, TOP, { bottom: true });
    for (const x of COL) for (const s of [-1, 1]) k.block('trim', [x, 18.4, s * (Z + .55)], [1.2, .56, .5], { skip: s > 0 ? 'n' : 's' });
    if (near) { // coffers of the vault, dentils under the cornice, two long reliefs inside the passage
      for (let i = 0; i < 9; i++) { const t0 = Math.PI * (i + .16) / 9, t1 = Math.PI * (i + .84) / 9, R = W / 2 - .12; for (let j = 0; j < 7; j++) { const z0 = -Z + .55 + j * 1.12, z1 = z0 + .8, m = (t0 + t1) / 2, p = (t, z) => [Math.cos(t) * R, SPRING + Math.sin(t) * R, z]; k.quad('shade', p(t0, z0), p(t1, z0), p(t1, z1), p(t0, z1), [-Math.cos(m), -Math.sin(m), 0]); } }
      for (const s of [0, Math.PI]) k.within({ r: s }, () => bays(30, -X, X, {}).forEach(({ u }) => { if (!COL.some((x) => Math.abs(x - u) < 1.3)) k.block('trim', [u, CAP + 1.12, -Z - .3], [.3, .28, .5], { skip: 'st' }); }));
    }
    for (const s of [-1, 1]) k.within({ x: s * W / 2, r: -s * Math.PI / 2 }, () => { carving(0, 6.2, 5.8, 2.4, 9 + s, 0); slab('trim', -Z, Z, SPRING - .45, SPRING, .2, 's', 0); });
  });
  return k.finish();
}
