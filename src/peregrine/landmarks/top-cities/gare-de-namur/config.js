// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Namur station, Namur. Dimensions and their evidence: docs/3d-top-cities-gare-de-namur.md
export const SPEC = {
  id: "gare-de-namur",
  name: "Namur station",
  kind: "building",
  ready: true,
  origin: [4.862569,50.468726],
  height: 23.1,
  padM: 122,
  frontageBearing: 173.4,
  terrainPad: {"rings":[[[4.8613042,50.4694403],[4.8613395,50.4694628],[4.8615122,50.4694755],[4.8616848,50.4694882],[4.8618575,50.4695009],[4.8620302,50.4695136],[4.8622029,50.4695263],[4.8623755,50.4695391],[4.8625482,50.4695518],[4.8627209,50.4695645],[4.8628936,50.4695772],[4.8630663,50.4695899],[4.8632389,50.4696026],[4.8634116,50.4696154],[4.8634469,50.4695929],[4.8634661,50.4694871],[4.8634854,50.4693813],[4.8635046,50.4692755],[4.8635239,50.4691696],[4.8635431,50.4690638],[4.8635623,50.468958],[4.8635816,50.4688522],[4.8635951,50.4687465],[4.8636086,50.4686408],[4.8635733,50.4686183],[4.8634021,50.4686021],[4.8632309,50.4685859],[4.8630596,50.4685697],[4.8628884,50.4685535],[4.8627172,50.4685372],[4.8625496,50.4685249],[4.8623821,50.4685125],[4.8622104,50.468505],[4.8620387,50.4684974],[4.8618671,50.4684898],[4.8616954,50.4684822],[4.8615237,50.4684746],[4.8614884,50.4684971],[4.8614636,50.4685984],[4.8614388,50.4686996],[4.8614196,50.4688054],[4.8614004,50.4689112],[4.8613811,50.469017],[4.8613619,50.4691229],[4.8613427,50.4692287],[4.8613234,50.4693345]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#d3cbba","#70685a"],
  trim: ["#dcd5c6","#797163"],
  slate: ["#5f666e","#292f36"],
  zinc: ["#8a9195","#40464b"],
  glass: ["#445058","#c79a58"],
  dial: ["#e9e6dc","#dccfa8"],
  white: ["#dcdedb","#777b7f"],
  panel: ["#b9c9c6","#8d9a8c"],
  pale: ["#b8c4c6","#59646a"],
  solar: ["#64808a","#2c3c46"],
  asphalt: ["#5d6063","#292b2e"],
  concrete: ["#a19e97","#4a4946"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the Service public de Wallonie surface model and orthophotos, CC BY 4.0",
  note: "The station front and the deck over the tracks with its bus station; tracks, platforms, the ramp bridge and the square stay with the base map.",
};
