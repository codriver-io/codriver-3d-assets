import { masonry, rect, circle } from './tour-saint-jacques-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: centred on the tower, -z towards the rue de Rivoli. Four alike faces, each drawn on its own +z side.
const H = 4.4, B = 3.5; // half width of the shaft, distance of a buttress from the middle of a face
/** Buttress projection by height: it steps in at each set-off. */
const STEPS = [[0, 12, 1.9, 2.1], [12, 24, 1.5, 1.8], [24, 34, 1.1, 1.6], [34, 46.5, .75, 1.4], [46.5, 52.4, .45, 1.25]];
const STRINGS = [12, 24, 34, 46.5];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list.map((o) => ({ ...o, u: o.x - x0 })), { left: true, ...opt });
  const figure = (x, y, z, h) => { const at = (r, t) => [r * h, y + t * h]; k.lathe('trim', x, z, near ? [at(.15, 0), at(.13, .34), at(.105, .58), at(.13, .76), at(.045, .84)] : [at(.14, 0), at(.12, .74), at(.045, .84)], near ? 7 : 4); if (near) for (const s of [-1, 1]) k.block('trim', [x + s * h * .115, y + h * .58, z + h * .04], [h * .06, h * .3, h * .09], { r: s * .3, skip: '' }); k.lathe('trim', x, z, near ? [at(.045, .84), at(.066, .9), at(.055, .96), at(0, 1)] : [at(.03, .83), at(.066, .91), at(0, 1)], near ? 7 : 4); };
  const side = (fn) => { for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => fn(i)); };
  const pinnacle = (x, z, y, w, h) => { k.block('trim', [x, y + h * .22, z], [w, h * .44, w], { skip: 'bt' }); k.spire('trim', rect(w * 1.25, w * 1.25, x, z), y + h * .44, y + h); };

  k.within({ x: 1.2, z: 0, r: 22 * Math.PI / 180 }, () => {
    // Low plinth and steps, then the vaulted porch open on its four sides.
    k.prism('trim', rect(14.4, 14), 0, .5); k.prism('trim', rect(13.2, 12.9), .5, 1.1);
    const arch = { w: 4, y0: 1.1, y1: 9.6, arch: 3.4, pointed: true, glass: null, depth: .9 };
    side((i) => {
      south('stone', -H, H, H, 1.1, 12, [{ x: 0, ...arch }]);
      k.wall('shade', [-H + .9, H - .9], [H - .9, H - .9], 1.1, 11.2, [{ ...arch, u: H - .9, depth: .01 }]);
      if (near) { for (const [w, by] of [[.45, .3], [.95, .16]]) for (const s of [-1, 1]) { const n = 5; for (let j = 0; j < n; j++) { const q = (R, t) => [s * (R * (1 - t * t * .15 - t * .85)), 6.2 + (3.4 + (R - 2)) * Math.sin(t * 1.445) / .992], p0 = q(2 + w, j / n), p1 = q(2 + w, (j + 1) / n), q0 = q(2.02 + w - .4, j / n), q1 = q(2.02 + w - .4, (j + 1) / n); k.quad('trim', [q0[0], q0[1], H + by], [p0[0], p0[1], H + by], [p1[0], p1[1], H + by], [q1[0], q1[1], H + by], [0, 0, 1]); k.quad('trim', [p0[0], p0[1], H + by], [p1[0], p1[1], H + by], [p1[0], p1[1], H], [p0[0], p0[1], H], [s, 1, 0]); k.quad('trim', [q0[0], q0[1], H + by], [q1[0], q1[1], H + by], [q1[0], q1[1], H], [q0[0], q0[1], H], [-s, -1, 0]); } k.block('trim', [s * (1.8 + w), 3.7, H + by / 2], [.4, 5.2, by], { skip: 'nb' }); } }
      // Blank stage with small windows, lit stage, bell stage.
      south('stone', -H, H, H, 12, 24, near ? [{ x: 0, w: .8, y0: 13.4, y1: 14.9, glass: 'dark' }, { x: 0, w: .8, y0: 18, y1: 19.6, glass: 'dark' }] : []);
      const twin = (y0, y1) => [-1.05, 1.05].map((x) => ({ x, w: near ? 1.35 : 1.6, y0, y1, arch: .95, pointed: true, depth: .7, glass: 'dark', keepDepth: true }));
      south('stone', -H, H, H, 24, 34, twin(25.2, 31.4)); south('stone', -H, H, H, 34, 52.4, twin(35.6, 46.2));
      const mull = (y0, y1) => { k.block('trim', [0, (y0 + y1) / 2, H + .28], [.42, y1 - y0, .56], { skip: 'n' }); if (near) for (const s of [-1, 1]) k.block('trim', [s * 2.12, (y0 + y1) / 2, H + .18], [.26, y1 - y0, .36], { skip: 'n' }); }; mull(24.6, 33.2); mull(35, 46.6);
      if (near) for (const [y0, y1, n] of [[25.2, 30.4, 5], [35.6, 45, 10]]) for (const x of [-1.05, 1.05]) for (let j = 1; j < n; j++) k.block('shade', [x, y0 + (y1 - y0) * j / n, H - .42], [1.3, .16, .4], { skip: 'news' });
      // Paired buttresses at the corners, stepping in, with gablets and statues under canopies.
      for (const s of [-1, 1]) STEPS.forEach(([y0, y1, by, w], j) => {
        const x = s * B, z = H + by / 2, yb = Math.max(y0, 1.1); k.block('stone', [x, (yb + y1) / 2, z], [w, y1 - yb, by], { skip: 'nbt' });
        const next = STEPS[j + 1]?.[2] ?? 0; k.quad('trim', [x - w / 2, y1, H + by], [x + w / 2, y1, H + by], [x + w / 2, y1 + .9, H + next], [x - w / 2, y1 + .9, H + next], [0, 1, .6]); for (const e of [-1, 1]) k.poly('trim', [[x + e * w / 2, y1, H + by], [x + e * w / 2, y1 + .9, H + next], [x + e * w / 2, y1, H + next]], [e, 0, 0]);
        if (!near) return;
        const f = H + by + .1; for (const e of [-1, 1]) k.block('trim', [x + e * (w / 2 - .14), (y0 + y1) / 2 + 1, H + by + .05], [.2, y1 - y0 - 3, .1], { skip: 'n' });
        k.poly('trim', [[x - w / 2, y1 - 1.5, f], [x + w / 2, y1 - 1.5, f], [x, y1 + .5, f]], [0, 0, 1]); for (const e of [-1, 1]) k.quad('trim', [x + e * w / 2, y1 - 1.5, f], [x, y1 + .5, f], [x, y1 + .5, f - .3], [x + e * w / 2, y1 - 1.5, f - .3], [e, 1, 0]);
        if (j && j < 4) { const y = y0 + 3; k.block('trim', [x, y - .2, H + by + .35], [.9, .4, .7], { skip: 'n' }); figure(x, y, H + by + .38, 2); k.spire('trim', rect(.95, .75, x, H + by + .38), y + 2.3, y + 4.6); k.block('trim', [x, y + 2.25, H + by + .38], [.95, .3, .75], { skip: 'n' }); }
      });
      // Blind tracery on the plain stage and under the parapet.
      if (near) {
        for (const x of [-2.1, -1.3, 1.3, 2.1]) k.block('trim', [x, 17.6, H + .07], [.14, 9.6, .14], { skip: 'nb' }); for (const s of [-1, 1]) k.poly('trim', [[s * 2.2, 22.2, H + .12], [s * 1.2, 22.2, H + .12], [s * 1.7, 23.6, H + .12]], [0, 0, 1]);
        for (let j = 0; j < 9; j++) { const x = -2.4 + j * .6; k.block('trim', [x, 49.6, H + .1], [.13, j % 2 ? 5 : 3.6, .2], { skip: 'nb' }); }
        for (const s of [-1, 1]) for (const e of [-1, 1]) k.quad('trim', [s * 1.05 + e * 1, 45.6, H + .32], [s * 1.05 + e * .74, 45.6, H + .32], [s * 1.05, 49.4, H + .32], [s * 1.05, 50.6, H + .32], [0, 0, 1]);
        for (const s of [-1, 1]) k.lathe('trim', s * 1.05, H + .3, [[.05, 50.4], [.22, 50.9], [0, 51.3]], 5);
      }
      if (!near) { for (let j = 0; j < 5; j++) k.block('shade', [-2.1 + j * 1.05, 49.6, H + .25], [.38, 4.8, .5], { skip: 'nb' }); for (const y of [14.2, 18.8]) k.block('dark', [0, y, H + .25], [1, 1.9, .5], { skip: 'n' }); }
      for (const y of STRINGS) k.block('trim', [0, y + .16, H + .16], [2 * B - 1, near ? .32 : .6, .32], { skip: 'n' });
    });
    k.flat('shade', rect(2 * H - 1.8, 2 * H - 1.8), 11.2, false); if (near) { k.prism('trim', rect(1.5, 1.5), 1.1, 2.6); figure(0, 2.6, 0, 3); }
    // Crowning cornice, openwork parapet and gargoyles.
    k.band('trim', rect(2 * H, 2 * H), 52.4, 53, .55, { lid: true }); k.band('trim', rect(2 * H, 2 * H), 53, 53.5, .85); k.flat('lead', rect(2 * H, 2 * H), 53.5);
    side((i) => {
      const z = H + .45, n = near ? 13 : 5; for (let j = 0; j < n; j++) k.block('trim', [-3.1 + 6.2 * j / (n - 1), 54.05, z], [near ? .2 : .5, 1.1, .26], { skip: 'b' }); k.block('trim', [0, 54.75, z], [6.6, .3, .42], { skip: '' });
      if (near) for (const s of [-1, 1]) { const a = [s * 3.3, 52.9, H + .7], b = [s * 3.9, 53.2, H + 3.1]; for (const [e, h] of [[-1, [-1, 0, 0]], [1, [1, 0, 0]]]) k.quad('trim', [a[0] + e * .26, a[1] - .3, a[2]], [b[0] + e * .1, b[1] - .1, b[2]], [b[0] + e * .1, b[1] + .16, b[2]], [a[0] + e * .26, a[1] + .3, a[2]], h); k.quad('trim', [a[0] - .26, a[1] + .3, a[2]], [a[0] + .26, a[1] + .3, a[2]], [b[0] + .1, b[1] + .16, b[2]], [b[0] - .1, b[1] + .16, b[2]], [0, 1, 0]); k.quad('trim', [a[0] - .26, a[1] - .3, a[2]], [a[0] + .26, a[1] - .3, a[2]], [b[0] + .1, b[1] - .1, b[2]], [b[0] - .1, b[1] - .1, b[2]], [0, -1, 0]); k.block('trim', [b[0], b[1] + .06, b[2] + .1], [.34, .42, .4], { r: s * .2, skip: '' }); }
    });
    // Beasts of the evangelists on three corners.
    const beast = (sx, sz, turn, wings) => k.within({ x: sx * 3.9, z: sz * 3.9, r: turn }, () => { k.prism('stone', rect(1.9, 1.9), 53.5, 55.7, { top: false }); k.band('trim', rect(1.9, 1.9), 55.7, 56, .18, { lid: true }); const y = 56; if (!wings) return figure(0, y, 0, 2.9);
      k.loft('trim', rect(1.7, 1, -.2, 0), y, rect(1.15, .72, -.22, 0), y + 1.1); k.flat('trim', rect(1.15, .72, -.22, 0), y + 1.1); k.quad('trim', [-.8, y + 1.1, .36], [.35, y + 1.1, .36], [.55, y + 2, .28], [0, y + 1.95, .28], [0, .3, 1]); k.quad('trim', [-.8, y + 1.1, -.36], [.35, y + 1.1, -.36], [.55, y + 2, -.28], [0, y + 1.95, -.28], [0, .3, -1]); k.quad('trim', [.4, y, .3], [.4, y, -.3], [.6, y + 2, -.28], [.6, y + 2, .28], [1, 0, 0]); k.quad('trim', [-.8, y + 1.1, .36], [-.8, y + 1.1, -.36], [0, y + 1.95, -.28], [0, y + 1.95, .28], [-1, 1, 0]);
      k.lathe('trim', .48, 0, [[.26, y + 1.85], [.44, y + 2.2], [.36, y + 2.5], [0, y + 2.72]], near ? 7 : 5); k.loft('trim', rect(.5, .42, .85, 0), y + 1.95, rect(.34, .3, .8, 0), y + 2.3); { for (const s of [-1, 1]) k.poly('trim', [[-.1, y + 1.2, s * .42], [-1.2, y + 1.7, s * .75], [-1.1, y + 2.6, s * .7], [-.4, y + 2.5, s * .5]], [0, 0, s]); for (const s of [-1, 1]) k.poly('trim', [[-.1, y + 1.2, s * .4], [-1.2, y + 1.7, s * .73], [-1.1, y + 2.6, s * .68], [-.4, y + 2.5, s * .48]], [0, 0, -s]); } });
    beast(1, -1, -Math.PI / 4, true); beast(1, 1, Math.PI / 4, false); beast(-1, 1, Math.PI * .75, true);
    // Stair turret on the north-west corner with its openwork crown and Saint James.
    const tx = -3.9, tz = -3.9, oct = (r) => circle(r, 8, tx, tz, Math.PI / 8), pts = oct(1.45); k.prism('stone', oct(1.5), 46, 57, { cap: 'trim' }); k.band('trim', oct(1.5), 52.6, 53.2, .25, { lid: true }); k.band('trim', oct(1.5), 56.6, 57, .22, { lid: true });
    if (near) { for (const [x, z] of oct(1.55)) { k.block('trim', [x, 52.2, z], [.26, 9.6, .26], { r: .4, skip: 'b' }); pinnacle(x, z, 57, .26, 1.7); } for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; k.within({ x: tx, z: tz, r: a }, () => { k.poly('shade', [[1.46, 53.6, -.34], [1.46, 53.6, .34], [1.46, 55.6, .34], [1.46, 56.3, 0], [1.46, 55.6, -.34]], [1, 0, 0]); }); } }
    pts.forEach(([x, z], i) => { if (!near && i % 2) return; const dx = x - tx, dz = z - tz, w = near ? .1 : .22, n = [-dz / 1.45 * w, dx / 1.45 * w], arc = near ? [[1, 57], [.95, 58.2], [.68, 59.1], [.28, 59.6]] : [[1, 57], [.7, 58.9], [.28, 59.6]]; arc.slice(1).forEach(([r1, y1], j) => { const [r0, y0] = arc[j], P = (r, y, s, g = 0) => [tx + dx * r + n[0] * s + dx / 1.45 * g, y, tz + dz * r + n[1] * s + dz / 1.45 * g]; for (const s of [-1, 1]) k.quad('trim', P(r0, y0, s, -.16), P(r0, y0, s, .16), P(r1, y1, s, .16), P(r1, y1, s, -.16), [n[0] * s, 0, n[1] * s]); k.quad('trim', P(r0, y0, -1, .16), P(r0, y0, 1, .16), P(r1, y1, 1, .16), P(r1, y1, -1, .16), [dx, 1, dz]); k.quad('trim', P(r0, y0, -1, -.16), P(r0, y0, 1, -.16), P(r1, y1, 1, -.16), P(r1, y1, -1, -.16), [-dx, -1, -dz]); }); });
    k.lathe('trim', tx, tz, [[.3, 59.1], [.62, 59.7], [.62, 60], [0, 60]], near ? 8 : 4); figure(tx, 60, tz, 3.4); if (near) k.lathe('trim', tx, tz, [[.34, 63.12], [.36, 63.18], [.2, 63.3], [.12, 63.42]], 8); if (near) k.block('trim', [tx - .1, 61.6, tz + .34], [.8, 2.6, .24], { skip: '' }); if (near) k.block('trim', [tx + .55, 61.7, tz + .1], [.09, 3.2, .09], { skip: '' });
  });
  return k.finish();
}
