# Aéroport Nantes Atlantique

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nantes, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The passenger terminal of Nantes Atlantique airport at Bouguenais: a long two-storey front of glazed bays between projecting concrete piers under sloping louvred sunshades, with tall dark panels over the entrances, a low vaulted hall running forward beside the forecourt, a glazed boarding gallery on the apron and a flat-roofed coach-station canopy.

- [Wikipédia: Aéroport Nantes Atlantique](https://fr.wikipedia.org/wiki/A%C3%A9roport_Nantes_Atlantique)
- [OSM mapped outline (way 89772893)](https://www.openstreetmap.org/way/89772893)
- [OSM mapped outline (way 89769336)](https://www.openstreetmap.org/way/89769336)
- [OSM mapped outline (way 738042780)](https://www.openstreetmap.org/way/738042780)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport Nantes Atlantique.jpg — Bouguenaiscom — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Nantes_Atlantique.jpg)
- [Accès départ Aéroport Nantes Atlantique (février 2024).JPG — <bdi><a href="https://www.wikidata.org/wiki/Q42790984" class="extiw" title="d:Q4 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Acc%C3%A8s_d%C3%A9part_A%C3%A9roport_Nantes_Atlantique_(f%C3%A9vrier_2024).JPG)
- [Entrée de l'aéroport Nantes Atlantique en février 2024.JPG — <bdi><a href="https://www.wikidata.org/wiki/Q42790984" class="extiw" title="d:Q4 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_de_l%27a%C3%A9roport_Nantes_Atlantique_en_f%C3%A9vrier_2024.JPG)
- [Hall 2 de l'aéroport de Nantes, entrée (janvier 2020).jpg — <bdi><a href="https://www.wikidata.org/wiki/Q42790984" class="extiw" title="d:Q4 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Hall_2_de_l%27a%C3%A9roport_de_Nantes,_entr%C3%A9e_(janvier_2020).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.60185, 47.1579]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal main block | about 173 m by 67 m | OSM |
| Front parapet | 8.6 m | LiDAR |
| West roof block | 12 m | LiDAR |
| East hall roof | 12-13 m | LiDAR |
| Roof tank | 16 m | LiDAR |
| Forward hall | eaves 6 m, ridge 7.4 m | LiDAR |
| Apron gallery | 8.4 m | LiDAR |
| Coach-station canopy | 5.6 m | LiDAR |
| Bay spacing | about 8.3 m | estimated from the aerial photograph |
| Piers, sunshades, panels | 9.6 m, 7.2-8.2 m, to 10.4 m | estimated from photographs |
| Control tower | not modelled: nothing tall within 300 m in the LiDAR or the map | LiDAR, OSM |

Replaced provider ways: 89772893, 89769336, 738042780. Car park P1 (way 89775374) and the car-hire building (way 89775967) are left to the basemap.

## Modelling choices and limits

Set out 144 degrees round so the land-side front is one axis. Heights are above the local ground, which falls about 2 m towards the forward hall; the terrain pad levels it.

No lettering, so the rooftop airport name and entrance signs are left out. Entrance positions, bay widths, roof plant and the jet bridges are simplified; the apron and end elevations are plain glazed walls seen only on the aerial photograph; the north-western boarding building is traced from aerial and LiDAR because it is not in the mapped outlines.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-nantes-atlantique`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-nantes-atlantique/aeroport-nantes-atlantique.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-nantes-atlantique --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12327 | 11 | 177804 |
| far | 3340 | 8 | 54724 |

**Cityscape: verified. Full 3D world: verified.**
