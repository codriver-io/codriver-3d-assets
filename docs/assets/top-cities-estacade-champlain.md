# Estacade du pont Champlain

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Ice-control structure of 1965 across the St Lawrence just upstream of the Champlain Bridge: 72 concrete piers and two end piers with pointed upstream noses under a 2 km service deck that carries a cycle path, no cars.

Architect and year: Engineers of the National Harbours Board era, 1964–1965; no architect found. Owner: The Jacques Cartier and Champlain Bridges Incorporated.

- [Estacade du pont Champlain (Wikipédia)](https://fr.wikipedia.org/wiki/Estacade_du_pont_Champlain)
- [Estacade du pont Champlain (encyclopedia, fr)](https://fr.wikipedia.org/wiki/Estacade_du_pont_Champlain)
- [Dimensions of the piers](https://wikimonde.com/article/Estacade_du_pont_Champlain)
- [Owner's history of the structure](https://mail.ecolestrategies.ctreq.qc.ca/fr/structures/estacade/historique/)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Champlain Bridge ice structure.JPG — Blanchardb-Me•MyEars•MyMouth-timed — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Champlain_Bridge_ice_structure.JPG)
- [Champlain Bridge 2011 from Ice Bridge.jpg — oknidius — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Champlain_Bridge_2011_from_Ice_Bridge.jpg)
- [Champlain Bridge 2011 from Ice Bridge 03.jpg — oknidius — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Champlain_Bridge_2011_from_Ice_Bridge_03.jpg)
- [Fin de la piste cyclable de l'Estacade du côté de la digue de la Voie maritime du Saint-Laurent devant l'estacade du pont Champlain, Montréal, Québec, Canada.jpg — Maxime Laterreur — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fin_de_la_piste_cyclable_de_l'Estacade_du_côté_de_la_digue_de_la_Voie_maritime_du_Saint-Laurent_devant_l'estacade_du_pont_Champlain,_Montréal,_Québec,_Canada.jpg)
- [Vue aérienne de l'estacade du pont Champlain 2, Brossard, Québec, Canada.jpg — Maxime Laterreur — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_aérienne_de_l'estacade_du_pont_Champlain_2,_Brossard,_Québec,_Canada.jpg)
- [Vue aérienne de l'estacade du pont Champlain 1, Brossard, Québec, Canada.jpg — Maxime Laterreur — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_aérienne_de_l'estacade_du_pont_Champlain_1,_Brossard,_Québec,_Canada.jpg)
- [Vue aérienne de l'estacade du pont Champlain 3, Brossard, Québec, Canada.jpg — Maxime Laterreur — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_aérienne_de_l'estacade_du_pont_Champlain_3,_Brossard,_Québec,_Canada.jpg)
- [Vue aérienne de l'estacade du pont Champlain 4, Brossard, Québec, Canada.jpg — Maxime Laterreur — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_aérienne_de_l'estacade_du_pont_Champlain_4,_Brossard,_Québec,_Canada.jpg)
- [Piste cyclable sur l'estacade du pont Champlain, Montréal, Québec, Canada.jpg — Maxime Laterreur — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Piste_cyclable_sur_l'estacade_du_pont_Champlain,_Montréal,_Québec,_Canada.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.518801, 45.465858]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 2,069 m along the mapped deck (2,043 m in the encyclopedia) | OSM way 440087439 |
| Deck level | 11.5 m above the river, rails to 12.9 m | LiDAR |
| Lamp posts | 7.8 m above the deck, on every pier nose | photos 5 and 9; height estimated |
| Deck | 8.8 m service road and 3.7 m cycle path | LiDAR cross-sections, aerial, photo 6 |
| Piers | 27 m apart, three 53 m spans between four wider piers 516 to 357 m west of the middle | aerial, every pier position read; encyclopedia |
| Pier width | 3.7 m, four of 5 m | encyclopedia (Wikimonde) |

Replaced provider objects: none.

## Modelling choices and limits

Every pier is a real wall pier with its pointed nose rising past the cycle path to deck level, the pale steel girders are separate from the deck, and the road and the dark cycle path are two surfaces, because that is how it reads from the Champlain Bridge.

The floating ice booms and their slots' machinery are left out (they are no longer used). Rails are simplified to posts and two or three bars. The banks stand 9 m above the river and the flat map has no such rise, so each end has a grass embankment that brings the path to the ground; in Full 3D world the real banks cover it. No photo shows the river piers' north ends closely; they are drawn as a plain batter.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks estacade-champlain`
- Focused test: `node --test src/peregrine/landmarks/top-cities/estacade-champlain/estacade-champlain.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids estacade-champlain --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15432 | 10 | 175436 |
| far | 5752 | 9 | 84128 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
