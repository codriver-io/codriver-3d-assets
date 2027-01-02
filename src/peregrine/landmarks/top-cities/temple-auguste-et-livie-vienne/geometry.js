import { masonry, rect, bays, circle } from './temple-auguste-et-livie-vienne-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: the front looks along +X. y = 0 is the paving round the podium, 1.1 m under the square.
const AX = 3.05, POD = 2.9, CAP = 12.5, CORNICE = 14.7, EAVE = 15.3, RIDGE = 18.1, FRONT = 14.95, STEP = 2.66, COL = 2.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { relief: 'stone', cella: 'pale' } }), { near } = k;
  // Fluted, slightly tapering Corinthian column.
  const column = (x, z, r = .53) => {
    const star = (q) => near ? Array.from({ length: 24 }, (_, i) => { const t = i * Math.PI / 12, s = q * (i % 2 ? .9 : 1); return [x + Math.cos(t) * s, z + Math.sin(t) * s]; }) : circle(q, 6, x, z);
    k.block('stone', [x, POD + .1, z], [r * 2.5, .2, r * 2.5]);
    if (near) k.lathe('stone', x, z, [[r * 1.22, POD + .2], [r * 1.26, POD + .32], [r * 1.08, POD + .42], [r * 1.14, POD + .54], [r, POD + .62]], 12); k.loft('stone', star(r), POD + (near ? .6 : .2), star(r * .86), CAP - 1.2);
    k.lathe('relief', x, z, near ? [[r * .84, CAP - 1.2], [r * 1.02, CAP - 1.05], [r * .98, CAP - .85], [r * 1.18, CAP - .62], [r * 1.04, CAP - .52], [r * 1.36, CAP - .2]] : [[r * .84, CAP - 1.2], [r * 1.3, CAP - .2]], near ? 8 : 4, { facet: near }); k.block('relief', [x, CAP - .1, z], [r * 2.6, .2, r * 2.6], { skip: 't' });
  };
  k.within({ r: -.2 * Math.PI / 180 }, () => {
    // Podium with its mouldings, the side walls of the stairs and the altar block in the middle of the flight.
    const pod = rect(20.2, 14.3, 5.35, AX); k.walls('base', pod, 0, POD - .35, () => [], {}); if (near) k.band('base', pod, 0, .5, .22, { lid: true }); k.band('base', pod, POD - .35, POD, .25, { lid: true, under: true }); k.flat('paving', rect(20.7, 14.8, 5.35, AX), POD);
    for (const s of [-1, 1]) { k.block('base', [17.5, .95, AX + s * 6.75], [4, 1.9, .8], { skip: 'bw' }); k.block('base', [17.5, 2.05, AX + s * 6.75], [4.2, .3, 1.05], { skip: 'w' }); }
    const n = near ? 12 : 4; for (let i = 0; i < n; i++) { const x = 15.45 + 4 * (n - i) / n, y0 = (POD - .25) * i / n, y1 = (POD - .25) * (i + 1) / n; k.quad('paving', [x, y0, AX - 6.35], [x, y1, AX - 6.35], [x, y1, AX + 6.35], [x, y0, AX + 6.35], [1, 0, 0]); k.quad('paving', [x, y1, AX - 6.35], [x - 4 / n, y1, AX - 6.35], [x - 4 / n, y1, AX + 6.35], [x, y1, AX + 6.35], [0, 1, 0]); }
    k.block('base', [18.8, .85, AX + .1], [3, 1.7, 2.6], { skip: 'b' });
    // Six columns in front, five more along each flank, then the solid wall of the back with its pilasters.
    for (let i = 0; i < 6; i++) column(FRONT, AX + (i - 2.5) * COL); for (const s of [-1, 1]) for (let i = 1; i < 6; i++) column(FRONT - i * STEP, AX + s * 2.5 * COL);
    const X0 = -4.35, X1 = -.45, W = 6.45; k.walls('stone', rect(X1 - X0, W * 2, (X0 + X1) / 2, AX), POD, CAP, () => [], {});
    const pil = (x, z, w, d) => { k.block('stone', [x, (POD + CAP - 1.2) / 2, z], [w, CAP - 1.2 - POD, d]); k.block('relief', [x, CAP - .6, z], [w + .22, 1.2, d + .22], { skip: '' }); if (near) k.block('stone', [x, POD + .25, z], [w + .2, .5, d + .2]); };
    for (const s of [-1, 1]) { pil(X0 + .45, AX + s * W, .95, .4); pil(X1 - .5, AX + s * W, .95, .4); if (near) for (let y = POD + 1.2; y < CAP - 1.4; y += .95) k.block('relief', [(X0 + X1) / 2, y, AX + s * (W + .01)], [2.2, .07, .25], { skip: 'ew' }); } for (const z of [-W + .5, -2.1, 2.1, W - .5]) pil(X0, AX + z, .4, .95);
    // The cella: plain rebuilt walls with a tall door.
    const cella = rect(7.35, 10.7, 3.2, 2.85); k.walls('cella', cella, POD, CAP + .3, (i) => i === 1 ? [{ u: 5.35, w: 2.7, y0: POD, y1: 9.4, depth: .9, glass: 'void', keepDepth: true, side: 'cella' }] : [], { skip: [3] });
    if (near) { for (const s of [-1, 1]) k.block('cella', [6.95, 6.4, 2.85 + s * 1.75], [.35, 7, .55], { skip: 'bw' }); k.block('cella', [7, 10.2, 2.85], [.5, .9, 4.6], { skip: 'w' }); for (const s of [-1, 1]) k.block('cella', [6.98, (POD + CAP) / 2, 2.85 + s * 4.95], [.3, CAP - POD, .75], { skip: 'bw' }); }
    // Entablature carried round the building, with modillions under the cornice.
    const ent = rect(FRONT + .55 - X0 + .1, W * 2 + .3, (FRONT + .55 + X0 - .1) / 2, AX);
    k.prism('stone', ent, CAP, CORNICE - .28, { top: false }); k.flat('base', ent, CAP, false); if (near) { k.band('stone', ent, CAP + .75, CAP + .95, .13, { lid: true, under: true }); k.band('relief', ent, CORNICE - .75, CORNICE - .5, .2, { lid: true, under: true }); }
    k.band('stone', ent, CORNICE - .28, CORNICE + .12, .85, { lid: true, under: true, solid: true });
    if (near) ent.forEach((a, i) => { const c = ent[(i + 1) % 4], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (const { u } of bays(Math.round(L / .85), 0, L, {})) k.block('relief', [u, CORNICE - .4, -.4], [.3, .25, .7], { skip: 's' }); }); });
    // Gabled roof and the two pediments with their raking cornices.
    const xe = [X0 - 1, FRONT + 1.4], ze = W + 1.05; for (const s of [-1, 1]) { k.quad('tile', [xe[0], EAVE, AX + s * ze], [xe[1], EAVE, AX + s * ze], [xe[1], RIDGE, AX], [xe[0], RIDGE, AX], [0, 1, s * .3]); k.quad('stone', [xe[0], EAVE - .45, AX + s * ze], [xe[1], EAVE - .45, AX + s * ze], [xe[1], EAVE, AX + s * ze], [xe[0], EAVE, AX + s * ze], [0, 0, s]); if (near) for (let x = xe[0] + .4; x < xe[1]; x += .62) k.block('tile', [x, EAVE + .06, AX + s * (ze - .1)], [.26, .2, .5], { skip: 'b' }); }
    for (const [x, d] of [[FRONT + .5, 1], [X0 - .1, -1]]) {
      const o = x + d * .9; k.poly('stone', [[x, CORNICE + .1, AX - ze + .1], [x, CORNICE + .1, AX + ze - .1], [x, RIDGE - .55, AX]], [d, 0, 0]);
      for (const s of [-1, 1]) { const a = [AX + s * ze, EAVE], b = [AX, RIDGE], q = (X, p, dy) => [X, p[1] + dy, p[0]]; k.quad('stone', q(o, a, -.5), q(o, b, -.6), q(o, b, 0), q(o, a, 0), [d, 0, 0]); k.quad('relief', q(o, a, -.5), q(o, b, -.6), q(x, b, -.6), q(x, a, -.5), [0, -1, 0]); if (near) for (let j = 1; j < 9; j++) { const t = j / 9; k.block('relief', [x + d * .3, EAVE + (RIDGE - EAVE) * t - .78, AX + s * ze * (1 - t)], [.65, .3, .3], { skip: 't' }); } }
    }
  });
  return k.finish();
}
