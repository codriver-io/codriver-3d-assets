// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle } from './passerelle-palais-de-justice-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';

// Bridge frame: origin at the mast, +X along the deck to the east bank, +Z downstream. y = 0 is quay level, 6.3 m above the Saône.
const WEST = -126.7, CREST = -61, HALF = 2.1, STAYS = [-26, -50, -75, -104], TOP = SPEC.height;
/** Walking surface: the parabola measured on LiDAR, 2.4 m between crest and mast. */
export const deckY = (x) => 3.02 - 6.37e-4 * (x - CREST) ** 2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shade: 'steel', lamp: 'rail' } }), { near } = k;
  const N = near ? 48 : 20, xs = Array.from({ length: N + 1 }, (_, i) => WEST + (i / N) * (-.9 - WEST));
  /** Straight bar between two points, `n`-sided; its ends are buried in what it joins. */
  function bar(mat, a, b, r, n = near ? 6 : 3) {
    const d = [0, 1, 2].map((i) => b[i] - a[i]), L = Math.hypot(...d), u = d.map((v) => v / L), h = Math.hypot(u[0], u[2]) || 1, s = [-u[2] / h, 0, u[0] / h], w = [u[1] * s[2], u[2] * s[0] - u[0] * s[2], -u[1] * s[0]];
    const e = (i) => { const t = (i / n) * Math.PI * 2; return [0, 1, 2].map((j) => s[j] * Math.cos(t) + w[j] * Math.sin(t)); }, at = (p, q) => p.map((v, j) => v + q[j] * r);
    for (let i = 0; i < n; i++) { const p = e(i), q = e(i + 1); k.smooth(mat, [at(a, p), at(a, q), at(b, q), at(b, p)], [p, q, q, p]); }
  }

  k.within({ x: 59.6, z: 14, r: .2639 }, () => {
    // ---- Deck: pale edge beam over a red box that narrows downward and thins out toward the banks.
    const cut = (x) => { const y = deckY(x), low = Math.max(-.9, y - 1.75 + .5 * Math.max(0, (CREST - x) / 66)); return { y, low, mid: Math.max(low + .2, y - .42), t: HALF - .1 - .62 * Math.min(1, (y - .42 - low) / 1.3) }; };
    const v = (x, y, z) => [x, y, z];
    for (let i = 0; i < N; i++) {
      const a = xs[i], b = xs[i + 1], p = cut(a), q = cut(b);
      k.quad('walk', v(a, p.y, -HALF), v(b, q.y, -HALF), v(b, q.y, HALF), v(a, p.y, HALF), [0, 1, 0]);
      for (const s of [-1, 1]) {
        k.quad('concrete', v(a, p.y, s * HALF), v(b, q.y, s * HALF), v(b, q.y, s * 2.4), v(a, p.y, s * 2.4), [0, 1, 0]);
        k.quad('concrete', v(a, p.y, s * 2.4), v(b, q.y, s * 2.4), v(b, q.mid, s * 2.4), v(a, p.mid, s * 2.4), [0, 0, s]);
        k.quad('shade', v(a, p.mid, s * 2.4), v(b, q.mid, s * 2.4), v(b, q.mid, s * (HALF - .1)), v(a, p.mid, s * (HALF - .1)), [0, -1, 0]);
        k.quad('steel', v(a, p.mid, s * (HALF - .1)), v(b, q.mid, s * (HALF - .1)), v(b, q.low, s * q.t), v(a, p.low, s * p.t), [0, -.4, s]);
      }
      k.quad('shade', v(a, p.low, -p.t), v(b, q.low, -q.t), v(b, q.low, q.t), v(a, p.low, p.t), [0, -1, 0]);
    }
    // West end: the deck lands on a concrete seat at the quay's edge.
    k.block('concrete', [WEST + .55, -.36, 0], [1.4, 1.08, 6.2], { skip: 'b' });

    // ---- Parapets: close vertical bars under a broad cream handrail with a light line inside it.
    const M = near ? 63 : 22;
    for (let i = 0; i < M; i++) {
      const a = WEST + (i / M) * (-1.4 - WEST), b = WEST + ((i + 1) / M) * (-1.4 - WEST), ya = deckY(a), yb = deckY(b), out = 2.42;
      for (const s of [-1, 1]) {
        const z0 = s * 2.12, z1 = s * out, h0 = .98, h1 = 1.12;
        k.quad('rail', v(a, ya + h1, z0), v(b, yb + h1, z0), v(b, yb + h1, z1), v(a, ya + h1, z1), [0, 1, 0]);
        k.quad('rail', v(a, ya + h0, z1), v(b, yb + h0, z1), v(b, yb + h1, z1), v(a, ya + h1, z1), [0, 0, s]);
        k.quad('lamp', v(a, ya + h0, z0), v(b, yb + h0, z0), v(b, yb + h1, z0), v(a, ya + h1, z0), [0, 0, -s]);
        k.quad('rail', v(a, ya + h0, z0), v(b, yb + h0, z0), v(b, yb + h0, z1), v(a, ya + h0, z1), [0, -1, 0]);
        const bars = near ? 6 : 1;
        for (let j = 0; j < bars; j++) { const x = a + ((j + .5) / bars) * (b - a), y = deckY(x), w = near ? (j ? .045 : .09) : .16, z = s * 2.26; if (near) { k.block('rail', [x, y + h0 / 2, z], [w * 2, h0 + .1, j ? .08 : .2], { skip: 'bt' }); continue; } for (const d of [-1, 1]) { const q = z + d * .04; k.quad('rail', v(x - w, y, q), v(x + w, y, q), v(x + w, y + h0, q), v(x - w, y + h0, q), [0, 0, d]); } }
      }
    }

    // ---- Mast: an inverted Y of faceted red steel on two pointed concrete feet either side of the deck.
    const hex = (cx, cz, lx, lz) => [[cx - lx, cz], [cx - lx * .55, cz - lz], [cx + lx * .55, cz - lz], [cx + lx, cz], [cx + lx * .55, cz + lz], [cx - lx * .55, cz + lz]];
    const FOOT = 1.95, JOIN = 13.2, STEM = 15;
    for (const s of [-1, 1]) {
      const plan = (g) => [[-1.15 - g, s * 2.5], [-1.15 - g, s * (4.3 + g)], [0, s * (5.3 + g * 1.4)], [1.15 + g, s * (4.3 + g)], [1.15 + g, s * 2.5]];
      k.loft('concrete', plan(.35), -.9, plan(0), FOOT); k.flat('concrete', plan(0), FOOT);
      k.loft('steel', hex(0, s * 3.62, 1.05, .92), FOOT, hex(0, s * .62, .92, .78), JOIN); k.loft('steel', hex(0, s * .62, .92, .78), JOIN, hex(0, s * .16, .88, .78), STEM);
    }
    k.loft('steel', hex(0, 0, .88, .94), STEM, hex(0, 0, .56, .6), TOP); k.flat('steel', hex(0, 0, .56, .6), TOP);

    // ---- Stays: four pairs over the river, two pairs back to the anchorage on the quay.
    const r = near ? .09 : .16, head = (i) => TOP - .75 - i * .42;
    STAYS.forEach((x, i) => {
      const y = deckY(x), h = head(STAYS.length - 1 - i);
      for (const s of [-1, 1]) {
        bar('cable', [x, y - .1, s * 2.72], [-.42, h, s * .34], r);
        k.block('concrete', [x, y - .24, s * 2.6], [near ? .62 : .9, .34, .55], { skip: '' });
        if (near) bar('cable', [x + .25, y - .02, s * 2.72], [x + 1.9 * Math.cos(.5), y - .02 + 1.9 * (h - y) / Math.hypot(x, h - y), s * 2.67], .1);
      }
      if (near) k.block('cable', [-.62, h, 0], [.5, .26, 1.1], { skip: '' });
    });
    if (!near) k.block('cable', [-.6, head(1.5), 0], [.5, 1.5, 1], { skip: '' });
    for (const i of [0, 1]) for (const s of [-1, 1]) { const e = [38 - i * 1.2, 1.75, s * .95]; k.block('concrete', e, [.7, .7, .7], { skip: '' }); bar('cable', e, [.42, head(i * 1.6 + .3), s * .34], r * 1.3); }
    if (near) for (const i of [0, 1]) k.block('cable', [.62, head(i * 1.6 + .3), 0], [.5, .3, 1.1], { skip: '' });

    // Anchorage carved as a dark sculpture: a low mound of folded facets the stays run into.
    const c = [38.7, 0], lump = (rx, rz, tw, jag) => circle(1, near ? 11 : 7, 0, 0, tw).map(([a, b], i) => { const w = 1 + jag * Math.sin(i * 2.7 + 1); return [c[0] + a * rx * w, c[1] + b * rz * w]; });
    const steps = [[lump(3, 2.7, 0, .1), 0], [lump(2.9, 2.5, .12, .16), 1], [lump(2, 1.8, .3, .2), 2], [lump(.8, .7, .45, .1), 2.6]];
    for (let i = 0; i < 3; i++) k.loft('bronze', steps[i][0], steps[i][1], steps[i + 1][0], steps[i + 1][1]); k.flat('bronze', ...steps[3]);
  });

  // ---- East landing in map axes: a ramp straight on to quai Saint-Antoine and stairs down to the right.
  const arm = (a0, a1, b0, b1, y0, y1, sides) => {
    const p = (q, y) => [q[0], y, q[1]], low = -.9; k.quad('walk', p(a0, y0), p(a1, y1), p(b1, y1), p(b0, y0), [0, 1, 0]);
    for (const [f, t, g] of [[a0, a1, b0], [b0, b1, a0]]) {
      const L = Math.hypot(t[0] - f[0], t[1] - f[1]), n = [(t[1] - f[1]) / L, -(t[0] - f[0]) / L], s = (g[0] - f[0]) * n[0] + (g[1] - f[1]) * n[1] > 0 ? -1 : 1, o = [n[0] * s, 0, n[1] * s], i = o.map((w) => -w), I = (q) => [q[0] - o[0] * .4, q[1] - o[2] * .4], h = sides.includes(f === a0 ? 'a' : 'b') ? 1 : 0;
      k.quad('concrete', p(f, low), p(t, low), p(t, y1 + h), p(f, y0 + h), o); if (!h) continue;
      k.quad('concrete', p(I(f), y0), p(I(t), y1), p(I(t), y1 + h), p(I(f), y0 + h), i); k.quad('concrete', p(f, y0 + h), p(t, y1 + h), p(I(t), y1 + h), p(I(f), y0 + h), [0, 1, 0]);
      const e = [t[0] - f[0], 0, t[1] - f[1]]; for (const [q, y, d] of [[f, y0, -1], [t, y1, 1]]) k.quad('concrete', p(q, y), p(I(q), y), p(I(q), y + h), p(q, y + h), e.map((w) => w * d));
    }
  };
  const A0 = [60.4, 11.9], A1 = [77.9, 11.9], B0 = [63.4, 15.9], B1 = [77.2, 16], C0 = [58.9, 16.4], C1 = [73.7, 24.9], E1 = [75.5, 21.9];
  arm(A0, A1, B0, B1, .62, .08, 'ab'); arm(C0, C1, B0, E1, .62, .04, 'ab');
  k.poly('walk', [[59.35, .62, 11.5], [A0[0], .62, A0[1]], [B0[0], .62, B0[1]], [C0[0], .62, C0[1]], [58.1, .62, 16.1]], [0, 1, 0]);
  if (near) { k.block('concrete', [63.5, 1.15, 15.9], [1.2, 1.1, 1.2], { r: .26 }); k.within({ x: 63.5, z: 15.9, r: .26 }, () => k.spire('concrete', [[-.8, -.8], [.8, -.8], [.8, .8], [-.8, .8]], 1.7, 2.2)); }
  return k.finish();
}
