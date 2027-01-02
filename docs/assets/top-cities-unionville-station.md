# Unionville historic station

Original procedural exterior, Markham, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The former railway station of Unionville in Markham: a long board-and-batten building with a green wainscot, tall sashes in green frames, a cedar roof whose deep eave shelters the platform on timber brackets, a brick chimney and the station name on the gable.

- [Unionville GO Station (Wikipedia)](https://en.wikipedia.org/wiki/Unionville_GO_Station)
- [OSM mapped outline (way 240158033)](https://www.openstreetmap.org/way/240158033)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Unionville station from streetside.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_station_from_streetside.jpg)
- [Unionville station trackside.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_station_trackside.jpg)
- [Unionville station end with flowers.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_station_end_with_flowers.jpg)
- [Unionville station end2.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_station_end2.jpg)
- [Unionville train station side view (26532477135).jpg — oaktree_brian_1976 from Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_train_station_side_view_%2826532477135%29.jpg)
- [Unionville Station, April 25 2026.jpg — Dillan Payne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_Station%2C_April_25_2026.jpg)
- [Old Unionville station in the snow.jpg — John Vetterli — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Old_Unionville_station_in_the_snow.jpg)
- [Unionville station trackside from feed mill.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Unionville_station_trackside_from_feed_mill.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.31119, 43.864527]. Rigid local ground plane y=0 at the car park on Station Lane; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 19.2 m by 10.1 m under the roof | OSM outline; orthophoto |
| Ridge | 6.8 m, off centre towards the car park | open HRDEM elevation model |
| Eaves | 4.5 m on the car-park side, 3.6 m over the platform | elevation model; photograph 3 |
| Platform eave | 2.5 m deep on seven brackets | photographs 2 and 7 |

Replaced provider outlines: 240158033. 

## Modelling choices and limits

Battens, sashes and brackets follow the photographs in rhythm. The boardwalk, its railing and the fenced enclosure are included; the tracks, the planting and Stiver Mill next door are not.

The openings of the platform wall are only partly visible on the photographs and are laid out by rhythm.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks unionville-station`
- Focused test: `node --test src/peregrine/landmarks/top-cities/unionville-station/unionville-station.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids unionville-station --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2554 | 8 | 48852 |
| far | 280 | 6 | 14880 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
