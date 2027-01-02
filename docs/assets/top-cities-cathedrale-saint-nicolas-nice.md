# Cathédrale Saint-Nicolas

Original procedural exterior, Nice, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The Russian Orthodox cathedral of Nice, opened in 1912: a brick and white stone church with five green onion domes over a square tower, a belfry with a grey onion dome over the west front, two open porches turned by 45 degrees under blue tiled tents, and rows of keel-shaped gables with green majolica.

Architect: Mikhail Preobrazhensky (1854 to 1930), opened 1912.

- [Cathédrale Saint-Nicolas de Nice, Wikipedia (French)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Nicolas_de_Nice)
- [OSM mapped outline (way 142993184)](https://www.openstreetmap.org/way/142993184)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale ortodoxe russe.jpg — Montgomery06 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_ortodoxe_russe.jpg)
- [Cathédrale orthodoxe russe Saint-Nicolas.jpg — Mirej — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_orthodoxe_russe_Saint-Nicolas.jpg)
- [Nice (06) Cathédrale orthodoxe russe Saint-Nicolas 902.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_(06)_Cath%C3%A9drale_orthodoxe_russe_Saint-Nicolas_902.jpg)
- [NICE Cathédrale orthodoxe russe Saint-Nicolas (3).JPG — Promeneuse7 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:NICE_Cath%C3%A9drale_orthodoxe_russe_Saint-Nicolas_(3).JPG)
- [Nice Cathédrale Orthodoxe-Russe Saint-Nicolas Extérieure Dômes 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_Cath%C3%A9drale_Orthodoxe-Russe_Saint-Nicolas_Ext%C3%A9rieure_D%C3%B4mes_1.jpg)
- [Nouvelle eglise russe Nice 1900.jpg — Unknown author Unknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_eglise_russe_Nice_1900.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.2538,43.7038]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 35 m long with the porches, nave block 21.9 × 20.4 m | OSM way 142993184 and LiDAR |
| Cornices | nave 11.9 m, square tower 22.7 m | LiDAR |
| Main dome | tip 40.8 m | LiDAR |
| Corner domes | tips 33.6 m | LiDAR |
| Belfry dome | tip 31.8 m | LiDAR |
| Crosses, tents and eagles | cross 42.9 m, tents 20.4 m | estimated from photographs |

Replaced provider ways: 142993184. 

## Modelling choices and limits

The spiral of glazed scales on the domes is drawn as alternating bands of two greens in the near model.

The majolica pattern, the icon mosaics, the carved capitals and the chains of the crosses are left out or shown as plain coloured panels. The eagles on the tents are simple shapes. Windows of the north and east sides are placed by symmetry. The garden and the small chapel behind the church are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-nicolas-nice`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-nicolas-nice/cathedrale-saint-nicolas-nice.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-nicolas-nice --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13826 | 11 | 217236 |
| far | 6240 | 8 | 102564 |

**Cityscape: verified. Full 3D world: verified.**
