// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './musee-de-grenoble-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x runs from the river towards the entrance, z towards the square. Heights inside the frame are LiDAR heights; the square is G.
const G = .7, ROOF = 14.7;
// Curved outer wall of the river wing, from its north end to the south.
const ARC = [[-102.7, -70.5], [-106.6, -68.4], [-109.7, -63], [-111.8, -56.1], [-113.4, -46.6], [-112.8, -34.3], [-111.6, -23.1], [-108.4, -11.1], [-104.3, -1.2], [-97.7, 9.6], [-89.5, 18.2]];
const edgeAt = (z) => { for (let i = 1; i < ARC.length; i++) { const [a, b] = [ARC[i - 1], ARC[i]]; if (z <= b[1]) return a[0] + (b[0] - a[0]) * Math.max(0, z - a[1]) / (b[1] - a[1]); } return ARC.at(-1)[0]; };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'panel', trim: 'render', concrete: 'render', dark: 'steel', planting: 'roof', paving: 'render' } }), { near } = k;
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
  /** White stone cladding: thin level joints on the face, dark upright slots where the wall is divided. */
  const clad = (L, y0, y1, list = [], slots = []) => {
    k.wall('panel', [0, 0], [L, 0], y0, y1, [...list, ...slots.map((u) => ({ u, w: near ? .4 : .15, y0: y0 + .1, y1: y1 - .1, depth: .3, glass: near ? 'dark' : 'steel' }))]); if (!near) return;
    for (let y = y0 + 1.45; y < y1 - .5; y += 1.45) { let spans = [[.05, L - .05]]; for (const o of [...list, ...slots.map((u) => ({ u, w: .4, y0, y1 }))]) if (y > o.y0 - .1 && y < o.y1 + .1) spans = spans.flatMap(([a, b]) => [[a, Math.min(b, o.u - o.w / 2)], [Math.max(a, o.u + o.w / 2), b]]).filter(([a, b]) => b - a > .2); for (const [a, b] of spans) k.quad('joint', [a, y - .05, -.12], [b, y - .05, -.12], [b, y + .05, -.12], [a, y + .05, -.12], [0, 0, -1]); }
  };
  /** Band of glazing between posts. */
  const glazing = (L, y0, y1, step, mat = 'glass', post = 'steel') => { k.quad(mat, [0, y0, 0], [L, y0, 0], [L, y1, 0], [0, y1, 0], [0, 0, -1]); if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i <= n; i++) slab(post, Math.max(0, L * i / n - .07), Math.min(L, L * i / n + .07), y0, y1, .13); slab(post, 0, L, (y0 + y1) / 2 - .05, (y0 + y1) / 2 + .05, .12); } };
  const sides = (ring, fn) => ring.forEach((a, i) => edge(a, ring[(i + 1) % ring.length], (L) => fn(L, i)));
  /** Long rooflight: glass sides under a flat metal top. */
  const monitor = (x0, x1, z0, z1, y0, y1) => { const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); sides(r, (L) => glazing(L, y0, y1 - .25, 2.4, 'skylight')); k.prism('zinc', rect(x1 - x0 + .3, z1 - z0 + .3, (x0 + x1) / 2, (z0 + z1) / 2), y1 - .25, y1); };
  k.within({ y: -G }, () => k.within({ r: 55.5 * Math.PI / 180 }, () => {
    // ---- Great hall of the painting galleries: ten rooflights across a white box that floats on a dark recess.
    const H = [-79.6, -4.8, -18.6, 18.4], hall = rect(H[1] - H[0], H[3] - H[2], (H[0] + H[1]) / 2, (H[2] + H[3]) / 2);
    k.walls('dark', rect(H[1] - H[0] - 1.6, H[3] - H[2] - 1.6, (H[0] + H[1]) / 2, (H[2] + H[3]) / 2), G, 2.5); k.flat('dark', hall, 2.4, false);
    sides(hall, (L, i) => { const w = i === 2 ? [{ u: L - 4.4, w: 4.4, y0: 6.5, y1: 11.5, depth: .4, mull: 2, side: 'steel' }, { u: L - 11, w: 4.4, y0: 6.5, y1: 11.5, depth: .4, mull: 2, side: 'steel' }] : []; clad(L, 2.4, ROOF, w, i === 2 ? [1, 2, 3, 4, 5, 6, 7, 8].map((j) => j * 7.45).filter((u) => u < L - 14) : i % 2 ? [L / 3, L * 2 / 3] : []); }); k.flat('roof', hall, ROOF);
    for (let i = 0; i < 5; i++) for (const c of [-75.2, -68.7]) monitor(c + 14.9 * i - 2.3, c + 14.9 * i + 2.3, -13.6, 18.1, ROOF, 17.6);
    // ---- Tall street hall along the middle, glazed above the galleries.
    const S = [-81.2, 14, -34, -19.2], sm = -26.4; const street = rect(S[1] - S[0], S[3] - S[2], (S[0] + S[1]) / 2, (S[2] + S[3]) / 2); sides(street, (L, i) => { k.wall('panel', [0, 0], [L, 0], G, ROOF); if (i % 2) { k.poly('glass', [[0, ROOF, 0], [L, ROOF, 0], [L, 19.1, 0], [L / 2, 20.2, 0], [0, 19.1, 0]], [0, 0, -1]); if (near) for (let j = 0; j <= 6; j++) slab('steel', Math.max(0, L * j / 6 - .08), Math.min(L, L * j / 6 + .08), G, 19.1, .14); } else glazing(L, ROOF, 19.1, 3.7, 'skylight'); });
    for (const z of [S[2] - .3, S[3] + .3]) { k.quad('zinc', [S[0] - .5, 19.15, z], [S[1] + .3, 19.15, z], [S[1] + .3, 20.3, sm], [S[0] - .5, 20.3, sm], [0, 1, 0]); k.quad('steel', [S[0] - .5, 18.95, z], [S[1] + .3, 18.95, z], [S[1] + .3, 19.15, z], [S[0] - .5, 19.15, z], [0, 0, z < sm ? -1 : 1]); k.quad('steel', [S[0] - .5, 18.95, z], [S[1] + .3, 18.95, z], [S[1] + .3, 20.1, sm], [S[0] - .5, 20.1, sm], [0, -1, 0]); }
    // ---- Galleries of modern art behind it, in four modules with their own rooflights.
    const B = rect(59.4, 26.6, -34.9, -47.3); sides(B, (L, i) => clad(L, G, 13.4, [], i === 0 ? [L / 4, L / 2, L * 3 / 4] : [])); k.flat('roof', B, 13.4); for (let i = 0; i < 4; i++) { const x = -57.5 + i * 14.9, q = rect(12, 11.6, x, -39.9); sides(q, (L) => { k.wall('panel', [0, 0], [L, 0], 13.4, 15.2); glazing(L, 15.2, 16.4, 2.4, 'skylight'); }); k.prism('zinc', rect(12.4, 12, x, -39.9), 16.4, 16.75); for (const d of [-3.1, 3.1]) monitor(x + d - 2.2, x + d + 2.2, -54.4, -48.6, 13.4, 16.4); }
    k.prism('panel', rect(14.6, 12.4, -72.4, -40.3), G, 6.2, { cap: 'roof' });
    // ---- Wing along the river behind its long curved wall.
    const inner = [[-81.4, 18.2], [-81.4, -62.5], [-89, -66]], rw = [...ARC.slice().reverse(), ...inner.slice().reverse()];
    ARC.slice(1).forEach((b, i) => { const a = ARC[i]; edge(b, a, (L) => { const w = i > 0 && i < 9 ? [{ u: L / 2, w: 1.4, y0: 4.8, y1: 10, depth: .4, side: 'steel' }] : []; k.wall('concrete', [0, 0], [L, 0], G, 3.4); clad(L, 3.4, 14.1, w); }); });
    edge(inner[0], ARC.at(-1), (L) => clad(L, G, 14.1)); edge(ARC[0], inner[2], (L) => clad(L, G, 14.1)); edge(inner[2], inner[1], (L) => clad(L, G, 14.1)); edge(inner[1], inner[0], (L) => k.wall('panel', [0, 0], [L, 0], G, 14.1)); k.flat('roof', rw, 13);
    // Parapet along the curve, crossbeams and the rows of small rooflights between them.
    ARC.slice(1).forEach((b, i) => { const a = ARC[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], q = (p, d, y) => [p[0] + n[0] * d, y, p[1] + n[1] * d]; k.quad('concrete', q(a, 0, 14.1), q(b, 0, 14.1), q(b, 1.1, 14.1), q(a, 1.1, 14.1), [0, 1, 0]); k.quad('concrete', q(a, 1.1, 13), q(b, 1.1, 13), q(b, 1.1, 14.1), q(a, 1.1, 14.1), [n[0], 0, n[1]]); });
    const beams = [-52, -44, -32, -20, -8, 4], end = -92.5; for (const z of beams) { const x0 = edgeAt(z) + 1.2; k.block('concrete', [(x0 - 82) / 2, 13.55, z], [-82 - x0, 1.1, .9]); }
    k.block('concrete', [-87.2, 13.75, -21.5], [10.4, 1.5, 78]); [[-62, -52.6], [-51.4, -44.6], [-43.4, -32.6], [-31.4, -20.6], [-19.4, -8.6], [-7.4, 3.4], [4.6, 12]].forEach(([z0, z1]) => { const m = (z0 + z1) / 2, from = Math.max(edgeAt(z0), edgeAt(z1), edgeAt(m)) + 1.6, n = near ? Math.floor((end - from) / 2.2) : Math.max(1, Math.floor((end - from) / 6.6)), s = (end - from) / n; for (let i = 0; i < n; i++) { const a = from + i * s + .15, b = a + s - .3, c = a + (b - a) * .7; k.quad('zinc', [a, 13, z0 + .5], [a, 13, z1 - .5], [c, 13.95, z1 - .5], [c, 13.95, z0 + .5], [-1, 1, 0]); k.quad('skylight', [b, 13, z0 + .5], [b, 13, z1 - .5], [c, 13.95, z1 - .5], [c, 13.95, z0 + .5], [1, .3, 0]); for (const [z, d] of [[z0 + .5, -1], [z1 - .5, 1]]) k.poly('zinc', [[a, 13, z], [b, 13, z], [c, 13.95, z]], [0, 0, d]); } });
    // ---- Entrance block: white front, a strip of windows all round and a thin roof that runs out to a point.
    // A half-round planted court, open to the sky, bites into it beside the street hall.
    const bite = (r, z) => Array.from({ length: near ? 13 : 7 }, (_, i) => { const t = Math.PI * (1 - i / (near ? 12 : 6)); return [10 + Math.cos(t) * r, z + Math.sin(t) * r * 1.35]; }), E = [[23.9, -19], [25.6, 1.2], [-4.6, 1.2], [-4.6, -19], ...bite(7, -19)], T = [[23.2, -18.9], [24.7, .4], [-4.6, .4], [-4.6, -18.9], ...bite(7.3, -18.9)], F = [[25, -19.3], [28.6, 2.6], [-5.4, 2.6], [-5.4, -19.3], ...bite(6.7, -19.3)]; k.flat('planting', [[3, -19.15], [17, -19.15], [17, -9], [3, -9]], G + 4);
    sides(E, (L, i) => { const w = i === 1 ? [{ u: 6.2, w: 7.6, y0: 10.2, y1: 12.3, depth: .5, mull: 3, side: 'steel' }, { u: 18.8, w: 15, y0: 11.3, y1: 12, depth: .4, mull: 7, bar: .05, side: 'steel' }, { u: 15, w: 25, y0: 4.6, y1: 8.6, depth: .5, side: 'steel' }] : i === 0 ? [{ u: L / 2, w: L - 4, y0: 6, y1: 8, depth: .4, mull: 6, side: 'steel' }] : []; clad(L, G, 14, w); }); k.flat('roof', E, 14); sides(T, (L, i) => glazing(L, 14, 17.2, 3.2)); k.prism('steel', F, 17.2, 17.55, { bottom: true, top: false }); k.prism('panel', F, 17.55, 17.85, { cap: 'roof' });
    // Office wing behind it and the thin wedge that closes the site towards the park.
    const W = [[-5, -55], [6, -55], [8, -61.5], [16.6, -64], [20.4, -42], [23.9, -19.2], [6, -19.2], [6, -43.5], [-5, -43.5]]; sides(W, (L, i) => clad(L, G, 17.8, i > 0 && i < 5 && L > 8 ? [6.4, 10.6, 14.4].map((y) => ({ u: L / 2, w: L - 2, y0: y, y1: y + 1.5, depth: .35, mull: near ? Math.round(L / 3) : 0, side: 'steel' })) : [])); k.flat('roof', W, 17.8); k.prism('panel', rect(11, 9.3, .5, -38.85), G, 14.4, { cap: 'roof' });
    const V = [[-5.8, -119], [1.5, -119.2], [4.9, -104.1], [13, -63.1], [8, -61.5], [6, -55], [-5.8, -55]]; sides(V, (L, i) => { if (i < 3 || i === 6) clad(L, G, 12.1, [], L > 30 ? [L / 4, L / 2, L * 3 / 4] : []); }); k.flat('roof', V, 12.1);
    const X = [[-97.8, -80.4], [-91.6, -83], [-82.6, -84.8], [-76.8, -63.6], [-89, -66], [-102.7, -70.5]]; sides(X, (L, i) => { if (i !== 4) clad(L, G, 5.9); }); k.flat('roof', X, 5.9);
    // ---- Glazed restaurant under a curved canopy, on its terraces above the square.
    const A = [[-4.8, 1.2], [27.6, 1.2], [27.6, 13.8], [-4.8, 13.8]]; k.prism('concrete', A, G, 4.6, { cap: 'paving' }); const C = [[-3.6, 1.7], [13.6, 1.7], [13.6, 9.6], [5.4, 11.7], [-3.6, 12.6]]; sides(C, (L) => glazing(L, 4.6, 8.6, 2.2)); const R = [[-4.6, 1.3], [28, 1.3], [27.4, 4.2], [24, 7.4], [19.5, 9.8], [13.5, 11.6], [5.6, 13], [-4.6, 13.8]]; k.prism('steel', R, 8.6, 9.05, { bottom: true, cap: 'zinc' }); for (const [x, z] of [[17.5, 8.6], [22.5, 6.6], [25.8, 3.6]]) k.block('steel', [x, 6.6, z], [.26, 4, .26], { skip: 'bt' });
    k.prism('concrete', rect(27.6, 8.2, 10.8, 17.9), G, 2.5, { cap: 'paving' }); const flight = (x0, x1, z0, y0, y1, run) => { const n = near ? Math.round((y1 - y0) / .3) : 2, h = (y1 - y0) / n, d = run / n; for (let i = 0; i < n; i++) k.block('concrete', [(x0 + x1) / 2, (G + y1 - h * i) / 2, z0 + d * (i + .5)], [x1 - x0, y1 - h * i - G, d], { skip: 'bn' }); }; flight(3, 24, 22, G, 2.3, 3); flight(15, 24, 13.8, 2.5, 4.4, 4); for (const x of [2.6, 24.4]) k.block('concrete', [x, 1.9, 23.6], [.7, 2.4, 3.4]); k.block('concrete', [24.4, 3.7, 16], [.7, 2.4, 4.6]);
    if (near) { k.block('concrete', [4.8, 5.1, 13.4], [18.6, .9, .6]); }
    // ---- Medieval tower on the quay, with its ring of corbels and a tiled hat.
    k.within({ x: -101.2, z: 26.1, r: -10.5 * Math.PI / 180 }, () => {
      const t = rect(9, 11.4), up = rect(10.6, 13); sides(t, (L, i) => { const w = [[.5, 14.6, 1.7, 1.25], [.5, 9.4, 1.9, 1.2], ...(i % 2 ? [[.24, 14.4, 1.4, .7], [.24, 8.2, 1.7, .6]] : [])].map(([f, y0, h, ww]) => ({ u: L * f, w: ww, y0, y1: y0 + h, depth: .35, side: 'trim', mull: ww > 1 ? 1 : 0, bar: .07 })); k.wall('render', [0, 0], [L, 0], G, 19.4, w); if (near) { k.surround('trim', [0, 0], [L, 0], w, .2, .12, { jambs: true }); for (let y = 1.4, j = 0; y < 17.6; y += .95, j++) for (const s of [0, 1]) { const d = j % 2 ? 1.15 : .75; slab('trim', s ? L - d : 0, s ? L : d, y, y + .62, .12); } } const n = near ? Math.round(L / .95) : 0; for (let j = 0; j <= n && n; j++) for (const [y, d, h] of [[17.4, .22, .7], [18.1, .44, .65], [18.75, .66, .6]]) slab('trim', L * j / n - .2, L * j / n + .2, y, y + h, d); });
      sides(up, (L) => k.wall('render', [0, 0], [L, 0], 19.35, 20.3)); k.flat('trim', up, 19.35, false); k.within({ r: Math.PI / 2 }, () => k.roof('tile', 14.2, 11.8, 20.25, 2.3, { hip: 5.4, eave: true })); k.block('render', [-1.6, 22.7, 2.4], [1.1, 2.8, 1.5], { skip: 'b' });
    });
  }));
  return k.finish();
}
