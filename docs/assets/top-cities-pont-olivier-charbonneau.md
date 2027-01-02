# Pont Olivier-Charbonneau

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal – Laval, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Toll bridge of autoroute 25 over the Rivière des Prairies, opened in 2011: a 510 m cable-stayed section with four free-standing concrete towers, then a steel plate-girder viaduct to Montréal, 1.2 km in all.

Architect and year: Design by engineers for Concession A25, opened 2011; SYSTRA IBT lists the project. Recent work (living designers): the owner decides about rights before publishing.

- [Pont Olivier-Charbonneau (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_Olivier-Charbonneau)
- [Structurae: Olivier Charbonneau Bridge](https://structurae.net/en/structures/olivier-charbonneau-bridge)
- [SYSTRA IBT project page](https://www.systra.com/ibt/project/olivier-charbonneau-bridge-montreal-quebec/)
- [Pont Olivier-Charbonneau (encyclopedia, fr)](https://fr.wikipedia.org/wiki/Pont_Olivier-Charbonneau)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Québec Autoroute 25 bridge - 2011.jpg — Doug Kerr from Albany, NY, United States — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Qu%C3%A9bec_Autoroute_25_bridge_-_2011.jpg)
- [QC Hy 25 Bridge Two pillars under construction.JPG — Blanchardb -Me•MyEars•MyMouth- timed — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:QC_Hy_25_Bridge_Two_pillars_under_construction.JPG)
- [QC Hy 25 Bridge groundwork 1.JPG — Blanchardb -Me•MyEars•MyMouth- timed — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:QC_Hy_25_Bridge_groundwork_1.JPG)
- [Montee Saint-Francois 22.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Montee_Saint-Francois_22.JPG)
- [Pont Olivier-Charbonneau, vu depuis Laval (3).jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Olivier-Charbonneau,_vu_depuis_Laval_(3).jpg)
- [A25 structure 12-8 west lg, Quebec.jpg — Sonysnob — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A25_structure_12-8_west_lg,_Quebec.jpg)
- [Pont de la A25 Bridge, Laval-Montréal - panoramio.jpg — Richard Mc Neil — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_la_A25_Bridge,_Laval-Montr%C3%A9al_-_panoramio.jpg)
- [En pêchant sous le pont de la A25 - Fishing under the bridge in Montreal facing Laval across the river - panoramio.jpg — Richard Mc Neil — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:En_p%C3%AAchant_sous_le_pont_de_la_A25_-_Fishing_under_the_bridge_in_Montreal_facing_Laval_across_the_river_-_panoramio.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.61885, 45.6364]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Spans | 115 + 280 + 115, 76, 5 × 96, 76, 24, 24 m | Structurae; tower and joint positions agree with the mapped outline and the LiDAR within 2 m |
| Towers | 61 m above the river, two separate legs 32 m apart | LiDAR 61.3 m |
| Deck level | 11.8 to 13.6 m above the river | LiDAR |
| Width | 37 m between cable anchors' outer edges, 33 m on the viaduct | OSM way 1359910779 |
| Carriageways | 2 × 3 lanes, cycle path on the east side, outside the cables and towers on the stayed spans | OSM ways 958824640, 958824641, 360051750 |
| Cables | 11 on each side of each leg | counted on photos 1 and 5, partly hidden: ±1 |

Replaced provider objects: none.

## Modelling choices and limits

The four towers stand free without a cross-beam above the road, the stay cables end in anchors on the deck's edge, the steel section is shallow and the viaduct's girders are deep, and the viaduct stands on rows of five round columns, as on the photos.

Overhead sign gantries and the toll equipment are left out. The model runs from abutment to abutment; the map's own ramps and slip roads lead up to it. They stand 5 m up there on the flat map, so the deck comes down to that height over the last 255 to 262 m at each end, and the first pair of towers stands at a lower deck than in reality; the real banks are as high as the deck.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-olivier-charbonneau`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-olivier-charbonneau/pont-olivier-charbonneau.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-olivier-charbonneau --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 24348 | 12 | 759168 |
| far | 9870 | 9 | 331100 |

**Cityscape and Full 3D world: looked at in the app, both ends and the middle. Its road is fitted and the bridge is switched on.**
