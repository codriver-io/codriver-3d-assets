# Cathédrale Saint-Pierre

Original procedural exterior, place Saint-Pierre, Montpellier, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

A fortress-like Gothic cathedral: a tall vaulted porch on two massive round pillars with stone cones, four square towers bristling with pinnacles, a red-tiled transept and a choir under patterned glazed tiles.

Architect: Medieval builders from 1364; choir and transept enlarged from about 1855 under Henri Révoil (1822–1900). 

- [Wikipedia: Cathédrale Saint-Pierre de Montpellier](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Pierre_de_Montpellier)
- [OSM mapped outline (way 272804945)](https://www.openstreetmap.org/way/272804945)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Montpellier - Saint Pierre.jpg — ? — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_-_Saint_Pierre.jpg)
- [(Montpellier (Hérault). Cathédrale Saint-Pierre) - Fonds Trutat - 51Fi449.jpg — Eugène Trutat — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:(Montpellier_(H%C3%A9rault)._Cath%C3%A9drale_Saint-Pierre)_-_Fonds_Trutat_-_51Fi449.jpg)
- [Catedral de Saint-Pierre (Montpeller) - 11.jpg — Albertvillanovadelmoral — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Catedral_de_Saint-Pierre_(Montpeller)_-_11.jpg)
- [Catedral de Saint-Pierre (Montpeller) - 13.jpg — Albertvillanovadelmoral — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Catedral_de_Saint-Pierre_(Montpeller)_-_13.jpg)
- [Catedral de Saint-Pierre (Montpeller) - 14.jpg — Albertvillanovadelmoral — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Catedral_de_Saint-Pierre_(Montpeller)_-_14.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.874167,43.613333]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front towers | 10.4 × 11.6 m, 46.3 m to the parapet, 51.7 m with pinnacles | IGN LiDAR HD, 2 m sections |
| Porch | pillars 4.6 m across and 24.6 m tall, cones to 33.8 m | IGN LiDAR HD; cone tips from a photograph |
| Nave | eaves 26.6 m, ridge 28.6 m | IGN LiDAR HD |
| Transept and choir | ridges 35.5 and 35.1 m | IGN LiDAR HD |
| Length | 107 m with the porch | IGN LiDAR HD; OSM way 272804945 |

Replaced provider ways: 272804945. 

## Modelling choices and limits

The number of windows along the nave and the chapter pavilion follows the mapped buttresses. The glazed pattern is a few large lozenges.

The ground falls about 3 m from the porch to the apse; the model stands at one level. The medical faculty next door is not part of the model, and carving on the doors is reduced to plain fields.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-pierre-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-pierre-montpellier/cathedrale-saint-pierre-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-pierre-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8664 | 13 | 133748 |
| far | 2726 | 8 | 49168 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
