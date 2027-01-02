# Palais de Justice de Bruxelles

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Joseph Poelaert’s law courts on Place Poelaert, 1866 to 1883: the giant open portico under its pediment between two long colonnades, front pavilions with windows between paired columns, a balustrade with urns round the whole terrace, the stepped mass in the middle, the square colonnaded stage with four seated bronzes, the round colonnade above it and the dark dome with gilded ribs, garland and crown.

- [Palace of Justice, Brussels (Wikipedia)](https://en.wikipedia.org/wiki/Palace_of_Justice%2C_Brussels)
- [OSM mapped outline (way 169173072)](https://www.openstreetmap.org/way/169173072)
- [OSM mapped outline (way 118205627)](https://www.openstreetmap.org/way/118205627)
- [OSM mapped outline (way 118205615)](https://www.openstreetmap.org/way/118205615)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [Bruxelles. Palais de Justice LCCN2017659130.jpg — Photoglob Co., publisher — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles._Palais_de_Justice_LCCN2017659130.jpg)
- [Exterior of the Law Courts of Brussels by Peter Elfelt.jpg — Peter Elfelt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_the_Law_Courts_of_Brussels_by_Peter_Elfelt.jpg)
- [Bruxelles Justizpalast Kuppel 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles_Justizpalast_Kuppel_1.jpg)
- [Bruxelles Justizpalast 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles_Justizpalast_1.jpg)
- [Nouveau Palais de Justice de Bruxelles 3851.jpg — Creator:Joseph Poelaert — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Nouveau_Palais_de_Justice_de_Bruxelles_3851.jpg)
- [Justizpalast Brussel Nordansicht 1881.jpg — Heliographie von Angerer & Göschl in Wien (nach einer Photographie von M. Gerbea — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Justizpalast_Brussel_Nordansicht_1881.jpg)
- [Palacio de Justicia, Bruselas, Bélgica, 2021-12-15, DD 67.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palacio_de_Justicia%2C_Bruselas%2C_B%C3%A9lgica%2C_2021-12-15%2C_DD_67.jpg)
- [Justitiepaleis ND Phot 1910.jpg — Neurdein — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Justitiepaleis_ND_Phot_1910.jpg)
- [Belgium - Brussels - NARA - 68154550.jpg — Unknown authorUnknown author or not provided — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Belgium_-_Brussels_-_NARA_-_68154550.jpg)
- [Exterior of the Law Courts of Brussels 20180629.jpg — Suicasmo — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_the_Law_Courts_of_Brussels_20180629.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.3517, 50.8367]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 166 m by 186 m over the projections | OSM outline |
| Top of the finial | 105 m | 105 m published; DHMV II 102–103 m at the crown on a 1 m grid |
| Dome, foot and diameter | 88.9 m and 19.8 m | ratio in photos 3 and 8; OSM part 21 m |
| Square stage, side and cornice | 28 m and 73.3 m | DHMV II contour at 70 m; photo 3 |
| Cruciform attic | 53 m | DHMV II 53 m |
| Portico, pediment and attic | 35 m and 40.5 m | DHMV II 39–41 m; 39 m published |
| Main cornice and balustrade | 22 m and 25.4 m | DHMV II 24–26 m; elevation drawing (photo 8) |
| Turn of the plan | 41.7 degrees | OSM outline |

Replaced provider outlines: 169173072, 118205627, 118205615. 

## Modelling choices and limits

The portico and both lateral colonnades are open porches with the columns standing free before a wall with windows. The flanks carry the same giant order in recesses, and the eight courtyards are real openings in the roof terrace. The Marolles side repeats the rue aux Laines side in mirror image, with its own mapped projections. The scaffolding of recent decades is not modelled. The far model keeps the porches, all column rows, the windows and the outline and turns the balustrade into a plain parapet.

The ground falls about 5 m on the flanks and up to 20 m to the Marolles; the model stands on the level of Place Poelaert, so the rusticated ground floor of the other sides and the ramps are not there. The rear front and the courtyard walls are laid out from one aerial photo, the outline and the heights. Reliefs and trophies are suggested, not copied.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-justice-bruxelles`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-justice-bruxelles/palais-de-justice-bruxelles.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-justice-bruxelles --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 58947 | 11 | 805416 |
| far | 11991 | 7 | 164844 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
