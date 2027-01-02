// Royal Palace of Brussels, Brussels. Dimensions and their evidence: docs/3d-top-cities-palais-royal-de-bruxelles.md
export const SPEC = {
  id: "palais-royal-de-bruxelles",
  name: "Royal Palace of Brussels",
  kind: "building",
  ready: true,
  origin: [4.362137,50.841694],
  height: 38.5,
  padM: 165,
  frontageBearing: 18.6,
  belowGradeM: 0,
  terrainPad: {"rings":[[[4.3605654,50.842601],[4.3606084,50.842692],[4.360644,50.8427145],[4.3607705,50.842692],[4.360897,50.8426695],[4.3610563,50.842637],[4.3612155,50.8426046],[4.3613748,50.8425722],[4.3615341,50.8425398],[4.3616933,50.8425074],[4.3618526,50.8424749],[4.3620118,50.8424425],[4.3621711,50.8424101],[4.3623304,50.8423777],[4.3624896,50.8423452],[4.3626489,50.8423128],[4.3628082,50.8422804],[4.3629674,50.842248],[4.3631267,50.8422156],[4.3632859,50.8421831],[4.3634452,50.8421507],[4.3636045,50.8421183],[4.3637637,50.8420859],[4.363923,50.8420535],[4.364007,50.8420355],[4.364211,50.8419845],[4.3642361,50.8419779],[4.3643031,50.8419549],[4.3643136,50.841939],[4.3643256,50.841795],[4.3643151,50.8417791],[4.3641721,50.8417161],[4.3640291,50.8416531],[4.3638861,50.8415901],[4.3637431,50.8415271],[4.3636001,50.8414641],[4.3634571,50.8414011],[4.3633141,50.8413381],[4.3631711,50.8412751],[4.3630281,50.8412121],[4.3628851,50.8411491],[4.36286,50.8411425],[4.362709,50.8411723],[4.362558,50.8412021],[4.362407,50.8412319],[4.362256,50.8412617],[4.362105,50.8412915],[4.36196,50.841322],[4.361815,50.8413525],[4.3616634,50.8413851],[4.3615118,50.8414177],[4.3613602,50.8414503],[4.3612086,50.8414829],[4.361057,50.8415155],[4.3610214,50.841538],[4.3609758,50.8416443],[4.3609302,50.8417506],[4.3608846,50.8418569],[4.360839,50.8419632],[4.3607934,50.8420695],[4.3607478,50.8421758],[4.3607022,50.8422821],[4.3606566,50.8423884],[4.360611,50.8424947]]],"refs":[[4.362389,50.842158],[4.362659,50.8421]],"datum":"median","featherM":14},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#b3aa9b","#645d50"],
  base: ["#a29989","#5b5549"],
  trim: ["#beb6a7","#6d6658"],
  relief: ["#8f8676","#59534a"],
  glass: ["#454d54","#c79a58"],
  door: ["#4a3a2e","#8c693f"],
  slate: ["#4d535b","#23272c"],
  lead: ["#8d959a","#3c4145"],
  copper: ["#6f9484","#34463f"],
  iron: ["#3b3f42","#1b1d1f"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on Digitaal Vlaanderen DHMV II and orthophotos",
  note: "The palace with its courts, curved garden galleries and small end pavilions. The gardens, gates and the Bellevue house next to it stay with the base map.",
};
