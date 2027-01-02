# Fort Carré

Original procedural exterior, avenue du 11-Novembre, Antibes, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Star-shaped fort on its wooded hill over the harbour: four sharp bastions with steep leaning walls and a round cordon, joined to a broad round tower with a tiled roof and an open court in the middle.

Architect: Jean Renaud de Saint-Rémy (tower), later works improved by Vauban, 16th–17th century (historical). 

- [Wikipedia: Fort Carré](https://fr.wikipedia.org/wiki/Fort_Carr%C3%A9)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Fort carre vue aerienne.JPG — Abxbay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fort_carre_vue_aerienne.JPG)
- [Fort-carré-antibes-vue-mer.jpg — Plyd — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Fort-carr%C3%A9-antibes-vue-mer.jpg)
- [Pointe Est du Fort carré, Antibes.jpg — Plyd — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pointe_Est_du_Fort_carr%C3%A9,_Antibes.jpg)
- [Pointe Est du Fort Carré, Antibes, vue du Nord.jpg — Plyd — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pointe_Est_du_Fort_Carr%C3%A9,_Antibes,_vue_du_Nord.jpg)
- [Pointe Sud du Fort Carré, Antibes.jpg — Plyd — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pointe_Sud_du_Fort_Carr%C3%A9,_Antibes.jpg)
- [2016 Le Fort Carré - Antibes - França.jpg — Jordiferrer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2016_Le_Fort_Carr%C3%A9_-_Antibes_-_Fran%C3%A7a.jpg)
- [Antibes - panoramio - Alistair Cunningham.jpg — Alistair Cunningham — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Antibes_-_panoramio_-_Alistair_Cunningham.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.127222,43.590278]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Points of the bastions | 113 m north to south, 110 m west to east at the foot | IGN aerial picture and LiDAR HD |
| Ground at the east point (y = 0) | 20 m above sea level | IGN ground model |
| Walk and parapets | 16 m and 19–19.8 m | IGN LiDAR HD sections |
| Round tower | 28.4 m across, court 13 m across, top 20.8 m | IGN LiDAR HD |

Replaced provider ways: none. 

## Modelling choices and limits

Each corner is read off the height map twice, at the parapet and at the foot. The arched gun openings are placed in threes on the long faces, as on the two bastions that photographs show.

The hill itself is not modelled: the walls show their full height down to the lowest foot on the flat map, and nearly so in the 3D world. Trees, paths, the war memorial and the outer wall by the sea are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks fort-carre-antibes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/fort-carre-antibes/fort-carre-antibes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids fort-carre-antibes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 1,906 | 6 | 35,412 |
| far | 1,358 | 5 | 27,144 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
