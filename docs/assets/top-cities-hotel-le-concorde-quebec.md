# Hôtel Le Concorde

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Hotel tower of 1974 on Grande Allée: a beige concrete slab with rows of paired windows whose street end slopes down like a slide, dark ribbed cores at the other end, and a round revolving restaurant with a ring of glass near the top.

Architect: Dimitri Dimakopoulos, 1974. The rights decision is the owner's.

- [Hôtel Le Concorde, Wikipédia](https://fr.wikipedia.org/wiki/H%C3%B4tel_Le_Concorde_%28Qu%C3%A9bec%29)
- [OSM mapped outline (way 27072835)](https://www.openstreetmap.org/way/27072835)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Leconcorde quebec.JPG — Orbitale — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Leconcorde_quebec.JPG)
- [Bloc Frontenac - 01.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bloc_Frontenac_-_01.jpg)
- [Hotel Le Concorde 02.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_Le_Concorde_02.jpg)
- [Hotel Le Concorde 16.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_Le_Concorde_16.jpg)
- [Hotel Loews Le Concorde - panoramio.jpg — cwi.aida — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_Loews_Le_Concorde_-_panoramio.jpg)
- [Hôtel Le Concorde Québec.jpg — Wilfredo Rodríguez (Wilfredor) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Le_Concorde_Qu%C3%A9bec.jpg)
- [Rue de Senezergues - 01.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Rue_de_Senezergues_-_01.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.2171, 46.8051]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Slab | 63 × 21.2 m, roof 71.5 m | LiDAR |
| Slope | from 26.5 m to 52 m over 22 m | LiDAR section |
| Restaurant | 26.8 m across, roof 85.5 m; drum 19.8 m across, 92.2 m | LiDAR |
| Windows | nine bays of 4.5 m on the straight part, storeys 2.85 m | photograph, 26 storeys on the map |
| Podium | 12.9 to 17.3 m | LiDAR |

Replaced provider ways: 27072835, 398063767. 

## Modelling choices and limits

Window columns were counted on a frontal photograph from the Plains; the slope carries only the windows that fit under it. Three masts rise above the drum.

The rib spacing, the struts of the lower floors and the podium openings are simplified. The hotel lettering is left out. The projecting bay on the north side is placed from one photograph.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-le-concorde-quebec`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-le-concorde-quebec/hotel-le-concorde-quebec.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-le-concorde-quebec --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12,989 | 8 | 177,716 |
| far | 3,351 | 6 | 45,800 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
