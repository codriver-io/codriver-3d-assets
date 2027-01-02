# Halle Gate

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Halle Gate, last of the medieval gates of Brussels: a pale stone tower with a straight north front, two deep arched recesses, a round stair tower under a slate cone, corner turrets, and a curved south side with battlements on corbels.

**Architect:** Built in the second half of the 14th century; rebuilt by Henri Beyaert (Hendrik Beyaert), 1868 to 1870 (died 1894).

- [Halle Gate, Wikipedia](https://en.wikipedia.org/wiki/Halle_Gate)
- [Wikipedia: Halle Gate](https://en.wikipedia.org/wiki/Halle_Gate)
- [Royal Museums of Art and History: Halle Gate](https://www.hallegatemuseum.be/)
- [OSM mapped outline (way 13854193)](https://www.openstreetmap.org/way/13854193)
- [Digitaal Vlaanderen, DHMV II surface and terrain models and orthophotos (Modellicentie Gratis Hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-oplossingen/earth-observation-data-science-eodas/het-digitaal-hoogtemodel/digitaal-hoogtemodel-vlaanderen-ii)
- [Porte de Hal (Hallepoort), Brussels, Belgium (ca. 1890-1900).jpg — the Detroit Publishing Co., catalogue J, foreign section. Detroit, Mich. : Detro — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Porte_de_Hal_(Hallepoort),_Brussels,_Belgium_(ca._1890-1900).jpg)
- [Hallepoort Brussel 03.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hallepoort_Brussel_03.jpg)
- [Hallepoort Brussel 05.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hallepoort_Brussel_05.jpg)
- [Porte de Hal - bruxelles.jpg — Leogs — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_de_Hal_-_bruxelles.jpg)
- [Wiki Loves Art - Bruxelles - Porte de Hal - extérieur (5).jpg — Romaine — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Wiki_Loves_Art_-_Bruxelles_-_Porte_de_Hal_-_ext%C3%A9rieur_(5).jpg)
- [Wiki Loves Art - Bruxelles - Porte de Hal - extérieur (14).jpg — Romaine — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Wiki_Loves_Art_-_Bruxelles_-_Porte_de_Hal_-_ext%C3%A9rieur_(14).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.3449,50.833018]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 25 × 31 m with stair tower and gatehouse | OSM way 13854193 |
| Stair tower | 7.9 m across; cone about 42 m | OSM; Flemish height model and photograph |
| Main roof | 39 m | Flemish height model |
| Battlements | about 25 m | Flemish height model |
| South side | ground 3 to 6 m lower | Flemish height model |

Replaced mapped objects: way 13854193. 

## Modelling choices and limits

The model stands on the street side to the north; the former ditch on the park side (the gatehouse really starts about 6 m lower) is left out, because the flat map shows anything built below its ground; the gatehouse door stands at street level.

Most of the south gatehouse is hidden by trees in the photographs, so its recess and windows are partly inferred.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-de-hal-bruxelles`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-de-hal-bruxelles/porte-de-hal-bruxelles.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-de-hal-bruxelles --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5,564 | 8 | 87,148 |
| far | 1,784 | 4 | 30,368 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
