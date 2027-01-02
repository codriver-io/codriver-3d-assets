import { masonry, rect, bays, circle, outward } from './basilique-saint-martin-d-ainay-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the nave from the west porch tower to the apse, z to the south-west. y = 0 is the square in front of the porch.
const WEST = -14.4, EAVE = 11.3, RIDGE = 14.7, AXIS = .45;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', door: 'void', spire: 'spire' } }), { near } = k;
  // Facade work in the frame of one wall: x runs along it, -Z is outside.
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const slab = (mat, x0, x1, y0, y1, by, skip = 's') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip });
  const pilaster = (mat, x, w, y0, y1, by = .16) => { slab(mat, x - w / 2, x + w / 2, y0, y1, by, 'sbt'); if (near) { slab(mat, x - w / 2 - .09, x + w / 2 + .09, y0, y0 + .4, by + .1); slab(mat, x - w / 2 - .11, x + w / 2 + .11, y1 - .55, y1, by + .13); } };
  /** Window hood: a cornice, with a triangular or a segmental pediment on it. */
  const hood = (mat, x, w, y, kind = 'flat', by = .34) => {
    slab(mat, x - w / 2, x + w / 2, y, y + .2, by); if (kind === 'flat') return; const h = w * .2, n = kind === 'seg' ? 5 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 2 * t - 1; return [x + s * w / 2, y + .2 + (kind === 'seg' ? h * (1 - s * s) : h * (1 - Math.abs(s)))]; });
    k.poly(mat, P.map(([u, v]) => [u, v, -by]), [0, 0, -1]); P.slice(1).forEach((q, i) => { const p = P[i]; k.quad(mat, [p[0], p[1], -by], [q[0], q[1], -by], [q[0], q[1], 0], [p[0], p[1], 0], [0, 1, 0]); });
  };
  /** Balustrade along x at depth z. */
  const rail = (mat, x0, x1, y, h = 1, z = 0, step = .5) => {
    const c = (x0 + x1) / 2, L = x1 - x0; k.block(mat, [c, y + h - .1, z], [L, .2, .34], { skip: '' }); k.block(mat, [c, y + .1, z], [L, .2, .3]);
    if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) k.block(mat, [x0 + L * (i + .5) / n, y + h / 2, z], [step * .38, h - .4, .18], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [x0, y + .2, z + s * .08], [x1, y + .2, z + s * .08], [x1, y + h - .2, z + s * .08], [x0, y + h - .2, z + s * .08], [0, 0, s]);
  };
  /** Stone dormer facing -Z: front at z, foot at y, running back into the slope by d. */
  const dormer = (mat, roofMat, x, y, z, w, h, d, kind = 'tri') => {
    k.within({ x, z }, () => { k.block(mat, [0, y + h / 2, d / 2], [w, h, d], { skip: 'bst' }); const g = w * .52, t = y + .35, H = h - .7; k.poly('glass', kind === 'round' ? circle(Math.min(g, H) / 2, near ? 10 : 6, 0, y + h * .5).map(([a, b]) => [a, b, -.04]) : [[-g / 2, t, -.04], [g / 2, t, -.04], [g / 2, t + H, -.04], [-g / 2, t + H, -.04]], [0, 0, -1]);
      k.within({ y: 0 }, () => hood(mat, 0, w + .3, y + h - .02, kind === 'round' ? 'seg' : kind, .2)); const p = w * .22 + .2; for (const s of [-1, 1]) k.quad(roofMat, [s * (w / 2 + .1), y + h, 0], [0, y + h + p, 0], [0, y + h + p, d * 1.5], [s * (w / 2 + .1), y + h, d], [s, 1, 0]); });
  };
  const arch = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .35, side: 'trim', ...o });
  /** Raised arch over an opening, in the red and pale stone pattern of the church. */
  const ringed = (L, o, w = .3, mat = 'ring') => { if (near) k.archivolt(mat, [0, 0], [L, 0], o.u, o.y1 - (o.arch === true ? o.w / 2 : o.arch), o.w / 2 + .12, w, .1, { rise: (o.arch === true ? o.w / 2 : o.arch) + .12 }); };
  /** Tiled gable roof with ridge along x over a rectangle. */
  const gabled = (x0, x1, z0, z1, y, h, o = {}) => k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, () => k.roof('tile', x1 - x0, z1 - z0, y, h, { eave: true, ...o }));
  k.within({ r: 24.5 * Math.PI / 180 }, () => {
    // Porch tower.
    const T = rect(8.6, 8.6, -10.5, AXIS), t = 8.6, belfry = [1.45, 3.15, 5.45, 7.15].map((u) => arch(u, 1.15, 20.7, 23.3, { glass: 'void', depth: .9, keepDepth: true }));
    const faces = [[], [], [], [{ u: t / 2, w: 3.5, y0: 0, y1: 7.1, arch: 2.6, pointed: true, depth: 2.2, glass: 'door', side: 'trim', keepDepth: true }, arch(t / 2, 1.3, 9, 13), arch(1.6, 1.3, 9, 12.6, { glass: 'trim', depth: .16 }), arch(t - 1.6, 1.3, 9, 12.6, { glass: 'trim', depth: .16 }), ...[1.9, t / 2, t - 1.9].map((u) => arch(u, .95, 14.6, 16.8))]];
    k.walls('stone', T, 0, 24.3, (i) => [...belfry, ...(i === 3 ? faces[3] : i === 1 ? [] : [arch(t / 2, .95, 14.9, 16.8)])]);
    for (const [y, h, by] of [[8.2, .28, .22], [13.6, .3, .28], [17.4, .25, .2], [20.1, .3, .25]]) k.band('trim', T, y, y + h, by); k.band('trim', T, 24.3, 24.9, .4, { lid: true, under: true }); k.band('trim', T, 0, .8, .15);
    T.forEach((a, i) => edge(a, T[(i + 1) % 4], (L) => {
      for (const o of belfry) ringed(L, o, .3); slab('red', .3, L - .3, 19.55, 19.8, .11); if (near) { for (const y of [7.85, 13.25]) if (i !== 3 || y > 8) slab('red', .05, L - .05, y, y + .2, .11); for (const u of [2.3, L - 2.3]) k.lathe('trim', u, .25, [[.2, 20.7], [.17, 22.4], [.28, 22.75]], 6); }
      if (i !== 3) return;
      for (const o of faces[3]) if (o.y0 > 8) ringed(L, o, .26); if (near) for (const u of [1.6, L - 1.6]) for (let y = 9.5; y < 11.9; y += .55) slab('red', u - .55, u + .55, y, y + .18, -.04, 's');
      const w = near ? .5 : .7; for (const s of [-1, 1]) slab('trim', L / 2 + s * 2.15 - .38, L / 2 + s * 2.15 + .38, .3, 4.5, .4); const P = (r, q) => { const c = q <= .5 ? q * 2 : (1 - q) * 2, s = q <= .5 ? 1 : -1; return [L / 2 + s * (1.75 + r) * (1 - c * c * .15 - c * .85), 4.5 + (2.6 + r) * Math.sin(c * 1.445) / .992]; }, n = near ? 12 : 6; for (let j = 0; j < n; j++) { const q0 = j / n, q1 = (j + 1) / n, a0 = P(.05, q0), a1 = P(.05, q1), b0 = P(.05 + w + .15, q0), b1 = P(.05 + w + .15, q1); k.quad('trim', [...a0, -.4], [...b0, -.4], [...b1, -.4], [...a1, -.4], [0, 0, -1]); k.quad('trim', [...b0, -.4], [...b0, 0], [...b1, 0], [...b1, -.4], [b0[0] - L / 2, 1, 0]); }
      slab('red', L / 2 - (near ? .1 : .16), L / 2 + (near ? .1 : .16), 17.75, 19.5, .1); slab('red', L / 2 - .7, L / 2 + .7, 18.7, 18.9, .11); if (near) { k.poly('dial', circle(.55, 12, L / 2, 23.75).map(([u, v]) => [u, v, -.5]), [0, 0, -1]); }
    }));
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.spire('trim', rect(1.7, 1.7, -10.5 + sx * 3.75, AXIS + sz * 3.75), 24.9, 27.4, [-10.5 + sx * 4.55, AXIS + sz * 4.55]);
    k.spire('spire', rect(7.4, 7.4, -10.5, AXIS), 24.9, 31.2); k.lathe('trim', -10.5, AXIS, [[.12, 30.9], [.05, 33.2], [0, 33.3]], 4); if (near) k.block('trim', [-10.5, 32.4, AXIS], [.1, .1, 1], { skip: '' });
    // West front on either side of the tower, with its two side doors.
    for (const [a, c, low] of [[[WEST, 9.75], [WEST, AXIS + 4.25], 0], [[WEST, AXIS - 4.25], [WEST, -9.3], 1]]) edge(a, c, (L) => {
      const d = { u: L / 2, w: 1.5, y0: 0, y1: 3.4, depth: .6, glass: 'door', side: 'trim' }, w = arch(L / 2, 1, 9.2, 11), tym = arch(L / 2, 1.9, 3.7, 5.2, { glass: 'stone', depth: .2 }); k.wall('stone', [0, 0], [L, 0], 0, EAVE + .3, [d, w, tym], { top: low ? [[L, EAVE + .3], [0, 13.6]] : [[L, 13.6], [0, EAVE + .3]] });
      slab('trim', 0, L, 8.2, 8.5, .2); slab('trim', 0, L, 0, .8, .15); ringed(L, w); k.archivolt('trim', [0, 0], [L, 0], L / 2, 4.25, 1.05, .55, .3, { steps: near ? 10 : 5 }); if (near) { for (const s of [-1, 1]) k.lathe('trim', L / 2 + s * 1.3, -.18, [[.2, 0], [.2, .3], [.15, .4], [.15, 3.7], [.26, 4.2]], 6); }
      const y = (u) => low ? 13.6 - (13.3 - EAVE) * u / L : EAVE + .3 + (13.3 - EAVE) * u / L; k.quad('red', [0, y(0) - .75, -.12], [L, y(L) - .75, -.12], [L, y(L) - .55, -.12], [0, y(0) - .55, -.12], [0, 0, -1]); k.quad('trim', [0, y(0), -.18], [L, y(L), -.18], [L, y(L), .4], [0, y(0), .4], [0, 1, 0]); k.quad('trim', [0, y(0) - .35, -.18], [L, y(L) - .35, -.18], [L, y(L), -.18], [0, y(0), -.18], [0, 0, -1]);
    });
    // Nave and aisles under one roof, up to the choir.
    const N = rect(36.6, 19.4, 3.9, AXIS); k.walls('stone', N, 0, EAVE, (i, L) => i === 1 ? [] : bays(6, i ? 11 : 2, i ? L - 2 : L - 11, arch(0, 1, 9, 10.6)), { skip: [3] }); gabled(-14.2, 22.6, AXIS - 10, AXIS + 10, EAVE, RIDGE - EAVE, { gable: 'stone' });
    // Lantern tower over the crossing.
    const C = rect(9, 9, 18.1, AXIS + .5); k.walls('stone', C, 10.5, 19.8, () => [1.5, 2.95, 6.05, 7.5].map((u) => arch(u, 1.05, 16.2, 18.4, { glass: 'void', depth: .8, keepDepth: true }))); k.band('trim', C, 15.5, 15.75, .16); k.band('trim', C, 19.35, 19.8, .3, { under: true });
    C.forEach((a, i) => edge(a, C[(i + 1) % 4], (L) => { if (near) { for (const u of [1.5, 2.95, 6.05, 7.5]) ringed(L, arch(u, 1.05, 16.2, 18.4), .22, 'trim'); for (const u of [2.22, 6.78]) k.lathe('trim', u, .2, [[.16, 16.2], [.14, 17.7], [.24, 17.95]], 6); for (const u of [1.6, L / 2, L - 1.6]) { slab('trim', u - .1, u + .1, 13.6, 14.6, .12); slab('trim', u - .45, u + .45, 14, 14.2, .13); } } }));
    k.flat('tile', rect(10.2, 10.2, 18.1, AXIS + .5), 19.8, false); k.spire('tile', rect(10.2, 10.2, 18.1, AXIS + .5), 19.82, 21.6); k.walls('stone', rect(2, 1.6, 21.4, 6.2), 9, 19.9); k.spire('tile', rect(2.4, 2, 21.4, 6.2), 19.9, 20.9); k.lathe('trim', 18.1, AXIS + .5, [[.3, 21.3], [.12, 22], [.22, 22.4], [0, 22.7]], near ? 6 : 4);
    // Choir, main apse and the two side chapels that flank it.
    k.walls('stone', rect(5.6, 8.8, 24.9, .7), 0, 9.3, null, { skip: [1, 3] }); gabled(22.2, 27.7, -4, 5.4, 9.3, 2, { gable: 'stone' }); const seg = near ? 12 : 6, half = { from: -Math.PI / 2, sweep: Math.PI, crisp: true };
    k.lathe('stone', 27.6, .7, [[4.3, 0], [4.3, 8.9]], seg, half); k.lathe('trim', 27.6, .7, [[4.3, 8.5], [4.75, 8.95]], seg, half); k.lathe('tile', 27.6, .7, [[4.8, 8.95], [.1, 11.1]], seg, half);
    for (const t of [-55, 0, 55]) k.within({ x: 27.6, z: .7, r: t * Math.PI / 180 + Math.PI / 2 }, () => k.within({ z: -4.36 }, () => { k.poly('glass', [[-.6, 3, 0], [.6, 3, 0], [.6, 5.6, 0], [.42, 6, 0], [0, 6.2, 0], [-.42, 6, 0], [-.6, 5.6, 0]], [0, 0, -1]); if (near) k.archivolt('trim', [-1, 0], [1, 0], 1, 5.6, .62, .3, .12); }));
    for (const [z0, z1] of [[-8.7, -3.6], [5, 11.3]]) { const w = z1 - z0; k.wall('stone', [28, z0], [28, z1], 0, 6.1, [arch(w * (z0 < 0 ? .4 : .62), 1, 2.2, 4.4)]); k.quad('tile', [28.3, 6.05, z0], [28.3, 6.05, z1], [22.2, 8.9, z1], [22.2, 8.9, z0], [1, 2, 0]); const s = z0 < 0 ? z0 : z1; k.poly('stone', [[22.2, 0, s], [28, 0, s], [28, 6.1, s], [22.2, 8.85, s]], [0, 0, z0 < 0 ? -1 : 1]); }
    // North chapel with its small apse, and the low annexe beside it.
    k.walls('stone', rect(25.4, 6.3, 1.6, -12.15), 0, 7, (i, L) => i === 0 ? bays(5, 1, L - 1, arch(0, .9, 5, 6.4)) : [], { skip: [2] }); gabled(-11.3, 14.5, -15.6, -8.9, 7, 1.3, { gable: 'stone' });
    k.lathe('stone', 14.3, -11.9, [[3.2, 0], [3.2, 6.7]], seg, half); k.lathe('tile', 14.3, -11.9, [[3.5, 6.7], [.1, 8.1]], seg, half); k.walls('stone', rect(25.6, 4.3, 1.4, -17.4), 0, 3.9, (i, L) => i === 0 ? bays(6, 1, L - 1, arch(0, 1, 1.4, 3)) : []); k.quad('tile', [-11.6, 3.85, -19.8], [14.4, 3.85, -19.8], [14.4, 4.5, -15.3], [-11.6, 4.5, -15.3], [0, 1, -.2]);
    // Tall Gothic chapel on the north-east, and the sacristy behind it.
    const G = rect(10.4, 8.8, 23.8, -12.1); k.walls('stone', G, 0, 13.9, (i) => i === 1 ? [{ u: 4, w: 1.5, y0: 4, y1: 11.4, arch: 1.3, pointed: true, depth: .4, side: 'trim', mull: 1 }, { u: 6.7, w: 1.5, y0: 4, y1: 11.4, arch: 1.3, pointed: true, depth: .4, side: 'trim', mull: 1 }] : []); k.within({ x: 23.8, z: -12.1, r: Math.PI / 2 }, () => k.roof('tile', 9.3, 11, 13.9, 2.1, { gable: 'stone', eave: true })); if (near) for (const z of [-11.15, -8.1]) k.block('trim', [29.35, 5.6, z], [.9, 11.2, .8]);
    k.walls('stone', rect(9.9, 4.7, 24.2, -16.85), 0, 9.3, (i, L) => i === 0 ? [...bays(3, .5, L - .5, { w: 1.1, y0: 1.8, y1: 3.8 }), ...bays(3, .5, L - .5, { w: 1.1, y0: 5.4, y1: 7.4 })] : []); k.quad('tile', [19.2, 9.25, -19.5], [29.2, 9.25, -19.5], [29.2, 10.1, -14.5], [19.2, 10.1, -14.5], [0, 1, -.2]);
    k.walls('stone', rect(6.9, 6, 32.55, -16.1), 0, 9.2, (i, L) => i === 1 || i === 0 ? [...bays(2, .5, L - .5, { w: 1.1, y0: 1.8, y1: 3.8 }), ...bays(2, .5, L - .5, { w: 1.1, y0: 5.4, y1: 7.4 })] : []); k.within({ x: 32.55, z: -16.1 }, () => k.roof('tile', 7.5, 6.6, 9.2, 1, { hip: 2.6, eave: true }));
    // South chapel: round-arched windows, a gabled east end and its small gabled annexe in red and white diaper.
    k.walls('stone', rect(36.4, 6.9, 9.4, 14.65), 0, 7, (i, L) => i === 2 ? bays(6, 7, L - 3, arch(0, 1, 3.6, 5.8)) : i === 3 ? [arch(3.4, 1.1, 3.2, 5.4)] : i === 1 ? [] : [], { skip: [0] }); gabled(-9.1, 28, 10.9, 18.4, 7, 1.35, { gable: 'stone' }); if (near) edge([27.65, 11.2], [27.65, 18.1], () => { for (const u of [2.5, 4.3]) { k.poly('glass', [[u - .3, 5.9, -.06], [u + .3, 5.9, -.06], [u + .3, 6.7, -.06], [u, 7, -.06], [u - .3, 6.7, -.06]], [0, 0, -1]); k.archivolt('trim', [0, 0], [6, 0], u, 6.6, .32, .2, .1); } });
    k.walls('stone', rect(2, 4, 28.55, 14.65), 0, 4.7, (i) => i === 1 ? [arch(2, .7, 1.2, 2.9)] : []); gabled(27.6, 29.9, 12.4, 16.9, 4.7, 1.3, { gable: near ? 'red' : 'ring' });
    if (near) for (const [a, c] of [[[29.55, 12.65], [29.55, 16.65]], [[29.55, 16.65], [27.6, 16.65]]]) edge(a, c, (L) => { const n = Math.floor(L / .3); for (let y = 0; y < 5; y++) for (let i = 0; i < n; i++) if ((i + y) % 2 === 0) { const x = (L - n * .3) / 2 + i * .3; k.quad('red', [x, 3.15 + y * .3, -.1], [x + .3, 3.15 + y * .3, -.1], [x + .3, 3.45 + y * .3, -.1], [x, 3.45 + y * .3, -.1], [0, 0, -1]); } });
    // Parish rooms on the south side.
    k.walls('stone', rect(17.6, 10.4, 21, 26.3), 0, 5.6, (i, L) => bays(i % 2 ? 3 : 5, .8, L - .8, arch(0, 1.1, 1.6, 3.9))); k.band('trim', rect(17.6, 10.4, 21, 26.3), 4.5, 4.7, .12); k.within({ x: 21, z: 26.3 }, () => k.roof('tile', 18.8, 11.6, 5.6, 1.9, { hip: 5, eave: true })); k.walls('stone', rect(2.6, 3.4, 14.6, 19.6), 0, 3.3, (i) => i === 3 ? [{ u: 1.7, w: 1.1, y0: 0, y1: 2.4, glass: 'door' }] : []); k.flat('tile', rect(3, 3.4, 14.6, 19.6), 3.35);
  });
  return k.finish();
}
