# Pont Médéric-Martin

Original procedural exterior, Montréal / Laval, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Eight-lane motorway bridge of autoroute 15 between Laval and Montréal (1958, doubled on its west side in 1976): long blue-grey steel plate girders with close stiffeners, carried over the Rivière des Prairies by broad concrete piers that open into pairs of V-shaped legs.

- [Pont Médéric-Martin, Wikipédia](https://fr.wikipedia.org/wiki/Pont_M%C3%A9d%C3%A9ric-Martin)
- [Commission de toponymie du Québec](https://toponymie.gouv.qc.ca/ct/ToposWeb/Fiche.aspx?no_seq=127036)
- [OSM mapped bridge outline (way 440122568)](https://www.openstreetmap.org/way/440122568)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Mederic Martin Bridge.jpg — Blanchardb at English Wikipedia — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mederic_Martin_Bridge.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.7122, 45.5402]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Bridge | 587 m between end joints | joints on the aerial picture; 614.9 m with approaches (Wikipédia), 596 m (Commission de toponymie) |
| Deck | 35.4 m wide, 15.6 m over the river | OSM outline way 440122568, LiDAR sections every 20 m |
| Road | two carriageways of four lanes, 15.1 m each | aerial picture, LiDAR barriers |
| River spans | 78 m | pier foot at one joint, photograph |
| Plate girders | 3.2 m deep over the river, 2.3 m on land | photograph against the 11.5 m lamps; on land estimated |

No provider building is replaced. The bridge has no provider building.

## Modelling choices and limits

Near, the outer girders carry their stiffeners and the lamps stand in pairs at 56 m, as on the photograph. Far away the stiffeners go and the girders of each half become one box; the V-shaped legs stay.

Only one freely licensed photograph shows the bridge from the side. The river piers stand at an even 78 m, read from one visible pier foot, the deck joints and that photograph; the piers on land follow the joints and keep clear of the riverside streets, and their shape is estimated. In reality both ends stand on banks 13 m above the river. On the flat map the deck comes down over its land spans and continues in ramps, so it stands lower than the real one near the ends.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-mederic-martin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-mederic-martin/pont-mederic-martin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-mederic-martin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23,744 | 9 | 745,336 |
| far | 6,792 | 8 | 232,176 |

**Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river.**
