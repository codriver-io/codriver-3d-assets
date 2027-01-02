import { masonry, rect, circle, bays } from './beffroi-chambre-de-commerce-lille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Plan from OSM relation 9430564; roof heights from IGN LiDAR HD; storeys and belfry stages from photographs.
const RING = [[10.3, 12], [-22.9, -27.4], [-22.4, -37.5], [-9, -35.2], [-3, -41], [10.7, -56], [23, -61.5], [39.7, -59], [40.4, -22.5], [22.3, 10.8], [20, 12], [13, 12.4]];
// mansard: eave ring, ridge ring, courtyard ring (same vertex order)
const R0 = [[10.4, 10.2], [-21.4, -27.4], [-21.1, -35.8], [-8.6, -33.6], [-2.2, -39.8], [11.5, -54.7], [23.1, -59.9], [38.4, -57.6], [38.9, -22.9], [21.4, 9.4]];
const R1 = [[11.5, 5.5], [-17.4, -28.6], [-17.3, -31.4], [-7.4, -29.6], [.3, -36.6], [13.2, -50.6], [23.2, -55.4], [34.4, -53.6], [34.8, -24], [19.5, 4.5]];
const R2 = [[13.5, .5], [-12.4, -29.6], [-12.4, -29.7], [-5.6, -26.2], [3.2, -32.6], [15, -46], [23.4, -50], [29.9, -48.8], [30.3, -25.2], [17.6, -1]];
const TOWER = { x: 16.5, z: 13, r: -5 * Math.PI / 180 };
const EAVE = 22.5, RIDGE = 30.5;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: {} }), { near } = k;
  const bar = (mat, u, y, d, w, h, t, skip = 'bs') => k.block(mat, [u, y, -d + t / 2], [w, h, t], { skip }); // front face d proud of the wall plane

  /** Triangular pediment over a local wall plane: base centre (u, y), width w, rise h, d proud. */
  function pediment(u, y, w, h, d, back = .1, mat = 'stone') {
    const a = [u - w / 2, y, -d], b = [u + w / 2, y, -d], c = [u, y + h, -d], A = [a[0], y, back], B = [b[0], y, back], C = [u, y + h, back];
    k.poly(mat, [a, b, c], [0, 0, -1]); k.poly(mat, [A, B, C], [0, 0, 1]);
    k.quad(mat, a, c, C, A, [-1, 1, 0]); k.quad(mat, c, b, B, C, [1, 1, 0]); k.quad(mat, a, b, B, A, [0, -1, 0]);
  }
  /** Stone gable dormer standing on the cornice at u. */
  function gable(u, w = 2.6, h = 3.4) {
    k.block('stone', [u, EAVE + h / 2, .25], [w, h, .9]);
    pediment(u, EAVE + h, w + .4, w * .55, .3, .7);
    k.quad('glass', [u - w * .28, EAVE + .8, -.31], [u + w * .28, EAVE + .8, -.31], [u + w * .28, EAVE + h - .5, -.31], [u - w * .28, EAVE + h - .5, -.31], [0, 0, -1]);
    if (near) k.block('slate', [u, EAVE + h * .4, 1.8], [w * .8, h * .8, 2.2], { skip: 'bn' });
    if (near) {
      for (const s of [-1, 1]) { k.block('stone', [u + s * (w / 2 + .15), EAVE + h * .7, 0], [.3, h * 1.4, .4]); k.spire('stone', rect(.34, .34, u + s * (w / 2 + .15), 0), EAVE + h * 1.4, EAVE + h * 1.4 + .8); }
      bar('stone', u, EAVE + h - .15, .38, w + .3, .3, .2);
    }
    if (near) k.lathe('slate', u, .2, [[.22, EAVE + h + w * .55 - .3], [.28, EAVE + h + w * .55 + .2], [0, EAVE + h + w * .55 + 1.2]], near ? 5 : 3);
  }
  /** Far model: the first floor as plain pieces, brick and stone bands between flush windows. */
  function striped(a, b, L, list) {
    const at = (u) => [a[0] + (b[0] - a[0]) * u / L, a[1] + (b[1] - a[1]) * u / L], lo = 7, hi = 10.3;
    k.wall('brick', a, b, 6.3, lo, []); k.wall('brick', a, b, hi, 11.2, []);
    const cuts = [0, ...list.flatMap((o) => [o.u - o.w / 2, o.u + o.w / 2]), L];
    for (let i = 0; i + 1 < cuts.length; i++) {
      const p = at(cuts[i]), q = at(cuts[i + 1]);
      if (i % 2) k.wall('glass', p, q, lo, hi, []); else for (const [m, y0, y1] of [['brick', 7, 7.6], ['stone', 7.6, 8.3], ['brick', 8.3, 9.1], ['stone', 9.1, 9.8], ['brick', 9.8, 10.3]]) k.wall(m, p, q, y0, y1, []);
    }
  }
  /** One street front a to b (outside on the left). */
  function front(a, b, n, o = {}) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]), bw = L / n, us = Array.from({ length: n }, (_, i) => (i + .5) * bw), ww = Math.min(2.2, bw * .52);
    const ground = us.map((u, i) => ({ u, w: Math.min(3.2, bw * .68), y0: .25, y1: 5.2, arch: true, depth: .6, mull: 1, side: 'stone' }));
    const floors = [[7, 10.3], [11.8, 15.2], [16.2, 19.3], [20, 21.8]];
    const upper = floors.flatMap(([y0, y1], f) => us.map((u) => ({ u, w: ww, y0, y1, depth: .38, mull: f < 3 ? 1 : 0, side: 'stone' })));
    k.wall('stone', a, b, 0, 6.3, ground);
    if (near) k.wall('brick', a, b, 6.3, EAVE, upper);
    else { striped(a, b, L, upper.filter((q) => q.y0 < 11)); k.wall('stone', a, b, 11.2, EAVE, upper.filter((q) => q.y0 > 11)); }
    if (near) k.courses('stone', a, b, 6.7, 11, upper, { pitch: 1.25, h: .45, by: .1, rim: .3 });
    k.within({ x: a[0], z: a[1], r }, () => {
      bar('stone', L / 2, 6.45, .35, L, .5, .4); bar('stone', L / 2, 11.05, .25, L, .35, .3); bar('stone', L / 2, EAVE - .1, .55, L + .3, .6, .7);
      for (let i = 0; i <= n; i++) {
        const u = Math.min(L - .25, Math.max(.25, i * bw));
        if (near) bar('stone', u, (11.2 + 22.1) / 2, .26, .5, 10.9, .3); else bar('brick', i === 0 ? .55 : i === n ? L - .55 : u, (11.2 + 22.1) / 2, .52, i % n ? Math.min(1.6, bw - ww - .9) : 1.1, 10.9, .55);
        if (near) { bar('stone', u, 21.4, .42, .7, .7, .2); bar('stone', u, 2.9, .2, .8, 5.8, .25); }
      }
      for (const u of near ? us : []) {
        // stone window bay: jambs, lintels and sills, then a small pediment on the first floor
        for (const [f, [y0, y1]] of floors.entries()) {
          if (near) { for (const s of [-1, 1]) bar('stone', u + s * (ww / 2 + .17), (y0 + y1) / 2, .2, .34, y1 - y0, .25); }
          if (near) bar('stone', u, y1 + .25, .24, ww + .7, .45, .3);
          if (near && f) bar('stone', u, y0 - .2, .28, ww + .5, .3, .35);
          if (near && (f === 1 || f === 2)) k.boss('stone', u, y1 + .78, -.02, ww * .5, .42, .28, u + f, 7);
        }
        if (near) pediment(u, 10.85, ww + .6, .75, .38);
      }
      us.forEach((u, i) => {
        if (i % 2 === (o.phase || 0)) gable(u, Math.min(2.8, bw * .55), 3.2 + (i % 4 === (o.phase || 0) ? .7 : 0));
        else if (near) { k.block('stone', [u, EAVE + 1, .7], [1.3, 2, 1], { skip: 'b' }); k.quad('glass', [u - .4, EAVE + .35, .19], [u + .4, EAVE + .35, .19], [u + .4, EAVE + 1.6, .19], [u - .4, EAVE + 1.6, .19], [0, 0, -1]); k.roof('slate', 1.6, 1.6, EAVE + 2, .9, { x: u, z: 1, hip: .8 }); }
      });
    });
  }
  // ------------------------------------------------------------------ building
  front(RING[0], RING[1], 10);
  front(RING[7], RING[8], 7);
  front(RING[8], RING[9], 7, { phase: 1 });
  front(RING[6], RING[7], 3);
  // returns and the north side against the neighbours: plainer
  for (const [i, n] of [[1, 2], [2, 3], [3, 2], [4, 4], [5, 2], [9, 0], [10, 0], [11, 0]]) {
    const a = RING[i], b = RING[(i + 1) % RING.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const o = near && n ? [[7, 10.3], [11.8, 15.2], [16.2, 19.3]].flatMap(([y0, y1]) => bays(n, 0, L, { w: 1.5, y0, y1, depth: .25, side: 'stone' })) : n ? [[7, 10.3], [11.8, 15.2], [16.2, 19.3]].flatMap(([y0, y1]) => bays(n, 0, L, { w: 1.5, y0, y1 })) : [];
    k.wall('stone', a, b, 0, 6.3, []); k.wall('brick', a, b, 6.3, EAVE, o);
    k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => bar('stone', L / 2, EAVE - .1, .4, L, .6, .5));
  }
  k.flat('slate', RING, EAVE);
  // mansard wings round the glazed hall
  R0.forEach((p, i) => {
    const j = (i + 1) % R0.length, v = (ring, q, y) => [ring[q][0], y, ring[q][1]];
    k.quad('slate', v(R0, i, EAVE), v(R0, j, EAVE), v(R1, j, RIDGE), v(R1, i, RIDGE), [0, 1, 0]);
    k.quad('slate', v(R1, i, RIDGE), v(R1, j, RIDGE), v(R2, j, EAVE), v(R2, i, EAVE), [0, 1, 0]);
    if (near) k.bar('dark', v(R1, i, RIDGE + .1), v(R1, j, RIDGE + .1), .3);
    // chimneys on the ridge
    const L = Math.hypot(R1[j][0] - R1[i][0], R1[j][1] - R1[i][1]);
    for (let u = 7; near && u < L - 4; u += 11) { const t = u / L, x = R1[i][0] + (R1[j][0] - R1[i][0]) * t, z = R1[i][1] + (R1[j][1] - R1[i][1]) * t; k.block('brick', [x, RIDGE + .7, z], [1.2, 2.4, .8]); if (near) k.block('stone', [x, RIDGE + 2.05, z], [1.4, .3, 1]); }
  });
  // pyramid glass roof over the central hall (OSM way 1173050227)
  const hall = [[-1.6, -26.4], [10.5, -42.4], [27.4, -30.6], [15.3, -13.8]], apex = [12.9, 28.6, -28.3];
  k.walls('stone', hall, EAVE, EAVE + .8);
  hall.forEach((a, i) => { const b = hall[(i + 1) % 4], m = [(a[0] + b[0]) / 2 - apex[0], 1, (a[1] + b[1]) / 2 - apex[2]]; k.poly('glassroof', [[a[0], EAVE + .8, a[1]], [b[0], EAVE + .8, b[1]], apex], m); if (near) { k.bar('dark', [a[0], EAVE + .85, a[1]], apex, .25); for (const t of [.25, .5, .75]) k.bar('dark', [a[0] + (b[0] - a[0]) * t, EAVE + .86, a[1] + (b[1] - a[1]) * t], apex, .12); } });

  /** Slate turret with an open lantern and finial. */
  function turret(x, z, r, y0, top) {
    const h = top - y0, seg = near ? 8 : 5, y = (t) => y0 + h * t;
    k.lathe('slate', x, z, [[r, y0], [r, y(.36)]], seg); k.lathe('stone', x, z, [[r * 1.18, y(.36)], [r * 1.18, y(.4)], [r * .9, y(.4)]], seg);
    k.lathe('slate', x, z, [[r * .9, y(.4)], [r * .95, y(.46)], [r * .5, y(.55)], [r * .46, y(.57)]], seg);
    for (let i = 0; i < (near ? 6 : 3); i++) { const t = i / 6 * Math.PI * 2; k.bar('stone', [x + Math.cos(t) * r * .42, y(.57), z + Math.sin(t) * r * .42], [x + Math.cos(t) * r * .42, y(.7), z + Math.sin(t) * r * .42], r * .14); }
    k.lathe('dark', x, z, [[r * .2, y(.57)], [r * .2, y(.7)]], 6);
    k.lathe('slate', x, z, [[0, y(.7)], [r * .58, y(.7)], [r * .52, y(.75)], [r * .22, y(.8)], [r * .26, y(.84)], [.08, y(.88)], [.06, y(1)], [0, y(1)]], seg);
    if (near) for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2 + Math.PI / 4; k.block('glass', [x + Math.cos(t) * (r + .02), y(.2), z + Math.sin(t) * (r + .02)], [.7, h * .14, .12], { r: t + Math.PI / 2, skip: 'b' }); }
  }
  turret(-3.5, -11.5, 2.7, 26, 44);
  turret(28.5, -9, 1.5, 27, 37);
  for (const [x, z] of [[-19.5, -31], [36.5, -55], [36.8, -24]]) turret(x, z, 1.3, 25, 34.5);

  // ------------------------------------------------------------------ belfry
  k.within(TOWER, () => {
    const H = 4.6;
    /** The four faces of a square of half side h: run fn with +X along the face, -Z outwards, u from 0 to 2h. */
    const faces = (h, fn) => { for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2, c = Math.round(Math.cos(t)), s = Math.round(Math.sin(t)), x = -h * c + h * s, z = -h * s - h * c; k.within({ x, z, r: t }, () => fn(i, 2 * h)); } };
    const face = (h) => [[-h, -h], [h, -h], [h, h], [-h, h]];
    const cornice = (h, y0, y1, by, mat = 'stone') => k.band(mat, face(h), y0, y1, by, { under: true });
    const quoins = (h, y0, y1, pitch = 1.3) => faces(h, (i, W) => {
      if (near) for (let y = y0, n = 0; y + .65 <= y1; y += pitch, n++) for (const [u, s] of [[0, 1], [W, -1]]) { const w = n % 2 ? 1.5 : 1.05; bar('stone', u + s * w / 2, y + .33, .1, w, .65, .2); }
      else for (const [u, s] of [[0, 1], [W, -1]]) bar('stone', u + s * .6, (y0 + y1) / 2, .1, 1.2, y1 - y0, .2);
    });
    // base and storeys
    faces(H, (i, W) => {
      k.wall('stone', [0, 0], [W, 0], 0, 6.3, [{ u: W / 2, w: 4, y0: .2, y1: 5.2, arch: true, depth: .8, mull: 2, side: 'stone' }]);
      const win = [[7, 10.4], [12, 15.4], [16.2, 19.4], [20.6, 23.6]].map(([y0, y1]) => ({ u: W / 2, w: 3.2, y0, y1, depth: .4, mull: 2, side: 'stone' }));
      k.wall('brick', [0, 0], [W, 0], 6.3, 38.6, [...win, { u: W / 2, w: .9, y0: 34.2, y1: 35.8, depth: .3, side: 'stone' }]);
      for (const o of win) { bar('stone', W / 2, o.y1 + .45, .28, 4.4, .8, .35); bar('stone', W / 2, o.y0 - .2, .25, 4, .35, .3); for (const s of [-1, 1]) bar('stone', W / 2 + s * 1.95, (o.y0 + o.y1) / 2, .22, .6, o.y1 - o.y0, .3); if (near) k.boss('stone', W / 2, o.y1 + .55, -.25, 1.5, .5, .25, o.y0, 9); }
      bar('stone', W / 2, 34, .2, 1.5, .3, .25); bar('stone', W / 2, 36.1, .2, 1.5, .3, .25);
      // carved frontispiece above the cornice
      bar('stone', W / 2, 27.2, .3, 4, 3.2, .35); pediment(W / 2, 28.8, 4.6, 1.8, .45);
      for (const s of [-1, 1]) { bar('stone', W / 2 + s * 2.55, 26.6, .3, .7, 2, .35); if (near) k.spire('stone', rect(.6, .6, W / 2 + s * 2.55, -.12), 27.6, 29.3); }
      if (near) { k.boss('stone', W / 2, 27.3, -.3, 1.3, 1.1, .3, i, 9); k.boss('stone', W / 2, 31.2, -.2, .5, .6, .3, i, 7); }
    });
    k.flat('dark', face(H), 38.6);
    quoins(H, 6.9, 23.6); quoins(H, 26, 38.2);
    cornice(H, 5.9, 6.6, .35); cornice(H, 24.4, 25.6, .5);
    // balcony on the front
    k.within({ x: -H, z: H, r: 0 }, () => { k.block('stone', [H, 11.15, .55], [5.2, .35, 1.1], { skip: '' }); for (let u = -2.4; u <= 2.41; u += near ? .4 : 2.4) k.block('dark', [H + u, 11.85, 1.0], [.12, 1.05, .12]); k.block('dark', [H, 12.45, 1.0], [5, .15, .18], { skip: '' }); });
    // clock stage
    faces(H, (i, W) => {
      k.wall('stone', [0, 0], [W, 0], 38.6, 46, []);
      const c = W / 2, y = 41.8, seg = near ? 28 : 9;
      const disc = (mat, r, d) => { const p = circle(r, seg).map(([a, b]) => [c + a, y + b, -d]); for (let n = 0; n < seg; n++) { const q = p[n], s = p[(n + 1) % seg]; k.poly(mat, [[c, y, -d], q, s], [0, 0, -1]); } return p; };
      const rim = (mat, p, d, back) => p.forEach((q, n) => { const s = p[(n + 1) % seg]; k.quad(mat, q, s, [s[0], s[1], -back], [q[0], q[1], -back], [(q[0] + s[0]) / 2 - c, (q[1] + s[1]) / 2 - y, 0]); });
      rim('gold', disc('gold', 2.3, .22), .22, 0); rim('gold', disc('dial', 1.85, .34), .34, .22);
      if (near) { for (let n = 0; n < 12; n++) { const t = n / 12 * Math.PI * 2; k.bar('dark', [c + Math.cos(t) * 1.3, y + Math.sin(t) * 1.3, -.4], [c + Math.cos(t) * 1.7, y + Math.sin(t) * 1.7, -.4], .14, .1); } }
      k.bar('dark', [c, y, -.46], [c - .9, y + .65, -.46], .2, .1, { caps: true }); k.bar('dark', [c, y, -.52], [c + 1.45, y - .45, -.52], .13, .08, { caps: true });
      for (const [u, s] of [[.55, 1], [W - .55, -1]]) { bar('stone', u, 42.3, .35, .9, 7.4, .45); if (near) bar('brick', u, 42.3, .58, .4, 6.2, .3); }
      bar('stone', c, 44.55, .3, 6, .35, .35); bar('stone', c, 39.1, .3, 6, .35, .35);
      pediment(c, 44.7, 5, 1.1, .42);
      if (near) { k.boss('stone', c, 45.1, -.45, 1.7, .55, .28, i, 11); for (const s of [-1, 1]) k.boss('stone', c + s * 2.4, 39.8, -.05, .55, .7, .3, s, 7); }
    });
    cornice(H, 45.8, 46.9, .7); k.flat('stone', face(H), 46.9);
    // open loggia: three arches a side round a dark core
    faces(4.2, (i, W) => {
      const o = [-2.2, 0, 2.2].map((du) => ({ u: W / 2 + du, w: 1.7, y0: 48, y1: 52, arch: true, depth: .7, glass: near ? null : 'dark', side: 'stone', keepDepth: false }));
      k.wall('stone', [0, 0], [W, 0], 46.9, 53.2, o);
      bar('stone', W / 2, 48.3, .3, 6.6, .25, .2);
      if (near) { for (let u = W / 2 - 3; u <= W / 2 + 3.01; u += .5) bar('stone', u, 47.8, .28, .18, .8, .18); for (const du of [-1.1, 1.1]) k.lathe('stone', W / 2 + du, -.14, [[.2, 48.4], [.17, 50.9], [.28, 51.15]], 6); }
      if (near) for (const u of [.6, W - .6]) bar('brick', u, 50.2, .22, .7, 5.4, .3);
    });
    if (near) k.prism('dark', rect(5.6, 5.6), 46.9, 53.2, { top: false });
    cornice(4.2, 52.9, 54, .65); k.flat('stone', face(4.2), 54);
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const x = sx * 3.9, z = sz * 3.9, seg = 8;
      k.lathe('brick', x, z, [[1.05, 54], [1.05, 57.8]], seg); k.lathe('stone', x, z, [[1.3, 57.8], [1.3, 58.3], [.95, 58.4]], seg);
      if (near) for (let n = 0; n < 4; n++) { const t = n * Math.PI / 2 + Math.PI / 4; k.bar('stone', [x + Math.cos(t) * 1.06, 54, z + Math.sin(t) * 1.06], [x + Math.cos(t) * 1.06, 57.8, z + Math.sin(t) * 1.06], .3); }
      k.lathe('slate', x, z, [[.95, 58.4], [1.05, 59], [.7, 59.8], [.25, 60.2], [.42, 60.8], [.15, 61.3], [.06, 62.6], [0, 62.6]], seg);
      // balustrade between turrets
    }
    faces(4.3, (i, W) => { bar('stone', W / 2, 55.25, .05, W - 3.4, .25, .2, 'b'); if (near) for (let u = 2; u <= W - 1.99; u += .55) bar('stone', u, 54.55, 0, .2, 1.15, .18, 'b'); });
    // upper lantern
    faces(3.1, (i, W) => {
      k.wall('brick', [0, 0], [W, 0], 54, 63.4, [{ u: W / 2, w: 2.2, y0: 57.6, y1: 62.2, arch: true, depth: .6, glass: 'dark', side: 'stone' }]);
      if (near) for (const [u, s] of [[0, 1], [W, -1]]) bar('stone', u + s * .5, 58.7, .15, 1, 9.4, .25);
      bar('stone', W / 2, 56.8, .2, 3.6, .5, .25); pediment(W / 2, 55.4, 3.2, 1, .28);
      if (near) { k.archivolt('stone', [0, 0], [W, 0], W / 2, 61.1, 1.1, .45, .2); for (let y = 58.1; y < 61; y += .55) bar('slate', W / 2, y, -.4, 2.1, .2, .1); k.boss('stone', W / 2, 62.8, -.05, .7, .45, .25, i, 7); }
    });
    cornice(3.1, 63.2, 64.4, .55); k.flat('slate', face(3.1), 64.4);
    // slate crown: domed roof, neck, bulb and finial
    k.lathe('slate', 0, 0, [[3.5, 64.4], [3.25, 65.6], [2.5, 66.8], [1.5, 67.6], [1.35, 67.8]], 8, { from: Math.PI / 8 });
    k.lathe('stone', 0, 0, [[1.5, 67.8], [1.5, 68.4], [1.0, 68.5]], 8, { from: Math.PI / 8 });
    k.lathe('slate', 0, 0, [[1.0, 68.5], [1.85, 69.4], [1.95, 70.2], [1.5, 71.1], [.55, 71.8], [.4, 72.4], [.75, 72.9], [.55, 73.5], [.14, 74], [.08, 76], [0, 76]], near ? 12 : 8);
    faces(3.2, (i, W) => { if (near) { k.block('stone', [W / 2, 65.4, .1], [1.1, 1.4, .7]); pediment(W / 2, 66.1, 1.4, .7, .3, .4); k.quad('glass', [W / 2 - .3, 65, -.3], [W / 2 + .3, 65, -.3], [W / 2 + .3, 65.9, -.3], [W / 2 - .3, 65.9, -.3], [0, 0, -1]); } });
    k.block('gold', [0, 75, 0], [.9, .12, .12], { skip: '' });
  });

  // entrance with balcony on the west front
  { const a = RING[0], b = RING[1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => {
      const u = L * .5; k.block('stone', [u, 6.75, -.6], [13, .45, 1.5], { skip: '' });
      for (let du = -6; du <= 6.01; du += near ? .6 : 3) k.block('dark', [u + du, 7.55, -1.25], [.14, 1.15, .14]);
      k.block('dark', [u, 8.2, -1.25], [12.4, .15, .2], { skip: '' });
      for (const du of [-6, -2.1, 2.1, 6]) { k.block('stone', [u + du, 5.95, -.45], [.8, 1.15, .9], { skip: '' }); if (near) k.column('stone', u + du, -.6, .34, 0, 5.4); else k.block('stone', [u + du, 2.7, -.6], [.6, 5.4, .6]); }
    }); }
  return k.finish();
}
