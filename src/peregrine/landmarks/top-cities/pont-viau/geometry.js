// Pont Viau: open-spandrel concrete arches of 1930 under a deck widened on brackets.
import { roadKit } from './pont-viau-parts.js';
import { PROFILE, L, A, Z, PIERS, ROAD } from './pont-viau-profile.js';

export const RIB = [-8.6, 8.6]; // the arches keep the width of the first bridge; the deck runs out past them
const EDGE = [-12.75, 12.75], SPRING = 1.9, DECK = 1.25, SLAB = .75; // the end spans are a thin slab over the quay streets
const outer = (s) => s < PIERS[0] || s > PIERS.at(-1), deep = (s) => (outer(s) ? SLAB : DECK), WALK = [6, L - 6];

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 10 : 24, flank = [RIB[0] + .9, RIB[1] - .9];
  // ---- Arches: a barrel in each span, thicker at the piers, with cross-walls up to the deck.
  const n = near ? 16 : 8;
  for (let i = 1; i < PIERS.length; i++) {
    const a = PIERS[i - 1] + 1.9, b = PIERS[i] - 1.9, mid = (a + b) / 2, half = (b - a) / 2, crown = (s) => H(s) - DECK, under = (s) => SPRING + (crown(mid) - .75 - SPRING) * (1 - ((s - mid) / half) ** 2), over = (s) => Math.min(crown(s) + .1, under(s) + .8 + 1.1 * ((s - mid) / half) ** 2);
    k.sweep('concrete', a, b, (s) => [[RIB[0], under(s)], [RIB[1], under(s)], [RIB[1], over(s)], [RIB[0], over(s)]], { step: (b - a) / n, caps: false });
    const m = 12; for (let j = 1; j < m; j++) { const s = a + (b - a) * j / m, y0 = over(s) - .05, y1 = crown(s) + .04; if (y1 - y0 < .7) continue; if (near) { for (const d of [flank[0], -2.6, 2.6, flank[1]]) k.solid('concrete', s, k.rect(.75, 1.5, d), y0, k.rect(.75, 1.5, d), y1, { top: false, lift: 1 }); } else k.solid('concrete', s, k.rect(1, 15.4), y0, k.rect(1, 15.4), y1, { top: false, lift: 1 }); }
  }
  // Brackets that carry the widened deck.
  if (near) for (let s = PIERS[0] + 3; s < PIERS.at(-1) - 2; s += 6.4) for (const e of [-1, 1]) k.sweep('concrete', s - .3, s + .3, (q) => { const y = H(q) - .55; return [[e * 8.4, y - 1.6], [e * 12.4, y - .35], [e * 12.4, y], [e * 8.4, y]]; }, { step: 50, skip: [2, 3] });
  k.sweep('concrete', A, Z, (s) => { const y = H(s); return [[RIB[0] - .1, y - deep(s)], [RIB[1] + .1, y - deep(s)], [RIB[1] + .1, y - .55], [EDGE[1], y - .55], [EDGE[1], y - .13], [EDGE[0], y - .13], [EDGE[0], y - .55], [RIB[0] - .1, y - .55]]; }, { step, caps: false, extra: [PIERS[0] - .5, PIERS[0], PIERS.at(-1), PIERS.at(-1) + .5], skip: near ? [] : [4] });
  // ---- River piers with rounded noses, and a wall at each bank; past it an open span takes the quay street to the ramp.
  const nose = (l, w) => { const r = l / 2, m = near ? 6 : 3, out = []; for (const e of [1, -1]) for (let i = 0; i <= m; i++) { const t = (i / m) * Math.PI; out.push([e * r * Math.cos(t), e * (w + r * Math.sin(t))]); } return out; };
  for (const s of PIERS.slice(1, -1)) {
    k.solid('concrete', s, nose(6.2, 10), 0, nose(5.8, 9.8), 1.5, { lift: 0 }); k.solid('concrete', s, nose(4.6, 8.8), 1.5, nose(4.2, 8.6), 2.6, { lift: 0 });
    // The arches meet on a low block; slender cross-walls stand on it and carry the open colonnade over the pier.
    const foot = SPRING + 1.9; k.solid('concrete', s, k.rect(4.1, 17.2), 2.55, k.rect(4.1, 17.2), foot, { lift: (y) => Number(y > 2.6) });
    for (const o of [-1.7, 1.7]) { const y1 = H(s + o) - DECK + .04; if (near) for (const d of [flank[0], -2.6, 2.6, flank[1]]) k.solid('concrete', s + o, k.rect(.75, 1.5, d), foot - .05, k.rect(.75, 1.5, d), y1, { top: false, lift: 1 }); else k.solid('concrete', s + o, k.rect(1, 15.4), foot - .05, k.rect(1, 15.4), y1, { top: false, lift: 1 }); }
  }
  for (const [s, e] of [[PIERS[0], -1], [PIERS.at(-1), 1]]) k.solid('concrete', s + e * .4, k.rect(5, 18.6), 0, k.rect(5, 18.6), H(s) - SLAB, { top: false });
  // ---- Road, bus lane, walks and railings.
  if (near) k.pavement('asphalt', 0, L, ...ROAD[0], .14, { step }); else k.pavement('asphalt', 0, L, -9, 10.75, .14, { step }); // far: the road meets the walks, over an open slab
  for (const [a, z, foot] of [[WALK[0], A, -.5], [A, Z, -.14], [Z, WALK[1], -.5]]) { k.bar('walk', a, z, EDGE[0] + .15, -9, foot, near ? .2 : .3, { step }); k.bar('walk', a, z, 10.75, EDGE[1] - .15, foot, near ? .2 : .3, { step }); }
  for (const d of [-8.75, 10.5]) k.rail('barrier', ...WALK, d, { bars: [[.95, .3], [.55, .22]], top: .95, every: 3 });
  for (const d of [EDGE[0] + .2, EDGE[1] - .2]) { k.rail('rail', ...WALK, d, { bars: [[1.35, .12], [.4, .08]], top: 1.35, every: 2.4 }); if (near) for (let s = A + 1.2; s < Z; s += 2.4) k.post('rail', s, d, H(s) + .3, H(s) + 1.3, .08, .06, { top: false }); }
  const lines = [-5.1, -1.7, 1.7, 5.3, 7]; if (near) { for (const d of [-5.2, 6]) for (let s = 6; s < L - 8; s += 12) k.strip('paint', s, s + 3, d - .07, d + .07, .12, { step: 12 }); for (const d of [-1.75, 1.75]) k.strip('yellow', 4, L - 4, d - .08, d + .08, .12, { step }); for (let s = A + 22; s < Z; s += 50) k.strip('bus', s, s + 4.8, -1.5, 1.5, .11, { step: 12 }); } else for (const d of lines.slice(1, 3)) k.strip('yellow', 4, L - 4, d - .1, d + .1, .28, { step });
  // ---- Lamps on the north walk and two sign gantries.
  for (let s = A + 14, i = 0; s < Z; s += near ? 30.2 : 60.4, i++) k.lamp(s, i % 2 && near ? EDGE[1] - .45 : EDGE[0] + .45, 11.5, i % 2 && near ? -3 : 3);
  for (const s of [PIERS[1] - 1, PIERS[2] - 13, PIERS[4] - 2]) { for (const d of [EDGE[0] + .3, EDGE[1] - .3]) k.post('pole', s, d, H(s) - .1, H(s) + 6.6, .5, .5, { top: false }); k.bar('pole', s - .5, s + .5, EDGE[0], EDGE[1], 5.9, 6.7, { step: 50 }); for (const d of [-5, 0, 5]) k.bar('sign', s - .7, s - .5, d - .6, d + .6, 5.5, 6.9, { step: 50 }); }
  k.approach(near ? 0 : 10, A, EDGE[0] + .25, EDGE[1] - .25, { depth: 1.2, wall: 12 }); k.approach(Z, near ? L : L - 10, EDGE[0] + .25, EDGE[1] - .25, { depth: 1.2, wall: 12 });
  return k.finish();
}
