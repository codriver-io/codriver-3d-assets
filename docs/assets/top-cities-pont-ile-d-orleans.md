# Pont de l'Île-d'Orléans

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Green steel suspension bridge of 1935 between Québec City and Île d'Orléans: a 323 m main span between cross-braced towers, with long deck-truss approaches on twin-shaft concrete piers.

Architect and year: Ministère des Travaux publics du Québec (O. Desjardins, chief engineer); steel by Dominion Bridge, piers by Foundation Company of Canada; opened 1935.

- [Pont de l'Île-d'Orléans (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_de_l'%C3%8Ele_d'Orl%C3%A9ans)
- [Pont de l'Île-d'Orléans (encyclopedia, fr)](https://fr.wikipedia.org/wiki/Pont_de_l%27%C3%8Ele-d%27Orl%C3%A9ans)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [172 7204.JPG — GK tramrunner229 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:172_7204.JPG)
- [Pont de l'île d'Orléans-1.jpg — Kimon Berlin — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_l%27%C3%AEle_d%27Orl%C3%A9ans-1.jpg)
- [Parc de la Chute Montmorency 03.jpg — Eric Fortin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Parc_de_la_Chute_Montmorency_03.jpg)
- [Pont Ile d'Orléans fleuve st Laurent.jpg — Florencecassisi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Ile_d%27Orl%C3%A9ans_fleuve_st_Laurent.jpg)
- [2016-11 Île d'Orléans Bridge.jpg — 0x010C — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2016-11_%C3%8Ele_d%27Orl%C3%A9ans_Bridge.jpg)
- [Way to Montmorrancy fall, Québec city, Canadá 03.jpg — Wilfredo Rodríguez (Wilfredor) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Way_to_Montmorrancy_fall,_Qu%C3%A9bec_city,_Canad%C3%A1_03.jpg)
- [Vue aérienne pont Ile Orléans.jpg — Jfecteau20 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_pont_Ile_Orl%C3%A9ans.jpg)
- [Pont de l'île d'Orléans (47670409242).jpg — abdallahh from Montréal, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_l%27%C3%AEle_d%27Orl%C3%A9ans_(47670409242).jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.1341302, 46.8794745]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main span and side spans | 323 m and 127 m | Encyclopedia article (fr); towers read 325 m apart on the LiDAR |
| Tower tops | 74.8 m above the river | LiDAR, 1 m grid; 65.8 m of steel published, on concrete piers |
| Road level | 5.8 m at the Québec abutment, 35.5 m at mid-span, 6 m at the island | LiDAR |
| Length | 1,746 m between abutments | OSM way 13865838; 1.7 km published |
| Approach spans | about 46 m, short ones of about 36 m at both ends | aerial picture, ±2 m |
| Road | 6.1 m between two walks of 1.5 m | Encyclopedia article (fr) |

Replaced provider objects: none.

## Modelling choices and limits

The main span is slim with a low truss beside the road, the approaches hang a deep truss under it, the towers carry X-bracing above and below the road, and the two anchor blocks stand in the river as faceted concrete masses, as on photos 5 and 6.

The bridge still carries route 368. A cable-stayed replacement is being built just upstream and is expected to open in 2028; this bridge is then to be taken down, so the model has a limited life. The new bridge is not modelled. Truss panel count is approximate.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-ile-d-orleans`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-ile-d-orleans/pont-ile-d-orleans.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-ile-d-orleans --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 29868 | 7 | 846364 |
| far | 13080 | 7 | 410604 |

**Cityscape and Full 3D world: looked at in the app, both ends and the middle. Its road is fitted and the bridge is switched on.**
