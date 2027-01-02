// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Passerelle des Deux Rives, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-passerelle-deux-rives-strasbourg.md
export const SPEC = {
  id: "passerelle-deux-rives-strasbourg",
  name: "Passerelle des Deux Rives",
  kind: "bridge",
  ready: true,
  origin: [7.80362,48.56919],
  height: 42,
  padM: 230,
  frontageBearing: 166,
  rangeM: 3000,
  nearM: 900,
  terrainPad: {"rings":[[[7.8008603,48.5689027],[7.8020591,48.5690999],[7.8022032,48.5687163],[7.8009782,48.5685888]],[[7.8049576,48.5695766],[7.8062618,48.5697912],[7.8063797,48.5694773],[7.8051017,48.5691931]]],"refs":[[7.8010378,48.5687652],[7.8062022,48.5696148]],"datum":"median","featherM":10,"terraces":[{"ring":[[7.8021185,48.5691652],[7.8025401,48.5692345],[7.8027432,48.568694],[7.8023216,48.5686247]],"offsetM":-1.5,"featherM":8},{"ring":[[7.80449,48.5695553],[7.8049116,48.5696246],[7.8051146,48.5690841],[7.804693,48.5690148]],"offsetM":-1.5,"featherM":8}]},
};
// Material: [day, night].
const COLOURS = {
  deck: ["#a59f93","#5c5c59"],
  plank: ["#8f8779","#4f4c46"],
  steel: ["#575d63","#2f363d"],
  trim: ["#6c737a","#414a52"],
  rail: ["#b9bfc2","#7b878d"],
  mast: ["#f0f1ec","#c2c6bf"],
  cable: ["#eceeea","#a9b1b4"],
  pier: ["#aaa59a","#55544f"],
  step: ["#77746d","#43433f"],
  lamp: ["#e8e2cb","#ffdd9e"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Two decks, two masts and their cable fans. Cable count and spacing are simplified.",
};
