# Aéroport de Strasbourg

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strasbourg, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The passenger terminal of Strasbourg airport at Entzheim: a long white canopy over the glass road front, the great brown hipped roof of the older hall, the tiled west wing, the glazed apron front with white trusses and the old control cabin on the first pier.

**Architect:** Not identified in the sources read; the hall was extended in the 1990s, so an architect may still be living.

- [Aéroport de Strasbourg, Wikipedia](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Strasbourg-Entzheim)
- [OSM mapped outline (way 32475530)](https://www.openstreetmap.org/way/32475530)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport Strasbourg Entzheim SXB avril 2015-04.jpg — Photo Claude TRUONG-NGOC — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Strasbourg_Entzheim_SXB_avril_2015-04.jpg)
- [Cobus 3000, aéroport de Strasbourg-Entzheim.jpg — Kevin.B — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cobus_3000,_a%C3%A9roport_de_Strasbourg-Entzheim.jpg)
- [Aéroport-strasbourg-entzheim-vue-aérienne.jpg — Adrienhumb — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport-strasbourg-entzheim-vue-a%C3%A9rienne.jpg)
- [Aéroport-strasbourg-entzheim-vue-aérienne.jpg — Adrienhumb — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport-strasbourg-entzheim-vue-a%C3%A9rienne.jpg)
- [Strasbourg-Enzheim Aéroport banner.JPG — Eole99 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Strasbourg-Enzheim_A%C3%A9roport_banner.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.62763,48.54443]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal | 231 × 61 m | OSM way 32475530 |
| Canopy, hall, brown roof, lantern | 5.7, 10.6, 17.7 and 15.2 m | LiDAR HD, base 151.4 m |
| Old control cabin | 19.5 m | LiDAR; photograph 4 |

Replaced mapped objects: way 32475530. The terminal with its two apron piers.

## Modelling choices and limits

No airline or airport lettering and no aircraft. The main control tower stands 410 m to the south-west and is not part of the model.

The road front has no close photograph in the free sources: its canopy line and heights come from the orthophoto, the LiDAR and aerial photograph 16, and the glass behind the canopy is assumed.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-strasbourg/aeroport-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5052 | 8 | 79428 |
| far | 1179 | 5 | 23696 |

**Cityscape: not tested. Full 3D world: not tested.**
