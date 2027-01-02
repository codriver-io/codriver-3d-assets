# Pont Gouin

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Jean-sur-Richelieu, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Road bridge of 2019 over the Richelieu between Saint-Jean and Iberville: a low steel girder bridge on six river piers, and at its west end a white drawbridge over the Chambly Canal, with two leaning masts, long overhead arms and a massive counterweight hanging over the road.

Architect: CIMA+ and Stantec (river bridge), WSP (drawbridge over the canal), 2019. The rights decision is the owner's.

- [Pont Gouin, Wikipédia](https://fr.wikipedia.org/wiki/Pont_Gouin)
- [The new Gouin Bridge movable span, WSP, CSCE conference 2018](https://legacy.csce.ca/elf/apps/CONFERENCEVIEWER/conferences/SMSB/papers/FinalPaper_158_0606091103.20.doc)
- [New Gouin Bridge, American Galvanizers Association 2019](https://galvanizeit.org/)
- [OSM bridge outline (ways 819127569, 819127568)](https://www.openstreetmap.org/way/819127569)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Pont Gouin 2021.jpg — Cold, Indrid — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Gouin_2021.jpg)
- [Le Pont Gouin, Saint-Jean-sur-Richelieu, October 2025.jpg — Hayden Soloviev — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Pont_Gouin,_Saint-Jean-sur-Richelieu,_October_2025.jpg)
- [Saint-Jean-sur-Richelieu, October 2025 4.jpg — Hayden Soloviev — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Jean-sur-Richelieu,_October_2025_4.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.24662, 45.30611]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| River bridge | 392 m in six spans: 57 + 4 × 70 + 56 m | aerial picture; ministry sheet: six continuous spans and one curved span |
| Curved span | 48 m | aerial picture |
| Drawbridge | leaf 24 m long and 19.6 m wide | WSP paper (24 × 19 m), OSM outline |
| Masts | 37 m high from the pile top | WSP paper; photograph |
| Arms and counterweight | arms 4 m deep, counterweight 9.7 to 17.3 m over the road | WSP paper, LiDAR, photograph |
| Road | two lanes and shoulders, 9.6 m; path 4 m; walk 3 m | aerial picture |

No provider building is replaced. The bridge has no provider building.

## Modelling choices and limits

The drawbridge is modelled closed. The lookouts stand on the second and fifth river piers, where the aerial picture shows them.

The number and depth of the river girders are estimated, because no open picture shows the underside. The real town and river banks stand 3 to 4 m above the river; on the flat map the bridge is about 1.5 m lower at its west end and comes down to street level with two ramps. The operator’s cabin is a plain box and the wall painting beside it is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-gouin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-gouin/pont-gouin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-gouin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22,418 | 11 | 653,300 |
| far | 6,266 | 10 | 213,088 |

**Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river.**
