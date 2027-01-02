# Gare Saint-Lazare

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The Paris terminus of the lines to Normandy. Juste Lisch gave it its long limestone front in 1885-1889: tall pavilions under high slate roofs, arched bays and a clock facing the Cour de Rome, with a second tall range on the Cour du Havre and the iron and glass train sheds, painted by Monet, behind.

- [Wikipedia: Gare Saint-Lazare](https://fr.wikipedia.org/wiki/Gare_de_Paris-Saint-Lazare)
- [OSM mapped outline (way 727994377)](https://www.openstreetmap.org/way/727994377)
- [OSM mapped outline (way 402381719)](https://www.openstreetmap.org/way/402381719)
- [OSM mapped outline (way 67825345)](https://www.openstreetmap.org/way/67825345)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [P1230138 Paris VIII gare St-Lazare rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1230138_Paris_VIII_gare_St-Lazare_rwk.jpg)
- [Gare de Paris-Saint-Lazare 001.jpg — Moonik — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Paris-Saint-Lazare_001.jpg)
- [Gare de Paris-Saint-Lazare, West View, Paris 8e 20140223.jpg — DXR — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Paris-Saint-Lazare,_West_View,_Paris_8e_20140223.jpg)
- [Gare Saint-Lazare vue01.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint-Lazare_vue01.jpg)
- [Gare Saint-Lazare, Paris 8 April 2014 001.jpg — Chris Sampson — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint-Lazare,_Paris_8_April_2014_001.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.325, 48.8762]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole front | 213 m | OSM and LiDAR |
| Cour de Rome block | 64 m wide, pavilions 14 m | OSM, LiDAR and photograph |
| Front eaves and roofs | cornice 23 m, central roof 28 m, pavilion roofs 30-32 m | estimated from photographs (works cover reads 33-37 m on LiDAR) |
| Train sheds | ridges 16-29 m | LiDAR |
| Corner turret | finial 36 m | estimated from photographs |

Replaced provider ways: 727994377, 402381719, 67825345, 685606131, 333491873. The footprint is the two station parts (402381719, 67825345): the mapped block along the Rue d'Amsterdam (67825343), the station hotel and the footbridge to it are left to the base map.

## Modelling choices and limits

Plan set out in a frame turned 11 degrees to the street front. Shed ridges and valleys follow the LiDAR heights and run askew, as mapped. The station hotel in front is a separate building and is not modelled.

Carving, lettering, balustrades and statues are left out or simplified. The sheds are one folded roof over plain walls, without their trusses, and the yard behind the front is roofed over. The front roofs were under a works cover in the LiDAR survey, so their heights come from photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-saint-lazare`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-saint-lazare/gare-saint-lazare.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-saint-lazare --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14801 | 10 | 188372 |
| far | 4562 | 6 | 61016 |

**Cityscape: verified. Full 3D world: verified.**
