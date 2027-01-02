# Pont Viau

Original procedural exterior, Montréal / Laval, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Road bridge of 1930 between Ahuntsic and Laval, rebuilt in 1962 and widened in 1993: a row of flat open-spandrel concrete arches with slender cross-walls over low rounded river piers, and a wide deck carried past them on brackets, with a bus lane between yellow lines in the middle.

- [Pont Viau, Wikipédia](https://fr.wikipedia.org/wiki/Pont_Viau)
- [OSM mapped bridge outline (way 440087440)](https://www.openstreetmap.org/way/440087440)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Pont Viau.JPG — Stéphane Batigne — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Viau.JPG)
- [Pont Viau sur la rivière des Prairies - panoramio.jpg — Richard Mc Neil — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Viau_sur_la_rivi%C3%A8re_des_Prairies_-_panoramio.jpg)
- [Pont Viau, Montréal,Québec,Canada, Sur la rivière des Prairies. - panoramio.jpg — Richard Mc Neil — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Viau,_Montr%C3%A9al,Qu%C3%A9bec,Canada,_Sur_la_rivi%C3%A8re_des_Prairies._-_panoramio.jpg)
- [Pont Ahuntsic (Ahuntsic-Cartierville).jpg — Parcours riverain Montréal — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Ahuntsic_%28Ahuntsic-Cartierville%29.jpg)
- [Pont Viau Montréal.jpg — Jimderkaisser — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Viau_Montr%C3%A9al.jpg)
- [Pont Viau vu du boulevard des Prairies.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Viau_vu_du_boulevard_des_Prairies.jpg)
- [Pont-Viau.JPG — Farell333 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Pont-Viau.JPG)
- [Viau Bridge From Laval.JPG — Bull-Doser at English Wikipedia — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Viau_Bridge_From_Laval.JPG)
- [Viau Bridge.jpg — Blanchardb at English Wikipedia — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Viau_Bridge.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.67553, 45.55739]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Bridge | 320 m between the walls on the two banks, and an open span of 18 and 22 m past them; the mapped outline is 332 m | OSM outline way 440087440, aerial picture, mapped streets |
| River piers | 80 m apart | pier noses on the aerial picture |
| Deck | 25.5 m wide, 11.35 m over the river datum in the middle | OSM outline, LiDAR sections every 12 m |
| Road | 18.6 m between barriers, five lanes | aerial picture, LiDAR |
| Arch barrel | 17.2 m wide | estimated from photographs |

No provider building is replaced. The bridge has no provider building.

## Modelling choices and limits

The arches spring from low piers and thin out to the crown under the deck. Near, every cross-wall is four separate posts, so light passes under the deck; far away they are single slabs.

The piers at both banks are hidden by trees on every picture found, so the two outer half-spans are estimated from the rhythm of the visible piers. Bracket and cross-wall spacing is estimated from photographs. The access ramps on both banks are flat-map ramps, steeper than the real streets. Boulevard des Prairies and Avenue Park Stanley pass under the end spans, which are a thin slab and a little longer than in reality to clear both streets; there is less headroom than in reality (about 3.7 m over Boulevard des Prairies). The line starts and ends where the slip roads have joined the road, 30 and 10 m inside the junctions.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-viau`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-viau/pont-viau.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-viau --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18,418 | 11 | 563,276 |
| far | 5,508 | 9 | 197,372 |

**Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river.**
