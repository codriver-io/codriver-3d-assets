# Château de Vaux-le-Vicomte

Original procedural exterior, Maincy, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Le Vau's château for Nicolas Fouquet on its moated platform: four steep slate pavilions, the columned entrance front with its clock, and the oval saloon under a great slate dome and open lantern on the garden side.

Architect: Louis Le Vau (died 1670), gardens André Le Nôtre (died 1700).

- [Château de Vaux-le-Vicomte](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Vaux-le-Vicomte)
- [OSM mapped outline (way 197235251)](https://www.openstreetmap.org/way/197235251)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [0 Vaux-le-Vicomte, douves, cour d'honneur et côté nord-est du château.jpg — Jean-Pol GRANDMONT — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:0_Vaux-le-Vicomte%2C_douves%2C_cour_d'honneur_et_c%C3%B4t%C3%A9_nord-est_du_ch%C3%A2teau.jpg)
- [Château de Vaux-le-Vicomte IMG 9296 (5828086500).jpg — Olga Khomitsevich — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vaux-le-Vicomte_IMG_9296_(5828086500).jpg)
- [Château de Vaux-le-Vicomte, Maincy, France 05.jpg — Rene Cortin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vaux-le-Vicomte%2C_Maincy%2C_France_05.jpg)
- [Face Nord Vaux Le Viconte.jpg — Laifen — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Face_Nord_Vaux_Le_Viconte.jpg)
- [Château de Vaux-le-Vicomte 22.jpg — Francesco Falconetti — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vaux-le-Vicomte_22.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.7141, 48.5659]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main building | 67.8 m wide, 33.5 m deep over the pavilions | IGN LiDAR HD profiles |
| Eaves and roofs | cornice 18.4 m, pavilion ridges 27.9 m, above the garden | IGN LiDAR HD |
| Dome | 19.8 x 16.2 m oval, crown 28.6 m | IGN LiDAR HD and OpenStreetMap |
| Lantern | cap 37.1 m, vane 41.4 m | scaled on photographs; not in the aerial survey |
| Platform | 66 x 110 m, 3.2 m above the garden, court at 2.0 m | IGN LiDAR HD |

Replaced provider objects: way/197235251. The model owns the mapped château and the moated platform it stands on.

## Modelling choices and limits



Giant pilasters, urns, lucarnes and balustrades are modelled; statues and carved reliefs are only suggested. The stables and gardens stay with the map. The moat is the map's own water. The gardens, forecourt road and moat banks differ in level by about 2 m in reality; the model stands on the garden level.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-vaux-le-vicomte`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-vaux-le-vicomte/chateau-vaux-le-vicomte.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-vaux-le-vicomte --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14695 | 8 | 214480 |
| far | 1902 | 6 | 34636 |

**Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly.**
