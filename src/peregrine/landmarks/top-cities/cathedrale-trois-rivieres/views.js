import { AXIS } from './geometry.js';

// Eyes are written in the set-out frame (+Z = tower front) and turned into asset metres.
const C = Math.cos(AXIS.turn * Math.PI / 180), S = Math.sin(AXIS.turn * Math.PI / 180);
const at = ([x, y, z]) => [+(x * C - z * S).toFixed(1), y, +(x * S + z * C).toFixed(1)];
const view = (eye, target) => [at(eye), at(target)];

export const VIEWS = {
  overview: view([-85, 80, 115], [0, 22, 3]),
  facade: view([-18, 12, 150], [-1, 36, 30]),
  west: view([-135, 30, 6], [0, 22, 0]),
  back: view([-80, 45, -115], [0, 14, -12]),
  tower: view([-24, 30, 92], [-1, 38, 39]),
  roof: view([0, 215, 2], [0, 0, 0]),
  east: view([95, 60, -20], [0, 15, 0]),
};
