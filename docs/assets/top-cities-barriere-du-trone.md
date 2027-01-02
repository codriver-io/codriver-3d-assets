# Barrière du Trône

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The old toll gate of Paris at the end of cours de Vincennes, near place de la Nation (Claude-Nicolas Ledoux, 1787): two tall fluted columns on cross-shaped guard houses, topped in 1845 with statues of Philippe Auguste and Saint Louis, and two cubic toll houses with deep arched niches.

Claude-Nicolas Ledoux (1736–1806), 1787; statues by Augustin Dumont (1801–1884) and Antoine Étex (1808–1888), 1845.

- [Barrière du Trône, Wikipedia (dates, authors, height)](https://fr.wikipedia.org/wiki/Barri%C3%A8re_du_Tr%C3%B4ne)
- [OSM mapped outline (63638975, 77385192, 63640402, 77385244)](https://www.openstreetmap.org/way/63638975)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Colonnesdutrone.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonnesdutrone.jpg)
- [Base d'une colonne du trone.jpg — Tangopaso — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Base_d%27une_colonne_du_trone.jpg)
- [Eugène Atget, Ancienne Barrière du Trône - Getty Museum.jpg — Eugène Atget — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Eug%C3%A8ne_Atget,_Ancienne_Barri%C3%A8re_du_Tr%C3%B4ne_-_Getty_Museum.jpg)
- [Cours de Vincennes 01, Paris mai 2014.jpg — David Fleg — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cours_de_Vincennes_01,_Paris_mai_2014.jpg)
- [Colonne du Trône.jpg — Sabrina Bol — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonne_du_Tr%C3%B4ne.jpg)
- [Colonne de saint Louis.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonne_de_saint_Louis.jpg)
- [Colonnes Trône - Paris XI & XII (FR75) - 2024-06-23 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonnes_Tr%C3%B4ne_-_Paris_XI_%26_XII_(FR75)_-_2024-06-23_-_2.jpg)
- [P1000415 Paris XX Barrière du Trône nord reductwk (cropped).JPG — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1000415_Paris_XX_Barri%C3%A8re_du_Tr%C3%B4ne_nord_reductwk_(cropped).JPG)
- [Bâtiment 1 Place Île Réunion - Paris XII (FR75) - 2026-04-06 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:B%C3%A2timent_1_Place_%C3%8Ele_R%C3%A9union_-_Paris_XII_(FR75)_-_2026-04-06_-_1.jpg)
- [Colonnes Trône - Paris XI (FR75) - 2026-11-18 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonnes_Tr%C3%B4ne_-_Paris_XI_(FR75)_-_2026-11-18_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3985,48.8479]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Columns | 28 m, statues about 3.8 m above | published height and photographs |
| Guard houses | 11.1 m across the arms, 5.6 m to the cornice | OSM ways and LiDAR 5.3–5.9 |
| Toll houses | 17.2 × 13.5 and 14 m, eaves about 16–17 m | LiDAR |
| Toll house ridges | 18.4 m north, 19.8 m south | LiDAR 18 and 20 |

Replaced provider ways: 63638975, 77385192, 63640402, 77385244. Ownership stays on the four mapped outlines, so the avenue and its trees are untouched.

## Modelling choices and limits

The four pieces are one landmark because a driver passes between them; the avenue in the middle stays free.

The carved trophies and winged figures on the lower drums are simplified. The columns are too slender for the LiDAR grid to read their tops, so their height follows the published 28 m and photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks barriere-du-trone`
- Focused test: `node --test src/peregrine/landmarks/top-cities/barriere-du-trone/barriere-du-trone.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids barriere-du-trone --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13480 | 10 | 197132 |
| far | 2746 | 6 | 47588 |

**Cityscape: verified. Full 3D world: verified.**
