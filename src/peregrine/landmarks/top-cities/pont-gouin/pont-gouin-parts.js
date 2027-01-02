// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Shared shapes of a road bridge set out along its profile: swept sections, wall piers, rails, lamps and paint.
// Station s runs along the mapped centreline, d across it (+ to the right of travel), y up from the flat datum.
// Faces are flat shaded and emitted once, outward. `lift` 1 travels with the fitted deck, 0 stays on the ground.
import { BufferGeometry, Float32BufferAttribute } from 'three';
import { bridgeBuilder } from '../../asset-geometry.js';

export function roadKit(p, detail) {
  const near = detail === 'near', b = bridgeBuilder(p, detail), at = (s, d, y) => { const q = p.bridgePoint(s, d, y); return [q.x, q.y, q.z]; };
  const buffers = new Map(), H = p.deckHeight;
  /** Flat quad or triangle, turned to face `hint` (a vector in x, y, z). */
  function face(mat, pts, hint, lift = 1) {
    const [a, c, e] = pts, u = [0, 1, 2].map((i) => c[i] - a[i]), v = [0, 1, 2].map((i) => (pts[3] || e)[i] - a[i]), w = [0, 1, 2].map((i) => e[i] - a[i]);
    const cr = (m, n) => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]];
    let n = cr(u, w); const n2 = pts[3] ? cr(w, v) : [0, 0, 0]; n = n.map((q, i) => q + n2[i]); const l = Math.hypot(...n); if (l < 1e-7) return; n = n.map((q) => q / l);
    const order = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0; if (order) n = n.map((q) => -q);
    const list = order ? [...pts].reverse() : pts, key = typeof lift === 'number' ? `${mat}|${lift}` : `${mat}|f`;
    if (!buffers.has(key)) buffers.set(key, { mat, pos: [], nor: [], lift: [], ix: [] });
    const o = buffers.get(key), base = o.pos.length / 3;
    for (const q of list) { o.pos.push(...q); o.nor.push(...n); o.lift.push(typeof lift === 'function' ? lift(q[1]) : lift); }
    o.ix.push(base, base + 1, base + 2); if (list.length === 4) o.ix.push(base, base + 2, base + 3);
  }
  /** Stations from s0 to s1: every bend of the line, plus even steps where the deck climbs or the section changes. */
  function stations(s0, s1, step = near ? 8 : 24, extra = []) {
    const set = new Set([s0, s1]), n = Math.max(1, Math.round((s1 - s0) / step)); for (let i = 1; i < n; i++) set.add(s0 + (s1 - s0) * i / n);
    for (const q of p.ALIGNMENT) if (q.s > s0 + .5 && q.s < s1 - .5) set.add(q.s); for (const s of [...extra, ...(p.EXTRA || [])]) if (s > s0 && s < s1) set.add(s);
    const list = [...set].sort((x, y) => x - y); return list.filter((s, i) => !i || s - list[i - 1] > .3 || s === s1);
  }
  /**
   * Sweep a section along the line. `sec(s)` answers [[d, y], …], a closed outline (y absolute).
   * `skip`: indexes of edges not to draw; `caps`: close the ends; `open`: a chain, not a loop, facing up.
   */
  function sweep(mat, s0, s1, sec, { step, extra, skip = [], caps = true, open = false, lift = 1 } = {}) {
    const list = stations(s0, s1, step, extra), rows = list.map((s) => ({ s, pts: sec(s) })), n = rows[0].pts.length;
    const mid = (r) => [r.pts.reduce((q, v) => q + v[0], 0) / n, r.pts.reduce((q, v) => q + v[1], 0) / n];
    for (let i = 1; i < rows.length; i++) for (let k = 0; k < (open ? n - 1 : n); k++) {
      if (skip.includes(k)) continue; const j = (k + 1) % n, A = rows[i - 1], Z = rows[i], [a, c] = [A.pts[k], A.pts[j]], [e, f] = [Z.pts[j], Z.pts[k]];
      const m = mid(A), md = (a[0] + c[0]) / 2 - m[0], my = (a[1] + c[1]) / 2 - m[1]; let nd = c[1] - a[1], ny = -(c[0] - a[0]); if (nd * md + ny * my < 0) { nd = -nd; ny = -ny; }
      const q = p.bridgePoint((A.s + Z.s) / 2, 0, 0), hint = open ? [0, 1, 0] : [-q.tz * nd, ny, q.tx * nd];
      face(mat, [at(A.s, ...a), at(A.s, ...c), at(Z.s, ...e), at(Z.s, ...f)], hint, lift);
    }
    if (caps && !open) for (const [r, sign] of [[rows[0], -1], [rows.at(-1), 1]]) { const q = p.bridgePoint(r.s, 0, 0), h = [q.tx * sign, 0, q.tz * sign]; for (let k = 1; k < n - 1; k++) face(mat, [at(r.s, ...r.pts[0]), at(r.s, ...r.pts[k]), at(r.s, ...r.pts[k + 1])], h, lift); }
  }
  /** Offsets may be numbers or functions of the station. */
  const val = (v, s) => (typeof v === 'function' ? v(s) : v);
  /** Flat ribbon on the deck, `up` metres over the road surface. */
  const strip = (mat, s0, s1, l, r, up, opt = {}) => sweep(mat, s0, s1, (s) => [[typeof l === 'function' ? l(s) : l, H(s) + up], [typeof r === 'function' ? r(s) : r, H(s) + up]], { open: true, ...opt });
  /** Rectangular bar along the deck between offsets d0..d1 and heights over the deck. */
  const bar = (mat, s0, s1, d0, d1, y0, y1, opt = {}) => sweep(mat, s0, s1, (s) => [[val(d0, s), H(s) + y0], [val(d1, s), H(s) + y0], [val(d1, s), H(s) + y1], [val(d0, s), H(s) + y1]], opt);
  /** Solid between two outlines of [along, across] offsets about station s: a pier, plinth, cap or tower leg. */
  function solid(mat, s, foot, y0, head, y1, { top = true, bottom = false, lift } = {}) {
    const n = foot.length, q = p.bridgePoint(s, 0, 0), P = ([u, d], y) => [q.x + q.tx * u - q.tz * d, y, q.z + q.tz * u + q.tx * d], F = foot.map((v) => P(v, y0)), T = head.map((v) => P(v, y1));
    const w = lift ?? ((y) => Math.max(0, Math.min(1, y / Math.max(1, y1)))), c = [0, 2].map((i) => F.reduce((m, v) => m + v[i], 0) / n);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, ex = F[j][0] - F[i][0] || T[j][0] - T[i][0], ez = F[j][2] - F[i][2] || T[j][2] - T[i][2]; let h = [ez, 0, -ex]; const mx = (F[i][0] + F[j][0]) / 2 - c[0], mz = (F[i][2] + F[j][2]) / 2 - c[1]; if (h[0] * mx + h[2] * mz < 0) h = h.map((v) => -v); face(mat, [F[i], F[j], T[j], T[i]], h, w); }
    for (const [on, ring, h] of [[top, T, [0, 1, 0]], [bottom, F, [0, -1, 0]]]) if (on) for (let i = 1; i < n - 1; i++) face(mat, [ring[0], ring[i], ring[i + 1]], h, w);
  }
  const rect = (l, w, d = 0) => [[-l / 2, d - w / 2], [l / 2, d - w / 2], [l / 2, d + w / 2], [-l / 2, d + w / 2]];
  /** Upright box standing at (s, d). */
  const post = (mat, s, d, y0, y1, l, w, opt = {}) => solid(mat, s, rect(l, w, d), y0, rect(l, w, d), y1, { lift: 1, ...opt });
  /** Rail line: bars [height, thickness] over posts every `every` metres. */
  function rail(mat, s0, s1, d, { bars = [[1.1, .14], [.6, .1]], every = 4, top = 1.1, w = .14 } = {}) {
    for (const [y, t] of near ? bars : [bars[0]]) bar(mat, s0, s1, (s) => val(d, s) - (near ? w / 2 : w * .8), (s) => val(d, s) + (near ? w / 2 : w * .8), y - (near ? t : t * 1.6), y, { step: near ? 24 : 48 });
    const n = Math.max(1, Math.round((s1 - s0) / (near ? every : every * 6))); for (let i = 0; i <= n; i++) { const s = s0 + .15 + (s1 - s0 - .3) * i / n; post(mat, s, val(d, s), H(s) - .05, H(s) + top - .02, near ? .14 : .24, near ? .14 : .24, { top: false }); }
  }
  /** Lamp post whose arm bends over the road by `arm` metres (sign gives the side); `bend`: its line as [share of the arm, metres above h]. */
  function lamp(s, d, h, arm, { mat = 'pole', head = 'lamp', bend = [[0, -1.4], [.1, -.5], [.38, -.04], [1, 0]] } = {}) {
    const y = H(s), t = near ? .16 : .3, pts = bend.map(([u, v]) => [d + arm * u, y + h + v]), last = pts.at(-1); post(mat, s, d, y, pts[0][1], t, t, { top: false });
    const nor = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [-(c[1] - a[1]) / l * t / 2, (c[0] - a[0]) / l * t / 2]; }), q = p.bridgePoint(s, 0, 0);
    for (let i = 1; i < pts.length; i++) {
      const P = (e, j, z) => at(s + e * t / 2, pts[j][0] + nor[j][0] * z, pts[j][1] + nor[j][1] * z), k = nor[i];
      for (const z of [-1, 1]) face(mat, [P(-1, i - 1, z), P(1, i - 1, z), P(1, i, z), P(-1, i, z)], [-q.tz * k[0] * z, k[1] * z, q.tx * k[0] * z]);
      for (const e of [-1, 1]) face(mat, [P(e, i - 1, -1), P(e, i, -1), P(e, i, 1), P(e, i - 1, 1)], [q.tx * e, 0, q.tz * e]);
    }
    { const j = pts.length - 1, P = (e, z) => at(s + e * t / 2, last[0] + nor[j][0] * z, last[1] + nor[j][1] * z), w = Math.sign(arm); face(mat, [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], [-q.tz * w, 0, q.tx * w]); }
    const v = last[1] - y; bar(head, s - .16, s + .16, last[0] - .45, last[0] + .45, v - .2, v - .04, { step: 50 });
  }
  /** Pavement between edge functions, a solid carriageway slab `t` thick. */
  const pavement = (mat, s0, s1, l, r, t = .12, opt = {}) => sweep(mat, s0, s1, (s) => [[val(l, s), H(s) - t], [val(r, s), H(s) - t], [val(r, s), H(s)], [val(l, s), H(s)]], { skip: [0], ...opt });
  /** Approach on a flat map: side walls to the ground while the deck is low, wall piers under it once it is high. */
  function approach(s0, s1, d0, d1, { mat = 'concrete', depth = 1.3, wall = 3.4, every = 24, pier = [1.4, .8] } = {}) {
    sweep(mat, s0, s1, (s) => { const h = H(s), y = h - Math.min(.55, .15 + h / 2), lo = y - depth < wall - depth ? -.2 : y - depth, l = val(d0, s), r = val(d1, s); return [[l, Math.min(lo, y)], [r, Math.min(lo, y)], [r, y], [l, y]]; }, { skip: [], step: near ? 8 : 16, lift: (y) => Math.min(1, y / wall) });
    const n = Math.max(1, Math.floor((s1 - s0) / every)); for (let i = 1; i < n; i++) { const s = s0 + (s1 - s0) * i / n, y = H(s) - depth; if (y > wall - depth + .4) { const l = val(d0, s), r = val(d1, s), foot = rect(pier[0], (r - l) * pier[1], (l + r) / 2); solid(mat, s, foot, 0, foot, y, { top: false }); } }
  }
  function finish() {
    for (const { mat, pos, nor, lift, ix } of buffers.values()) { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setIndex(ix); b.put(g, mat); g.setAttribute('bridgeLift', new Float32BufferAttribute(lift, 1)); }
    return b.finish();
  }
  return { near, at, H, face, stations, sweep, strip, bar, solid, rect, post, rail, lamp, pavement, approach, finish, builder: b };
}
/** Steel member between two points given as [station, offset, height]: w across, h deep; four sides, open ends. */
export function steel(k, mat, a, b, w, h = w, lift = 1) {
  const P = k.at(...a), Q = k.at(...b), u = Q.map((v, i) => v - P[i]), l = Math.hypot(...u) || 1, t = u.map((v) => v / l), ref = Math.abs(t[1]) > .95 ? [1, 0, 0] : [0, 1, 0], cross = (m, n) => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]];
  let e = cross(t, ref); const el = Math.hypot(...e); e = e.map((v) => v / el); const f = cross(e, t), c = [[1, 1], [1, -1], [-1, -1], [-1, 1]], O = (p, [i, j]) => p.map((v, q) => v + (e[q] * i * w + f[q] * j * h) / 2);
  for (let i = 0; i < 4; i++) { const [m, n] = [c[i], c[(i + 1) % 4]], hint = e.map((v, q) => v * (m[0] + n[0]) + f[q] * (m[1] + n[1])); k.face(mat, [O(P, m), O(P, n), O(Q, n), O(Q, m)], hint, lift); }
}
