# Le Bon Marché Rive Gauche

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The oldest of the great Paris department stores (Louis-Charles Boileau with Gustave Eiffel’s ironwork, 1869–1887): long stone fronts over a glass and iron awning, steep slate roofs with round dormers, four round corner towers under slate domes with tall needles, and glazed courts behind.

Louis-Charles Boileau (1837–1914), 1869–1887; ironwork by the firm of Gustave Eiffel (1832–1923).

- [Le Bon Marché, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/Le_Bon_March%C3%A9)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bon marché.jpg — Arnaud Malon from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bon_march%C3%A9.jpg)
- [Le Bon Marché, Paris 25 September 2019 01.jpg — Cheng-en Cheng from Taichung City, Taiwan — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Bon_March%C3%A9,_Paris_25_September_2019_01.jpg)
- [Le bon marché.jpg — TealAlligator — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_bon_march%C3%A9.jpg)
- [Immeuble Bon Marché - Paris VII (FR75) - 2024-11-08 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Immeuble_Bon_March%C3%A9_-_Paris_VII_(FR75)_-_2024-11-08_-_1.jpg)
- [Immeuble Bon Marché - Paris VII (FR75) - 2024-11-08 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Immeuble_Bon_March%C3%A9_-_Paris_VII_(FR75)_-_2024-11-08_-_5.jpg)
- [Immeuble Bon Marché - Paris VI (FR75) - 2025-09-15 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Immeuble_Bon_March%C3%A9_-_Paris_VI_(FR75)_-_2025-09-15_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3241,48.8508]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 110 × 140 m | OSM relation |
| Cornice | about 16 m | LiDAR and photographs |
| Roofs | about 20 m | LiDAR 19.5–20.8 |
| Corner domes | about 24 m, needles to 29 m | photographs |

Ground owned by the model, the outer ring of OSM relation 10166422 for the main store: none. 

## Modelling choices and limits

The four round towers with their needles carry the silhouette from every street of the crossroads, so they stay at full detail far away.

Signs and lettering are left out. The food hall in the block across rue du Bac stays with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks le-bon-marche`
- Focused test: `node --test src/peregrine/landmarks/top-cities/le-bon-marche/le-bon-marche.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids le-bon-marche --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15341 | 10 | 205552 |
| far | 4087 | 7 | 61612 |

**Cityscape: verified. Full 3D world: verified.**
