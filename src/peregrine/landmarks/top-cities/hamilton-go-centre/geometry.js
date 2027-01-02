// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hamilton GO Centre, the former Toronto, Hamilton and Buffalo Railway station: a stepped Art Moderne block in pale limestone
// with a glazed slot and flagpole up its middle, low wings with rounded corners, the concourse and the platform canopy behind.
import { masonry, rect } from './hamilton-go-centre-parts.js';
import { SPEC, PALETTES } from './config.js';

const W = -9.4, E = 10.2, F = -9, B = 6.5, TOP = 19.9, TW = -4.6, TE = 5.4, TF = -10, TB = 1.5, HIGH = 24.4, LOW = 6.7;
const STOREYS = [[7.4, 8.9], [10.5, 12], [13.6, 15.1], [16.7, 18.2]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { frame: 'glass', pale: 'stone', steel: 'roof' } }), { near } = k;
  const rows = (us, w, list = STOREYS) => us.flatMap((u) => list.map(([y0, y1]) => ({ u, w, y0, y1, depth: .3 })));
  /** Window bars on a wall: one rail and a few posts per opening. */
  const bars = (a, c, list) => { if (!near) return; const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (const o of list) { const n = Math.max(1, Math.round(o.w / .85) - 1); for (let i = 1; i <= n; i++) k.quad('frame', [o.u - o.w / 2 + i * o.w / (n + 1) - .05, o.y0, .16], [o.u - o.w / 2 + i * o.w / (n + 1) + .05, o.y0, .16], [o.u - o.w / 2 + i * o.w / (n + 1) + .05, o.y1, .16], [o.u - o.w / 2 + i * o.w / (n + 1) - .05, o.y1, .16], [0, 0, -1]); k.quad('frame', [o.u - o.w / 2, (o.y0 + o.y1) / 2 - .04, .14], [o.u + o.w / 2, (o.y0 + o.y1) / 2 - .04, .14], [o.u + o.w / 2, (o.y0 + o.y1) / 2 + .04, .14], [o.u - o.w / 2, (o.y0 + o.y1) / 2 + .04, .14], [0, 0, -1]); } }); void L; };
  const face = (a, c, y0, y1, list = []) => { k.wall('stone', a, c, y0, y1, list); bars(a, c, list); };
  const cope = (ring, y) => { if (near) k.band('pale', ring, y - .35, y, .12); };

  k.within({ x: 5, z: -28, r: 18.4 * Math.PI / 180 }, () => {
    // ---- Main block: windows wrap every corner, four storeys above the wings.
    face([W, F], [TW, F], 0, TOP, rows([1.75], 2.7)); face([TE, F], [E, F], 0, TOP, rows([E - TE - 1.75], 2.7));
    face([E, F], [E, B], 0, TOP, rows([1.75, 7.75, 13.75], 2.7)); face([W, B], [W, F], 0, TOP, rows([1.75, 7.75, 13.75], 2.7));
    face([E, B], [W, B], 0, TOP, rows([1.75, 6.2, E - W - 6.2, E - W - 1.75], 2.5));
    k.flat('roof', rect(E - W, B - F, (W + E) / 2, (F + B) / 2), TOP - .5, true, [[...rect(TE - TW, TB - F, (TW + TE) / 2, (F + TB) / 2)].reverse()]);
    for (const [a, c] of [[[W + .35, F + .35], [TW, F + .35]], [[TE, F + .35], [E - .35, F + .35]], [[E - .35, F + .35], [E - .35, B - .35]], [[E - .35, B - .35], [W + .35, B - .35]], [[W + .35, B - .35], [W + .35, F + .35]]]) k.wall('stone', c, a, TOP - .5, TOP); // inside of the parapet
    const edge = (x0, z0, x1, z1) => k.flat('pale', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), TOP);
    edge(W, F, TW, F + .35); edge(TE, F, E, F + .35); edge(E - .35, F + .35, E, B); edge(W, F + .35, W + .35, B); edge(W + .35, B - .35, E - .35, B);

    // ---- Middle tower: a tall glazed slot between stone fins, a flagpole carried on carved brackets.
    const mid = (TW + TE) / 2, slot = { u: mid - TW, w: 2.8, y0: 3.9, y1: 18.2, depth: .55, keepDepth: true }, door = { u: mid - TW, w: 3.6, y0: 0, y1: 2.8, depth: .7, glass: 'frame' };
    k.wall('stone', [TW, TF], [TE, TF], 0, HIGH, [slot, door]);
    if (!near) for (const f of [-.5, .5]) k.quad('pale', [mid + f * .95 - .13, 3.9, TF + .05], [mid + f * .95 + .13, 3.9, TF + .05], [mid + f * .95 + .13, 18.2, TF + .05], [mid + f * .95 - .13, 18.2, TF + .05], [0, 0, -1]);
    for (const [x, d] of [[TW, -1], [TE, 1]]) { const p = [[x, F], [x, TF]], q = [[x, TB], [x, F]], o = (l) => (d < 0 ? l : [...l].reverse()); k.wall('stone', ...o(p), 0, HIGH); k.wall('stone', ...o(q), TOP - .5, HIGH); }
    k.wall('stone', [TE, TB], [TW, TB], TOP - .5, HIGH, near ? [{ u: 5, w: 1, y0: 20.6, y1: 23, depth: .25 }] : []);
    k.flat('roof', rect(TE - TW, TB - TF, mid, (TF + TB) / 2), HIGH); cope(rect(TE - TW, TB - TF, mid, (TF + TB) / 2), HIGH);
    if (near) {
      for (const f of [-.5, .5]) k.block('pale', [mid + f * .95, 11.05, TF + .22], [.22, 14.3, .5], { skip: 'sbt' });
      for (let i = 1; i < 9; i++) for (const f of [-1, 0, 1]) k.quad('frame', [mid + f * .95 - .34, 3.9 + i * 1.6, TF + .42], [mid + f * .95 + .34, 3.9 + i * 1.6, TF + .42], [mid + f * .95 + .34, 4.2 + i * 1.6, TF + .42], [mid + f * .95 - .34, 4.2 + i * 1.6, TF + .42], [0, 0, -1]);
      for (const y of [18.7, 20.4, 22.1, 23.9]) { k.block('pale', [mid, y, TF - .25], [2.9, .28, .5], { skip: 's' }); k.block('pale', [mid, y - .45, TF - .2], [.9, .62, .4], { skip: 's' }); }
    }
    k.lathe('steel', mid, TF - .62, [[.13, 18.5], [.12, 26], [.07, 31.4]], near ? 8 : 4); k.block('steel', [mid, 31.45, TF - .62], [.24, .24, .24], { skip: '' });
    if (near) for (const y of [18.7, 20.4, 22.1, 23.9]) k.block('steel', [mid, y, TF - .56], [.4, .2, .16], { skip: 's' });
    // rounded marquee over the doors
    { const n = near ? 12 : 6, pts = [[mid + 3.7, TF], [mid - 3.7, TF], ...Array.from({ length: n - 1 }, (_, i) => { const t = Math.PI + (i + 1) / n * Math.PI; return [mid + 3.7 * Math.cos(t), TF + 2.5 * Math.sin(t)]; })]; k.prism('pale', pts, 2.95, 3.4, { bottom: true }); }

    // ---- Two-storey wings, rounded towards the street, with ribbon windows round the curve.
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? W : E, x1 = s < 0 ? -17.3 : 18, f = -8.6, b = 5.4, r = 3, n = near ? 6 : 3, arc = Array.from({ length: n + 1 }, (_, i) => { const t = i / n * Math.PI / 2; return [x1 - s * r + s * r * Math.sin(t), f + r - r * Math.cos(t)]; });
      const go = (p, q, list, solid) => { const [a, c] = s > 0 ? [p, q] : [q, p]; if (solid) { for (const [y0, y1, m] of [[0, 1.2, 'stone'], [1.2, 2.6, 'glass'], [2.6, 4.2, 'stone'], [4.2, 5.6, 'glass'], [5.6, LOW, 'stone']]) k.wall(m, a, c, y0, y1); } else face(a, c, 0, LOW, list); };
      const L = Math.abs(x1 - s * r - x0), low = [[1.3, 2.5], [4.3, 5.5]], narrow = (len, m) => rows(Array.from({ length: m }, (_, i) => (i + .5) * len / m), .8, low);
      go([x0, f], arc[0], narrow(L, 4)); for (let i = 1; i <= n; i++) go(arc[i - 1], arc[i], [], true);
      go(arc[n], [x1, b], narrow(b - arc[n][1], 4)); go([x1, b], [x0, b], []);
      if (near) for (let i = 1; i < n; i += 2) for (const y of [1.9, 4.9]) k.block('frame', [arc[i][0], y, arc[i][1]], [.12, 1.4, .12], { skip: 'bt' });
      const ring = [[x0, f], ...arc, [x1, b], [x0, b]]; k.flat('roof', s > 0 ? ring : [...ring].reverse(), LOW);
      if (near) k.block('stone', [s < 0 ? -11.5 : 12.6, LOW + .5, 1], [2.6, 1, 2]);

      // concourse front along the railway, one storey, with a thin marquee
      const c0 = x1, c1 = s < 0 ? -34 : 35, m = 4, len = Math.abs(c1 - c0), [p, q] = s < 0 ? [[c1, 5.9], [c0, 5.9]] : [[c0, 5.9], [c1, 5.9]];
      k.wall('stone', p, q, 0, 6.3, Array.from({ length: m }, (_, i) => ({ u: (i + .5) * len / m, w: 2.6, y0: 0, y1: 2.7, depth: .4 }))); k.wall('stone', s < 0 ? [c1, 9.5] : [c1, 5.9], s < 0 ? [c1, 5.9] : [c1, 9.5], 0, 6.3); k.wall('stone', s < 0 ? [c0, 5.4] : [c0, 5.9], s < 0 ? [c0, 5.9] : [c0, 5.4], 0, 6.3);
      k.flat('roof', rect(len, 3.6, (c0 + c1) / 2, 7.7), 6.3); k.wall('stone', [Math.max(c0, c1), 9.5], [Math.min(c0, c1), 9.5], 5, 6.3); k.block('pale', [(c0 + c1) / 2, 3.3, 5.05], [len - .4, .35, 1.7], { skip: 's' });
    }
    // roof of the strip between the wings and the platform
    k.flat('roof', rect(35.3, 4.1, .35, 7.45), 6.3); k.wall('stone', [18, 9.5], [-17.3, 9.5], 5, 6.3);

    // ---- Island platform and its long flat canopy.
    k.prism('stone', rect(70, 9.5, .5, 14.25), 0, 5, { cap: 'roof' });
    k.block('pale', [.5, 8.85, 13.9], [74, .4, 9.4], { skip: '' });
    for (let i = 0; i < (near ? 10 : 4); i++) { const x = near ? -33 + i * 7.45 : -30 + i * 20.3; k.block('steel', [x, 6.8, 14], [.35, 3.7, .35], { skip: 'bt' }); if (near) k.block('steel', [x, 8.5, 14], [.3, .3, 7.6], { skip: 't' }); }
  });
  return k.finish();
}
