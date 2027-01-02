// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Small procedural masonry kit: rotated local frames, walls with real openings,
// mouldings, roofs and turned shapes. Every face is emitted once, outward,
// from an explicit facing hint, so nothing overlaps and nothing is inside out.
// Local axes follow the asset frame: +X east, +Y up, +Z south, real metres.
import * as THREE from 'three';
import { assetBuilder } from '../../asset-geometry.js';

const EPS = 1e-6;
const area = (ring) => ring.reduce((sum, p, i) => { const q = ring[(i + 1) % ring.length]; return sum + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
/** Rings are walked with the outside on the left hand (north of an eastward edge). */
export const outward = (ring) => (area(ring) > 0 ? ring : [...ring].reverse());
export const rect = (w, d, x = 0, z = 0) => outward([[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]]);
export const circle = (r, n, x = 0, z = 0, from = 0, rz = r) => Array.from({ length: n }, (_, i) => { const t = from + (i / n) * Math.PI * 2; return [x + r * Math.cos(t), z + rz * Math.sin(t)]; });
export function offset(ring, by) {
  const n = ring.length;
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n];
    const u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
    const nu = [u[1] / lu, -u[0] / lu], nv = [v[1] / lv, -v[0] / lv], s = 1 + nu[0] * nv[0] + nu[1] * nv[1], k = by / Math.max(0.35, s);
    return [p[0] + (nu[0] + nv[0]) * k, p[1] + (nu[1] + nv[1]) * k];
  });
}

