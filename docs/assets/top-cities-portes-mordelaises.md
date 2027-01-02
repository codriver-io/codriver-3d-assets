# Portes Mordelaises

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The fifteenth-century town gate: two round rubble towers with corbelled parapets either side of an open passage with its drawbridge slots, slate roofs with red dormers, and a red-clad storey on the southern tower.

- [Portes mordelaises (Wikipédia)](https://fr.wikipedia.org/wiki/Portes_mordelaises)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2026 Porte Mordelaise Rennes (1).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2026_Porte_Mordelaise_Rennes_%281%29.jpg)
- [2026 Porte Mordelaise Rennes (4).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2026_Porte_Mordelaise_Rennes_%284%29.jpg)
- [2026 Porte Mordelaise Rennes (6).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2026_Porte_Mordelaise_Rennes_%286%29.jpg)
- [Porte Mordelaise vue de côté 2026-04-19.jpg — Seb35 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Mordelaise_vue_de_c%C3%B4t%C3%A9_2026-04-19.jpg)
- [Porte Mordelaise vue de la ruelle 2026-04-19.jpg — Seb35 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Mordelaise_vue_de_la_ruelle_2026-04-19.jpg)
- [Porte Mordelaise 2024 - 05.jpg — Chatsam — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Mordelaise_2024_-_05.jpg)
- [FRANCE Bretagne 35 Rennes Remparts 01.jpg — Calips — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:FRANCE_Bretagne_35_Rennes_Remparts_01.jpg)
- [Porte Mordelaise, Rennes 08.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Mordelaise%2C_Rennes_08.jpg)
- [Rennes - porte Mordelaise 03.jpg — Fab5669 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_porte_Mordelaise_03.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.6848, 48.112]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Towers | 11 m across, 18.2 m apart | LiDAR surface |
| Parapets | 13.1 m above the bridge | LiDAR 13 m |
| Gatehouse roof | 19.3 m | LiDAR 19 to 19.8 m |
| Red-clad storey | 15.95 m, roof 17.1 m | LiDAR 15.4 to 17 m |

Replaced provider ways: none mapped.

## Modelling choices and limits

OpenStreetMap has no outline for the gate; the towers, the gatehouse and their levels come from the LiDAR surface and the photographs. The rear face is a plain suggestion.

The excavated ditch, the ruined outworks and the houses built against the gate are left out: the ground here is level with the street.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks portes-mordelaises`
- Focused test: `node --test src/peregrine/landmarks/top-cities/portes-mordelaises/portes-mordelaises.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids portes-mordelaises --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3330 | 10 | 59832 |
| far | 1002 | 8 | 26528 |

**Cityscape: verified. Full 3D world: verified.**
