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

// ---- Additions for framed towers, trusses and curved roofs. `k` is what masonry() returns.
const vec = { sub: (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], add: (p, q, s = 1) => [p[0] + q[0] * s, p[1] + q[1] * s, p[2] + q[2] * s], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit: (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] };
export { vec };
/**
 * A framed wall from a to c (outside on the left hand): glass behind piers and floor bands that stand proud of it.
 * n bays, m storeys, pier width pw, band height bh, piers `by` proud, bands at `share` of that.
 * `ends`: how far the first and last pier run past the corner (by at an outer corner, 0 in an angle).
 * Far away the same plane is cut into plain strips or cells, so nothing is layered.
 */
export function frame(k, { glass = 'glass', pier, band = pier }, a, c, y0, y1, { n, m, pw = 1, bh = 1.2, by = .35, share = .55, ends = [by, by], far = 'cells', fn = 2, fm = 2, foot = true, cap = bh } = {}) {
  const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]), h = (y1 - y0) / m;
  k.within({ x: a[0], z: a[1], r }, () => {
    const face = (mat, x0, x1, lo, hi, z = 0) => k.quad(mat, [x0, lo, z], [x1, lo, z], [x1, hi, z], [x0, hi, z], [0, 0, -1]);
    if (!k.near) {
      const M = Math.max(1, Math.round(m / fm)), H = (y1 - y0) / M, N = Math.max(1, Math.round(n / fn)), W = L / N, bar = bh * H / h, post = Math.min(W * .6, pw * n / N);
      if (far === 'strips') for (let j = 0; j < M; j++) { face(band, 0, L, y0 + j * H, y0 + j * H + bar); face(glass, 0, L, y0 + j * H + bar, y0 + (j + 1) * H); }
      else if (far === 'columns') { for (let i = 0; i < N; i++) { face(pier, i * W, i * W + post / 2, y0, y1); face(glass, i * W + post / 2, (i + 1) * W - post / 2, y0, y1); face(pier, (i + 1) * W - post / 2, (i + 1) * W, y0, y1); } }
      else for (let i = 0; i < N; i++) { face(pier, i * W, i * W + post / 2, y0, y1); face(pier, (i + 1) * W - post / 2, (i + 1) * W, y0, y1); for (let j = 0; j < M; j++) { face(band, i * W + post / 2, (i + 1) * W - post / 2, y0 + j * H, y0 + j * H + bar); face(glass, i * W + post / 2, (i + 1) * W - post / 2, y0 + j * H + bar, y0 + (j + 1) * H); } }
      return;
    }
    face(glass, 0, L, y0, y1);
    const b = by * share, w = L / n;
    if (bh > 0) { for (let j = foot ? 0 : 1; j < m; j++) k.block(band, [L / 2, y0 + j * h + bh / 2, -b / 2], [L, bh, b], { skip: 'sew' }); k.block(band, [L / 2, y1 - cap / 2, -b / 2], [L, cap, b], { skip: 'sew' }); }
    if (pw > 0) for (let i = 0; i <= n; i++) { const x0 = i ? i * w - pw / 2 : -ends[0], x1 = i < n ? i * w + pw / 2 : L + ends[1]; k.block(pier, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip: 'sb' + (i ? '' : 'w') + (i < n ? '' : 'e') }); }
  });
}
/** frame() round a whole ring; `opt(i, L)` answers each side (null = plain wall in the pier material, false = nothing). */
export function frames(k, mats, ring, y0, y1, opt) {
  const r = outward(ring), N = r.length, turn = (i) => { const p = r[(i + N - 1) % N], q = r[i], s = r[(i + 1) % N]; return (q[0] - p[0]) * (s[1] - q[1]) - (q[1] - p[1]) * (s[0] - q[0]) > 0; };
  r.forEach((p, i) => { const q = r[(i + 1) % N], L = Math.hypot(q[0] - p[0], q[1] - p[1]), o = opt(i, L, p, q); if (o === false) return; if (!o) { k.wall(mats.pier, p, q, y0, y1); return; } const by = o.by ?? .35; frame(k, { ...mats, ...o.mats }, p, q, y0, y1, { ends: [turn(i) ? by : 0, turn((i + 1) % N) ? by : 0], ...o }); });
  return r;
}
/** Straight member between two points, w across (level) and h deep. */
export function beam(k, mat, p, q, w, h = w, { ends = false, side } = {}) {
  const d = vec.unit(vec.sub(q, p)), s = side ? vec.unit(side) : Math.abs(d[1]) > .999 ? [1, 0, 0] : vec.unit(vec.cross(d, [0, 1, 0])), u = vec.unit(vec.cross(s, d));
  const P = (o, i, j) => vec.add(vec.add(o, s, i * w / 2), u, j * h / 2), neg = (v) => v.map((x) => -x);
  for (const [i, j, i2, j2, hint] of [[-1, 1, 1, 1, u], [1, -1, -1, -1, neg(u)], [1, 1, 1, -1, s], [-1, -1, -1, 1, neg(s)]]) k.quad(mat, P(p, i, j), P(q, i, j), P(q, i2, j2), P(p, i2, j2), hint);
  if (ends) for (const [o, hint] of [[p, neg(d)], [q, d]]) k.quad(mat, P(o, -1, -1), P(o, 1, -1), P(o, 1, 1), P(o, -1, 1), hint);
}
/** Mitred member along a chain of points; `side` is the level direction across it. */
export function rib(k, mat, pts, w, h = w, { side, ends = true, skip = '' } = {}) {
  const n = pts.length, rows = pts.map((p, i) => { const t = vec.unit(vec.sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])), s = side ? vec.unit(side) : vec.unit(vec.cross(t, [0, 1, 0])), u = vec.unit(vec.cross(s, t)); let g = 1; if (i && i < n - 1) { const e = vec.unit(vec.sub(p, pts[i - 1])); g = 1 / Math.max(.5, vec.dot(e, t)); } return { t, s, u, c: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => vec.add(vec.add(p, s, a * w / 2), u, b * h * g / 2)) }; });
  const neg = (v) => v.map((x) => -x);
  for (let i = 1; i < n; i++) { const A = rows[i - 1], B = rows[i]; [['b', 0, 1, neg(vec.add(A.u, B.u))], ['r', 1, 2, vec.add(A.s, B.s)], ['t', 2, 3, vec.add(A.u, B.u)], ['l', 3, 0, neg(vec.add(A.s, B.s))]].forEach(([id, a, b, hint]) => { if (!skip.includes(id)) k.quad(mat, A.c[a], A.c[b], B.c[b], B.c[a], hint); }); }
  if (ends) for (const [r, sgn] of [[rows[0], -1], [rows[n - 1], 1]]) k.quad(mat, ...r.c, r.t.map((v) => v * sgn));
}
/** Curved skin through rows of points; `hint(p)` answers a vector on its outer side. `back` adds the inside face. */
export function skin(k, mat, rows, hint, { back, crisp = false } = {}) {
  const R = rows.length, C = rows[0].length, nor = rows.map((row, i) => row.map((p, j) => { let n = vec.unit(vec.cross(vec.sub(rows[Math.min(R - 1, i + 1)][j], rows[Math.max(0, i - 1)][j]), vec.sub(row[Math.min(C - 1, j + 1)], row[Math.max(0, j - 1)]))); if (vec.dot(n, hint(p)) < 0) n = n.map((v) => -v); return n; }));
  for (let i = 1; i < R; i++) for (let j = 1; j < C; j++) { const q = [rows[i - 1][j - 1], rows[i - 1][j], rows[i][j], rows[i][j - 1]], n = [nor[i - 1][j - 1], nor[i - 1][j], nor[i][j], nor[i][j - 1]]; if (crisp) k.quad(mat, ...q, hint(q[0])); else k.smooth(mat, q, n); if (back) k.smooth(back, [...q].reverse(), [...n].reverse().map((v) => v.map((x) => -x))); }
}
/**
 * Round window in a wall from a to c: draws the ring, the tracery and the two lower corners of its square bay,
 * and answers the opening that the wall has to leave. `u` is measured like the wall's openings.
 */
