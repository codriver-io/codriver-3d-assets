# Gare de Versailles Château Rive Gauche

Original procedural exterior, Versailles, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The terminus nearest the palace of Versailles: two long yellow-brick ranges ending in iron-and-glass gables between stone piers, joined by a glazed concourse screen of eight flat arches along the avenue.

- [Gare de Versailles-Château-Rive-Gauche (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Versailles-Ch%C3%A2teau-Rive-Gauche)
- [OSM mapped outline (way 415315300)](https://www.openstreetmap.org/way/415315300)
- [OSM mapped outline (way 1201693505)](https://www.openstreetmap.org/way/1201693505)
- [OSM mapped outline (way 1201693504)](https://www.openstreetmap.org/way/1201693504)
- [OSM mapped outline (way 1201693503)](https://www.openstreetmap.org/way/1201693503)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Nouvelle façade Gare Versailles Château Rive-Gauche.jpg — Akarikurosaki — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_fa%C3%A7ade_Gare_Versailles_Ch%C3%A2teau_Rive-Gauche.jpg)
- [Gare de Versailles-Rive Gauche, 2026.jpg — Szczecinolog — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Versailles-Rive_Gauche%2C_2026.jpg)
- [Gare de Versailles-Château RG.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Versailles-Ch%C3%A2teau_RG.jpg)
- [Gare Versailles Château Rive Gauche - Versailles (FR78) - 2024-06-08 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Versailles_Ch%C3%A2teau_Rive_Gauche_-_Versailles_%28FR78%29_-_2024-06-08_-_1.jpg)
- [Gare Versailles Château Rive Gauche - Versailles (FR78) - 2024-06-08 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Versailles_Ch%C3%A2teau_Rive_Gauche_-_Versailles_%28FR78%29_-_2024-06-08_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.1292, 48.8001]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 48.5 m on the avenue, 9.2 m gables at both ends | OSM parts 1201693503 to 1201693506 |
| Ranges | 33.8 and 33 m deep | OSM |
| Ridges | 8.7 m | LiDAR peak 8.7 m |
| Gable finials | 11 m | photographs |
| Concourse | 7 to 7.7 m | LiDAR 7.1 m |

Replaced provider ways: 415315300, 1201693505, 1201693504, 1201693503, 1201693506, 244165188.

## Modelling choices and limits

The fan-light tracery of the gables and the screen’s glazing bars are thin plates in the near model only.

The station name is only a row of blank pale strips; clocks, posters and street furniture are left out, as are the tracks and the long platform canopies.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-versailles-chateau-rive-gauche`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-versailles-chateau-rive-gauche/gare-de-versailles-chateau-rive-gauche.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-versailles-chateau-rive-gauche --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6080 | 6 | 89052 |
| far | 926 | 5 | 20164 |

**Cityscape: verified. Full 3D world: verified.**
