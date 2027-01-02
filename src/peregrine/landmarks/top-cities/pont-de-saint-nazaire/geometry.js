// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './pont-de-saint-nazaire-parts.js';
import { SPEC, PALETTES } from './config.js';
import { LINE } from './pont-de-saint-nazaire-alignment.js';
import { deckHeight, RAMP } from './pont-de-saint-nazaire-profile.js';

// Stations run along the deck from the north abutment. Published spans: 22 x 50.7, 158 + 404 + 158, 30 x 50.7 m.
const ACC = LINE.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - LINE[i - 1][0], p[1] - LINE[i - 1][1]) : 0), a), []), END = ACC[ACC.length - 1];
const PYLON = [1273.8, 1677.8], SIDE = 158, BAY = 50.7, FOOT = -.4;
const STEEL = [PYLON[0] - SIDE, PYLON[1] + SIDE];
// Where the deck stands 4.6 m up: retaining walls below that, open viaduct above.
export const SOLID = (() => { let a = 0, b = END; while (deckHeight(a) < 4.6) a += 2; while (deckHeight(b) < 4.6) b -= 2; return [a, b]; })();
// Road surface and sideways direction at a station.
function at(s) {
  let i = 1; while (i < LINE.length - 1 && ACC[i] < s) i++;
  const f = (s - ACC[i - 1]) / (ACC[i] - ACC[i - 1]), dir = (j) => { const a = LINE[Math.max(0, j - 1)], b = LINE[Math.min(LINE.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const d0 = dir(i - 1), d1 = dir(i), t = [d0[0] + (d1[0] - d0[0]) * f, d0[1] + (d1[1] - d0[1]) * f], l = Math.hypot(...t), v = LINE[i - 1].map((p, k) => p + (LINE[i][k] - p) * f);
  return { x: v[0], z: v[1], y: deckHeight(s), tx: t[0] / l, tz: t[1] / l };
}

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { blue: 'steel', walk: 'concrete', dark: 'concrete' } }, (y) => (y < 0 ? 0 : 1)), { near } = k;
  const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  // Where the ramps come down, the girders run into the ground.
  const off = (q, o, y) => [q.x - q.tz * o, Math.max(FOOT, y), q.z + q.tx * o];
  const bar = (mat, a, b, w, d, n = 4) => { const t = unit(sub(b, a)), s = Math.abs(t[1]) > .97 ? [0, 0, 1] : unit(cross([0, 1, 0], t)), u = unit(cross(t, s)), r = n === 3 ? [[0, .6], [.55, -.4], [-.55, -.4]] : [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], p = (c, [i, j]) => c.map((v, e) => v + s[e] * i * w + u[e] * j * d); r.forEach((c, i) => { const e = r[(i + 1) % r.length], m = [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2]; k.quad(mat, p(a, c), p(a, e), p(b, e), p(b, c), s.map((v, j) => v * m[0] + u[j] * m[1])); }); };
  // Stations of a stretch: the breaks plus regular steps, so long strips follow the curve and the crest.
  const run = (a, b, step) => { const cuts = [a, ...[RAMP, END - RAMP].filter((s) => s > a + 1 && s < b - 1), b], out = [at(a)]; for (let c = 1; c < cuts.length; c++) { const [u, v] = [cuts[c - 1], cuts[c]], n = Math.max(1, Math.round((v - u) / (v <= RAMP || u >= END - RAMP ? 16 : step))); for (let i = 1; i <= n; i++) out.push(at(u + (v - u) * i / n)); } return out; };
  const strip = (mat, st, o0, y0, o1, y1, hint) => { for (let i = 1; i < st.length; i++) { const p = st[i - 1], q = st[i]; k.quad(mat, off(p, o0, p.y + y0), off(q, o0, q.y + y0), off(q, o1, q.y + y1), off(p, o1, p.y + y1), hint || [-(q.tz) * Math.sign(o0 + o1), .001, q.tx * Math.sign(o0 + o1)]); } };
  const up = [0, 1, 0], down = [0, -1, 0], S = near ? 20 : 50.7, whole = [[0, STEEL[0]], STEEL, [STEEL[1], END]];

  // ---- Deck. Viaducts: concrete slab on girders. Middle: blue-grey steel box, 720 m without a joint.
  whole.forEach(([a, b], part) => {
    const st = run(a, b, S), steel = part === 1, W = steel ? 7.5 : 7, edge = steel ? 'steel' : 'concrete', H = steel ? -3.2 : -2.95;
    strip('asphalt', st, -6, 0, 6, 0, up);
    for (const e of [-1, 1]) { strip(near ? 'walk' : edge, st, e * 6, .22, e * W, .22, up); if (near) for (let i = 1; i < st.length; i++) { const p = st[i - 1], q = st[i]; k.quad("walk", off(p, e * 6, p.y), off(q, e * 6, q.y), off(q, e * 6, q.y + .22), off(p, e * 6, p.y + .22), [q.tz * e, 0, -q.tx * e]); } strip(edge, st, e * W, steel ? -.75 : -.45, e * W, .22); }
    if (steel) { for (const e of [-1, 1]) strip('steel', st, e * W, -.75, e * 4.6, H, null); strip('steel', st, -4.6, H, 4.6, H, down); }
    else if (near) { for (const e of [-1, 1]) strip('dark', st, e * W, -.45, e * 5.4, -.6, down); strip('dark', st, -5.4, -.6, 5.4, -.6, down); for (const g of [-5, -1.7, 1.7, 5]) { for (const e of [-.32, .32]) for (let i = 1; i < st.length; i++) { const p = st[i - 1], q = st[i]; k.quad('concrete', off(p, g + e, p.y - .6), off(q, g + e, q.y - .6), off(q, g + e, q.y + H), off(p, g + e, p.y + H), [-q.tz * e, 0, q.tx * e]); } strip('concrete', st, g - .32, H, g + .32, H, down); } }
    else { for (const e of [-1, 1]) { strip('concrete', st, e * W, -.45, e * 5.3, -.6, down); strip('concrete', st, e * 5.3, -.6, e * 5.3, H); } strip('concrete', st, -5.3, H, 5.3, H, down); }
    // Lane lines: three lanes, dashed between them.
    if (near) for (const e of [-1, 1]) { const y = .11; strip('paint', st, e * 5.72, y, e * 5.86, y, up); for (let s = a + 4; s < b - 5; s += 13) { const p = at(s), q = at(s + 3.5); k.quad('paint', off(p, e * 1.92, p.y + y), off(q, e * 1.92, q.y + y), off(q, e * 2.08, q.y + y), off(p, e * 2.08, p.y + y), up); } }
    // Blue parapets on both edges.
    const R = W - .22;
    for (const e of [-1, 1]) {
      if (!near) { strip('blue', st, e * R, .22, e * R, 1.3); strip('blue', st, e * (R - .2), .22, e * (R - .2), 1.3, null); for (let i = 1; i < st.length; i++) k.quad('blue', off(st[i - 1], e * (R - .2), st[i - 1].y + 1.3), off(st[i], e * (R - .2), st[i].y + 1.3), off(st[i], e * R, st[i].y + 1.3), off(st[i - 1], e * R, st[i - 1].y + 1.3), up);
        // From afar the lit deck line at night is a row of lamps on plain posts.
        for (let s = a + (e > 0 ? .25 : .75) * BAY * 2; s < b - 2; s += BAY * 2) { const p = at(s); bar('blue', off(p, e * R, p.y + 1.2), off(p, e * R, p.y + 10.8), .34, .34, 3); const l = off(p, e * (R - 1), p.y + 11); k.within({ x: l[0], y: l[1], z: l[2], r: Math.atan2(p.tz, p.tx) }, () => k.block('lamp', [0, 0, 0], [1.1, .5, 2.2], { skip: '' })); }
        continue; }
      for (let i = 1; i < st.length; i++) { const p = st[i - 1], q = st[i]; for (const [y, w] of [[1.28, .16], [.86, .07], [.5, .07]]) bar('blue', off(p, e * R, p.y + y), off(q, e * R, q.y + y), w, w); }
      const n = Math.round((b - a) / 3.4); for (let i = 0; i <= n; i++) { const p = at(a + (b - a) * i / n); bar('blue', off(p, e * R, p.y + .22), off(p, e * R, p.y + 1.22), .12, .12, 3); }
      // Lamp posts, alternating from side to side.
      const m = Math.floor((b - a) / (BAY * 2)); for (let i = 0; i <= m; i++) { const s = a + (i + (e > 0 ? .25 : .75)) * BAY * 2; if (s > b - 2) continue; const p = at(s), o = (u, y) => off(p, e * u, p.y + y); bar('blue', o(R + .02, .22), o(R - .5, 10.6), .2, .2, 3); bar('blue', o(R - .5, 10.6), o(R - 2.1, 11.1), .14, .14, 3); k.within({ x: o(R - 2.4, 0)[0], y: p.y + 11.1, z: o(R - 2.4, 0)[2], r: Math.atan2(p.tz, p.tx) }, () => k.block('lamp', [0, 0, 0], [.5, .22, 1.1], { skip: '' })); }
    }
  });
  // Closing faces where the concrete viaducts meet the steel box, and the two abutments: retaining walls as far as the deck is under 4.6 m.
  for (const [s, h] of [[STEEL[0], -1], [STEEL[1], 1]]) { const p = at(s); k.poly('steel', [off(p, -7.5, p.y - .02), off(p, -7.5, p.y - .75), off(p, -4.6, p.y - 3.2), off(p, 4.6, p.y - 3.2), off(p, 7.5, p.y - .75), off(p, 7.5, p.y - .02)], [p.tx * h, 0, p.tz * h]); }
  for (const [a, b, h] of [[0, SOLID[0], 1], [SOLID[1], END, -1]]) {
    const st = run(a, b, 16), p = at(h > 0 ? b : a), W = 6.7;
    for (let i = 1; i < st.length; i++) for (const e of [-1, 1]) { const u = st[i - 1], v = st[i]; k.quad('concrete', off(u, e * W, FOOT), off(v, e * W, FOOT), off(v, e * W, v.y - .44), off(u, e * W, u.y - .44), [-v.tz * e, 0, v.tx * e]); }
    k.quad('concrete', off(p, -W, FOOT), off(p, W, FOOT), off(p, W, p.y - .44), off(p, -W, p.y - .44), [p.tx * h, 0, p.tz * h]);
  }

  // ---- Viaduct piers: two H-shaped concrete shafts under a cross-head.
  const pier = (s, twin) => { const p = at(s), T = p.y - 2.95 - (twin ? .3 : 0); k.within({ x: p.x, z: p.z, r: Math.atan2(p.tz, p.tx) }, () => {
    const cap = near ? 1.1 : 0; if (near) k.block('concrete', [0, T - cap / 2, 0], [2.9, cap, 11.4], { skip: '' });
    for (const c of [-3.35, 3.35]) k.within({ z: c }, () => { const a = 1.25, b = 2.05, g = .5, w = .62;
      k.prism('concrete', near ? [[-a, -b], [a, -b], [a, -b + w], [g - .1, -b + w], [g - .1, b - w], [a, b - w], [a, b], [-a, b], [-a, b - w], [-g + .1, b - w], [-g + .1, -b + w], [-a, -b + w]] : [[-a, -b], [a, -b], [a, b], [-a, b]], FOOT, T - cap, { top: false }); });
    if (near && T > 2.4) k.block('concrete', [0, FOOT + 1.1, 0], [4.6, 2.2, 13], { skip: 'b' });
  }); };
  for (let i = 0; i < 22; i++) { const s = STEEL[0] - i * BAY; if (s > SOLID[0] + 8) pier(s, i === 0); }
  for (let i = 0; i < 30; i++) { const s = STEEL[1] + i * BAY; if (s < SOLID[1] - 8) pier(s, i === 0); }

  // ---- Main piers, pylons and stays.
  const BASE = 57.7, HEAD = 125, JOIN = 107.5, BANDS = 11;
  for (const s of PYLON) {
    const p = at(s), T = p.y - 3.35;
    k.within({ x: p.x, z: p.z, r: Math.atan2(p.tz, p.tx) }, () => {
      const hex = (a, b, c) => [[-a, -b], [0, -c], [a, -b], [a, b], [0, c], [-a, b]];
      k.prism('concrete', hex(6.6, 13.4, 17), FOOT, 1.5);
      // Hollow four-cell pier: vertical grooves mark the cells; shoulders beside the deck carry the pylon feet.
      const a = 3.7, b = 12.3, g = near ? .45 : 0, ring = near ? [[-a, -b], [a, -b], [a, -6.6], [a - g, -6.3], [a - g, -5.9], [a, -5.6], [a, -.4], [a - g, -.15], [a - g, .15], [a, .4], [a, 5.6], [a - g, 5.9], [a - g, 6.3], [a, 6.6], [a, b], [-a, b], [-a, 6.6], [-a + g, 6.3], [-a + g, 5.9], [-a, 5.6], [-a, .4], [-a + g, .15], [-a + g, -.15], [-a, -.4], [-a, -5.6], [-a + g, -5.9], [-a + g, -6.3], [-a, -6.6]] : [[-a, -b], [a, -b], [a, b], [-a, b]];
      k.prism('concrete', ring, 1.5, T - .3);
      for (const e of [-1, 1]) { const m = e * 10.1; k.block('concrete', [0, (T - .3 + BASE) / 2, m], [2 * a - .3, BASE - T + .3, 4.2], { skip: 'b' }); if (near) k.block('dark', [0, BASE + .2, e * 10.1], [2.6, .4, 2.6], { skip: 'b' }); }
      // Inverted V of two steel boxes, eleven bands, red at foot and head.
      const at2 = (y) => y < JOIN ? 10.1 - (y - BASE) / (JOIN - BASE) * 8.85 : 1.25, hw = (y) => y < JOIN ? 1.12 + (y - BASE) / (JOIN - BASE) * .13 : 1.25, dx = (y) => 1.45 - (y - BASE) / (HEAD - BASE) * .1, y0 = BASE + (near ? .4 : 0);
      for (let i = 0; i < BANDS; i++) {
        const cut = [y0 + (HEAD - y0) * i / BANDS, y0 + (HEAD - y0) * (i + 1) / BANDS], mat = i % 2 ? 'white' : 'red', ys = cut[0] < JOIN && cut[1] > JOIN ? [cut[0], JOIN, cut[1]] : cut;
        for (let j = 1; j < ys.length; j++) { const l = ys[j - 1], h = ys[j]; for (const e of [-1, 1]) {
          const q = (y, i2, x) => [x * dx(y), y, e * at2(y) + i2 * hw(y)];
          k.quad(mat, q(l, e, -1), q(l, e, 1), q(h, e, 1), q(h, e, -1), [0, 0, e]); if (l < JOIN - .01) k.quad(mat, q(l, -e, -1), q(l, -e, 1), q(h, -e, 1), q(h, -e, -1), [0, 0, -e]);
          for (const x of [-1, 1]) k.quad(mat, q(l, -1, x), q(l, 1, x), q(h, 1, x), q(h, -1, x), [x, 0, 0]); } }
      }
      k.flat('red', [[-1.35, -2.5], [1.35, -2.5], [1.35, 2.5], [-1.35, 2.5]], HEAD);
      if (near) { k.block('dark', [0, HEAD + .5, 0], [1, 1, 1], { skip: 'b' }); k.block('dark', [0, HEAD + 2.6, 0], [.14, 3.2, .14], { skip: 'b' }); for (let i = 0; i < 9; i++) for (const x of [-1, 1]) k.block('dark', [x * 1.52, 109.8 + i * 1.65, 0], [.36, .5, 3.4], { skip: x > 0 ? 'w' : 'e' }); }
    });
    // 72 locked-coil stays: nine a side in each of the four fans.
    const inward = s === PYLON[0] ? 1 : -1;
    for (const dir of [-1, 1]) for (let i = 0; i < 9; i++) for (const e of [-1, 1]) {
      const reach = dir === inward ? 34 + i * 19.6 : 32 + i * 15.2, q = at(s + dir * reach), foot = off(q, e * 7.62, q.y + .1), y = 109.8 + i * 1.65, top = [p.x + p.tx * dir * 1.68 - p.tz * e * 1.45, y, p.z + p.tz * dir * 1.68 + p.tx * e * 1.45];
      bar('cable', foot, top, near ? .26 : .55, near ? .26 : .55, 3);
      if (near) { const v = unit(sub(top, foot)); bar('blue', foot.map((c, j) => c - v[j] * .9), foot.map((c, j) => c + v[j] * 2.6), .5, .5); }
    }
  }
  return k.finish();
}