/** `fold` renames materials per detail, so a model stays inside its draw budget. */
export function masonry(spec, palette, detail, fold = {}) {
  const near = detail === 'near', b = assetBuilder({ ...spec, palette }, detail), out = new Map();
  let M = { c: 1, s: 0, x: 0, y: 0, z: 0 };
  const P = ([x, y, z]) => [M.x + x * M.c - z * M.s, M.y + y, M.z + x * M.s + z * M.c];
  const N = ([x, y, z]) => [x * M.c - z * M.s, y, x * M.s + z * M.c];
  const bucket = (name) => { const mat = fold[detail]?.[name] || name; if (!out.has(mat)) out.set(mat, { p: [], n: [], i: [] }); return out.get(mat); };
  const within = ({ x = 0, y = 0, z = 0, r = 0 }, fn) => { const keep = M, [px, py, pz] = P([x, y, z]), c = Math.cos(r), s = Math.sin(r); M = { c: keep.c * c - keep.s * s, s: keep.s * c + keep.c * s, x: px, y: py, z: pz }; fn(); M = keep; };
  const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const cross = (a, c, d) => { const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; };
  const dot = (a, c) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2];

  /** A flat polygon (convex, or triangulated by `tris`) facing `hint`. */
  function poly(mat, points, hint, tris) {
    const w = points.map(P), h = N(hint), o = bucket(mat), base = o.p.length / 3;
    let nrm = [0, 0, 0];
    for (let i = 1; i < w.length - 1; i++) { const c = cross(w[0], w[i], w[i + 1]); nrm = [nrm[0] + c[0], nrm[1] + c[1], nrm[2] + c[2]]; }
    if (Math.hypot(...nrm) < 1e-9) return;
    nrm = unit(nrm); const flip = dot(nrm, h) < 0; if (flip) nrm = nrm.map((v) => -v);
    for (const q of w) { o.p.push(...q); o.n.push(...nrm); }
    for (const [i, j, k] of tris || Array.from({ length: w.length - 2 }, (_, i) => [0, i + 1, i + 2])) {
      const c = cross(w[i], w[j], w[k]); if (Math.hypot(...c) < 1e-9) continue;
      if (dot(c, nrm) > 0) o.i.push(base + i, base + j, base + k); else o.i.push(base + i, base + k, base + j);
    }
  }
  const quad = (mat, a, c, d, e, hint) => poly(mat, [a, c, d, e], hint);
  /** Quad with its own vertex normals (turned and curved work). */
  function smooth(mat, pts, normals) {
    const w = pts.map(P), n = normals.map(N).map(unit), o = bucket(mat), base = o.p.length / 3;
    w.forEach((q, i) => { o.p.push(...q); o.n.push(...n[i]); });
    const mean = [0, 1, 2].map((k) => n.reduce((s, v) => s + v[k], 0));
    for (const [i, j, k] of w.length === 4 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 2]]) { const c = cross(w[i], w[j], w[k]); if (Math.hypot(...c) < 1e-9) continue; if (dot(c, mean) > 0) o.i.push(base + i, base + j, base + k); else o.i.push(base + i, base + k, base + j); }
  }
  /** Horizontal polygon with optional holes. */
  function flat(mat, ring, y, up = true, holes = []) {
    const pts = [...ring, ...holes.flat()], tris = THREE.ShapeUtils.triangulateShape(ring.map((p) => new THREE.Vector2(...p)), holes.map((h) => h.map((p) => new THREE.Vector2(...p))));
    const w = pts.map(([x, z]) => P([x, y, z])), o = bucket(mat), base = o.p.length / 3, s = up ? 1 : -1;
    for (const q of w) { o.p.push(...q); o.n.push(0, s, 0); }
    for (const [i, j, k] of tris) { const c = cross(w[i], w[j], w[k]); if (Math.abs(c[1]) < 1e-9) continue; if (c[1] * s > 0) o.i.push(base + i, base + j, base + k); else o.i.push(base + i, base + k, base + j); }
  }
  const archSteps = (o) => o.steps || (near ? 8 : 4);
  /** Outline of an opening in wall space (u, y), counter-clockwise from its foot. */
  function openingShape(o) {
    const l = o.u - o.w / 2, r = o.u + o.w / 2;
    if (!o.arch) return [[l, o.y0], [r, o.y0], [r, o.y1], [l, o.y1]];
    const rise = o.arch === true ? o.w / 2 : o.arch, spring = o.y1 - rise, n = archSteps(o), pts = [[l, o.y0], [r, o.y0]];
    for (let i = 0; i <= n; i++) {
      if (o.pointed) { const t = i / n, side = t <= .5 ? 1 : -1, k = t <= .5 ? t * 2 : (1 - t) * 2; pts.push([o.u + side * (o.w / 2) * (1 - k * k * .15 - k * .85), spring + rise * Math.sin(k * Math.PI / 2 * .92) / Math.sin(Math.PI / 2 * .92)]); } else { const t = i / n * Math.PI; pts.push([o.u + Math.cos(t) * o.w / 2, spring + Math.sin(t) * rise]); }
    }
    return pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > EPS);
  }
  /**
   * A wall from a to b (outside on the left hand), y0..y1, with true openings:
   * { u, w, y0, y1, arch: true|rise, pointed, depth, glass, side }. `glass: null`
   * leaves the bay open (the caller builds the other face at `depth`).
   */
  function wall(mat, a, c, y0, y1, openings = [], opt = {}) {
    const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); if (L < 1e-4) return;
    const ux = dx / L, uz = dz / L, n = [uz, 0, -ux], at = (u, y, d = 0) => [a[0] + ux * u - n[0] * d, y, a[1] + uz * u - n[2] * d];
    const top = opt.top || [[L, y1], [0, y1]]; // gable: [[L, y1], [L / 2, peak], [0, y1]]
    if (opt.left) openings = openings.map((o) => ({ ...o, u: L - o.u })); // bays measured from the viewer's left
    const list = openings.filter((o) => o.u - o.w / 2 > .02 && o.u + o.w / 2 < L - .02).sort((p, q) => p.u - q.u);
    const outline = [[0, y0]], holes = [];
    for (const o of list) { const s = openingShape(o); if (o.y0 <= y0 + EPS) outline.push([s[0][0], y0], ...s.slice(2).reverse(), [s[1][0], y0]); else holes.push(s); }
    outline.push([L, y0], ...top);
    const clean = outline.filter((p, i) => { const q = outline[(i + 1) % outline.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > EPS; });
    const all = [...clean, ...holes.flat()];
    const tris = all.length === 4 ? null : THREE.ShapeUtils.triangulateShape(clean.map((p) => new THREE.Vector2(...p)), holes.map((h) => h.map((p) => new THREE.Vector2(...p))));
    const w = all.map(([u, y]) => at(u, y));
    if (tris) { const wp = w.map(P), nn = N(n), o = bucket(mat), base = o.p.length / 3; for (const q of wp) { o.p.push(...q); o.n.push(...nn); } for (const [i, j, k] of tris) { const cr = cross(wp[i], wp[j], wp[k]); if (Math.hypot(...cr) < 1e-9) continue; if (dot(cr, nn) > 0) o.i.push(base + i, base + j, base + k); else o.i.push(base + i, base + k, base + j); } } else poly(mat, w, n);
    for (const o of list) {
      const s = openingShape(o), depth = o.depth ?? opt.depth ?? .35, open = o.glass === null, flush = !near && !open && !o.keepDepth, d = flush ? 0 : depth, side = o.side || opt.side || mat;
      const first = o.y0 <= y0 + EPS && !o.sill ? 1 : 0;
      if (d > 0) for (let i = first; i < s.length; i++) { const p = s[i], q = s[(i + 1) % s.length], hint = [-(q[1] - p[1]), q[0] - p[0]]; quad(side, at(p[0], p[1]), at(q[0], q[1]), at(q[0], q[1], d), at(p[0], p[1], d), [ux * hint[0], hint[1], uz * hint[0]]); }
      if (!open) poly(o.glass || opt.glass || 'glass', s.map(([u, y]) => at(u, y, d)), n);
      if (near && !open && o.mull) for (let i = 1; i <= o.mull; i++) { const u = o.u - o.w / 2 + (i * o.w) / (o.mull + 1), t = o.bar || .14, top2 = o.arch ? o.y1 - (o.arch === true ? o.w / 2 : o.arch) * .35 : o.y1; for (const [p, q, h] of [[at(u - t, o.y0, depth * .45), at(u + t, o.y0, depth * .45), n]]) quad(side, p, q, at(u + t, top2, depth * .45), at(u - t, top2, depth * .45), h); if (opt.lean) continue; quad(side, at(u - t, o.y0, depth * .45), at(u - t, top2, depth * .45), at(u - t, top2, depth), at(u - t, o.y0, depth), [-ux, 0, -uz]); quad(side, at(u + t, o.y0, depth * .45), at(u + t, top2, depth * .45), at(u + t, top2, depth), at(u + t, o.y0, depth), [ux, 0, uz]); }
    }
  }
  /** Alternate stone courses: thin faces proud of a wall, cut back round its openings (`rim` metres). */
  function courses(mat, a, c, y0, y1, list = [], { pitch = 1.5, h = pitch / 2, by = .1, rim = .45, from = 0 } = {}) {
    const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, n = [uz, 0, -ux], at = (u, y) => [a[0] + ux * u + n[0] * by, y, a[1] + uz * u + n[2] * by];
    for (let y = y0 + from; y + h <= y1 + .01; y += pitch) {
      let spans = [[0, L]];
      for (const o of list) {
        const r = o.arch ? (o.arch === true ? o.w / 2 : o.arch) : 0, spring = o.y1 - r; if (y + h < o.y0 - rim || y > o.y1 + rim) continue;
        const low = Math.max(0, y - spring) / (r + rim || 1), half = r ? (o.w / 2 + rim) * Math.sqrt(Math.max(0, 1 - low * low)) : o.w / 2 + rim; if (half < .05) continue;
        spans = spans.flatMap(([p, q]) => [[p, Math.min(q, o.u - half)], [Math.max(p, o.u + half), q]]).filter(([p, q]) => q - p > .12);
      }
      for (const [p, q] of spans) quad(mat, at(p, y), at(q, y), at(q, y + h), at(p, y + h), n);
    }
  }
  /** Walls round a ring; `openings(i, length)` answers each side's bays. */
  function walls(mat, ring, y0, y1, openings, opt = {}) { const r = opt.keep ? ring : outward(ring); r.forEach((p, i) => { const q = r[(i + 1) % r.length]; if (opt.skip?.includes(i)) return; wall(mat, p, q, y0, y1, openings ? openings(i, Math.hypot(q[0] - p[0], q[1] - p[1])) || [] : [], opt); }); return r; }
  function prism(mat, ring, y0, y1, opt = {}) { const r = walls(mat, ring, y0, y1, null, opt); if (opt.top !== false) flat(opt.cap || mat, r, y1); if (opt.bottom) flat(mat, r, y0, false); }
  /** Moulding: a proud course round a ring, closed above and below. */
  function band(mat, ring, y0, y1, by, opt = {}) { const r = outward(ring), o = offset(r, by); walls(mat, o, y0, y1, null, { keep: true }); if (opt.lid) flat(mat, o, y1); else flat(mat, o, y1, true, [[...r].reverse()]); if (near || opt.under) flat(mat, o, y0, false, opt.solid ? [] : [[...r].reverse()]); }
  /** Side faces between two rings of equal length at two heights. */
  function loft(mat, lo, y0, hi, y1) { const n = lo.length, sgn = area(lo) > 0 ? 1 : -1; for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = lo[i], c = lo[j], d = hi[j], e = hi[i], len = [(c[1] - a[1]) * sgn, 0, (a[0] - c[0]) * sgn]; quad(mat, [a[0], y0, a[1]], [c[0], y0, c[1]], [d[0], y1, d[1]], [e[0], y1, e[1]], [len[0], Math.hypot(...len) * .02, len[2]]); } }
  const spire = (mat, ring, y0, y1, tip) => { const n = ring.length, cx = tip ? tip[0] : ring.reduce((s, p) => s + p[0], 0) / n, cz = tip ? tip[1] : ring.reduce((s, p) => s + p[1], 0) / n; ring.forEach((p, i) => { const q = ring[(i + 1) % n], m = [(p[0] + q[0]) / 2 - cx, .3, (p[1] + q[1]) / 2 - cz]; poly(mat, [[p[0], y0, p[1]], [q[0], y0, q[1]], [cx, y1, cz]], m); }); };
  /** Surface of revolution round (x, z); profile is [radius, y] from the foot up. */
  function lathe(mat, x, z, profile, seg, opt = {}) {
    const n = seg, from = opt.from ?? 0, sweep = opt.sweep ?? Math.PI * 2, full = Math.abs(sweep - Math.PI * 2) < 1e-6, slopes = profile.map((p, i) => { const a = profile[Math.max(0, i - 1)], c = profile[Math.min(profile.length - 1, i + 1)]; return unit([c[1] - a[1], -(c[0] - a[0]), 0]); });
    for (let s = 0; s < n; s++) { const t0 = from + (s / n) * sweep, t1 = from + (((s + 1) % (full ? n : n + 1)) / n) * sweep; for (let i = 0; i < profile.length - 1; i++) { const [r0, y0] = profile[i], [r1, y1] = profile[i + 1], q = (r, y, t) => [x + r * Math.cos(t), y, z + r * Math.sin(t)]; let n0 = slopes[i], n1 = slopes[i + 1]; if (opt.crisp) n0 = n1 = unit([y1 - y0, -(r1 - r0), 0]); const m = (v, t) => [v[0] * Math.cos(t), v[1], v[0] * Math.sin(t)]; const tm = (t0 + (t1 < t0 ? t1 + Math.PI * 2 : t1)) / 2, a = opt.facet ? tm : t0, c = opt.facet ? tm : t1; if (r1 < 1e-4) smooth(mat, [q(r0, y0, t0), q(r0, y0, t1), q(0, y1, t0)], [m(n0, a), m(n0, c), m(n1, tm)]); else if (r0 < 1e-4) smooth(mat, [q(0, y0, t0), q(r1, y1, t1), q(r1, y1, t0)], [m(n0, tm), m(n1, c), m(n1, a)]); else smooth(mat, [q(r0, y0, t0), q(r0, y0, t1), q(r1, y1, t1), q(r1, y1, t0)], [m(n0, a), m(n0, c), m(n1, c), m(n1, a)]); } }
  }
  const dome = (mat, x, z, r, y0, h, seg, rings, opt = {}) => lathe(mat, x, z, Array.from({ length: rings + 1 }, (_, i) => { const t = (i / rings) * (Math.PI / 2) * (opt.to ?? 1); return [i === rings && !opt.to ? 0 : r * Math.cos(t), y0 + h * Math.sin(t)]; }), seg, opt);
  /** Closed box standing on or hanging in the model; faces listed in `skip` (-x +x -z +z bottom top) are dropped. */
  function block(mat, [x, y, z], [w, h, d], opt = {}) { const r = opt.r || 0, skip = opt.skip || 'b', run = () => { const X = w / 2, Z = d / 2, a = -h / 2, c = h / 2; if (!skip.includes('n')) quad(mat, [-X, a, -Z], [X, a, -Z], [X, c, -Z], [-X, c, -Z], [0, 0, -1]); if (!skip.includes('s')) quad(mat, [-X, a, Z], [X, a, Z], [X, c, Z], [-X, c, Z], [0, 0, 1]); if (!skip.includes('w')) quad(mat, [-X, a, -Z], [-X, a, Z], [-X, c, Z], [-X, c, -Z], [-1, 0, 0]); if (!skip.includes('e')) quad(mat, [X, a, -Z], [X, a, Z], [X, c, Z], [X, c, -Z], [1, 0, 0]); if (!skip.includes('t')) quad(opt.cap || mat, [-X, c, -Z], [X, c, -Z], [X, c, Z], [-X, c, Z], [0, 1, 0]); if (!skip.includes('b')) quad(mat, [-X, a, -Z], [X, a, -Z], [X, a, Z], [-X, a, Z], [0, -1, 0]); }; within({ x, y, z, r }, run); }
  /** Roof over a rectangle in the current frame: ridge along X, `hip` = how far each end slopes back (0 = gable, whose wall is the caller's). */
  function roof(mat, w, d, y0, h, opt = {}) {
    const X = w / 2, Z = d / 2, hipW = opt.hipW ?? opt.hip ?? 0, hipE = opt.hipE ?? opt.hip ?? 0, x = opt.x || 0, z = opt.z || 0, r0 = [x - X + hipW, y0 + h, z], r1 = [x + X - hipE, y0 + h, z], A = [x - X, y0, z - Z], B = [x + X, y0, z - Z], C = [x + X, y0, z + Z], D = [x - X, y0, z + Z];
    quad(mat, A, B, r1, r0, [0, 1, -.5]); quad(mat, D, C, r1, r0, [0, 1, .5]);
    if (hipW) poly(mat, [A, D, r0], [-1, .5, 0]); else if (opt.gable) poly(opt.gable, [A, D, r0], [-1, 0, 0]);
    if (hipE) poly(mat, [B, C, r1], [1, .5, 0]); else if (opt.gable) poly(opt.gable, [B, C, r1], [1, 0, 0]);
    if (opt.eave && near) flat(mat, [[x - X, z - Z], [x + X, z - Z], [x + X, z + Z], [x - X, z + Z]], y0, false);
  }
  /** Arch moulding standing proud of a wall face: voussoirs or an archivolt. */
  function archivolt(mat, a, c, u, y0, r, w, by, opt = {}) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, n = [uz, 0, -ux], at = (U, y, d) => [a[0] + ux * U + n[0] * d, y, a[1] + uz * U + n[2] * d], k = opt.steps || (near ? 8 : 4), rise = opt.rise || r;
    for (let i = 0; i < k; i++) { const t0 = i / k * Math.PI, t1 = (i + 1) / k * Math.PI, q = (R, t, d) => at(u + Math.cos(t) * R, y0 + Math.sin(t) * R * rise / r, d), m = (t0 + t1) / 2, hint = [ux * Math.cos(m), Math.sin(m), uz * Math.cos(m)]; quad(mat, q(r, t0, by), q(r + w, t0, by), q(r + w, t1, by), q(r, t1, by), n); quad(mat, q(r + w, t0, 0), q(r + w, t0, by), q(r + w, t1, by), q(r + w, t1, 0), hint); if (!opt.lean) quad(mat, q(r, t0, 0), q(r, t0, by), q(r, t1, by), q(r, t1, 0), hint.map((v) => -v)); }
    for (const [t, h] of [[0, -1], [Math.PI, -1]]) { const q = (R, d) => at(u + Math.cos(t) * R, y0, d); quad(mat, q(r, 0), q(r + w, 0), q(r + w, by), q(r, by), [0, h, 0]); }
  }
  /** Dressed stone round openings: slabs proud of the wall at sill, head and (optionally) jambs. */
  function surround(mat, a, c, list, w, by, opt = {}) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]);
    within({ x: a[0], z: a[1], r }, () => { for (const o of list) { const u = opt.left ? L - o.u : o.u, bar = (x, y, ww, h, skip = 's') => block(mat, [x, y, -by / 2], [ww, h, by], { skip }); if (!opt.nosill && o.y0 > .1) bar(u, o.y0 - w / 2, o.w + 2 * w, w, opt.lean ? 'sbewt' : 's'); if (!o.arch) bar(u, o.y1 + w / 2, o.w + 2 * w, w, opt.lean ? 'sbew' : 's'); if (opt.jambs) for (const s of [-1, 1]) { const top = o.arch ? o.y1 - (o.arch === true ? o.w / 2 : o.arch) : o.y1; bar(u + s * (o.w / 2 + w / 2), (o.y0 + top) / 2, w, top - o.y0, opt.lean ? (s > 0 ? 'sbtw' : 'sbte') : 's'); } if (o.arch && opt.jambs) archivolt(mat, [0, 0], [L, 0], u, o.y1 - (o.arch === true ? o.w / 2 : o.arch), o.w / 2, w, by, { rise: o.arch === true ? o.w / 2 : o.arch, steps: opt.steps || (opt.lean ? 4 : 6), lean: opt.lean }); } });
  }
  /** Glazed-tile lozenges: two families of thin strips just proud of a planar roof facet (corners anticlockwise or not). */
  function lozenges(mat, corners, pitch, w, slope = 1.15) {
    const o = corners[0], sub = (p, q) => p.map((v, i) => v - q[i]), e = unit(sub(corners[1], o)), last = sub(corners.at(-1), o), up = unit(sub(last, e.map((v) => v * dot(last, e)))), nn = [e[1] * up[2] - e[2] * up[1], e[2] * up[0] - e[0] * up[2], e[0] * up[1] - e[1] * up[0]], n = nn[1] < 0 ? nn.map((v) => -v) : nn;
    const flatP = corners.map((p) => { const d = sub(p, o); return [dot(d, e), dot(d, up)]; }), at = ([s, t], h) => [0, 1, 2].map((i) => o[i] + e[i] * s + up[i] * t + n[i] * h);
    const S = flatP.map((p) => p[0]), T = Math.max(...flatP.map((p) => p[1])), lo = Math.min(...S), hi = Math.max(...S);
    [1, -1].forEach((dir, f) => { const d = [dir / Math.hypot(1, slope), slope / Math.hypot(1, slope)], m = [d[1], -d[0]]; for (let c = lo - T / slope; c < hi + T / slope; c += pitch) { let t0 = -Infinity, t1 = Infinity; for (let i = 0; i < flatP.length; i++) { const a = flatP[i], b2 = flatP[(i + 1) % flatP.length], cx = flatP.reduce((s, p) => s + p[0], 0) / flatP.length, cy = flatP.reduce((s, p) => s + p[1], 0) / flatP.length; let nx = b2[1] - a[1], ny = a[0] - b2[0]; if ((cx - a[0]) * nx + (cy - a[1]) * ny < 0) { nx = -nx; ny = -ny; } const len = Math.hypot(nx, ny); nx /= len; ny /= len; const num = -((c - a[0]) * nx + (0 - a[1]) * ny) + .25, den = d[0] * nx + d[1] * ny; if (Math.abs(den) < 1e-6) { if (num > 0) t1 = -Infinity; } else if (den > 0) t0 = Math.max(t0, num / den); else t1 = Math.min(t1, num / den); } if (t1 - t0 < .5) continue; const h = .1 + f * .04, q = (t, s) => at([c + d[0] * t + m[0] * s, d[1] * t + m[1] * s], h); quad(mat, q(t0, -w / 2), q(t0, w / 2), q(t1, w / 2), q(t1, -w / 2), n); } });
  }
  const column = (mat, x, z, r, y0, y1, opt = {}) => { const s = near ? opt.seg || 8 : 4, base = opt.base ?? r * .5, cap = opt.cap ?? r * 1.2; lathe(mat, x, z, [[r, y0 + base], [r * .88, y1 - cap]], s, { from: Math.PI / 4 }); if (near || opt.keep) { block(mat, [x, y0 + base / 2, z], [r * 2.6, base, r * 2.6]); block(mat, [x, y1 - cap / 2, z], [r * 2.7, cap, r * 2.7], { skip: '' }); } };
  /** Carved boss on a -Z face: an irregular faceted mound, for relief that is suggested and not copied. */
  function boss(mat, x, y, z, rx, ry, by, turn = 0, n = 7) { const at = (R, i, d) => { const t = turn + (i / n) * Math.PI * 2, w = 1 + .14 * Math.sin(i * 2.4 + turn * 5); return [x + Math.cos(t) * rx * R * w, y + Math.sin(t) * ry * R * w, z - d]; }; for (let i = 0; i < n; i++) { const t = turn + ((i + .5) / n) * Math.PI * 2, h = [Math.cos(t), Math.sin(t), -.6]; k0(at(1, i, 0), at(1, i + 1, 0), at(.55, i + 1, by), at(.55, i, by), h); } poly(mat, Array.from({ length: n }, (_, i) => at(.55, i, by)), [0, 0, -1]); function k0(...a) { quad(mat, ...a); } }
  function finish() {
    for (const [mat, o] of out) { if (!o.i.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3)); g.setIndex(o.i); g.deleteAttribute('uv'); b.put(g, mat); }
    return b.finish();
  }
  return { near, poly, quad, smooth, flat, wall, walls, courses, prism, band, loft, spire, lathe, dome, block, roof, archivolt, surround, lozenges, column, boss, within, finish };
}
/** n equal openings between u0 and u1. */
export const bays = (n, u0, u1, o) => Array.from({ length: n }, (_, i) => ({ ...o, u: u0 + ((i + .5) * (u1 - u0)) / n }));

