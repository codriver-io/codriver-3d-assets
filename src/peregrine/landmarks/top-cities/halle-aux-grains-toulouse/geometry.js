// Halle aux Grains: a hexagonal corn hall of brick and pebble courses. A low hipped ring
// surrounds a taller hexagonal hall with a glazed lantern; two gabled wings flank the
// three-arched entrance and small pavilions mark the other corners. Entrance faces -Z.
import { masonry, rect, bays } from './halle-aux-grains-toulouse-parts.js';
import { SPEC, PALETTES } from './config.js';

const hex = (r) => Array.from({ length: 6 }, (_, i) => { const a = (-120 + 60 * i) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; });

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', brickLight: 'brick' } }), { near } = k;
  const EAVE = 9.9, R = 26, RI = 15.2, S = R, AP = R * Math.cos(Math.PI / 6);
  // Brick dressings on a wall in the current frame: strings, corner piers and window frames.
  const strings = (L, ys) => { for (const [y, h, by] of ys) k.block('brickLight', [L / 2, y, -by / 2], [L + by, h, by], { skip: 's' }); };
  const frames = (list) => { if (near) for (const o of list) { for (const s of [-1, 1]) k.block('brickLight', [o.u + s * (o.w / 2 + .22), (o.y0 + o.y1) / 2, -.05], [.44, o.y1 - o.y0 + .5, .1], { skip: 's' }); k.block('brickLight', [o.u, o.y1 + .24, -.09], [o.w + .88, .48, .18], { skip: 's' }); k.block('stone', [o.u, o.y0 - .12, -.12], [o.w + .8, .22, .24], { skip: 's' }); } };

  k.within({ r: 283 * Math.PI / 180 }, () => {
    // ================= six sides of the outer ring =================
    for (let i = 0; i < 6; i++) k.within({ r: i * Math.PI / 3 }, () => k.within({ x: -S / 2, z: -AP }, () => {
      const front = i === 0, step = 4.2, n = front ? 3 : 5;
      const us = Array.from({ length: n }, (_, j) => S / 2 + (j - (n - 1) / 2) * step);
      const arches = us.map((u) => ({ u, w: 2.9, y0: .1, y1: 5.6, arch: true, depth: front ? 1 : .5, mull: 1, bar: .16, side: 'brickLight' }));
      const small = (front ? [-5, -3, -1, 1, 3, 5].map((v) => S / 2 + v * 1.05) : us).map((u) => ({ u, w: front ? .75 : 1.1, y0: 7.2, y1: front ? 8.7 : 9, arch: true, depth: .3 }));
      k.wall('brick', [0, 0], [S, 0], 0, EAVE, [...arches, ...small]);
      for (const o of arches) k.archivolt('brickLight', [0, 0], [S, 0], o.u, 5.6 - 1.45, 1.45, .5, .16, { steps: near ? 10 : 5 });
      if (near) { for (const o of arches) for (const s of [-1, 1]) k.block('brickLight', [o.u + s * 1.72, 2.05, -.12], [.55, 4.1, .24], { skip: 's' }); for (let y = .9; y < 6.4; y += 1.1) for (let j = 0; j <= n; j++) { const a = j ? us[j - 1] + 2 : .3, c = j < n ? us[j] - 2 : S - .3; if (c - a > .3) k.block('pebble', [(a + c) / 2, y, -.05], [c - a, .78, .1], { skip: 's' }); } for (const o of small) k.archivolt('brickLight', [0, 0], [S, 0], o.u, o.y1 - o.w / 2, o.w / 2, .22, .1, { steps: 6 }); }
      strings(S, [[6.6, .35, .3], [EAVE - .55, .3, .22], [EAVE - .15, .3, .45]]);
      k.block('stone', [S / 2, .25, -.08], [S, .5, .16], { skip: 's' });
    }));
    // Ring roof, inner wall with its glazing, main roof and lantern.
    const o = hex(R + .7), a = hex(RI), b = hex(RI + .5), l = hex(3.7);
    for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; k.poly('tile', [[o[i][0], EAVE, o[i][1]], [o[j][0], EAVE, o[j][1]], [a[j][0], 12.3, a[j][1]], [a[i][0], 12.3, a[i][1]]], [0, 1, 0]); k.poly('tile', [[b[i][0], 14, b[i][1]], [b[j][0], 14, b[j][1]], [l[j][0], 18.1, l[j][1]], [l[i][0], 18.1, l[i][1]]], [0, 1, 0]); }
    k.walls('zinc', a, 12, 14, (i, L) => bays(near ? 6 : 3, .5, L - .5, { w: near ? 1.6 : 3.4, y0: 12.55, y1: 13.6, depth: .15 })); k.flat('zinc', b, 13.98, false);
    if (near) for (let i = 0; i < 6; i++) { k.bar('tileRidge', [b[i][0], 14.05, b[i][1]], [l[i][0], 18.15, l[i][1]], .34, .2); k.bar('tileRidge', [o[i][0], EAVE + .05, o[i][1]], [a[i][0], 12.35, a[i][1]], .34, .2); k.within({ r: i * Math.PI / 3 }, () => { for (const x of [-6, 6]) k.block('zinc', [x, 11.35, -18.4], [1.1, .3, 1.1], { r: 0 }); }); }
    k.walls('zinc', l, 18, 18.7); k.spire('lantern', hex(3.9), 18.7, 20.2); if (near) for (const p of hex(3.9)) k.bar('zinc', [p[0], 18.75, p[1]], [0, 20.28, 0], .14, .14);

    // ================= two gabled wings =================
    for (const s of [-1, 1]) k.within({ x: s * 10.3, z: -25.2 }, () => {
      const w = 10.2, d = 8.6, x0 = -w / 2, z0 = -d / 2;
      const rows = [[1.2, 3.5], [4.35, 6.35], [7.15, 9.15]], win = (us) => rows.flatMap(([y0, y1]) => us.map((u) => ({ u, w: 1.25, y0, y1, depth: .28, mull: 1, bar: .1, side: 'brickLight' })));
      const side = (L, us, top) => { const list = win(us); k.wall('brick', [0, 0], [L, 0], 0, EAVE, list, top ? { top } : {}); frames(list); strings(L, [[6.75, .32, .3], [EAVE - .15, .3, .45]]); k.block('stone', [L / 2, .45, -.1], [L, .9, .2], { skip: 's' }); if (near) { for (let y = 1.4; y < 6.4; y += .95) for (const [a1, c1] of us.length === 2 ? [[1, us[0] - 1.15], [us[0] + 1.15, us[1] - 1.15], [us[1] + 1.15, L - 1]] : [[1, us[0] - 1.15], [us[0] + 1.15, us[1] - 1.15], [us[1] + 1.15, us[2] - 1.15], [us[2] + 1.15, L - 1]]) if (c1 - a1 > .4) k.block('pebble', [(a1 + c1) / 2, y, -.05], [c1 - a1, .68, .1], { skip: 's' }); } for (const u of [.42, L - .42]) k.block('brickLight', [u, 3.8, -.12], [.85, 5.7, .24], { skip: 's' }); if (near) for (const u of [.42, L - .42]) k.block('brickLight', [u, 6.35, -.24], [1.05, .5, .48], { skip: 's' }); };
      k.within({ x: x0, z: z0 }, () => { side(w, [2.8, 7.4]); });
      k.pediment('brickLight', 0, z0, w, EAVE, 2.5, .4, { over: .5, back: .4, tymp: 'brick' }); k.block('stone', [0, EAVE + 1.05, z0 - .3], [1.3, 1.4, .5], { skip: 's' }); if (near) k.boss('stone', 0, EAVE + 1.05, z0 - .5, .5, .6, .18);
      k.within({ x: w / 2, z: z0, r: Math.PI / 2 }, () => side(d, [1.9, 4.3, 6.7])); k.within({ x: x0, z: d / 2, r: -Math.PI / 2 }, () => side(d, [1.9, 4.3, 6.7]));
      k.within({ z: 1.2, r: Math.PI / 2 }, () => k.roof('tile', d + 3.2, w + .9, EAVE + .02, 2.5, {}));
    });
    // ================= small pavilions on the other four corners =================
    for (const i of [2, 3, 4, 5]) k.within({ r: (30 + 60 * (i - 1)) * Math.PI / 180 }, () => k.within({ z: -R - .4 }, () => { const w = 5, d = 5; k.walls('brick', rect(w, d), 0, 8.3, (j) => (j === 2 ? [] : j ? [] : [{ u: w / 2, w: 1.4, y0: .1, y1: 3.2, arch: true, depth: .3, glass: 'door' }, { u: w / 2, w: 1.1, y0: 4.6, y1: 6.6, depth: .25 }]), { skip: [2] }); k.band('brickLight', rect(w, d), 7.8, 8.3, .3, {}); k.band('stone', rect(w, d), 0, .8, .12, { lid: true }); k.roof('tile', w + .8, d + .8, 8.3, 1.3, { hip: 2.4 }); }));
  });
  return k.finish();
}