export function rose(k, { wall, ring = wall, spoke = ring, glass }, a, c, u, y, r, { left, depth = .5, w = .4, by = .2, n = 10, hub = .3 } = {}) {
  const L = Math.hypot(c[0] - a[0], c[1] - a[1]), at = left ? L - u : u, S = k.near ? 8 : 4;
  k.within({ x: a[0], y, z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => {
    const P = (q, t, d = 0) => [at + Math.cos(t) * q, Math.sin(t) * q, d];
    for (const s of [-1, 1]) for (let i = 0; i < S; i++) { const t0 = -Math.PI / 2 + s * i / S * Math.PI / 2, t1 = -Math.PI / 2 + s * (i + 1) / S * Math.PI / 2; k.poly(wall, [[at + s * r, -r, 0], P(r, t0), P(r, t1)], [0, 0, -1]); if (k.near) k.quad(wall, P(r, t0), P(r, t1), P(r, t1, depth), P(r, t0, depth), [0, 1, 0]); }
    // far: one round pane level with the wall, so it does not share its plane with the corner pieces
    if (!k.near) { k.poly(glass || 'glass', Array.from({ length: 4 * S }, (_, i) => P(r, i / (2 * S) * Math.PI)), [0, 0, -1]); return; }
    const N = 20; for (let i = 0; i < N; i++) { const t0 = i / N * Math.PI * 2, t1 = (i + 1) / N * Math.PI * 2, m = (t0 + t1) / 2, h = [Math.cos(m), Math.sin(m), 0]; k.quad(ring, P(r, t0, -by), P(r + w, t0, -by), P(r + w, t1, -by), P(r, t1, -by), [0, 0, -1]); k.quad(ring, P(r + w, t0, 0), P(r + w, t0, -by), P(r + w, t1, -by), P(r + w, t1, 0), h); k.quad(ring, P(r, t0, 0), P(r, t0, -by), P(r, t1, -by), P(r, t1, 0), h.map((v) => -v)); }
    const bar = (q0, q1, t, b) => { const d = [Math.cos(t), Math.sin(t)], e = [-d[1] * b, d[0] * b], z = depth - .15; k.quad(spoke, [at + d[0] * q0 + e[0], d[1] * q0 + e[1], z], [at + d[0] * q1 + e[0], d[1] * q1 + e[1], z], [at + d[0] * q1 - e[0], d[1] * q1 - e[1], z], [at + d[0] * q0 - e[0], d[1] * q0 - e[1], z], [0, 0, -1]); };
    for (let i = 0; i < n; i++) bar(r * hub, r, i / n * Math.PI * 2, r * .035); for (let i = 0; i < 12; i++) { const t0 = i / 12 * Math.PI * 2, t1 = (i + 1) / 12 * Math.PI * 2, z = depth - .16; for (const [p, q] of [[r * hub, r * (hub + .08)], [r * .74, r * .8]]) k.quad(spoke, P(p, t0, z), P(q, t0, z), P(q, t1, z), P(p, t1, z), [0, 0, -1]); }
  });
  return { u, w: 2 * r, y0: y - r, y1: y + r, arch: true, depth: k.near ? depth : 0, glass: k.near ? glass : null, steps: S * 2 };
}
