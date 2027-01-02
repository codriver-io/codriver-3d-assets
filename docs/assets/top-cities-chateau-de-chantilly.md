# Château de Chantilly

Original procedural exterior, Chantilly, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The château of the Condé Museum, rising from its lake: the triangular Grand Château rebuilt from 1875 with three domed round towers, steep slate roofs, open galleries over the water, a gate pavilion and a chapel with a tall lead spire, joined to the lower Renaissance Petit Château with its arched dormers and columned south front.

**Architect:** Honoré Daumet (Grand Château, 1875–1885), after Jean Bullant (Petit Château, about 1560). Both died more than 70 years ago (Daumet in 1911).

- [Château de Chantilly (Wikipédia)](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Chantilly)
- [OSM mapped outline (relation 2658413)](https://www.openstreetmap.org/relation/2658413)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aerial image of Château de Chantilly (view from the southeast).jpg — Carsten Steger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_image_of_Ch%C3%A2teau_de_Chantilly_%28view_from_the_southeast%29.jpg)
- [Chantilly-vue-du-ciel.JPG — Pierre-Alain Bandinelli — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chantilly-vue-du-ciel.JPG)
- [Chantilly-vue-du-ciel-2.JPG — Pierre-Alain Bandinelli — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chantilly-vue-du-ciel-2.JPG)
- [Château de Chantilly and pond.JPG — Dguendel — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chantilly_and_pond.JPG)
- [Château de Chantilly façade.JPG — HALove — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chantilly_fa%C3%A7ade.JPG)
- [Chantilly, La Chateu, La Facade Nord Est (NBY 6903).jpg — Unknown authorUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Chantilly%2C_La_Chateu%2C_La_Facade_Nord_Est_%28NBY_6903%29.jpg)
- [Château de Chantilly depuis les jardins.JPG — Provence13 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chantilly_depuis_les_jardins.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.4853, 49.1939]. Rigid local ground plane y=0 at the water of the lake (42 m); metres, +X east, +Y up, +Z south. The upper court stands at 6.2 m. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 97 × 116 m | OSM relation 2658413 and its parts |
| Round towers | cornice 17.6 m, dome 23.7 m, lantern 30.4 m | LiDAR 24.8 m on the domes; lantern from photographs |
| Main ridges | 23–24 m | LiDAR |
| Chapel | ridge 28 m, spire 42 m | LiDAR; OSM 39 m; photographs |
| Petit Château | ridges 13–17 m | LiDAR |

Replaced provider ways: r2658413, 131307664.

## Modelling choices and limits

The castle is modelled from the water up, so its banded tower feet and rock base are complete. The real gate bridge runs level to the terrace; here a ramped landing with parapets brings it down to the flat ground, and it stays visible in Full 3D world too.

Carved panels, niches and the arms over the gate are left out. The parterre of the aviary garden, the footbridges and the esplanade are the map’s own.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-chantilly`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-chantilly/chateau-de-chantilly.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-chantilly --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 49645 | 10 | 640416 |
| far | 10934 | 7 | 141368 |

**Cityscape: verified. Full 3D world: verified.**