const RAD = Math.PI / 180;
/**
 * Ranges of rooms, roofs and Gothic members on top of `masonry`. Faces of a range are named in its own
 * frame: n = -Z, e = +X, s = +Z, w = -X; along a face `u` runs from its first corner (n: west to east,
 * e: north to south, s: east to west, w: south to north). `m` names the default materials.
 */
export function classic(k, names = {}) {
  const { near } = k, lean = names.lean, thin = near ? 1 : names.coarse || 1, m = { wall: 'stone', trim: 'trim', roof: 'slate', lead: 'lead', chim: 'brick', glass: 'glass', void: 'void', ...names };
  const span = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]), pick = (a, b) => (near ? a : b);
  const along = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(span(a, c)));
  /** Triangular or arched hood over an opening, in a face frame. */
  function hood(kind, u, y, w, by = .3) {
    const X = w / 2, h = w * .26; k.block(m.trim, [u, y + .1, -by / 2], [w, .2, by], { skip: 's' });
    if (kind === 'tri') { k.poly(m.trim, [[u - X, y + .2, -by], [u + X, y + .2, -by], [u, y + .2 + h, -by]], [0, 0, -1]); for (const s of [-1, 1]) k.quad(m.trim, [u + s * X, y + .2, -by], [u, y + .2 + h, -by], [u, y + .2 + h, 0], [u + s * X, y + .2, 0], [s * h, X, 0]); }
    if (kind === 'arc') { const n = 4, q = (i) => [u - X + (w * i) / n, y + .2 + h * .8 * Math.sin((i / n) * Math.PI)]; for (let i = 0; i < n; i++) { const [x0, a] = q(i), [x1, b] = q(i + 1); k.quad(m.trim, [x0, y + .2, -by], [x1, y + .2, -by], [x1, b, -by], [x0, a, -by], [0, 0, -1]); k.quad(m.trim, [x0, a, -by], [x1, b, -by], [x1, b, 0], [x0, a, 0], [0, 1, 0]); } }
  }
  /** One face with its rows of bays: { n, e, rows: [{ y0, y1, w, arch, n, only, skip, dress, hood }], add, belts, pil, quoins, top }. */
  function front(a, c, y0, y1, o = {}) {
    const L = span(a, c), n = o.n || 0, e = o.e ?? .6, list = [];
    for (const r of o.rows || []) { const N0 = r.n || n, t = N0 > 7 && !r.only && !r.skip && !o.pil?.far ? thin : 1, N = Math.ceil(N0 * t), q = t < 1 ? { ...r, w: r.w * 1.45 } : r; for (let i = 0; i < N; i++) { if ((q.only && !q.only.includes(i)) || q.skip?.includes(i)) continue; list.push({ depth: .3, side: m.trim, steps: lean ? pick(4, 3) : undefined, ...q, u: e + ((i + .5) * (L - 2 * e)) / N }); } }
    for (const q of o.add || []) list.push({ depth: .3, side: m.trim, ...q, u: q.c === undefined ? q.u : L / 2 + q.c });
    k.wall(o.mat || m.wall, a, c, y0, y1, list, { top: o.top, side: m.trim, glass: m.glass, lean });
    const full = list.filter((q) => q.dress === 'full'); if (near && full.length) k.surround(o.dressMat || m.trim, a, c, full, o.dw || .2, .12, { jambs: true, lean });
    along(a, c, () => {
      if (near) for (const q of list) { if (q.dress === 'head') k.block(m.trim, [q.u, q.y1 + .16, -.09], [q.w + .5, .26, .18], { skip: lean ? 'sewb' : 's' }); if (q.hood) hood(q.hood, q.u, q.y1 + .3, q.w + .9); }
      for (const [y, h = .3, by = .16, always] of (o.belts || []).map((b) => (Array.isArray(b) ? b : [b]))) if (near || (always && thin === 1)) k.block(m.trim, [L / 2, y, -by / 2], [L + 2 * by, h, by], { skip: 's' });
      const p = o.pil; if (p && (near || p.far)) { const N = p.n || n, P = p.at || Array.from({ length: N + 1 }, (_, i) => e + (i * (L - 2 * e)) / N).slice(o.quoins ? 1 : 0, o.quoins ? -1 : undefined); for (const u of P) { const x = Math.min(L - p.w / 2, Math.max(p.w / 2, u)), by = p.by || .22; k.block(p.mat || m.trim, [x, (p.y0 + p.y1) / 2, -by / 2], [p.w, p.y1 - p.y0, by], { skip: 'sbt' }); if (near && !p.plain && lean) k.block(m.trim, [x, p.y1 - .25, -by / 2 - .06], [p.w + .24, .5, by + .12], { skip: 'st' }); else if (near && !p.plain) { k.block(m.trim, [x, p.y1 - .25, -by / 2 - .06], [p.w + .24, .5, by + .12], { skip: 's' }); k.block(m.trim, [x, p.y0 + .2, -by / 2 - .05], [p.w + .16, .4, by + .1], { skip: 'sb' }); } } }
      if (near && o.quoins) for (const s of [0, 1]) for (let y = y0 + .3, i = 0, dy = lean ? 1.4 : .7; y < y1 - dy - .1; y += dy, i++) { const w = i % 2 ? 1.1 : .75; k.block(o.quoinMat || m.trim, [s ? L - w / 2 : w / 2, y + dy / 2 - .05, -.06], [w, dy - .12, .12], { skip: lean ? (s ? 'sbe' : 'sbw') : 's' }); }
      o.more?.(L);
    });
    return list;
  }
  /** Dormer in a face frame: foot at (u, y), its front `z` behind the wall face, running back `dep` metres into the roof. */
  function dormer(u, y, z, w, h, dep, o = {}) {
    k.within({ x: u, y, z }, () => {
      const X = w / 2, mat = o.mat || m.trim, g = o.g ?? w * .45, E = X + .14, back = dep * (1 + g / h), R = o.roof || m.roof;
      k.wall(mat, [-X, 0], [X, 0], 0, h, [{ u: X, w: w * (o.open || .56), y0: h * .1, y1: h * .9, arch: o.arch, depth: lean ? 0 : .16, glass: o.glass || m.glass, steps: lean ? 3 : pick(5, 3) }]);
      for (const s of [-1, 1]) k.poly(mat, [[s * X, 0, 0], [s * X, h, dep], [s * X, h, 0]], [s, 0, 0]);
      if (o.style === 'arc' && !(lean && !near)) { const n = lean ? 4 : pick(6, 4), q = (i) => [-E + (2 * E * i) / n, h + g * Math.sin((i / n) * Math.PI)]; k.poly(mat, Array.from({ length: n + 1 }, (_, i) => [...q(i), -.12]), [0, 0, -1]); for (let i = 0; i < n; i++) { const [x0, a] = q(i), [x1, b] = q(i + 1); k.quad(o.cap || m.lead, [x0, a, -.12], [x1, b, -.12], [x1, b, back], [x0, a, back], [x0 + x1, 2, 0]); } }
      else if (o.style === 'flat') k.block(o.cap || m.lead, [0, h + .1, back / 2 - .1], [2 * E, .2, back + .3], { skip: 'sb' });
      else { k.poly(mat, [[-E, h, -.12], [E, h, -.12], [0, h + g, -.12]], [0, 0, -1]); for (const s of [-1, 1]) k.quad(R, [s * E, h, -.12], [0, h + g, -.12], [0, h + g, back], [s * E, h, dep], [s * g, E, 0]); }
      if (near && !lean) k.quad(mat, [-E, h, -.12], [E, h, -.12], [E, h, .02], [-E, h, .02], [0, -1, 0]);
      if (near && o.finial) k.spire(mat, rect(.3, .3, 0, 0), h + g - .1, h + g + o.finial);
    });
  }
  function chimney(x, z, w, d, y0, y1, mat = m.chim) { k.block(mat, [x, (y0 + y1) / 2, z], [w, y1 - y0, d]); if (near || thin === 1) k.block(m.trim, [x, y1 + .14, z], [w + .3, .28, d + .3], { skip: near && !lean ? '' : 'b' }); }
  /** Pierced parapet along a closed or open run of points; a plain screen far away. */
  function balustrade(points, y, h = 1, o = {}) {
    const mat = o.mat || m.trim, n = points.length, last = o.open ? n - 1 : n;
    for (let i = 0; i < last; i++) along(points[i], points[(i + 1) % n], (L) => {
      k.block(mat, [L / 2, y + h - .1, 0], [L + .3, .2, .34], { skip: lean ? 'ew' : '' }); if (near) k.block(mat, [L / 2, y + .1, 0], [L, .2, .3], { skip: lean ? 'bew' : 'b' });
      if (near) { const c = Math.max(1, Math.round(L / (o.pitch || (lean ? 1.5 : .8)))); for (let j = 0; j < c; j++) k.block(mat, [((j + .5) * L) / c, y + h / 2, 0], [lean ? .34 : .22, h - .4, .2], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [0, y, s * .12], [L, y, s * .12], [L, y + h - .2, s * .12], [0, y + h - .2, s * .12], [0, 0, s]);
      const p = o.posts ?? 5; if (p) { const c = Math.max(1, Math.round(L / p)); for (let j = 0; j <= c; j++) { const X = (j * L) / c; if (near || j % 2 === 0) k.block(mat, [X, y + h / 2 + .03, 0], [.5, h + .1, .46], { skip: 'b' }); if (o.vase && near) k.lathe(mat, X, 0, [[.12, y + h + .08], [.3, y + h + .6], [.14, y + h + .95], [0, y + h + 1.15]], 5); } }
    });
  }
  /** Solid parapet with an inner face. */
  function parapet(ring, y0, y1, t = .4, mat = m.wall) { const r = outward(ring), q = offset(r, -t); k.walls(mat, r, y0, y1, null, { keep: true }); k.flat(m.trim, r, y1, true, [[...q].reverse()]); k.walls(mat, [...q].reverse(), y0, y1, null, { keep: true }); }
  /** Roof over a ring centred on the current frame. kinds: hip, gable, trunc, mansard, dome, flat. */
  function roofOver(L, D, y, r, ov = .45) {
    const w = L + 2 * ov, d = D + 2 * ov, mat = r.mat || m.roof, R = rect(w, d);
    if (r.kind === 'hip') k.roof(mat, w, d, y, r.h, { hipW: r.hipW ?? r.hip ?? d / 2, hipE: r.hipE ?? r.hip ?? d / 2 });
    if (r.kind === 'gable') { k.roof(mat, w, d, y, r.h, { eave: near }); }
    if (r.kind === 'trunc') { const q = offset(R, -r.in); k.loft(mat, R, y, q, y + r.h); k.flat(r.cap || m.lead, q, y + r.h); if (near) k.band(m.lead, q, y + r.h - .25, y + r.h + .12, .12); if (r.crest && near) balustrade(q, y + r.h, r.crest, { mat: m.lead, posts: 0, pitch: lean ? 2.2 : 1.1 }); }
    if (r.kind === 'mansard') { const q = offset(R, -r.in); k.loft(mat, R, y, q, y + r.knee); if (near) k.band(m.lead, q, y + r.knee - .2, y + r.knee + .1, .14); const w2 = w - 2 * r.in, d2 = d - 2 * r.in; if (r.h > r.knee) k.roof(r.top || mat, w2, d2, y + r.knee, r.h - r.knee, { hip: r.hip ?? d2 / 2 }); else k.flat(r.top || m.lead, q, y + r.knee); }
    if (r.kind === 'dome') { const n = pick(6, 4), at = (t) => [offset(R, -(Math.min(w, d) / 2 - (r.cap || 0)) * (1 - Math.cos((t * Math.PI) / 2)) ), y + r.h * Math.sin((t * Math.PI) / 2)]; for (let i = 0; i < n; i++) { const [a, y0] = at(i / n), [b, y1] = at((i + 1) / n); k.loft(mat, a, y0, b, y1); } if (r.cap) k.flat(m.lead, at(1)[0], y + r.h); }
    if (r.kind === 'flat') k.flat(mat, R, y);
  }
  /**
   * A rectangular range. { x, z, r (degrees, east towards south), L, D, y0, h, n, m, rows, side, f: { n, e, s, w }, skip,
   * cornice: [height, projection], roof, dor: { n|s|e|w: {...} }, chim: [[x, z, w, d, top]] }
   */
  function wing(o) {
    k.within({ x: o.x || 0, z: o.z || 0, y: o.y || 0, r: (o.r || 0) * RAD }, () => {
      const { L, D } = o, y0 = o.y0 || 0, X = L / 2, Z = D / 2, C = { n: [[-X, -Z], [X, -Z]], e: [[X, -Z], [X, Z]], s: [[X, Z], [-X, Z]], w: [[-X, Z], [-X, -Z]] }, [ch, cb] = o.cornice || [.6, .45];
      for (const q of 'nesw') {
        if (o.skip?.includes(q)) continue; const long = q === 'n' || q === 's', own = o.f?.[q], base = { n: long ? o.n : o.m, rows: long ? o.rows : o.side || o.rows, belts: o.belts, pil: o.pil, quoins: o.quoins, e: o.e, mat: o.mat, quoinMat: o.quoinMat, dressMat: o.dressMat };
        const S = { ...base, ...own }; if (!S.n) S.rows = (S.rows || []).filter((v) => v.n); if (o.roof?.kind === 'gable' && !long) S.top = [[D, o.h], [Z, o.h + o.roof.h * (D / (D + .9))], [0, o.h]];
        front(...C[q], y0, o.h, S);
      }
      if (ch) k.band(m.trim, rect(L, D), o.h - ch, o.h, cb, { lid: o.roof?.kind === 'flat' ? false : !o.roof });
      if (o.roof) roofOver(L, D, o.h, o.roof, o.roof.kind === 'flat' ? 0 : o.ov ?? cb);
      const ov = o.ov ?? cb, rr = o.roof || {}, slope = { hip: (rr.h || 0) / (Z + ov), gable: (rr.h || 0) / (Z + ov), trunc: rr.h / rr.in, mansard: rr.knee / rr.in, dome: 3 }[rr.kind] || 3;
      for (const q of 'nesw') for (const d of [].concat(o.dor?.[q] || [])) { const [a, c] = C[q], len = span(a, c), N = (d.n || 1) > 7 && !d.skip ? Math.ceil(d.n * thin) : d.n || 1, e = d.e ?? o.e ?? .6, us = d.at ? d.at.map((v) => len / 2 + v) : Array.from({ length: N }, (_, i) => e + ((i + .5) * (len - 2 * e)) / N), inset = d.inset ?? 0, sl = (q === 'e' || q === 'w') && rr.kind === 'hip' ? rr.h / (rr.hip ?? Z + ov) : slope; along(a, c, () => us.forEach((u, i) => { if (!d.skip?.includes(i)) dormer(u, o.h + Math.max(0, inset + ov) * sl * (inset > 0 ? 1 : 0), inset, d.w, d.h, Math.max(.4, d.h / sl), d); })); }
      for (const [x, z, w, d, top, mat] of o.chim || []) chimney(x, z, w, d, o.h, top, mat);
      o.more?.();
    });
  }
  /** Round tower as a many-sided ring, with small windows and a cone, dome or terrace. */
  function round(x, z, r, y0, y1, o = {}) {
    k.within({ x, z, r: (o.r || 0) * RAD }, () => {
      const n = pick(o.n || 14, o.far || 8), ring = outward(circle(r, n)), every = o.every || 1;
      k.walls(o.mat || m.wall, ring, y0, y1, (i, L) => (near ? i % every === (o.first || 0) : i % Math.max(1, Math.round(every / 2)) === 0) ? (o.rows || []).map((q) => ({ depth: .25, side: m.trim, ...q, w: Math.min(q.w, L * .8), u: L / 2 })) : [], { side: m.trim, glass: m.glass });
      for (const [y, h = .3, by = .2] of o.belts || []) k.band(m.trim, ring, y - h, y, by);
      const e = o.ov ?? .4; if (o.cornice !== 0) k.band(m.trim, ring, y1 - (o.cornice || .5), y1, e);
      const R = r + e; if (o.cone) k.lathe(o.roof || m.roof, 0, 0, [[R, y1], [0, y1 + o.cone]], n, { facet: true });
      if (o.dome) k.lathe(o.roof || m.roof, 0, 0, Array.from({ length: pick(6, 4) + 1 }, (_, i, c = pick(6, 4)) => [i === c ? 0 : R * Math.cos((i / c) * Math.PI / 2), y1 + o.dome * Math.sin((i / c) * Math.PI / 2)]), n);
      if (o.prof) k.lathe(o.roof || m.roof, 0, 0, o.prof.map(([a, b]) => [a, y1 + b]), n);
      if (o.flat) k.flat(o.roof || m.lead, ring, y1);
    });
  }
  /** Pediment in a face frame: baseline centre (u, y), half width X, rise h, front `by` proud, running back `dep`. */
  function pediment(u, y, X, h, by = .4, dep = 3, o = {}) {
    const mat = o.mat || m.trim, t = o.t || .45, l = Math.hypot(X, h), f = -by;
    k.poly(o.field || m.wall, [[u - X, y, f + .25], [u + X, y, f + .25], [u, y + h, f + .25]], [0, 0, -1]);
    for (const s of [-1, 1]) { const a = [u + s * X, y], b = [u, y + h], n = [(s * h * t) / l, (X * t) / l], A = [u + s * (X + (t * l) / h), y], B = [u, y + h + (t * l) / X]; k.quad(mat, [...a, f], [...A, f], [...B, f], [...b, f], [0, 0, -1]); k.quad(o.roof || mat, [...A, f], [...B, f], [...B, dep], [...A, dep], [n[0], n[1], 0]); if (near) k.quad(mat, [...a, f], [...b, f], [...b, f + .25], [...a, f + .25], [-n[0], -n[1], 0]); }
    const W = 2 * (X + (t * l) / h); k.quad(mat, [u - W / 2, y, f], [u + W / 2, y, f], [u + W / 2, y, 0], [u - W / 2, y, 0], [0, -1, 0]);
    k.poly(o.field || m.wall, [[u - X, y, dep], [u + X, y, dep], [u, y + h, dep]], [0, 0, 1]);
  }
  /** Flight of steps falling away from a face towards -Z: top landing at y, `n` risers. */
  function steps(u, z, w, y, run, n = pick(6, 3), mat = 'step', splay = 0) { for (let i = 0; i < n; i++) { const h = (y * (n - i)) / n - .02 * i, a = z - (i * run) / n, b = z - ((i + 1) * run) / n; k.block(mat, [u, h / 2, (a + b) / 2], [w + (2 * splay * i) / n, h, a - b], { skip: 'sb' }); } }
  /** Clock dial in a face frame. */
  function clock(u, y, r, by = .15, o = {}) { const n = pick(16, 8), dial = (R, z, mat) => k.poly(mat, circle(R, n).map(([a, b]) => [u + a, y + b, -z]), [0, 0, -1]); const C = circle(r * 1.18, n); C.forEach((p, i) => { const q = C[(i + 1) % n]; k.quad(o.rim || m.trim, [u + p[0], y + p[1], 0], [u + q[0], y + q[1], 0], [u + q[0], y + q[1], -by], [u + p[0], y + p[1], -by], [p[0] + q[0], p[1] + q[1], 0]); }); k.poly(o.rim || m.trim, C.map(([a, b]) => [u + a, y + b, -by]), [0, 0, -1]); dial(r, by + .12, o.face || 'white'); if (near) { k.block(m.void, [u, y + r * .32, -by - .16], [r * .1, r * .7, .06], { skip: 's' }); k.block(m.void, [u + r * .24, y, -by - .16], [r * .5, r * .1, .06], { skip: 's' }); } }
  /** Standing figure: draped body, shoulders, head. */
  function figure(x, z, y, h, mat = m.trim) { const s = pick(6, 4), r = h * .16; k.lathe(mat, x, z, [[r * 1.1, y], [r * .8, y + h * .45], [r * 1.15, y + h * .72], [r * .4, y + h * .84], [r * .55, y + h * .92], [0, y + h]], s); }
  /** Square pinnacle: shaft and crocketed spirelet. */
  function pinnacle(x, z, w, y0, y1, y2, mat = m.trim) { k.block(mat, [x, (y0 + y1) / 2, z], [w, y1 - y0, w], { skip: 'bt' }); if (near) k.block(mat, [x, y1, z], [w * 1.35, w * .35, w * 1.35], { skip: '' }); k.spire(mat, rect(w * 1.15, w * 1.15, x, z), y1 + (near ? w * .17 : 0), y2); }
  /** Sloping member of rectangular section between two points sharing a vertical plane. */
  function beam(mat, a, b, w, h, o = {}) { const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1, n = [(-dz / L) * w / 2, (dx / L) * w / 2], p = (q, s, y) => [q[0] + n[0] * s, q[1] + y, q[2] + n[1] * s]; k.quad(mat, p(a, -1, 0), p(a, 1, 0), p(b, 1, 0), p(b, -1, 0), [0, 1, 0]); k.quad(mat, p(a, -1, -h), p(a, 1, -h), p(b, 1, -h), p(b, -1, -h), [0, -1, 0]); for (const s of [-1, 1]) k.quad(mat, p(a, s, 0), p(b, s, 0), p(b, s, -h), p(a, s, -h), [n[0] * s, 0, n[1] * s]); if (o.ends) { k.quad(mat, p(a, -1, 0), p(a, 1, 0), p(a, 1, -h), p(a, -1, -h), [-dx, 0, -dz]); k.quad(mat, p(b, -1, 0), p(b, 1, 0), p(b, 1, -h), p(b, -1, -h), [dx, 0, dz]); } }
  /** Buttress standing out towards -Z from a face: stages [[top, projection], ...] with sloped weatherings. */
  function buttress(u, w, stages, y0 = 0, mat = m.wall) { let y = y0; stages.forEach(([top, by], i) => { const nx = stages[i + 1]?.[1] ?? 0, s = Math.min(1.4, (by - nx) * 1.3); k.block(mat, [u, (y + top) / 2, -by / 2], [w, top - y, by], { skip: 'sbt' }); k.quad(m.trim, [u - w / 2, top, -by], [u + w / 2, top, -by], [u + w / 2, top + s, -nx], [u - w / 2, top + s, -nx], [0, by - nx, -s - .01]); for (const e of [-1, 1]) k.poly(mat, [[u + e * w / 2, top, -by], [u + e * w / 2, top + s, -nx], [u + e * w / 2, top, -nx]], [e, 0, 0]); y = top; }); }
  /** Tracery on a pointed or round window already cut in a face: mullions and a ring, near only. */
  function tracery(u, w, y0, y1, d = .18, bars = 2) { if (!near) return; const s = y1 - w * .55; for (let i = 1; i <= bars; i++) k.quad(m.trim, [u - w / 2 + (i * w) / (bars + 1) - .1, y0, d], [u - w / 2 + (i * w) / (bars + 1) + .1, y0, d], [u - w / 2 + (i * w) / (bars + 1) + .1, s, d], [u - w / 2 + (i * w) / (bars + 1) - .1, s, d], [0, 0, -1]); const r = w * .26, n = 10, a = circle(r, n), b = circle(r - .16, n); a.forEach((p, i) => { const j = (i + 1) % n; k.quad(m.trim, [u + p[0], s + r * .75 + p[1], d], [u + a[j][0], s + r * .75 + a[j][1], d], [u + b[j][0], s + r * .75 + b[j][1], d], [u + b[i][0], s + r * .75 + b[i][1], d], [0, 0, -1]); }); }
  /** Rose window in a face frame: sunk disc, rim and petals. */
  function rose(u, y, r, o = {}) { const n = pick(20, 10), by = o.by ?? .14; k.poly(o.glass || m.glass, circle(r, n).map(([a, b]) => [u + a, y + b, -by]), [0, 0, -1]); const A = circle(r * 1.16, n), B = circle(r, n), z = -by - (near ? .16 : .54); A.forEach((p, i) => { const j = (i + 1) % n; k.quad(m.trim, [u + p[0], y + p[1], z], [u + A[j][0], y + A[j][1], z], [u + B[j][0], y + B[j][1], z], [u + B[i][0], y + B[i][1], z], [0, 0, -1]); k.quad(m.trim, [u + p[0], y + p[1], 0], [u + A[j][0], y + A[j][1], 0], [u + A[j][0], y + A[j][1], z], [u + p[0], y + p[1], z], [p[0], p[1], 0]); }); const c = pick(o.petals || 12, 6); for (let i = 0; i < c; i++) { const t = (i / c) * Math.PI * 2, C = Math.cos(t), S = Math.sin(t), e = pick(.09, .16) * (r / 3 + .4), p = (R, q) => [u + C * R - S * q, y + S * R + C * q, z + .02]; k.quad(m.trim, p(r * .2, -e), p(r * .2, e), p(r, e), p(r, -e), [0, 0, -1]); } }
  return { m, span, along, front, dormer, chimney, balustrade, parapet, roofOver, wing, round, pediment, steps, clock, figure, pinnacle, beam, buttress, tracery, rose, hood, pick };
}
