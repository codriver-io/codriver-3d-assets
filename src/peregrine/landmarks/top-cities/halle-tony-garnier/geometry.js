// Halle Tony Garnier: eleven stepped roofs between two stepped gables, seven arched windows a gable, ochre stone panels in a concrete frame.
import { bays, circle, masonry } from './halle-tony-garnier-parts.js';
import { PALETTES, SPEC } from './config.js';

const HALF = 107.2; // half length
const B = [0, 4.5, 11.9, 19.2, 26.5, 33.8, 40.6]; // roof steps from the axis out
const ROOF = [[23.9, 23.6], [21, 20.6], [18.1, 17.7], [15.1, 14.7], [12.1, 11.7], [9.1, 8.6]]; // height at the inner and outer edge of each step
const PARAPET = [24.6, 21.5, 18.5, 15.5, 12.4, 9.5];
const WINDOW = [[0, 4.9, 19.2], [8.2, 5, 16.2], [15.55, 5, 13.2], [22.85, 5, 10.2], [30.15, 5, 7.3]]; // centre, width, head

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { mull: 'frame', cap: 'frame', seam: 'roof' } }), { near } = k;
  k.within({ x: -3.27, z: 7.5, r: 2.14 * Math.PI / 180 }, () => {
    // Roofs and the glazed risers between them.
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
      const [yi, yo] = ROOF[i], x0 = s * B[i], x1 = s * B[i + 1], z = HALF - 1;
      k.quad('roof', [x0, yi, -z], [x1, yo, -z], [x1, yo, z], [x0, yi, z], [0, 1, 0]);
      if (i === 5) continue;
      const lo = ROOF[i + 1][0], a = s < 0 ? [x1, z] : [x1, -z], c = s < 0 ? [x1, -z] : [x1, z], n = near ? 40 : 16;
      k.wall('frame', a, c, lo, yo, bays(n, 0, 2 * z, { w: 2 * z / n - .7, y0: lo + .5, y1: yo - .45, depth: .2, glass: 'clere' }));
    }
    if (near) for (let j = 1; j < 11; j++) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -HALF + (j * 2 * HALF) / 11, up = .22; k.quad('seam', [s * B[i], ROOF[i][0] + up, z - .3], [s * B[i + 1], ROOF[i][1] + up, z - .3], [s * B[i + 1], ROOF[i][1] + up, z + .3], [s * B[i], ROOF[i][0] + up, z + .3], [0, 1, 0]); }

    for (const end of [0, Math.PI]) k.within({ r: end }, () => gable());
    // Long sides: a bay every 6.7 m, high windows over stone panels, and two low wings on each side.
    for (const s of [-1, 1]) {
      const wings = s < 0 ? [[-76.4, -16.2], [13.5, 73.8]] : [[-73.4, -13.2], [16.5, 76.8]], X = s * B[6], a = s < 0 ? [X, HALF] : [X, -HALF], c = s < 0 ? [X, -HALF] : [X, HALF], n = 32, o = [], open = (z) => !wings.some(([p, q]) => z > p - 2 && z < q + 2);
      for (let i = 0; i < n; i++) { const u = ((i + .5) * 2 * HALF) / n, z = s < 0 ? HALF - u : -HALF + u; o.push({ u, w: 5.9, y0: 5, y1: 8, depth: .4, mull: 4, bar: .08, side: 'mull', glass: 'glass' }); if (open(z)) o.push({ u, w: 5.5, y0: .5, y1: 4.3, depth: .3, glass: i % 3 ? 'stone' : 'door' }); }
      k.wall('frame', a, c, 0, 8.6, o);
      for (const [p, q] of wings) {
        const W = 4.4, xi = X, xo = X + s * W, len = q - p, m = 10, w = bays(m, 0, len, { w: 3.6, y0: 1.5, y1: 3.4, depth: .3, glass: 'glass', mull: 2, side: 'mull', bar: .07 });
        if (s < 0) { k.wall('frame', [xo, q], [xo, p], 0, 4.1, w); k.wall('frame', [xo, p], [xi, p], 0, 4.1); k.wall('frame', [xi, q], [xo, q], 0, 4.1); } else { k.wall('frame', [xo, p], [xo, q], 0, 4.1, w); k.wall('frame', [xi, p], [xo, p], 0, 4.1); k.wall('frame', [xo, q], [xi, q], 0, 4.1); }
        k.block('frame', [X + s * (W + .5) / 2, 4.3, (p + q) / 2], [W + .5, .4, len + 1], { skip: near ? (s < 0 ? 'e' : 'w') : (s < 0 ? 'eb' : 'wb'), cap: 'roof' });
      }
    }
    // Corner towers, square and set at 45°, stone fields and small lights in a pale frame.
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const ring = circle(2.1, 4, x * 41.7, z * (HALF + .4)); k.walls('frame', ring, 0, 12.2, (_, len) => [{ u: len / 2, w: 1.9, y0: 8.7, y1: 11.6, depth: .2, glass: 'stone' }, { u: len / 2, w: 2.3, y0: 2.9, y1: 4.3, depth: .12, glass: 'stone' }, { u: len / 2, w: .9, y0: 5.2, y1: 6.6, depth: .3, glass: 'glass' }]); k.band('cap', ring, 12.2, 12.65, .35, { solid: true, lid: true, under: true }); }
  });

  /** One gable, drawn facing north at z = -HALF. */
  function gable() {
    const z = -HALF, L = 2 * B[6], a = [-B[6], z], c = [B[6], z], U = (x) => x + B[6], top = [];
    // Stepped outline, from the right foot round to the left.
    for (let i = 5; i >= 0; i--) top.push([U(B[i + 1]), PARAPET[i]], [U(i ? B[i] : 0), PARAPET[i]]); top.pop();
    for (let i = 0; i < 6; i++) { if (i) top.push([U(-B[i]), PARAPET[i]]); top.push([U(-B[i + 1]), PARAPET[i]]); }
    const o = [];
    for (const s of [-1, 1]) WINDOW.forEach(([x, w, head], i) => {
      if (!i && s < 0) return;
      o.push({ u: U(s * x), w, y0: 5.2, y1: head, arch: i < 4 ? 1.1 : .8, depth: .7, mull: 4, bar: .07, side: near ? 'mull' : 'frame', steps: near ? 8 : 3 });
      // A blue door and stone panels under the middle windows, which the low wings leave free.
      if (i < 2) o.push({ u: U(s * x), w: 2.6, y0: 0, y1: 3.6, depth: .4, glass: 'door' });
      // Upright stone panels in the frieze over every window.
      const n = 3, x0 = i ? B[i] : -B[1], x1 = B[i + 1], P = 2, y0 = head + 1.15, y1 = PARAPET[i] - .75;
      for (let j = 0; j < n; j++) o.push({ u: U(s * ((x0 + x1) / 2 + (j - 1) * P)), w: 1.5, y0, y1, depth: .2, glass: 'stone' });
      // Stone fields either side of the window, down to its sill.
      const g = (x1 - x0 - w) / 2 - .75; if (g > .3) for (const e of [-1, 1]) for (let y = 5.6; y + 1.7 < head - 1; y += near ? 2.2 : 40) o.push({ u: U(s * (x + e * (w / 2 + .35 + g / 2))), w: g, y0: y, y1: near ? y + 1.75 : head - 1.4, depth: .15, glass: 'stone' });
    });
    for (const s of [-1, 1]) for (const [y0, y1] of [[4, 5.8]]) o.push({ u: U(s * 36.6), w: 4.6, y0, y1, depth: .2, glass: 'stone' }, ...[-1.75, 0, 1.75].map((e) => ({ u: U(s * 36.6 + e), w: 1.2, y0: 6.7, y1: 8.6, depth: .2, glass: 'stone' })), { u: U(s * 36.6), w: 3, y0: 0, y1: 3.2, depth: .4, glass: 'door' });
    k.wall('frame', a, c, 0, PARAPET[5], o, { top: top.slice(0) });
    // Pale dressed stone: a flat arch over every window and a course under every frieze.
    if (near) for (const s of [-1, 1]) WINDOW.forEach(([x, w, head], i) => {
      const x0 = i ? B[i] : 0, x1 = B[i + 1], q = z - .3; if (i || s > 0) k.block('seam', [i ? s * (x0 + x1) / 2 : 0, head + .85, z - .15], [i ? x1 - x0 - 1 : 2 * x1 - 1, .28, .3], { skip: 's' });
      if (!i && s < 0) return;
      const h = i < 4 ? 1.1 : .8, r = (w * w / 4 + h * h) / (2 * h), a = Math.asin(w / 2 / r), p = (j, d) => { const t = -a + 2 * a * j / 8; return [s * x + Math.sin(t) * (r + d), head - r + Math.cos(t) * (r + d), q]; };
      for (let j = 0; j < 8; j++) { k.quad('seam', p(j, 0), p(j + 1, 0), p(j + 1, .5), p(j, .5), [0, 0, -1]); const m = -a + 2 * a * (j + .5) / 8; for (const [d, e] of [[0, -1], [.5, 1]]) { const u = p(j, d), v = p(j + 1, d); k.quad('seam', u, v, [v[0], v[1], z], [u[0], u[1], z], [e * Math.sin(m), e * Math.cos(m), 0]); } }
    });
    // Parapet: coping on every step, its ends, and the back of the wall above the roofs.
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
      const x0 = i ? B[i] : 0, x1 = B[i + 1], y = PARAPET[i], back = z + 1, [ri, ro] = ROOF[i];
      if (i || s > 0) { const w = i ? x1 - x0 + .25 : 2 * x1 + .5, x = i ? s * ((x0 + x1) / 2 + .125) : 0; k.block('cap', [x, y + .15, z + .42], [w, .35, 1.6], { skip: near ? '' : 'bs' }); }
      k.quad('stone', [s * x0, ri, back], [s * x1, ro, back], [s * x1, y, back], [s * x0, y, back], [0, 0, 1]);
      const next = i < 5 ? PARAPET[i + 1] : 0; k.quad('frame', [s * x1, next, z], [s * x1, next, back], [s * x1, y, back], [s * x1, y, z], [s, 0, 0]);
    }
    // Buttresses between the windows, each with a sloped dark cap.
    for (const s of [-1, 1]) for (let i = 1; i < 6; i++) { const h = [0, 17.4, 14.5, 11.5, 8.6, 6.4][i], x = s * B[i]; k.block('frame', [x, h / 2, z - .6], [.95, h, 1.2], { skip: 'bst' }); k.block('cap', [x, h + .35, z - .65], [1.3, .7, 1.3], { skip: near ? 's' : 'bs' }); }
    // Low wings with a flat projecting slab.
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? -32.5 : 10.8, x1 = s < 0 ? -10.8 : 32.5, zf = z - 4.6, n = 7, w = bays(n, 0, x1 - x0, { w: 1.7, y0: 1.2, y1: 3.2, depth: .3, glass: 'glass' }).map((q, i) => (i % 3 === 1 ? { ...q, w: 1.9, y0: 0, glass: 'door' } : q));
      k.wall('seam', [x0, zf], [x1, zf], 0, 4.1, w); k.wall('seam', [x0, z], [x0, zf], 0, 4.1); k.wall('seam', [x1, zf], [x1, z], 0, 4.1);
      k.block('frame', [(x0 + x1) / 2, 4.35, z - 2.6], [x1 - x0 + 1, .5, 5.2], { skip: near ? 's' : 'bs' });
    }
  }
  return k.finish();
}
