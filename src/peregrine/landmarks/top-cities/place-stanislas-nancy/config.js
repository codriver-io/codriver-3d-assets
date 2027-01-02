// Place Stanislas, Nancy. Dimensions and their evidence: docs/3d-top-cities-place-stanislas-nancy.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: "place-stanislas-nancy",
  name: "Place Stanislas",
  kind: "building",
  ready: true,
  origin: [6.18327,48.69353],
  height: 29.5,
  padM: 60,
  // The whole square and its buildings on one level.
  terrainPad: { rings: [FOOTPRINTS[0], [[6.182074,48.693555],[6.182098,48.693517],[6.182342,48.693153],[6.182444,48.693014],[6.182514,48.692921],[6.183123,48.692547],[6.183199,48.692525],[6.183267,48.692507],[6.183382,48.69253],[6.18344,48.692546],[6.184363,48.692827],[6.18444,48.692853],[6.184486,48.692906],[6.185167,48.69416],[6.185177,48.694188],[6.185201,48.694261],[6.185151,48.694356],[6.185127,48.694394],[6.185069,48.69441],[6.182995,48.694656],[6.182737,48.694596],[6.18268,48.69458],[6.182549,48.694542],[6.182418,48.694504],[6.182188,48.694424],[6.182164,48.694385]]], refs: [[6.183166,48.694062],[6.182975,48.694171]], datum: 'median', featherM: 12 },
 
  frontageBearing: 335,
  nearM: 700,
  rangeM: 2400,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#a79a7f","#8a6f48"],
  trim: ["#b6aa91","#93794f"],
  carved: ["#988b72","#7d6440"],
  render: ["#a49b89","#5a5347"],
  slate: ["#5f686d","#282e33"],
  copper: ["#7ea392","#38504a"],
  glass: ["#3a444b","#d6a45e"],
  dark: ["#2f2d2a","#1c1a18"],
  iron: ["#26272a","#17181b"],
  gold: ["#b98d2c","#c79a3c"],
  marble: ["#c3beb2","#8e887c"],
  bronze: ["#343a37","#22272a"],
  water: ["#54747c","#2b444c"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Statues, vases, reliefs and ironwork are suggested by simple shapes, not copied.",
};
