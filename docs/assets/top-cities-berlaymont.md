# Berlaymont building

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The European Commission’s headquarters above the Schuman roundabout: four wings of unequal length curving out of one core, their long concave fronts screened by rows of silver louvres on white posts, terracotta end walls split by a dark glazed strip, a recessed ground floor under the hanging body, and the elliptical council room standing on the roof of the Schuman wing.

Architect: Lucien De Vestel, Jean Gilson, André and Jean Polak, 1967 (De Vestel died 1967); renovation Pierre Lallemand, Steven Beckers and Wilfried Van Campenhout, 2004, living or not known. The owner decides about rights before publication.

- [Berlaymont building (Wikipedia)](https://en.wikipedia.org/wiki/Berlaymont_building)
- [OSM mapped outline (way 117777680)](https://www.openstreetmap.org/way/117777680)
- [OSM mapped outline (way 117837712)](https://www.openstreetmap.org/way/117837712)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [2016 Berlaymont building.jpg — Jordiferrer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2016_Berlaymont_building.jpg)
- [Berlaymont wide from Schuman Roundabout 7-9.jpg — JLogan — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_wide_from_Schuman_Roundabout_7-9.jpg)
- [Berlaymont buildingbryssels2010backside.JPG — Paasikivi — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_buildingbryssels2010backside.JPG)
- [Berlaymont Blinds.JPG — JLogan — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_Blinds.JPG)
- [Berlaymont enterance.jpg — JLogan — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_enterance.jpg)
- [Bas du Berlaymont.jpg — Masterdeis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bas_du_Berlaymont.jpg)
- [Berlaymont building in Brussels.jpg — almathias — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_building_in_Brussels.jpg)
- [Berlaymont building (DSCF7542-DSCF7548).jpg — Trougnouf (Benoit Brummer) — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_building_%28DSCF7542-DSCF7548%29.jpg)
- [Berlaymont building with RdlL tunnel 7-9.jpg — JLogan — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_building_with_RdlL_tunnel_7-9.jpg)
- [Berlaymont building 2024.jpg — Cbliu — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Berlaymont_building_2024.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.3827, 50.8437]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline, west to east by north to south | 172 m by 150 m | OSM outline and DHMV II edge |
| Wing ends | 23.6 m wide | OSM outline |
| Roof edge | 50.9 m above the forecourt | DHMV II 110.3–110.9 m, forecourt about 59.7 m |
| Upper roof storey | 54.6 m | DHMV II 114.2 m; 55 m published |
| Council room, top | 55.8 m | DHMV II 114.7–115.3 m |
| Pointed steel fins at the wing ends, top | 57.4 m | Estimated from photos, against the roof edge |
| Underside of the hanging body | 5.4 m | Photos, compared with storey height |
| Louvre screen | 36 rows, 1.1 m before the glass | Photos of the renovated front |
| North conference block | 12.3 m, oval 14.4 m | DHMV II 71.8 and 74.2 m |

Replaced provider outlines: 117777680, 117837712. The glazed visitor pavilion on the forecourt stays the map’s own.

## Modelling choices and limits

The fronts are two real layers: a glass skin with floor bands, and tilted louvre blades on posts 1.1 m in front of it. The far model keeps one broad blade a storey, the terracotta ends and the dark strips. Some rooms are lit at night.

The ground falls about five metres from the roundabout to the west; the model stands on one level, the forecourt. The rows of louvres are wider apart than the real blades. Banners, flags, emblems, the name on the wall, gardens and moat are left out; the flagpoles are plain. The north side is set out from aerial and height data only.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks berlaymont`
- Focused test: `node --test src/peregrine/landmarks/top-cities/berlaymont/berlaymont.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids berlaymont --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 24959 | 12 | 350424 |
| far | 4897 | 6 | 72676 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
