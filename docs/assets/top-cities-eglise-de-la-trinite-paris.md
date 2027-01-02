# Église de la Trinité

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The church that closes the rue de la Chaussée d’Antin (Théodore Ballu, 1861–1867): an open porch of three arches, a rose between tall windows, a single belfry on the axis with clock, open octagon and stone crown, and two domed stair lanterns.

Théodore Ballu (1817–1885), built 1861–1867.

- [Église de la Sainte-Trinité de Paris, Wikipedia (dates, architect, height)](https://fr.wikipedia.org/wiki/%C3%89glise_de_la_Sainte-Trinit%C3%A9_de_Paris)
- [OSM mapped outline (49872150)](https://www.openstreetmap.org/way/49872150)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [AX Eglise de la Sainte-Trinite de Paris 20080712.jpg — Serguei Trouchelle — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:AX_Eglise_de_la_Sainte-Trinite_de_Paris_20080712.jpg)
- [Clocher Eglise de la trinité.JPG — Jean-Nicolas 92 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Clocher_Eglise_de_la_trinit%C3%A9.JPG)
- [Paris 9e Sainte-Trinité 70.JPG — Reinhardhauke — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_9e_Sainte-Trinit%C3%A9_70.JPG)
- [Eglise de la Sainte-Trinite pic3.JPG — Alf van Beem — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_la_Sainte-Trinite_pic3.JPG)
- [Le Sacré-Cœur, pris de la terrasse panoramique du Printemps.jpg — OliBac — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Sacr%C3%A9-C%C5%93ur,_pris_de_la_terrasse_panoramique_du_Printemps.jpg)
- [P1230156 Paris IX rue Morlot rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1230156_Paris_IX_rue_Morlot_rwk.jpg)
- [Eglise de la Trinité, Paris 27 August 2016.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_la_Trinit%C3%A9,_Paris_27_August_2016.jpg)
- [Eglise de la Trinité @ Paris (31410084446).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_la_Trinit%C3%A9_@_Paris_(31410084446).jpg)
- [Eglise de la Sainte Trinite 聖三教堂 - panoramio.jpg — lienyuan lee — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_la_Sainte_Trinite_%E8%81%96%E4%B8%89%E6%95%99%E5%A0%82_-_panoramio.jpg)
- [France - Église de la Sainte-Trinité de Paris - panoramio.jpg — randreu — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_-_%C3%89glise_de_la_Sainte-Trinit%C3%A9_de_Paris_-_panoramio.jpg)
- [Paris 9e Église de la Sainte-Trinité 862.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_9e_%C3%89glise_de_la_Sainte-Trinit%C3%A9_862.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3315,48.8771]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 93 × 35 m | OSM way and LiDAR |
| Belfry | 65 m | published height; the LiDAR shows scaffolding |
| Nave ridge | 32 m | LiDAR |
| Porch front | 26.4 m wide, 25 m to the parapet | LiDAR and photographs |

Replaced provider ways: 49872150. 

## Modelling choices and limits

The measured heights of the belfry were taken while it was wrapped in scaffolding, so its levels follow the published height and photographs.

Statues and carved ornament are simplified figures. The fountain and the garden in front stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-de-la-trinite-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-de-la-trinite-paris/eglise-de-la-trinite-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-de-la-trinite-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14872 | 9 | 203256 |
| far | 4012 | 5 | 57148 |

**Cityscape: verified. Full 3D world: verified.**
