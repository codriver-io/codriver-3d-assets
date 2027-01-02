import { masonry, rect, circle, outward } from './gare-lille-flandres-parts.js';
import { SPEC, PALETTES } from './config.js';

// Three set-out frames. FRONT: the 1867 stone front, +X north (the viewer's left), +Z back into the station.
// HALL: the glazed iron train hall, +X along the tracks (east-south-east), +Z towards the south side.
export const FRONT = { x: -95.8, z: -63, r: -79.2 * Math.PI / 180 };
export const HALL = { x: 7.4, z: -18.7, r: 21.7 * Math.PI / 180 };
const U0 = -57.5, U1 = 95.5, W = 33, EAVE = 16.7, RIDGE = 26.9, LAN = 3.8;
// half section of the hall roof: [distance from the axis, height] (IGN LiDAR HD)
const ROOF = [[W, EAVE], [30, 17.5], [26, 19.2], [20, 21.8], [14, 23.9], [8, 25.7], [LAN, RIDGE]];
const roofY = (z) => { const a = Math.abs(z); if (a <= LAN) return RIDGE; for (let i = 0; i + 1 < ROOF.length; i++) { const [z0, y0] = ROOF[i], [z1, y1] = ROOF[i + 1]; if (a <= z0 && a >= z1) return y1 + (y0 - y1) * (a - z1) / (z0 - z1); } return EAVE; };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { stonedk: 'stone', frame: 'metal', iron: 'metal', dark: 'panel' } }), { near } = k;
  const arcSteps = near ? 8 : 4;

  // ----------------------------------------------------------------- front
  k.within(FRONT, () => {
    const G = 9.8, CB = 15.5;
    // wall from x1 down to x0 as seen from the front: u = X + half
    const front = (x0, x1, z, y0, y1, open, mat = 'stone') => k.wall(mat, [x0, z], [x1, z], y0, y1, open.map((o) => ({ ...o, u: o.X - x0 })), {});
    const arch = (X, w, top, extra = {}) => ({ X, w, y0: 0, y1: top, arch: true, depth: .55, glass: 'glass', side: 'frame', mull: 3, bar: .08, steps: arcSteps, ...extra });
    const moulding = (x0, x1, y0, y1, by, z = 0, mat = 'stone') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, z - by / 2], [x1 - x0, y1 - y0, by], { skip: 's' });
    const voussoir = (X, w, top, z = 0) => {
      const r = w / 2, spring = top - r;
      if (near) k.archivolt('stone', [-31, z], [31, z], X + 31, spring, r, .42, .22, { steps: arcSteps });
      k.block('stonedk', [X, top + .28, z - .2], [.5, .8, .4], { skip: 's' });
      for (const s of [-1, 1]) moulding(X + s * (r + .24) - .4, X + s * (r + .24) + .4, spring - .3, spring, .28, z);
    };
    const pilaster = (X, y0, y1, w = .7, by = .28, z = 0) => { moulding(X - w / 2, X + w / 2, y0, y1 - .05, by, z); if (near) { moulding(X - w / 2 - .14, X + w / 2 + .14, y0, y0 + .55, by + .14, z); moulding(X - w / 2 - .14, X + w / 2 + .14, y1 - .55, y1, by + .16, z, 'stonedk'); } };
    const balusters = (x0, x1, y0, y1, z) => {
      moulding(x0, x1, y1 - .22, y1, .3, z); moulding(x0, x1, y0, y0 + .18, .3, z);
      const n = Math.max(2, Math.round((x1 - x0) / (near ? .55 : 2.2)));
      for (let i = 0; i <= n; i++) { const x = x0 + (i / n) * (x1 - x0); k.block('stone', [x, (y0 + y1) / 2, z - .15], [near ? .2 : .35, y1 - y0 - .4, .18], { skip: 's' }); }
      for (const x of [x0, x1]) k.block('stone', [x, (y0 + y1) / 2, z - .2], [.55, y1 - y0 + .1, .4], { skip: 's' });
    };
    const roundel = (X, y, r, z = 0) => { if (!near) return; const ring = circle(r, 12).map(([a, b]) => [X + a, y + b]); ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; k.quad('stonedk', [p[0], p[1], z - .14], [q[0], q[1], z - .14], [q[0], q[1], z], [p[0], p[1], z], [(p[0] + q[0]) / 2 - X, (p[1] + q[1]) / 2 - y, 0]); }); k.poly('stonedk', ring.map(([a, b]) => [a, b, z - .14]), [0, 0, -1]); };

    // --- centre block, ground floor: five arches; links one each side
    const ground = [-12, -6, 0, 6, 12].map((X) => arch(X, 3.7, 7.7));
    front(-CB, CB, 0, 0, G, ground);
    for (const o of ground) voussoir(o.X, o.w, o.y1);
    // sage joinery: a transom at the springing, a lower one over the doors, dark door leaves below
    const joinery = (X, w, top, z) => { const spring = top - w / 2; moulding(X - w / 2 + .02, X + w / 2 - .02, spring - .1, spring + .12, .1, z + .46, 'frame'); if (near) { moulding(X - w / 2 + .02, X + w / 2 - .02, 3.1, 3.4, .1, z + .46, 'frame'); for (let i = 0; i < 4; i++) { const x = X - w / 2 + (i + .5) * w / 4; k.quad('dark', [x - w / 10, 0, z + .46], [x + w / 10, 0, z + .46], [x + w / 10, 2.9, z + .46], [x - w / 10, 2.9, z + .46], [0, 0, -1]); } for (let y = spring + .75; y < top - .5; y += .75) moulding(X - w / 2 + .3, X + w / 2 - .3, y, y + .07, .05, z + .5, 'frame'); } };
    for (const o of ground) joinery(o.X, o.w, o.y1, 0);
    for (const X of [-15.1, -9, -3, 3, 9, 15.1]) { pilaster(X, 0, 9.2, .8, .3); roundel(X, 7.3, .42); }
    moulding(-CB - .2, CB + .2, 9.2, 9.6, .45); moulding(-CB - .4, CB + .4, 9.6, 10.15, .75);
    for (let X = -14.5; near && X <= 14.5; X += 1) k.block('stonedk', [X, 9.45, -.58], [.3, .26, .3], { skip: 's' });

    // --- centre block, upper storey: pediment windows at the ends, three great arched windows
    const upper = [-6, 0, 6].map((X) => ({ X, w: 3.7, y0: 11.3, y1: 17.3, arch: true, depth: .5, glass: 'glass', side: 'stonedk', mull: 2, bar: .1, steps: arcSteps }));
    const side = [-12, 12].map((X) => ({ X, w: 2.1, y0: 11.3, y1: 14.9, depth: .45, glass: 'glass', side: 'stonedk', mull: 1, bar: .08 }));
    front(-CB, CB, 0, G, 19.6, [...upper, ...side]);
    for (const o of upper) { voussoir(o.X, o.w, o.y1); if (near) for (const y of [13.6, 15.4]) moulding(o.X - 1.75, o.X + 1.75, y, y + .1, .08, .28, 'frame'); }
    for (const o of side) {
      const X = o.X; moulding(X - 1.3, X + 1.3, 14.9, 15.25, .25);
      moulding(X - 1.55, X + 1.55, 15.25, 15.55, .45);
      k.poly('stone', [[X - 1.55, 15.55, -.38], [X + 1.55, 15.55, -.38], [X, 16.55, -.38]], [0, 0, -1]);
      for (const s of [-1, 1]) k.bar('stone', [X + s * 1.65, 15.55, -.3], [X, 16.62, -.3], .25, .45, { caps: true });
      if (near) k.archivolt('stone', [-31, 0], [31, 0], X + 31, 15.4, 1.9, .35, .18, { steps: 8 });
      for (const s of [-1, 1]) moulding(X + s * 1.2 - .14, X + s * 1.2 + .14, 11.3, 14.9, .16);
    }
    for (const X of [-15.1, -9.1, -3, 3, 9.1, 15.1]) { pilaster(X, 10.15, 17.9, .75, .34); roundel(X, 16.7, .4); }
    for (const X of [-12, -6, 0, 6, 12]) balusters(X - 2.1, X + 2.1, 10.2, 11.3, -.05);
    // entablature, name frieze (no lettering), cornice and roof balustrade
    moulding(-CB - .2, CB + .2, 18, 18.35, .4);
    moulding(-9, 9, 18.5, 19.25, .16, 0, 'dark');
    moulding(-CB - .35, CB + .35, 19.35, 19.65, .55); moulding(-CB - .55, CB + .55, 19.65, 20.05, .85);
    for (let X = -15; near && X <= 15; X += .9) k.block('stonedk', [X, 19.5, -.62], [.28, .24, .28], { skip: 's' });
    balusters(-CB + .1, -3.5, 20.05, 21.35, -.1); balusters(3.5, CB - .1, 20.05, 21.35, -.1);

    // --- clock aedicule on the cornice
    k.prism('stone', box(-3.1, 3.1, -.45, 1.3), 20.05, 25);
    for (const s of [-1, 1]) { moulding(s * 2.55 - .35, s * 2.55 + .35, 20.6, 24.4, .2, -.45); k.poly('stone', [[s * 3.1, 20.05, -.3], [s * 4.1, 20.05, -.3], [s * 3.1, 22.2, -.3]], [0, 0, -1]); k.poly('stone', [[s * 3.1, 20.05, .1], [s * 4.1, 20.05, .1], [s * 3.1, 22.2, .1]], [0, 0, 1]); k.quad('stone', [s * 4.1, 20.05, -.3], [s * 4.1, 20.05, .1], [s * 3.1, 22.2, .1], [s * 3.1, 22.2, -.3], [s, .5, 0]); }
    moulding(-2.4, 2.4, 20.35, 20.85, .12, -.45, 'stonedk');
    k.block('stone', [0, 25.2, .42], [6.9, .4, 2.35], { skip: '' });
    k.poly('stone', [[-3.2, 25.4, -.55], [3.2, 25.4, -.55], [0, 26.6, -.55]], [0, 0, -1]); k.poly('stone', [[-3.2, 25.4, 1.3], [3.2, 25.4, 1.3], [0, 26.6, 1.3]], [0, 0, 1]);
    for (const s of [-1, 1]) k.quad('metal', [s * 3.4, 25.4, -.75], [0, 26.75, -.75], [0, 26.75, 1.45], [s * 3.4, 25.4, 1.45], [s * .4, 1, 0]);
    k.block('stonedk', [0, 26.9, -.45], [1.1, .4, .6], { skip: 'b' }); k.lathe('stonedk', 0, -.45, [[.45, 27.1], [.55, 27.5], [.25, 27.8], [0, 28]], near ? 8 : 4);
    const dial = (r, z, mat) => k.poly(mat, circle(r, near ? 20 : 10).map(([a, b]) => [a, 23.1 + b, z]), [0, 0, -1]);
    dial(1.4, -.57, 'stonedk'); dial(1.12, -.68, 'clock');
    const hand = near ? .1 : .24; k.bar('dark', [0, 23.1, -.8], [0, 23.95, -.8], hand, .06, { caps: near }); k.bar('dark', [0, 23.1, -.8], [.62, 22.8, -.8], hand, .06, { caps: near }); if (near) { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; k.block('dark', [Math.cos(a) * .92, 23.1 + Math.sin(a) * .92, -.72], [.1, .1, .06], { skip: '' }); } }

    // --- centre block body: sides, back, low roof
    for (const [ax, az, cx, cz] of [[CB, 0, CB, 13], [-CB, 13, -CB, 0]]) {
      const open = [{ u: 4.2, w: 2.6, y0: 11.8, y1: 17, arch: true, depth: .4, glass: 'glass', mull: 1, steps: arcSteps }, { u: 9.2, w: 2.6, y0: 11.8, y1: 17, arch: true, depth: .4, glass: 'glass', mull: 1, steps: arcSteps }];
      k.wall('stone', [ax, az], [cx, cz], 10.6, 19.6, open, {});
    }
    k.wall('stone', [CB, 13], [-CB, 13], 10.8, 19.6, [-9, -3, 3, 9].map((X) => ({ u: CB - X, w: 2, y0: 12.5, y1: 16.5, depth: .3, glass: 'glass' })));
    k.band('stone', box(-CB, CB, .3, 13), 19.6, 20.05, .35);
    k.roof('metal', 2 * CB - 1.4, 11.2, 20.05, 1.5, { z: 6.9, hip: 5.5 });
    k.flat('terrace', box(-CB, CB, .3, 13), 20.06);
    moulding(-CB, CB, 20.05, 21.0, .25, 13, 'stone');

    // --- wings: a link bay with balustrade, then a pedimented pavilion at each end
    for (const s of [-1, 1]) {
      const X = (v) => s * v, l = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)];
      const [a0, a1] = l(CB, 21);
      const link = arch(X(18.25), 3.5, 7.5);
      front(a0, a1, 0, 0, 10.6, [link]); voussoir(link.X, link.w, link.y1); joinery(link.X, link.w, link.y1, 0);
      pilaster(X(20.8), 0, 9.2, .65, .28);
      moulding(a0, a1, 9.6, 10.15, .55); balusters(a0 + .3, a1 - .3, 10.6, 11.6, -.1);
      k.flat('terrace', box(a0, a1, 0, 13), 10.6);
      // pavilion, a little forward
      const [p0, p1] = l(21, 31.2), c = X(26.1), Z = -.5;
      const big = arch(c, 4.1, 8.1);
      front(p0, p1, Z, 0, 10.6, [big]); voussoir(c, big.w, big.y1, Z); joinery(c, big.w, big.y1, Z);
      for (const e of [p0, p1]) k.wall('stone', ...(e === p0 ? [[p0, 0], [p0, Z]] : [[p1, Z], [p1, 0]]), 0, 10.6);
      for (const d of [-4.55, -3.15, 3.15, 4.55]) pilaster(c + d, 0, 8.9, .62, .26, Z);
      for (const d of [-3.85, 3.85]) roundel(c + d, 7.6, .48, Z);
      moulding(p0 - .15, p1 + .15, 8.9, 9.4, .42, Z); moulding(p0 - .15, p1 + .15, 9.4, 9.9, .2, Z); moulding(p0 - .35, p1 + .35, 10.2, 10.7, .7, Z);
      const apex = 13.6;
      k.poly('stone', [[p0, 10.7, Z - .1], [p1, 10.7, Z - .1], [c, apex, Z - .1]], [0, 0, -1]);
      for (const e of [p0 - .4, p1 + .4]) k.bar('stone', [e, 10.75, Z - .35], [c, apex + .25, Z - .35], .4, .65, { caps: true });
      roundel(c, 11.75, .72, Z - .1);
      if (near) k.poly('dark', circle(.45, 10).map(([a, b]) => [c + a, 11.75 + b, Z - .27]), [0, 0, -1]);
      for (const d of [-1, 1]) k.quad('metal', [c + d * 5.45, 10.65, Z - .2], [c, apex + .3, Z - .2], [c, apex + .3, 13], [c + d * 5.45, 10.65, 13], [d * .5, 1, 0]);
      k.poly('stone', [[p0, 10.6, 13], [p1, 10.6, 13], [c, apex, 13]], [0, 0, 1]);
      // pavilion flank and back
      const flank = [2.6, 7.6].map((u) => ({ u, w: 2.6, y0: .3, y1: 7.2, arch: true, depth: .4, glass: 'glass', mull: 2, steps: arcSteps }));
      if (s > 0) k.wall('stone', [31.2, 0], [31.2, 13], 0, 10.6, flank); else k.wall('stone', [-31.2, 13], [-31.2, 0], 0, 10.6, flank);
    }

    // --- station buildings behind the front, and the raised booking hall roof before the train hall
    for (const [ax, az, cx, cz] of [[28.5, 13, 28.5, 47], [-31.2, 47, -31.2, 13]]) {
      const open = [];
      for (let u = 3; u < 32; u += 4.2) { open.push({ u, w: 2, y0: 1, y1: 4.4, depth: .3, glass: 'glass' }); open.push({ u, w: 1.8, y0: 6, y1: 8.8, depth: .3, glass: 'glass' }); }
      k.wall('stone', [ax, az], [cx, cz], 0, 10.8, open);
    }
    k.wall('stone', [28.5, 47], [-31.2, 47], 0, 10.8);
    k.flat('terrace', box(-31.2, 28.5, 13, 47), 10.8); k.wall('stone', [31.2, 13], [28.5, 13], 0, 10.8);
    k.band('stone', box(-31.2, 28.5, 13.3, 47), 10.8, 11.2, .2);
    // booking hall: taller box with a shallow zinc roof (LiDAR 17 to 19 m)
    const bh = box(-17, 11, 19, 40);
    k.walls('stone', bh, 10.8, 17.2, (i, L) => Array.from({ length: Math.floor(L / 4.6) }, (_, j) => ({ u: (j + .5) * L / Math.floor(L / 4.6), w: 2.4, y0: 12.6, y1: 15.8, depth: .3, glass: 'glass' })), {});
    k.roof('metal', 28.8, 21.8, 17.2, 1.8, { x: -3, z: 29.5, hip: 3 });
    if (near) for (const x of [-9, -3, 3]) k.block('panel', [x, 19.15, 29.5], [3, .4, 9], { skip: 'b' });
  });

  // ------------------------------------------------------- station buildings on the north and south sides
  const windowsRound = (ring, y1, floors, pitch = 3.6) => (i, L) => { const out = []; if (L < 6) return out; const n = Math.max(1, Math.floor(L / (near ? pitch : pitch * 2.4))); for (let j = 0; j < n; j++) for (let f = 0; f < (near ? floors : 2); f++) { const y = 1.2 + f * (y1 - .8) / (near ? floors : 2); out.push({ u: (j + .5) * L / n, w: near ? 1.5 : 3.4, y0: y, y1: y + 2.1, depth: .25, glass: 'glass' }); } return out; };
  const block = (ring, y1, floors, cap, mat = 'stone') => { const r = outward(ring); k.walls(mat, r, 0, y1, windowsRound(r, y1, floors), {}); k.flat(cap, r, y1); k.band(mat, r, y1 - .35, y1, .2); };
  // north range along the hall (mapped building:part, 10.2 m)
  block([[-58, -87.7], [-33.8, -83.1], [-.6, -76.8], [11.8, -107.6], [19.4, -106], [4.5, -68.2], [-25.3, -66.5], [-47, -75.3], [-63, -77.7]], 10.2, 3, 'terrace');
  block([[-78.9, -75.4], [-63.1, -76.9], [-48.6, -71.1], [-70.8, -15.1], [-85.9, -38.3], [-84.4, -46.4]].map(([x, z]) => [x, z]), 9.6, 2, 'terrace');
  // south: the mansard block on Rue de Tournai
  k.within({ x: -71.5, z: 3.7, r: 24.5 * Math.PI / 180 }, () => {
    const r = box(-21, 20, -8.2, 8.2);
    k.walls('stone', r, 0, 15.2, windowsRound(r, 15.2, 4, 3.2), {});
    k.band('stone', r, 14.8, 15.4, .45);
    const top = box(-19.4, 18.4, -5.2, 5.2), cap = box(-17.6, 16.6, -2.6, 2.6);
    k.loft('metal', r, 15.4, top, 19.6); k.loft('metal', top, 19.6, cap, 21.4); k.flat('metal', cap, 21.4);
    if (near) for (let x = -17; x <= 17; x += 4.25) for (const s of [-1, 1]) { k.block('stone', [x, 16.9, s * 6.9], [1.3, 1.8, 1.0], { skip: 'b' }); k.quad('glass', [x - .42, 16.3, s * 7.5], [x + .42, 16.3, s * 7.5], [x + .42, 17.5, s * 7.5], [x - .42, 17.5, s * 7.5], [0, 0, s]); }
  });

  // ------------------------------------------------------- train hall
  k.within(HALL, () => {
    const xs = near ? [U0, -40, -20, 0, 20, 40, 60, 80, U1] : [U0, 20, U1];
    // roof: two slopes following the section, eave fascia
    for (const s of [-1, 1]) {
      for (let i = 0; i + 1 < ROOF.length; i++) for (let j = 0; j + 1 < xs.length; j++) {
        const [z0, y0] = ROOF[i], [z1, y1] = ROOF[i + 1];
        k.quad('metal', [xs[j], y0, s * z0], [xs[j + 1], y0, s * z0], [xs[j + 1], y1, s * z1], [xs[j], y1, s * z1], [0, 1, s * .4]);
      }
      // eave overhang and fascia
      k.quad('iron', [U0, EAVE, s * (W + .8)], [U1, EAVE, s * (W + .8)], [U1, EAVE, s * W], [U0, EAVE, s * W], [0, 1, 0]);
      k.quad('iron', [U0, EAVE - .7, s * (W + .8)], [U1, EAVE - .7, s * (W + .8)], [U1, EAVE, s * (W + .8)], [U0, EAVE, s * (W + .8)], [0, 0, s]);
      k.quad('iron', [U0, EAVE - .7, s * (W + .8)], [U1, EAVE - .7, s * (W + .8)], [U1, EAVE - .7, s * W], [U0, EAVE - .7, s * W], [0, -1, 0]);
      // dark rooflight bays between pale ribs (13 per slope)
      const zs = [5.4, 8, 14, 20, 26, 29];
      for (let n = 0; n < 16; n++) {
        const x0 = -46 + n * 8.3, x1 = x0 + 5.8; if (x1 > U1 - 7) break;
        for (let i = 0; i + 1 < zs.length; i++) { if (!near && i % 1) continue; k.quad('panel', [x0, roofY(zs[i]) + .14, s * zs[i]], [x1, roofY(zs[i]) + .14, s * zs[i]], [x1, roofY(zs[i + 1]) + .14, s * zs[i + 1]], [x0, roofY(zs[i + 1]) + .14, s * zs[i + 1]], [0, 1, s * .4]); }
      }
      // side wall: brick-and-stone base, glazed band with iron posts
      const a = s < 0 ? [U0, -W] : [U1, W], c = s < 0 ? [U1, -W] : [U0, W];
      k.wall('stone', a, c, 0, 9.4);
      k.wall('hallglass', a, c, 9.4, EAVE - .7);
      k.wall('iron', a, c, EAVE - .7, EAVE);
      const step = near ? 5.1 : 15.3;
      for (let u = U0 + .4; u <= U1; u += step) k.block('iron', [u, (9.4 + EAVE - .7) / 2, s * (W + .16)], [near ? .28 : .7, EAVE - 10.1, .28], { skip: 'tb' });
      k.block('iron', [(U0 + U1) / 2, 9.4, s * (W + .18)], [U1 - U0, .5, .36]);
      if (near) k.block('iron', [(U0 + U1) / 2, 12.9, s * (W + .16)], [U1 - U0, .2, .3]);
    }
    // central lantern along the ridge
    const L0 = U0 + 6, L1 = U1 - 8;
    for (const s of [-1, 1]) {
      k.wall('hallglass', s < 0 ? [L0, -LAN] : [L1, LAN], s < 0 ? [L1, -LAN] : [L0, LAN], RIDGE, RIDGE + 1.25);
      k.quad('metal', [L0 - .4, RIDGE + 1.25, s * (LAN + .45)], [L1 + .4, RIDGE + 1.25, s * (LAN + .45)], [L1 + .4, 28.75, 0], [L0 - .4, 28.75, 0], [0, 1, s * .3]);
      if (near) for (let u = L0; u <= L1; u += 4.15) k.block('iron', [u, RIDGE + .62, s * (LAN + .08)], [.2, 1.25, .16], { skip: 'tb' });
    }
    for (const x of [L0, L1]) k.poly('metal', [[x, RIDGE, -LAN], [x, RIDGE, LAN], [x, RIDGE + 1.25, LAN], [x, 28.75, 0], [x, RIDGE + 1.25, -LAN]], [x === L0 ? -1 : 1, 0, 0]);
    k.quad('metal', [U0, RIDGE, -LAN], [L0, RIDGE, -LAN], [L0, RIDGE, LAN], [U0, RIDGE, LAN], [0, 1, 0]);
    k.quad('metal', [L1, RIDGE, -LAN], [U1, RIDGE, -LAN], [U1, RIDGE, LAN], [L1, RIDGE, LAN], [0, 1, 0]);
    // glazed gable ends with iron mullions and a heavy curved rim
    const profile = [...ROOF.map(([z, y]) => [-z, y]), ...[...ROOF].reverse().map(([z, y]) => [z, y])];
    for (const [x, s] of [[U0, -1], [U1, 1]]) {
      const foot = 9.4;
      for (let i = 0; i + 1 < profile.length; i++) { const [z0, y0] = profile[i], [z1, y1] = profile[i + 1]; k.quad('hallglass', [x, foot, z0], [x, foot, z1], [x, y1, z1], [x, y0, z0], [s, 0, 0]); k.bar('iron', [x + s * .3, y0 + .1, z0], [x + s * .3, y1 + .1, z1], .6, .7, { caps: true }); }
      const step = near ? 3 : 11;
      for (let z = -30; z <= 30; z += step) k.block('iron', [x + s * .18, (foot + roofY(z) - .1) / 2, z], [.3, roofY(z) - foot - .1, near ? .22 : .7], { skip: 'tb' });
      for (const y of near ? [foot, 13.2, EAVE] : [foot, EAVE]) k.block('iron', [x + s * .22, y, 0], [.36, .4, 2 * W], {});
      // iron columns under the open east end
      if (s > 0) for (let z = -W + .5; z <= W; z += 16.25) k.block('iron', [x, foot / 2, z], [.5, foot, .5], { skip: 'tb' });
      k.block('iron', [x + s * .3, RIDGE + .7, 0], [.5, 1.2, 1.4], {});
    }
    k.lathe('iron', U0 - .3, 0, [[.35, RIDGE + 1.2], [.5, RIDGE + 1.6], [.12, RIDGE + 2.1], [0, 29.2]], near ? 6 : 4);
  });

  // ------------------------------------------------------- south-side lean-to and the long brick building north of the tracks
  k.within(HALL, () => {
    const r = box(-52, 43, 33.6, 43);
    k.walls('stone', r, 0, 9.6, windowsRound(r, 9.6, 2, 4), {});
    k.roof('metal', 95, 9.4, 9.6, 2.6, { x: -4.5, z: 38.3, hip: 2.5 });
    const b = box(2.5, 152, -96, -78.4);
    k.walls('brick', b, 0, 13.4, (i, L) => Array.from({ length: Math.floor(L / (near ? 4.4 : 10)) }, (_, j) => (near ? [0, 1, 2] : [0, 2]).map((f) => ({ u: (j + .5) * L / Math.floor(L / (near ? 4.4 : 10)), w: near ? 1.7 : 3.5, y0: 1.2 + f * 4.1, y1: 3.8 + f * 4.1, depth: .25, glass: 'glass' }))).flat(), {});
    k.band('stone', b, 13.4, 13.9, .35);
    k.roof('metal', 150.2, 18.4, 13.9, 2.1, { x: 77.25, z: -87.2, hip: 5 });
  });
  return k.finish();
}
