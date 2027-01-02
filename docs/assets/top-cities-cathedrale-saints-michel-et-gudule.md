# Cathedral of St Michael and St Gudula

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Brabantine Gothic cathedral: two square 60 m west towers without spires round a great window and gabled portal, seven gabled chapels under flying buttresses, transept fronts with porches, tall flanking chapels, domed east chapel and a needle flèche.

- [Cathedral of St. Michael and St. Gudula (Wikipedia)](https://en.wikipedia.org/wiki/Cathedral_of_St._Michael_and_St._Gudula)
- [OSM mapped outline (way 13431536)](https://www.openstreetmap.org/way/13431536)
- [OSM mapped outline (way 722531180)](https://www.openstreetmap.org/way/722531180)
- [OSM mapped outline (way 722531174)](https://www.openstreetmap.org/way/722531174)
- [OSM mapped outline (way 722531179)](https://www.openstreetmap.org/way/722531179)
- [OSM mapped outline (way 722531178)](https://www.openstreetmap.org/way/722531178)
- [OSM mapped outline (way 722531177)](https://www.openstreetmap.org/way/722531177)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [Bruxelles - Cathédrale des Sts Michel et Gudule - West Facade - 20220411 PvE (Q269654).jpg — Pieter van Everdingen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles_-_Cath%C3%A9drale_des_Sts_Michel_et_Gudule_-_West_Facade_-_20220411_PvE_%28Q269654%29.jpg)
- [Cathedrale saints michel gudule arriere.jpg — Romainberth — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_saints_michel_gudule_arriere.jpg)
- [Cathedrale saints michel gudule cote.jpg — Romainberth — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_saints_michel_gudule_cote.jpg)
- [Bruxelles Co-Cathédrale St. Michel & Ste. Gudule Chor 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles_Co-Cath%C3%A9drale_St._Michel_%26_Ste._Gudule_Chor_1.jpg)
- [Brussel 104 Kathedraal.JPG — Demeester — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussel_104_Kathedraal.JPG)
- [Bruxelles Co-Cathédrale St. Michel & Ste. Gudule Chor 4.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles_Co-Cath%C3%A9drale_St._Michel_%26_Ste._Gudule_Chor_4.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.3603, 50.8478]. Rigid local ground plane y=0 on the terrace before the west front; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling. Full 3D world levels the ground under the church through terrainPad.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 112 m from the west front to the domed chapel | mapped outline |
| West towers | 12.5 m square with their buttresses, parapet at 59.8 m, stair turrets at 61.6 m, flagstaffs to 71 m | mapped tower parts; elevation model DHMV II (59.4 m); staffs from photograph 1 |
| Nave | 13.2 m wide, eave 30.5 m, ridge 39.2 m | mapped roof parts and elevation model |
| Side aisles | wall 11.6 m, gables to 18.8 m | elevation model and photograph 3 |
| Flanking chapels | eave 24.5 m, ridge 34.4 m | elevation model |
| East chapel | octagon 10.2 m wide, lantern to 20.6 m | mapped outline and elevation model |

Replaced provider outlines: 13431536, 722531180, 722531174, 722531179, 722531178, 722531177, 722531173, 645526819, 645526820, 722531175. 

## Modelling choices and limits

The dense blind tracery is reduced to ribs, gable panels and rings in the great windows; statues are a repeated simplified figure. The height of the flèche (57.6 m) is estimated from photograph 6.

The flight of steps down to the park, the terrace wall and the balustrade along the south street are left to the terrain and the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saints-michel-et-gudule`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saints-michel-et-gudule/cathedrale-saints-michel-et-gudule.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saints-michel-et-gudule --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 40027 | 9 | 498096 |
| far | 8356 | 5 | 116992 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
