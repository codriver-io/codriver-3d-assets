# Palais de l’Europe

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strasbourg, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The seat of the Council of Europe: a square ring of offices in white bands between leaning red-brown fins, with a flared glazed lower storey, a drum at the entrance corner and the fan-shaped roof of the assembly chamber in the court.

**Architect:** Henry Bernard, opened 1977 (Bernard died in 1994: work still in copyright, owner to decide on rights before publishing).

- [Palais de l’Europe, Wikipedia](https://fr.wikipedia.org/wiki/Palais_de_l%2527Europe)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Council of Europe Palais de l'Europe.JPG — Council of Europe — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Council_of_Europe_Palais_de_l%27Europe.JPG)
- [Council of Europe Palais de l'Europe aerial view.JPG — Architect: Henry Bernard Photo: Council of Europe — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Council_of_Europe_Palais_de_l%27Europe_aerial_view.JPG)
- [Strasbourg-Depuis la Robertsau.jpg — Ji-Elle — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Strasbourg-Depuis_la_Robertsau.jpg)
- [1999-strasbourg-coe.jpg — Ziko — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1999-strasbourg-coe.jpg)
- [Le Palais de l'Europe à Strasbourg.jpg — Le Commissaire — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Palais_de_l%27Europe_%C3%A0_Strasbourg.jpg)
- [Coe Palais 41087 05.jpg — Rudcam — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Coe_Palais_41087_05.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.771882,48.594889]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 108 m square at roof level, about 117 m at the foot | LiDAR HD and aerial |
| Roofs | 30 m above the lower ground; raised blocks 34 m | LiDAR HD |
| Chamber roof | apex about 25 m above the lower ground | LiDAR HD |
| Entrance | forecourt about 5 m above the lower ground | LiDAR HD |

Replaced mapped objects: none. 

## Modelling choices and limits

Heights start at the entrance forecourt; the lower ground on the other sides (up to 7 m) is left out, because the flat map shows anything built below its ground. Flags, flagpoles, lettering and emblems are left out.

The profile of the flared storey and of the corner drum is read from photographs. The fronts away from the entrance are inferred to match it. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-l-europe-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-l-europe-strasbourg/palais-de-l-europe-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-l-europe-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16,581 | 10 | 234,348 |
| far | 4,140 | 8 | 65,600 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
