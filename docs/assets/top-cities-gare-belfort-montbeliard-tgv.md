# Gare de Belfort - Montbéliard TGV

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Meroux-Moval, Territoire de Belfort, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The high-speed station of Belfort-Montbéliard at Meroux, opened in 2011: a long trapezoid under a ribbed metal shell, a south porch with a timber ceiling, and a taller glazed hall at the north end standing over the railway cutting.

**Architect:** AREP (SNCF’s architecture practice), 2011; living architects.

- [Gare de Belfort - Montbéliard TGV, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Belfort_-_Montb%C3%A9liard_TGV)
- [OSM mapped outline (way 140669704)](https://www.openstreetmap.org/way/140669704)
- [OSM mapped outline (way 136406709)](https://www.openstreetmap.org/way/136406709)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare TV. (2).jpg — Espirat — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_TV._(2).jpg)
- [Gare Belfort Montbéliard TGV - Meroux-Moval (FR90) - 2026-10-01 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Belfort_Montb%C3%A9liard_TGV_-_Meroux-Moval_(FR90)_-_2026-10-01_-_1.jpg)
- [Gare Belfort Montbéliard TGV - Meroux-Moval (FR90) - 2026-10-01 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Belfort_Montb%C3%A9liard_TGV_-_Meroux-Moval_(FR90)_-_2026-10-01_-_2.jpg)
- [Gare Belfort Montbéliard TGV - Meroux-Moval (FR90) - 2026-10-01 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Belfort_Montb%C3%A9liard_TGV_-_Meroux-Moval_(FR90)_-_2026-10-01_-_4.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.89772,47.58558]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Body | about 118 m from porch tip to glass end; 20 m wide at the south, 36 m at the north | OSM ways 140669704 and 136406709 |
| South porch | 22 m long, tip 6 m high, falling to 4.5 m | LiDAR HD above a plaza at about 368.9 m |
| Main roof | 4.5 to 5.1 m, side parapets rising to about 8 m | LiDAR HD sections |
| North hall | 22 to 46.6 m along the axis, 8.9 m high | LiDAR HD |
| Cutting | tracks about 8 to 9 m below the plaza; the model’s base stops at 3 m on a terraced pad | LiDAR HD ground model |

Replaced mapped objects: way 140669704, way 136406709. The platform canopy (OSM way 656590493), the stairs down to the platforms, the road bridge and the tracks are left to the base map.

## Modelling choices and limits

The shell is lofted through rounded cross-sections measured on LiDAR; ribs are two shades of metal. The base under the north part is a plain concrete block with a few small windows, down to 3 m below the plaza, where the terrain pad holds the ground.

Estimated, not measured: the skin’s lower edge (2.7 m on the sides, 3.4 m in the porch), the window strips, the porch posts, the west-side metal fold and the shape of the concrete base. The station lettering is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-belfort-montbeliard-tgv`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-belfort-montbeliard-tgv/gare-belfort-montbeliard-tgv.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-belfort-montbeliard-tgv --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4830 | 11 | 87844 |
| far | 1108 | 8 | 29672 |

**Cityscape: not tested. Full 3D world: not tested.**
