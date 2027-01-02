# Musée de la civilisation

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Museum of 1988 in the Lower Town of Québec: two pale stone blocks under folded copper roofs with glazed triangular gables, stairs and sloping glass between them, and a slim tower of stone bands and glass lanterns.

Architect: Moshe Safdie, 1988 (with Belzile Brassard Gallienne Lavoie, Sungur Incesulu and Desnoyers Mercure). The rights decision is the owner's.

- [Musée de la civilisation, Wikipedia](https://en.wikipedia.org/wiki/Mus%C3%A9e_de_la_civilisation)
- [Musée de la civilisation, Wikipédia](https://fr.wikipedia.org/wiki/Mus%C3%A9e_de_la_civilisation)
- [OSM mapped outline (relation 3339278)](https://www.openstreetmap.org/relation/3339278)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Musee de la Civilisation.JPG — Claude Gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Musee_de_la_Civilisation.JPG)
- [Musee de la civilisation 16.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Musee_de_la_civilisation_16.JPG)
- [Musee de la civilisation 34.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Musee_de_la_civilisation_34.JPG)
- [Musee de la civilisation 79.jpg — Cephas — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Musee_de_la_civilisation_79.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.2024, 46.8151]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| South block | 75.9 × 41 m, eave 13.2 m, ridge 19.3 m | LiDAR sections |
| North block | 55.5 × 37 m, same eave and ridge | LiDAR sections |
| South front | four lengths set back by 1.6 to 2.1 m | map outline and LiDAR |
| Dormers | about 3 m apart, four between two tall gables | aerial picture and photograph |
| Tower | 6.2 × 5.8 m, 36.7 m high | LiDAR 36.3–37.3 m, photograph |
| Upper terrace | 12.3 m above Rue Dalhousie | LiDAR |

Replaced provider ways: 3339278. 

## Modelling choices and limits

Walls follow the laser edges, which run up to a metre and a half outside the mapped outline on the river side. The number of dormers was counted on the aerial picture.

The old houses built into the west side are simplified, and the exact place of the stairs and glass slopes between the two blocks is read from one photograph, the aerial picture and the laser heights. Small street openings are estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks musee-de-la-civilisation`
- Focused test: `node --test src/peregrine/landmarks/top-cities/musee-de-la-civilisation/musee-de-la-civilisation.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids musee-de-la-civilisation --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,739 | 14 | 86,688 |
| far | 1,669 | 7 | 33,856 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
