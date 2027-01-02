# Ronquières inclined plane tower

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Braine-le-Comte, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The 148 m concrete tower of the Ronquières boat lift with its lights under the roof and lattice mast, the two turquoise gate galleries cantilevered on raking legs, the canal arriving on a bridge of 70 round columns, and the railed double slope with a water tank waiting at the top.

- [Ronquières inclined plane (Wikipedia)](https://en.wikipedia.org/wiki/Ronqui%C3%A8res_inclined_plane)
- [OSM mapped outline (way 383794969)](https://www.openstreetmap.org/way/383794969)
- [OSM mapped outline (way 144017216)](https://www.openstreetmap.org/way/144017216)
- [OSM mapped outline (way 1383608828)](https://www.openstreetmap.org/way/1383608828)
- [OSM mapped outline (way 383794968)](https://www.openstreetmap.org/way/383794968)
- [Service public de Wallonie, LiDAR surface and terrain models 2021-2022 and orthophotos, CC BY 4.0: heights and setting-out](https://geoportail.wallonie.be/)
- [Ronquières Plan incliné Tour.jpg — Les Meloures — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ronqui%C3%A8res_Plan_inclin%C3%A9_Tour.jpg)
- [Planul înclinat de la Ronquières 01.jpg — Nenea hartia — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Planul_%C3%AEnclinat_de_la_Ronqui%C3%A8res_01.jpg)
- [Planul înclinat de la Ronquières 10.jpg — Nenea hartia — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Planul_%C3%AEnclinat_de_la_Ronqui%C3%A8res_10.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.21999, 50.59095]. Rigid local ground plane y=0 on the valley road beside the tower; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling. Full 3D world levels the valley floor under the model through terrainPad.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | 10.9 x 20.4 m at the foot, 9.6 x 11.4 m at the roof, roof at 148 m, mast to 157.5 m | mapped outline; LiDAR surface 2021-2022 (roof 244.4 m over ground 96.3 m); mast from photographs 1 and 3 |
| Gate galleries | 31 m long each side, 10.8 m deep, roof 45.5 m above the valley, 20 m above the towpaths | mapped outlines, LiDAR and photograph 4 |
| Canal bridge | 347 m long, 72 m wide at the tower, towpaths at 25.9 m | mapped outline and LiDAR |
| Slope | two beds, each 27.5 m wide, 5 % from 18.6 m down to the valley floor | published gradient; LiDAR profile |
| Tank | 91 x 14.4 m | published basin length and orthophoto |

Replaced provider outlines: 383794969, 144017216, 1383608828, 383794968. The rest of the slope and the canal stay on the base map.

## Modelling choices and limits

Only the upper 350 m of the 1,432 m slope is modelled, down to where its bed meets the valley floor; the base map draws the rest. The bridge has 14 rows of five columns, a rhythm and not a count. One tank stands at the top gate.

The lower lock basins, the counterweights, the cable drums and the museum buildings are left out. The canal south of the bridge stays with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks plan-incline-de-ronquieres`
- Focused test: `node --test src/peregrine/landmarks/top-cities/plan-incline-de-ronquieres/plan-incline-de-ronquieres.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids plan-incline-de-ronquieres --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7996 | 10 | 117356 |
| far | 1762 | 8 | 38532 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
