// Shared by the paris-monuments batch (authoring only: geometry never ships in the app bundle).
// Publishing one of those landmarks to the public library needs this file beside its folder.
// Small procedural masonry kit: rotated local frames, walls with real openings,
// mouldings, roofs and turned shapes. Every face is emitted once, outward,
// from an explicit facing hint, so nothing overlaps and nothing is inside out.
// Local axes follow the asset frame: +X east, +Y up, +Z south, real metres.
import * as THREE from 'three';
import { assetBuilder } from '../asset-geometry.js';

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
      if (near && !open && o.mull) for (let i = 1; i <= o.mull; i++) { const u = o.u - o.w / 2 + (i * o.w) / (o.mull + 1), t = o.bar || .14, top2 = o.arch ? o.y1 - (o.arch === true ? o.w / 2 : o.arch) * .35 : o.y1; for (const [p, q, h] of [[at(u - t, o.y0, depth * .45), at(u + t, o.y0, depth * .45), n]]) quad(side, p, q, at(u + t, top2, depth * .45), at(u - t, top2, depth * .45), h); quad(side, at(u - t, o.y0, depth * .45), at(u - t, top2, depth * .45), at(u - t, top2, depth), at(u - t, o.y0, depth), [-ux, 0, -uz]); quad(side, at(u + t, o.y0, depth * .45), at(u + t, top2, depth * .45), at(u + t, top2, depth), at(u + t, o.y0, depth), [ux, 0, uz]); }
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
  function loft(mat, lo, y0, hi, y1) { const n = lo.length, cx = lo.reduce((s, p) => s + p[0], 0) / n, cz = lo.reduce((s, p) => s + p[1], 0) / n; for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = lo[i], c = lo[j], d = hi[j], e = hi[i], m = [(a[0] + c[0]) / 2 - cx, 0, (a[1] + c[1]) / 2 - cz], len = [c[1] - a[1], 0, a[0] - c[0]], sgn = len[0] * m[0] + len[2] * m[2] < 0 ? -1 : 1; quad(mat, [a[0], y0, a[1]], [c[0], y0, c[1]], [d[0], y1, d[1]], [e[0], y1, e[1]], [len[0] * sgn, Math.hypot(...len) * .02, len[2] * sgn]); } }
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
    for (let i = 0; i < k; i++) { const t0 = i / k * Math.PI, t1 = (i + 1) / k * Math.PI, q = (R, t, d) => at(u + Math.cos(t) * R, y0 + Math.sin(t) * R * rise / r, d), m = (t0 + t1) / 2, hint = [ux * Math.cos(m), Math.sin(m), uz * Math.cos(m)]; quad(mat, q(r, t0, by), q(r + w, t0, by), q(r + w, t1, by), q(r, t1, by), n); quad(mat, q(r + w, t0, 0), q(r + w, t0, by), q(r + w, t1, by), q(r + w, t1, 0), hint); quad(mat, q(r, t0, 0), q(r, t0, by), q(r, t1, by), q(r, t1, 0), hint.map((v) => -v)); }
    for (const [t, h] of [[0, -1], [Math.PI, -1]]) { const q = (R, d) => at(u + Math.cos(t) * R, y0, d); quad(mat, q(r, 0), q(r + w, 0), q(r + w, by), q(r, by), [0, h, 0]); }
  }
  /** Dressed stone round openings: slabs proud of the wall at sill, head and (optionally) jambs. */
  function surround(mat, a, c, list, w, by, opt = {}) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]);
    within({ x: a[0], z: a[1], r }, () => { for (const o of list) { const u = opt.left ? L - o.u : o.u, bar = (x, y, ww, h) => block(mat, [x, y, -by / 2], [ww, h, by], { skip: 's' }); if (!opt.nosill && o.y0 > .1) bar(u, o.y0 - w / 2, o.w + 2 * w, w); if (!o.arch) bar(u, o.y1 + w / 2, o.w + 2 * w, w); if (opt.jambs) for (const s of [-1, 1]) { const top = o.arch ? o.y1 - (o.arch === true ? o.w / 2 : o.arch) : o.y1; bar(u + s * (o.w / 2 + w / 2), (o.y0 + top) / 2, w, top - o.y0); } if (o.arch && opt.jambs) archivolt(mat, [0, 0], [L, 0], u, o.y1 - (o.arch === true ? o.w / 2 : o.arch), o.w / 2, w, by, { rise: o.arch === true ? o.w / 2 : o.arch, steps: opt.steps || 6 }); } });
  }
  /** Glazed-tile lozenges: two families of thin strips just proud of a planar roof facet (corners anticlockwise or not). */
  function lozenges(mat, corners, pitch, w, slope = 1.15) {
    const o = corners[0], sub = (p, q) => p.map((v, i) => v - q[i]), e = unit(sub(corners[1], o)), last = sub(corners.at(-1), o), up = unit(sub(last, e.map((v) => v * dot(last, e)))), nn = [e[1] * up[2] - e[2] * up[1], e[2] * up[0] - e[0] * up[2], e[0] * up[1] - e[1] * up[0]], n = nn[1] < 0 ? nn.map((v) => -v) : nn;
    const flatP = corners.map((p) => { const d = sub(p, o); return [dot(d, e), dot(d, up)]; }), at = ([s, t], h) => [0, 1, 2].map((i) => o[i] + e[i] * s + up[i] * t + n[i] * h);
    const S = flatP.map((p) => p[0]), T = Math.max(...flatP.map((p) => p[1])), lo = Math.min(...S), hi = Math.max(...S);
    [1, -1].forEach((dir, f) => { const d = [dir / Math.hypot(1, slope), slope / Math.hypot(1, slope)], m = [d[1], -d[0]]; for (let c = lo - T / slope; c < hi + T / slope; c += pitch) { let t0 = -Infinity, t1 = Infinity; for (let i = 0; i < flatP.length; i++) { const a = flatP[i], b2 = flatP[(i + 1) % flatP.length], cx = flatP.reduce((s, p) => s + p[0], 0) / flatP.length, cy = flatP.reduce((s, p) => s + p[1], 0) / flatP.length; let nx = b2[1] - a[1], ny = a[0] - b2[0]; if ((cx - a[0]) * nx + (cy - a[1]) * ny < 0) { nx = -nx; ny = -ny; } const len = Math.hypot(nx, ny); nx /= len; ny /= len; const num = -((c - a[0]) * nx + (0 - a[1]) * ny) + .25, den = d[0] * nx + d[1] * ny; if (Math.abs(den) < 1e-6) { if (num > 0) t1 = -Infinity; } else if (den > 0) t0 = Math.max(t0, num / den); else t1 = Math.min(t1, num / den); } if (t1 - t0 < .5) continue; const h = .1 + f * .04, q = (t, s) => at([c + d[0] * t + m[0] * s, d[1] * t + m[1] * s], h); quad(mat, q(t0, -w / 2), q(t0, w / 2), q(t1, w / 2), q(t1, -w / 2), n); } });
  }
  const column = (mat, x, z, r, y0, y1, opt = {}) => { const s = near ? opt.seg || 8 : 4, base = opt.base ?? r * .5, cap = opt.cap ?? r * 1.2; lathe(mat, x, z, [[r, y0 + base], [r * .88, y1 - cap]], s, { from: Math.PI / 4 }); if (near || opt.keep) { block(mat, [x, y0 + base / 2, z], [r * 2.6, base, r * 2.6]); if (opt.bell && near) { lathe(mat, x, z, [[r * .92, y1 - cap], [r * .98, y1 - cap * .55], [r * 1.3, y1 - cap * .2]], s, { from: Math.PI / 4 }); block(mat, [x, y1 - cap * .1, z], [r * 2.7, cap * .2, r * 2.7], { skip: 't' }); } else block(mat, [x, y1 - cap / 2, z], [r * 2.7, cap, r * 2.7], { skip: '' }); } };
  /** Carved boss on a -Z face: an irregular faceted mound, for relief that is suggested and not copied. */
  function boss(mat, x, y, z, rx, ry, by, turn = 0, n = 7) { const at = (R, i, d) => { const t = turn + (i / n) * Math.PI * 2, w = 1 + .14 * Math.sin(i * 2.4 + turn * 5); return [x + Math.cos(t) * rx * R * w, y + Math.sin(t) * ry * R * w, z - d]; }; for (let i = 0; i < n; i++) { const t = turn + ((i + .5) / n) * Math.PI * 2, h = [Math.cos(t), Math.sin(t), -.6]; k0(at(1, i, 0), at(1, i + 1, 0), at(.55, i + 1, by), at(.55, i, by), h); } poly(mat, Array.from({ length: n }, (_, i) => at(.55, i, by)), [0, 0, -1]); function k0(...a) { quad(mat, ...a); } }
  // ---- classical and Parisian pieces. Each works in the current frame; "front" faces -Z.
  const front = (w, z = 0) => [[-w / 2, z], [w / 2, z]];
  /** Run `fn(side, length)` in a frame per side of a w x d block: front -Z on that side, x along it. Sides n e s w. */
  function sides(w, d, fn, only = 'nesw') { [['n', 0, 0, -d / 2, w], ['e', Math.PI / 2, w / 2, 0, d], ['s', Math.PI, 0, d / 2, w], ['w', -Math.PI / 2, -w / 2, 0, d]].forEach(([s, r, x, z, L]) => { if (only.includes(s)) within({ x, z, r }, () => fn(s, L)); }); }
  /** Straight moulding along a -Z face: x centre, length, y0..y1, projection. Open at the back. */
  const course = (mat, x, L, y0, y1, by, z = 0, opt = {}) => block(mat, [x, (y0 + y1) / 2, z - by / 2], [L, y1 - y0, by], { skip: opt.skip || (near ? 's' : 'sb') });
  /** Triangular pediment on a -Z face: tympanum set back between raking mouldings, closed roof behind. */
  function pediment(mat, x, w, y, rise, by, back, opt = {}) {
    const rim = opt.rim ?? Math.min(.9, rise * .22), field = opt.field || mat, X = w / 2, k = (X - rim * 1.6) / X, set = Math.min(by * .7, opt.set ?? .4);
    within({ x, y }, () => {
      const O = [[-X, 0], [X, 0], [0, rise]], I = [[-X * k, rim * .75], [X * k, rim * .75], [0, rise - rim * 1.15]];
      for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, q = ([u, v], z) => [u, v, z]; quad(mat, q(O[i], -by), q(O[j], -by), q(I[j], -by), q(I[i], -by), [0, 0, -1]); if (near) { const m = [-(I[j][1] - I[i][1]), I[j][0] - I[i][0]]; quad(mat, q(I[i], -by), q(I[j], -by), q(I[j], -by + set), q(I[i], -by + set), [m[0], m[1], 0]); } }
      poly(field, I.map(([u, v]) => [u, v, near ? -by + set : -by + .02]), [0, 0, -1]);
      quad(mat, [-X, 0, -by], [X, 0, -by], [X, 0, back], [-X, 0, back], [0, -1, 0]);
      for (const s of [-1, 1]) quad(opt.roof || mat, [s * X, 0, -by], [0, rise, -by], [0, rise, back], [s * X, 0, back], [s * rise, X, 0]);
      if (opt.closed) poly(mat, O.map(([u, v]) => [u, v, back]), [0, 0, 1]);
    });
  }
  /** Curved (segmental) pediment on a -Z face. */
  function segment(mat, x, w, y, rise, by, back, opt = {}) {
    const n = near ? 10 : 6, R = (w * w / 4 + rise * rise) / (2 * rise), t = Math.asin(Math.min(1, w / 2 / R)), arc = Array.from({ length: n + 1 }, (_, i) => { const a = -t + 2 * t * i / n; return [x + R * Math.sin(a), y + rise - R + R * Math.cos(a)]; });
    poly(opt.field || mat, [...arc].map(([u, v]) => [u, v, -by]), [0, 0, -1]); if (opt.closed) poly(mat, [...arc].map(([u, v]) => [u, v, back]), [0, 0, 1]);
    for (let i = 0; i < n; i++) { const [a, b2] = [arc[i], arc[i + 1]]; quad(opt.roof || mat, [a[0], a[1], -by], [b2[0], b2[1], -by], [b2[0], b2[1], back], [a[0], a[1], back], [(a[0] + b2[0]) / 2 - x, R, 0]); }
    quad(mat, [x - w / 2, y, -by], [x + w / 2, y, -by], [x + w / 2, y, back], [x - w / 2, y, back], [0, -1, 0]);
    if (near && opt.rim) for (let i = 0; i < n; i++) { const q = (p, s, z) => [x + (p[0] - x) * s, y + (p[1] - y) * s, z], a = arc[i], c = arc[i + 1], z = -by - .15; quad(opt.rim, q(a, 1, z), q(c, 1, z), q(c, .82, z), q(a, .82, z), [0, 0, -1]); quad(opt.rim, q(a, 1, z), q(c, 1, z), q(c, 1, -by), q(a, 1, -by), [0, 1, 0]); quad(opt.rim, q(a, .82, z), q(c, .82, z), q(c, .82, -by), q(a, .82, -by), [0, -1, 0]); }
  }
  /** Flat pilasters on a -Z face at the given x positions. */
  function pilasters(mat, xs, w, y0, y1, by, opt = {}) { for (const x of xs) { block(mat, [x, (y0 + y1) / 2, -by / 2], [w, y1 - y0, by], { skip: near ? 'sbt' : 'sbt' }); if (near && !opt.plain) { const c = opt.cap ?? w * .9; block(mat, [x, y1 - c / 2, -(by + .12) / 2], [w * 1.25, c, by + .12], { skip: 'st' }); block(mat, [x, y0 + w * .25, -(by + .1) / 2], [w * 1.2, w * .5, by + .1], { skip: 'sb' }); } } }
  /** Free columns along a -Z face. */
  const colonnade = (mat, xs, z, r, y0, y1, opt = {}) => { for (const x of xs) column(mat, x, z, r, y0, y1, opt); };
  const spread = (n, L) => Array.from({ length: n }, (_, i) => -L / 2 + (i + .5) * L / n);
  /** Steep slate roof on a w x d block: slopes to a smaller ring, then a low hipped or flat top. */
  function mansard(mat, w, d, y0, h, inset, opt = {}) {
    const a = rect(w, d), c = rect(w - 2 * inset, d - 2 * inset), top = y0 + h; loft(mat, a, y0, c, top);
    if (opt.top) { const W = w - 2 * inset, D = d - 2 * inset; if (W >= D) roof(opt.cap || mat, W, D, top, opt.top, { hip: D / 2 }); else within({ r: Math.PI / 2 }, () => roof(opt.cap || mat, D, W, top, opt.top, { hip: W / 2 })); } else flat(opt.cap || mat, c, top);
  }
  /** Roof dormer facing -Z: window face at z, cheeks running back `run` metres into the slope. */
  function dormer(mat, roofMat, x, y, z, w, h, run, opt = {}) {
    const g = opt.glass || 'glass', X = w / 2, f = w * (opt.frame ?? .2);
    if (near) wall(mat, [x - X, z], [x + X, z], y, y + h, [{ u: X, w: w - 2 * f, y0: y + (opt.sill ?? .12) * h, y1: y + h - f, arch: opt.arch, depth: .18, glass: g }]);
    else { quad(mat, [x - X, y, z], [x + X, y, z], [x + X, y + h, z], [x - X, y + h, z], [0, 0, -1]); quad(g, [x - X + f, y + f, z - .12], [x + X - f, y + f, z - .12], [x + X - f, y + h - f, z - .12], [x - X + f, y + h - f, z - .12], [0, 0, -1]); }
    for (const s of [-1, 1]) quad(roofMat, [x + s * X, y, z], [x + s * X, y + h, z], [x + s * X, y + h, z + run], [x + s * X, y, z + run], [s, 0, 0]);
    const e = near ? .18 : 0, t = opt.rise ?? w * .3;
    if (opt.round && near) segment(mat, x, w + 2 * e, y + h, t, -z + .18, z + run, { roof: roofMat }); else { poly(mat, [[x - X - e, y + h, z - e], [x + X + e, y + h, z - e], [x, y + h + t, z - e]], [0, 0, -1]); for (const s of [-1, 1]) quad(roofMat, [x + s * (X + e), y + h, z - e], [x, y + h + t, z - e], [x, y + h + t, z + run], [x + s * (X + e), y + h, z + run], [s * t, X, 0]); }
  }
  /** Balustrade along a -Z edge: plinth, rail, dies and slim balusters (a pierced band far away). */
  function balustrade(mat, x0, x1, y, z, opt = {}) {
    const h = opt.h || 1.1, t = opt.t || .3, L = x1 - x0, m = (x0 + x1) / 2, n = Math.max(1, Math.round(L / (opt.pitch || 4)));
    if (!near) { block(mat, [m, y + h / 2, z], [L, h, t], { skip: 'b' }); return; }
    block(mat, [m, y + .1, z], [L, .2, t], { skip: 'b' }); block(mat, [m, y + h - .09, z], [L, .18, t + .06], { skip: '' });
    for (let i = 0; i <= n; i++) block(mat, [x0 + L * i / n, y + h / 2 + .06, z], [.5, h + .12, t + .1], { skip: 'b' });
    const k = Math.max(1, Math.round(L / n / (opt.gap || .55))); for (let i = 0; i < n; i++) for (let j = 1; j < k; j++) block(mat, [x0 + L * (i + j / k) / n, y + h / 2, z], [.17, h - .36, .17], { skip: 'bt' });
  }
  const railing = (mat, w, d, y, opt = {}) => sides(w, d, (s, L) => balustrade(mat, -L / 2, L / 2, y, (opt.t || .3) / 2, opt), opt.only);
  /** Standing draped figure: a silhouette with shoulders, head and one arm, h metres to the crown. */
  function figure(mat, x, y, z, h, turn = 0, opt = {}) {
    const n = near ? 7 : 4, u = h / 7.5; within({ x, y, z, r: turn }, () => {
      lathe(mat, 0, 0, [[u * 1.05, 0], [u * .85, u * 2.4], [u * .72, u * 4], [u * .98, u * 5.6], [u * .8, u * 6.1], [u * .28, u * 6.4]], n, {}); lathe(mat, 0, 0, near ? [[u * .28, u * 6.35], [u * .46, u * 6.8], [u * .42, u * 7.2], [0, u * 7.5]] : [[u * .4, u * 6.3], [u * .4, u * 7.1], [0, u * 7.5]], near ? 6 : 4, {});
      if (opt.arm) limb(mat, [u * .8, u * 5.6, 0], [u * (.8 + 1.5 * opt.arm), u * (5.6 + 2 * (opt.lift ?? .6)), -u * .4], u * .26); if (near && opt.arm !== 0) limb(mat, [-u * .8, u * 5.6, 0], [-u * 1.2, u * 3.7, -u * .5], u * .24);
    });
  }
  /** Tapered bar between two points (limbs, spokes, struts); closed at the far end. */
  function limb(mat, p, q, r, r2 = r * .7, seg = near ? 5 : 3) {
    const d = unit([q[0] - p[0], q[1] - p[1], q[2] - p[2]]), s = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], e = unit([d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]]), f = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]];
    const at = (o, R, i) => { const t = i / seg * Math.PI * 2; return [0, 1, 2].map((k) => o[k] + (e[k] * Math.cos(t) + f[k] * Math.sin(t)) * R); }, nn = (i) => { const t = i / seg * Math.PI * 2; return [0, 1, 2].map((k) => e[k] * Math.cos(t) + f[k] * Math.sin(t)); };
    for (let i = 0; i < seg; i++) smooth(mat, [at(p, r, i), at(p, r, i + 1), at(q, r2, i + 1), at(q, r2, i)], [nn(i), nn(i + 1), nn(i + 1), nn(i)]); poly(mat, Array.from({ length: seg }, (_, i) => at(q, r2, i)), d);
  }
  const urn = (mat, x, y, z, h) => lathe(mat, x, z, [[h * .2, y], [h * .12, y + h * .2], [h * .32, y + h * .55], [h * .2, y + h * .8], [0, y + h]], near ? 6 : 4);
  /** Straight flight on a -Z face: `n` steps, w wide at the top, spreading if asked. */
  function steps(mat, x, w, z, y, n, tread, opt = {}) { const N = near ? n : Math.max(1, Math.round(n / 3)), rise = y / N, T = tread * n / N; for (let i = 0; i < N; i++) { const h = y - i * rise, W = w + (opt.spread || 0) * i, D = (i + 1) * T; block(mat, [x, h - rise / 2, z - D / 2], [W + (opt.wrap ? 2 * D : 0), rise, D], { skip: 'bs' }); } }
  /** Pointed-gable pinnacle: square shaft and pyramid. */
  function pinnacle(mat, x, z, w, y0, y1, y2) { const r = rect(w, w, x, z); walls(mat, r, y0, y1); if (near) band(mat, r, y1 - w * .2, y1, w * .12, {}); spire(mat, near ? offset(outward(r), w * .1) : r, y1, y2); }
  /** Clear opening through a slab: soffit and jambs between two -Z faced walls at z0 and z1. */
  function tunnel(mat, o, z0, z1) { const s = openingShape(o); for (let i = 1; i < s.length; i++) { const p = s[i], q = s[(i + 1) % s.length]; quad(mat, [p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1], [-(q[1] - p[1]), q[0] - p[0], 0]); } }
  /** A regular front on -Z, centred on x = 0: `rows` of windows in n bays; one in `opt.lit` is lit at night. */
  function facade(mat, L, y0, y1, n, rows, opt = {}) {
    const a = [-L / 2, 0], c = [L / 2, 0], e = opt.edge ?? 0, list = [];
    rows.forEach((o, f) => { bays(n, e, L - e, { depth: .28, ...o }).forEach((w, i) => { if (opt.omit?.(i, f)) return; list.push({ ...w, glass: w.glass !== undefined ? w.glass : opt.lit && (i * 7 + f * 5 + (opt.seed || 0) * 3) % opt.lit === 0 ? 'lit' : 'glass' }); }); });
    wall(mat, a, c, y0, y1, list, opt); if (near && opt.trim) surround(opt.trim, a, c, list.filter((o) => o.y0 > y0 + .3), opt.rim ?? .24, opt.by ?? .12, { jambs: true });
    return list;
  }
  /** Run `fn(length)` in a frame on the edge a to c (outside on the left hand): front -Z, x along it from the middle. */
  const edge = (a, c, fn) => within({ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  /** Sloping faces between two outward rings of equal length, also for rings with inward corners. */
  const slope = (mat, lo, y0, hi, y1, skip = []) => lo.forEach((a, i) => { if (skip.includes(i)) return; const j = (i + 1) % lo.length, c = lo[j], d = hi[j], e = hi[i]; quad(mat, [a[0], y0, a[1]], [c[0], y0, c[1]], [d[0], y1, d[1]], [e[0], y1, e[1]], [c[1] - a[1], Math.hypot(c[0] - a[0], c[1] - a[1]) * .1, a[0] - c[0]]); });
  function finish() {
    for (const [mat, o] of out) { if (!o.i.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3)); g.setIndex(o.i); g.deleteAttribute('uv'); b.put(g, mat); }
    return b.finish();
  }
  return { near, poly, quad, smooth, flat, wall, walls, courses, prism, band, loft, spire, lathe, dome, block, roof, archivolt, surround, lozenges, column, boss, within, finish, front, sides, course, pediment, segment, pilasters, colonnade, spread, mansard, dormer, balustrade, railing, figure, limb, urn, steps, pinnacle, tunnel, facade, edge, slope, openingShape };
}
/** n equal openings between u0 and u1. */
export const bays = (n, u0, u1, o) => Array.from({ length: n }, (_, i) => ({ ...o, u: u0 + ((i + .5) * (u1 - u0)) / n }));
