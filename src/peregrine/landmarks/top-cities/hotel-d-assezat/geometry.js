// Hôtel d'Assézat: brick and stone Renaissance town house round a trapezoid court. Two
// wings carry three superposed orders of paired columns; the stair tower rises in their
// angle; an arcaded loggia closes the south side and a corbelled gallery the east.
import { masonry, rect, circle, bays } from './hotel-d-assezat-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', brickDark: 'brick' } }), { near } = k;
  const CORN = 17, PAR = 18.3;
  const levels = [{ y0: 2.5, y1: 8.3, sill: 3, head: 6.6 }, { y0: 8.3, y1: 13.1, sill: 9.2, head: 12 }, { y0: 13.1, y1: 16.4, sill: 13.8, head: 15.6 }];

  // Courtyard front, drawn facing -Z from x = 0: bays [{u, w}] and pairs of columns at `cols`.
  function front(L, list, cols, plain = []) {
    const open = [];
    for (const b of list) { open.push({ u: b.u, w: 1.1, y0: .8, y1: 1.7, depth: .3, glass: 'void' }); levels.forEach((l, i) => open.push({ u: b.u, w: i === 2 ? 1.35 : b.w, y0: l.sill, y1: i === 2 ? 15.9 : l.head, arch: i === 2, depth: .3, mull: 1, bar: .12 })); }
    k.wall('brick', [0, 0], [L, 0], 0, PAR, [...open, ...plain]);
    for (const b of list) levels.forEach((l, i) => {
      if (i < 2) { k.archivolt('stone', [0, 0], [L, 0], b.u, l.head - .15, b.w * .5 + .55, .34, .16, { steps: near ? 8 : 4, rise: 1.15 }); for (const s of [-1, 1]) k.block('stone', [b.u + s * (b.w / 2 + .2), (l.sill + l.head) / 2, -.08], [.4, l.head - l.sill, .16], { skip: 's' }); k.block('stone', [b.u, l.head + .16, -.1], [b.w + .9, .32, .22], { skip: 's' }); if (near) { k.block('stone', [b.u, l.sill - .12, -.1], [b.w + .9, .24, .22], { skip: 's' }); for (const s of [-1, 1]) k.block('trim', [b.u + s * (b.w / 2 + .72), (l.y0 + l.head) / 2 - .1, -.09], [.34, l.head - l.y0 - .3, .18], { skip: 's' }); } }
      else { k.archivolt('stone', [0, 0], [L, 0], b.u, 15.22, .68, .3, .14, { steps: near ? 8 : 4 }); if (near) for (const s of [-1, 1]) { k.block('stone', [b.u + s * .85, 14.5, -.07], [.32, 1.45, .14], { skip: 's' }); disc(b.u + s * (b.w / 2 + .45), 15.6, .33); } }
    });
    // Orders: pedestal, paired columns, projecting entablature blocks.
    for (const c of cols) { const pair = c.one ? [0] : [-.36, .36]; k.block('brick', [c.u, 1.3, -.3], [c.one ? .9 : 1.7, 2.6, .6], { skip: 'sb' }); k.block('stone', [c.u, 2.6, -.33], [c.one ? 1.05 : 1.85, .28, .66], { skip: 's' }); levels.forEach((l, i) => { const y0 = i ? l.y0 + .42 : 2.74, y1 = l.y1 - .62, r = [.27, .24, .2][i]; if (i) k.block('stone', [c.u, l.y0 + .28, -.3], [c.one ? .95 : 1.7, .5, .6], { skip: 's' }); for (const d of pair) near ? k.lathe('stone', c.u + d, -.34, [[r * 1.35, y0], [r * 1.35, y0 + .16], [r, y0 + .26], [r * .86, y1 - .34], [r * 1.4, y1]], 8) : k.block('stone', [c.u + d, (y0 + y1) / 2, -.3], [r * 2, y1 - y0, r * 2], { skip: 'stb' }); k.block('trim', [c.u, l.y1 - .36, -.32], [c.one ? .95 : 1.75, .54, .66], { skip: 's' }); }); }
    for (const l of levels) { k.block('trim', [L / 2, l.y1 - .12, -.2], [L, .24, .42], { skip: 's' }); if (near) k.block('stone', [L / 2, l.y1 - .48, -.06], [L, .4, .12], { skip: 's' }); }
    k.block('trim', [L / 2, CORN, -.35], [L, .34, .74], { skip: 's' }); if (near) for (let i = 0; i < L / .62; i++) k.block('stone', [.31 + i * .62, CORN - .36, -.26], [.22, .36, .5], { skip: 'st' });
    k.block('stone', [L / 2, PAR + .06, .05], [L, .2, .5]); if (near) for (const c of cols) k.block('stone', [c.u, (CORN + PAR) / 2 + .1, -.1], [.9, PAR - CORN, .3], { skip: 's' });
  }
  const disc = (x, y, r) => k.poly('stone', Array.from({ length: 12 }, (_, i) => [x + r * Math.cos(i * Math.PI / 6), y + r * Math.sin(i * Math.PI / 6), -.12]), [0, 0, -1]);

  k.within({ x: -2, z: 3 }, () => {
    k.flat('cobble', [[-7.9, -13.7], [17.1, -13.7], [17.1, 13.2], [-7.9, 3.7]], .3);
    // ================= west wing =================
    k.within({ x: -7.2, z: -9.3, r: Math.PI / 2 }, () => front(12.9, [{ u: 2.5, w: 1.7 }, { u: 6.6, w: 1.7 }, { u: 10.6, w: 1.7 }], [{ u: .5, one: 1 }, { u: 4.55 }, { u: 8.6 }, { u: 12.4, one: 1 }]));
    k.wall('brick', [-15.6, 5.6], [-15.6, -13], 0, 17.4, [3, 9, 15].flatMap((y) => bays(4, 1, 17.6, { w: 1.3, y0: y - 1.4, y1: y + .8, depth: .25 })));
    k.wall('brick', [-7.2, 3.6], [-7.2, 9.6], 10, PAR); k.wall('brick', [-7.2, 9.6], [-15.6, 5.6], 0, 17.4, [1.6, 6.4, 11.6].flatMap((y) => bays(3, .8, 8.5, { w: 1.3, y0: y, y1: y + 2.4, depth: .25, mull: 1 })));
    k.poly('tile', [[-16, 17.4, 5.6], [-16, 17.4, -13], [-11.2, 19.7, -13], [-11.2, 19.7, 7.8]], [0, 1, 0]); k.poly('tile', [[-7, 17.6, 9.8], [-7, 17.6, -13], [-11.2, 19.7, -13], [-11.2, 19.7, 7.8]], [0, 1, 0]); k.poly('brick', [[-15.6, 17.4, 5.6], [-7.2, 17.6, 9.6], [-11.2, 19.6, 7.7]], [-.4, 0, 1]);
    // ================= north wing =================
    k.within({ x: 16.4, z: -13, r: Math.PI }, () => front(21.3, [{ u: 8.2, w: 1.9 }, { u: 12.4, w: 1.9 }, { u: 16.4, w: 1.5 }, { u: 19.6, w: 1.3 }], [{ u: 4, one: 1 }, { u: 6 }, { u: 10.3 }, { u: 14.5 }, { u: 18.1 }], [{ u: 1.9, w: 3.1, y0: .1, y1: 4, arch: true, depth: 2.5, glass: 'void' }, { u: 1.9, w: 1.1, y0: 5.6, y1: 7, depth: .25 }, { u: 1.9, w: 1.7, y0: 9.2, y1: 12, depth: .25, mull: 1, bar: .12 }, { u: 1.9, w: 1.3, y0: 13.8, y1: 15.9, arch: true, depth: .25, mull: 1 }, { u: 5, w: .9, y0: 1, y1: 3.6, depth: .3, glass: 'door' }]));
    k.wall('brick', [-15.6, -23], [20.6, -23], 0, 17.6, bays(9, 1, 35, { w: 1.4, y0: 8.6, y1: 11.4, depth: .25 })); k.wall('brick', [20.6, -23], [20.6, -13], 0, 17.6, [], { top: [[10, 17.6], [5, 20.2], [0, 17.6]] }); k.wall('brick', [-15.6, -13], [-15.6, -23], 0, 17.6, [], { top: [[10, 17.6], [5, 20.2], [0, 17.6]] }); k.wall('brick', [20.6, -13], [16.4, -13], 0, 17.6);
    k.roof('tile', 36.8, 10.4, 17.6, 2.7, { x: 2.5, z: -18 }); if (near) for (const [x, z] of [[-3, -19.6], [6, -16.6], [14, -19.4]]) { k.block('brick', [x, 20.2, z], [1.6, 2.4, .8]); k.block('stone', [x, 21.5, z], [1.8, .2, 1]); }

    // ================= stair tower in the angle =================
    k.within({ x: -7.5, z: -11.6 }, () => {
      const w = 5.4, d = 4.7, top = 20.4;
      const face = (L, door) => { k.wall('brick', [0, 0], [L, 0], 0, top, [door ? { u: L / 2, w: 1.15, y0: 1.1, y1: 3.7, depth: .35, glass: 'door' } : { u: L / 2, w: 1.1, y0: 3.4, y1: 5.8, depth: .3, mull: 1 }, { u: L / 2, w: 1.3, y0: 9.2, y1: 12, depth: .3, mull: 1, bar: .12 }, { u: L / 2, w: 1.2, y0: 13.8, y1: 15.9, arch: true, depth: .3, mull: 1 }]); for (const u of [.42, L - .42]) for (const l of levels) { const y0 = l.y0 + .3, y1 = l.y1 - .6; near ? k.lathe('stone', u, -.16, [[.3, y0], [.24, y0 + .25], [.21, y1 - .3], [.32, y1]], 8) : k.block('stone', [u, (y0 + y1) / 2, -.1], [.45, y1 - y0, .2], { skip: 'stb' }); } for (const l of levels) k.block('trim', [L / 2, l.y1 - .2, -.18], [L + .36, .4, .38], { skip: 's' }); k.block('trim', [L / 2, 17, -.3], [L + .6, .34, .62], { skip: 's' }); if (door) { k.block('stone', [L / 2, 4, -.25], [2, .35, .5], { skip: 's' }); for (const s of [-1, 1]) k.block('stone', [L / 2 + s * .82, 2.5, -.14], [.32, 2.7, .28], { skip: 's' }); if (near) { disc(L / 2, 5.3, .55); k.stairs('stone', L / 2, -1.1, 3.4, 0, 1.1, 6, .34); k.block('stone', [L / 2, .55, -.55], [3.4, 1.1, 1.1], { skip: 'sb' }); } } };
      k.within({ x: w / 2, z: d / 2, r: Math.PI }, () => face(w, true)); k.within({ x: w / 2, z: -d / 2, r: Math.PI / 2 }, () => face(d, false));
      k.wall('brick', [-w / 2, d / 2], [-w / 2, -d / 2], 17, top); k.wall('brick', [-w / 2, -d / 2], [w / 2, -d / 2], 17, top);
      k.band('trim', rect(w, d), top - .4, top, .35, { under: true, lid: true, solid: true });
      const b = rect(w + .3, d + .3); b.forEach((p, i) => k.balustrade('stone', p, b[(i + 1) % 4], top, 1.05, { pitch: .36 }));
      // Octagonal stages, dome and lantern, with the round turret beside them.
      k.within({ x: -2.2, z: -.6 }, () => {
        const oct = (r) => circle(r, 8).map(([x, z]) => { const c = Math.cos(Math.PI / 8), s = Math.sin(Math.PI / 8); return [x * c - z * s, x * s + z * c]; });
        const stage = (r, y0, y1, h0, h1, w) => { k.walls('brick', oct(r), y0, y1, (i, L) => [{ u: L / 2, w, y0: h0, y1: h1, arch: true, depth: .3, glass: 'void' }]); for (const [x, z] of oct(r)) k.tube('stone', [x * 1.03, y0 + .3, z * 1.03], [x * 1.03, y1 - .4, z * 1.03], .17); k.band('trim', oct(r), y1 - .45, y1, .34, { under: true, lid: true, solid: true }); k.band('stone', oct(r), y0, y0 + .35, .14, { lid: true }); };
        k.prism('brick', oct(3), 17.5, 21.4, { top: false }); stage(2.9, 21.4, 25.6, 22.4, 24.6, 1.05);
        const p = oct(3); if (near) p.forEach((q, i) => k.balustrade('stone', q, p[(i + 1) % 8], 25.6, .8, { pitch: .4 })); stage(2.15, 25.6, 28.8, 26.4, 28, .8);
        k.dome('brickDark', 0, 0, 2.05, 28.8, 1.5, near ? 16 : 8, near ? 4 : 2); stage(1.15, 29.9, 31.7, 30.4, 31.2, .45); k.dome('stone', 0, 0, 1.15, 31.7, 1.2, near ? 12 : 8, near ? 4 : 2); k.lathe('stone', 0, 0, [[.22, 32.7], [.32, 33.3], [.1, 33.7], [.04, 35.2]], near ? 8 : 4);
        k.lathe('brick', -2.1, 2.3, [[1.05, 17.5], [1.05, 27.4]], near ? 14 : 8); k.lathe('trim', -2.1, 2.3, [[1.05, 27.2], [1.3, 27.45], [1.3, 27.7], [.95, 27.8]], near ? 14 : 8); k.dome('stone', -2.1, 2.3, .98, 27.75, 1.3, near ? 14 : 8, near ? 4 : 2); k.lathe('stone', -2.1, 2.3, [[.14, 29], [.05, 30.4]], near ? 6 : 3);
      });
    });

    // ================= south range: loggia to the court, plain front to the street =================
    const c0 = [-7.2, 3.6], c1 = [16.4, 12.9], s0 = [-7.35, 10.02], s1 = [16.4, 20.98], ang = Math.atan2(c1[1] - c0[1], c1[0] - c0[0]), L = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), yF = 1.7, yU = 7.4, ye = 11;
    k.within({ x: c0[0], z: c0[1], r: ang }, () => {
      const l = L - 4.4, us = bays(4, .9, l - .6, {}).map((o) => o.u), ar = us.map((u) => ({ u, w: 3.6, y0: yF + .1, y1: 6.35, arch: true, depth: .7, glass: null, side: 'stone' }));
      k.wall('brick', [0, 0], [L, 0], 0, yU, [...ar, { u: L - 2.4, w: 3.1, y0: .1, y1: 5, arch: true, depth: 1, glass: 'void', side: 'stone' }]);
      k.wall('brick', [0, 0], [L, 0], yU, ye, us.map((u) => ({ u, w: .95, y0: 8.4, y1: 10.1, arch: true, depth: .25, mull: 1 })));
      for (const u of us) { k.archivolt('stone', [0, 0], [L, 0], u, 4.55, 1.8, .42, .14, { steps: near ? 12 : 6 }); if (near) { for (const s of [-1, 1]) { k.block('stone', [u + s * .7, 9.3, -.08], [.28, 2, .16], { skip: 's' }); k.block('stone', [u + s * 1.98, 4.45, -.12], [.5, .28, .26], { skip: 's' }); } k.pediment('stone', u, -.02, 1.9, 10.3, .5, .2, {}); k.block('stone', [u, 8.2, -.1], [1.9, .22, .2], { skip: 's' }); } }
      for (let i = 0; i <= 4; i++) { const u = i ? us[i - 1] + (us[1] - us[0]) / 2 : us[0] - (us[1] - us[0]) / 2; k.block('brick', [u, .85, -.3], [.95, 1.7, .6], { skip: 'sb' }); k.block('stone', [u, 1.72, -.32], [1.1, .22, .66], { skip: 's' }); k.lathe('stone', u, -.3, near ? [[.4, 1.83], [.31, 2.1], [.27, 6.2], [.4, 6.5]] : [[.3, 1.83], [.3, 6.5]], near ? 10 : 5); k.block('trim', [u, 6.75, -.3], [.9, .5, .64], { skip: 's' }); if (near) disc(u + .75, 6, .28); }
      k.block('trim', [L / 2, 7.2, -.24], [L, .42, .5], { skip: 's' }); k.block('stone', [l / 2, yF - .02, .5], [l, .24, 1.2]);
      // Floor, back wall and ceiling of the open loggia.
      k.quad('cobble', [0, yF + .1, .7], [l, yF + .1, .7], [l, yF + .1, 4.4], [0, yF + .1, 4.4], [0, 1, 0]); k.quad('brickDark', [0, yF, 4.4], [l, yF, 4.4], [l, yU, 4.4], [0, yU, 4.4], [0, 0, -1]); k.quad('wood', [0, 7, .7], [l, 7, .7], [l, 7, 4.4], [0, 7, 4.4], [0, -1, 0]); k.quad('brickDark', [l, 0, .7], [l, 0, 4.4], [l, yU, 4.4], [l, yU, .7], [-1, 0, 0]); k.quad('brickDark', [0, 0, .7], [0, 0, 4.4], [0, yU, 4.4], [0, yU, .7], [1, 0, 0]);
      // Double perron in front of the second and third arches.
      if (near) { const m = us[1] + .3; k.poly('brick', [[m - 3.6, 0, -2], [m + 3.6, 0, -2], [m + .9, 1.75, -2], [m - .9, 1.75, -2]], [0, 0, -1]); for (const s of [-1, 1]) { k.quad('stone', [m + s * 3.6, 0, -2.1], [m + s * .9, 1.8, -2.1], [m + s * .9, 1.8, -.1], [m + s * 3.6, 0, -.1], [s * .5, 1, 0]); k.bar('stone', [m + s * 3.7, .75, -2.05], [m + s * .9, 2.6, -2.05], .34, .34, true); k.block('stone', [m + s * 3.7, .5, -2.05], [.5, 1, .5]); } k.block('stone', [m, 1.7, -1.05], [1.9, .22, 2.1], { skip: '' }); k.block('door', [m, .75, -2.06], [.8, 1.5, .1], { skip: 's' }); }
    });
    const ls = Math.hypot(s1[0] - s0[0], s1[1] - s0[1]);
    k.wall('brick', s1, s0, 0, ye, [{ u: 2.6, w: 3, y0: .1, y1: 4.9, arch: true, depth: .04, glass: 'void', side: 'stone' }, ...bays(5, 5.4, ls - 1, { w: 1.5, y0: 1.4, y1: 4.4, depth: .12 }), ...bays(6, 1, ls - 1, { w: 1.2, y0: 7.2, y1: 9.4, depth: .25, mull: 1 })]);
    k.archivolt('stone', s1, s0, 2.6, 3.4, 1.5, .5, .2, { steps: near ? 10 : 5 }); k.within({ x: s1[0], z: s1[1], r: Math.atan2(s0[1] - s1[1], s0[0] - s1[0]) }, () => { k.block('trim', [ls / 2, 5.9, -.12], [ls, .3, .26], { skip: 's' }); for (const u of [.55, 4.65]) k.block('stone', [u, 2.9, -.2], [.6, 5.6, .4], { skip: 's' }); k.block('trim', [2.6, 5.85, -.35], [5, .5, .7], { skip: 's' }); k.poly('void', [[1.1, .1, -.18], [4.1, .1, -.18], ...Array.from({ length: 9 }, (_, i) => [2.6 + 1.5 * Math.cos(Math.PI * i / 8), 3.4 + 1.5 * Math.sin(Math.PI * i / 8), -.18])], [0, 0, -1]); });
    k.wall('brick', c1, s1, 0, ye, [], { top: [[Math.hypot(0, 7.7), ye], [3.9, 12.9], [0, ye]] });
    const m0 = [-7.2, 6.6], m1 = [16.4, 16.8]; k.poly('tile', [[c0[0], ye - .15, c0[1] - .8], [c1[0], ye - .15, c1[1] - .8], [m1[0], 12.9, m1[1]], [m0[0], 12.9, m0[1]]], [0, 1, 0]); k.poly('tile', [[s0[0], ye - .1, s0[1] + .6], [s1[0], ye - .1, s1[1] + .6], [m1[0], 12.9, m1[1]], [m0[0], 12.9, m0[1]]], [0, 1, 0]); k.poly('wood', [[c0[0], ye - .3, c0[1] - .8], [c1[0], ye - .3, c1[1] - .8], [c1[0], ye - .3, c1[1]], [c0[0], ye - .3, c0[1]]], [0, -1, 0]);

    // ================= east wall with its corbelled gallery =================
    k.within({ x: 16.4, z: 12.9, r: -Math.PI / 2 }, () => {
      const l = 25.9, y = 6.2; k.wall('brick', [0, 0], [l, 0], 0, 11.4); const n = 9, p = l / n;
      for (let i = 0; i <= n; i++) { const u = Math.min(l - .25, Math.max(.25, i * p)); k.poly('stone', [[u - .25, y - 1.8, 0], [u - .25, y - 1.3, -.5], [u - .25, y - .2, -1.35], [u - .25, y - .2, 0]], [-1, 0, 0]); k.poly('stone', [[u + .25, y - 1.8, 0], [u + .25, y - 1.3, -.5], [u + .25, y - .2, -1.35], [u + .25, y - .2, 0]], [1, 0, 0]); k.quad('stone', [u - .25, y - 1.8, 0], [u + .25, y - 1.8, 0], [u + .25, y - 1.3, -.5], [u - .25, y - 1.3, -.5], [0, -1, -.6]); k.quad('stone', [u - .25, y - 1.3, -.5], [u + .25, y - 1.3, -.5], [u + .25, y - .2, -1.35], [u - .25, y - .2, -1.35], [0, -1, -.6]); if (i < n) k.within({ z: -1.35 }, () => k.wall('brick', [i * p, 0], [(i + 1) * p, 0], y - .2, y + 1.2, [{ u: p / 2, w: p - .55, y0: y - .2, y1: y + .45, arch: true, rise: .6, depth: .3, glass: null, side: 'stone' }])); }
      k.block('stone', [l / 2, y + 1.85, -1.3], [l, 1.1, .3]); k.quad('wood', [0, y + 1.1, -1.2], [l, y + 1.1, -1.2], [l, y + 1.1, 0], [0, y + 1.1, 0], [0, 1, 0]); k.quad('wood', [0, y + .6, -1.05], [l, y + .6, -1.05], [l, y + .6, 0], [0, y + .6, 0], [0, -1, 0]);
      for (let i = 0; i <= n; i++) k.block('wood', [Math.min(l - .1, Math.max(.1, i * p)), y + 3.5, -1.25], [.2, 2.3, .2], { skip: 't' });
      k.quad('tile', [0, 10.7, -1.9], [l, 10.7, -1.9], [l, 12.4, 1.6], [0, 12.4, 1.6], [0, 1, 0]); k.quad('wood', [0, 10.55, -1.9], [l, 10.55, -1.9], [l, 11.4, 0], [0, 11.4, 0], [0, -1, 0]); k.quad('tile', [0, 12.4, 1.6], [l, 12.4, 1.6], [l, 11.6, 3], [0, 11.6, 3], [0, 1, 0]); k.quad('brick', [0, 0, 3], [l, 0, 3], [l, 11.6, 3], [0, 11.6, 3], [0, 0, 1]);
      for (const u of [0, l]) k.poly('brick', [[u, 0, 0], [u, 0, 3], [u, 11.6, 3], [u, 12.35, 1.6], [u, 11.5, 0]], [u ? 1 : -1, 0, 0]);
    });
  });
  return k.finish();
}
