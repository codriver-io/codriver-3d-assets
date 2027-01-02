# American Cathedral in Paris

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The neo-Gothic Cathedral of the Holy Trinity on avenue George V (George Edmund Street, 1881–1886; tower and spire 1904–1906): a steep-gabled nave front with one great window, and beside it a bell tower with open belfry, corner pinnacles and one of the tallest stone spires in Paris.

George Edmund Street (1824–1881), completed by Arthur Edmund Street; tower and spire 1904–1906.

- [American Cathedral in Paris, Wikipedia (dates, architects)](https://en.wikipedia.org/wiki/American_Cathedral_in_Paris)
- [OSM mapped outline (69485169)](https://www.openstreetmap.org/way/69485169)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [4-4-29, obsèques de Myron T. Herrick, le cortège devant la cathédrale américaine de Paris, avenue George V - btv1b53212257q.jpg — Agence Rol — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:4-4-29,_obs%C3%A8ques_de_Myron_T._Herrick,_le_cort%C3%A8ge_devant_la_cath%C3%A9drale_am%C3%A9ricaine_de_Paris,_avenue_George_V_-_btv1b53212257q.jpg)
- [4-4-29, obsèques de Myron T. Herrick, le cortège devant la cathédrale américaine de Paris, avenue George V - btv1b532122585.jpg — Agence Rol. Agence photographique (commanditaire) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:4-4-29,_obs%C3%A8ques_de_Myron_T._Herrick,_le_cort%C3%A8ge_devant_la_cath%C3%A9drale_am%C3%A9ricaine_de_Paris,_avenue_George_V_-_btv1b532122585.jpg)
- [4-4-29, obsèques de Myron T. Herrick, le cortège devant la cathédrale américaine de Paris, avenue George V - btv1b53212255t.jpg — Agence Rol. Agence photographique (commanditaire) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:4-4-29,_obs%C3%A8ques_de_Myron_T._Herrick,_le_cort%C3%A8ge_devant_la_cath%C3%A9drale_am%C3%A9ricaine_de_Paris,_avenue_George_V_-_btv1b53212255t.jpg)
- [Paris sommeren 2025 02.jpg — Øyvind Holmstad — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_sommeren_2025_02.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.30063,48.8676]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 41 × 46 m with the cloister and parish house | OSM way |
| Nave ridge | about 22 m | LiDAR |
| Belfry | about 37 m to the parapet | LiDAR |
| Spire | about 85 m | published height; the LiDAR beam misses most of the thin spire |

Replaced provider ways: 69485169. 

## Modelling choices and limits

The tower stands to the left of the nave front as seen from the avenue. The spire is shown at its full height because it is what a driver sees over the roofs.

Tracery and carved ornament are thinned. Photographs of the street front that may be used are scarce, so the lower doors and the parish house follow old press photographs and the roof plan.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks american-cathedral-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/american-cathedral-paris/american-cathedral-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids american-cathedral-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6550 | 7 | 88948 |
| far | 2126 | 3 | 28560 |

**Cityscape: verified. Full 3D world: verified.**
