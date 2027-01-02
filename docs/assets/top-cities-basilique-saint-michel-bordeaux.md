# Basilique Saint-Michel

Original procedural exterior, Bordeaux, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Flamboyant Gothic basilica of the old river quarter, a cross-shaped church with gabled side chapels, a long slate roof and two crocketed turrets on each front, and beside its west door the detached hexagonal bell tower whose crocketed stone spire reaches 114 m.

**Architect:** Medieval master masons (church from the 14th to 16th centuries; tower 1472–1492, Jean Lebas father and son); restoration by Paul Abadie, 1860s (public domain).

- [Basilique Saint-Michel, Wikipedia](https://fr.wikipedia.org/wiki/Basilique_Saint-Michel_de_Bordeaux)
- [OSM mapped outline (way 116379269)](https://www.openstreetmap.org/way/116379269)
- [OSM mapped outline (way 116379139)](https://www.openstreetmap.org/way/116379139)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bordeaux - Basilique Saint-Michel - Vue générale.jpg — Jean-Christophe BENOIST — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Basilique_Saint-Michel_-_Vue_g%C3%A9n%C3%A9rale.jpg)
- [Bordeaux - Basilique Saint-Michel - Basilique.jpg — Jean-Christophe BENOIST — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Basilique_Saint-Michel_-_Basilique.jpg)
- [Basilique St Michel - 01.jpg — Vincent.RCT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_St_Michel_-_01.jpg)
- [Basilique Saint Michel - Bordeaux (FR33) - 2022-09-10 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Michel_-_Bordeaux_(FR33)_-_2022-09-10_-_4.jpg)
- [Bordeaux - Basilique Saint Michel 13.jpg — Tylwyth Eldar — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Basilique_Saint_Michel_13.jpg)
- [Bordeaux - 33100 - 2026.07.03 - Pont de Pierre et Basilique Saint-Michel © Anthony Levrot.jpg — Anthony Levrot — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_33100_-_2026.07.03_-_Pont_de_Pierre_et_Basilique_Saint-Michel_%C2%A9_Anthony_Levrot.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.565003,44.834378]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | about 79 × 44 m over the transept; nave ridge 31 m above the west square | IGN LiDAR HD, BD ORTHO |
| Eaves | 24 m; chapels 14.6 m, their ridges 19 m | LiDAR HD |
| Choir aisles and east chapels | roofs 14–17 m above the west square | LiDAR HD |
| Tower | 114 m, standing clear of the church 29 m west of its front | published height; plan and storeys from LiDAR HD (under scaffolding when flown) |
| Ground | choir end about 3 m below the west square | LiDAR HD ground model |

Replaced mapped objects: way 116379269, way 116379139. 

## Modelling choices and limits

The west square is y = 0; a terrain terrace lowers the ground at the choir. The tower’s storeys come from photographs because scaffolding surrounded it when the surface model was flown. Spire openings are shallow dark panels.

Tracery, crockets, buttress steps, window counts and colours are estimated from photographs. The north side is the least documented.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-saint-michel-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-saint-michel-bordeaux/basilique-saint-michel-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-saint-michel-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19,644 | 7 | 258,124 |
| far | 3,956 | 6 | 60,308 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
