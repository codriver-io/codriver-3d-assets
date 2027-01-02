# Cinquantenaire Arcade

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Brussels’ triple triumphal arch of 1905 in the Parc du Cinquantenaire: three equal arches between paired Ionic columns, bronze seated provinces on round pedestals at the foot, eight bronze figures on the attic, the bronze quadriga of Brabant raising the flag on top, and the two curved colonnades with their mosaic back wall that sweep west to the museum pavilions, with the north pavilion’s barrel roof and glass gable.

- [Cinquantenaire Arcade (Wikipedia)](https://en.wikipedia.org/wiki/Cinquantenaire_Arcade)
- [OSM mapped outline (way 117837711)](https://www.openstreetmap.org/way/117837711)
- [OSM mapped outline (way 1283317674)](https://www.openstreetmap.org/way/1283317674)
- [OSM mapped outline (way 1283317675)](https://www.openstreetmap.org/way/1283317675)
- [OSM mapped outline (way 23216264)](https://www.openstreetmap.org/way/23216264)
- [OSM mapped outline (way 235595637)](https://www.openstreetmap.org/way/235595637)
- [OSM mapped outline (way 235595638)](https://www.openstreetmap.org/way/235595638)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [Parc du Cinquantenaire bruxelles.jpg — Daniel baise — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Parc_du_Cinquantenaire_bruxelles.jpg)
- [Arcade du Cinquantenaire 20180629.jpg — Suicasmo — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arcade_du_Cinquantenaire_20180629.jpg)
- [Arcades du Cinquantenaire 2021.jpg — Edison McCullen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arcades_du_Cinquantenaire_2021.jpg)
- [Arco del Cincuentenario, Bruselas, Bélgica, 2021-12-15, DD 136-138 HDR.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arco_del_Cincuentenario%2C_Bruselas%2C_B%C3%A9lgica%2C_2021-12-15%2C_DD_136-138_HDR.jpg)
- [2043-00890 Parc du Cinquantenaire - Arcade centrale (6).JPG — Val choko — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:2043-00890_Parc_du_Cinquantenaire_-_Arcade_centrale_%286%29.JPG)
- [20180907 Arcade du Cinquantenaire 03.jpg — Flocci Nivis — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180907_Arcade_du_Cinquantenaire_03.jpg)
- [Arcades du Cinquantenaire (DSC 4012).jpg — Trougnouf (Benoit Brummer) — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arcades_du_Cinquantenaire_%28DSC_4012%29.jpg)
- [Arcades du Cinquantenaire et Musées - panoramio.jpg — charles lecompte — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arcades_du_Cinquantenaire_et_Mus%C3%A9es_-_panoramio.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.3928, 50.8403]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Arch, length by depth | 59 m by 20.2 m | OSM outline and orthophoto |
| Three openings | 9.6 m wide, crown 21.8 m | OSM outline; ratio in frontal photos |
| Attic parapet | 32.6 m | DHMV II 32.4–33.0 m |
| Corner blocks | 36.2 m | DHMV II 36.1 m |
| Quadriga, top | 46.9 m | DHMV II 46.4 m; 45 m published |
| Colonnade, roof and balustrade | 20.0 m and 21.3 m | DHMV II 19.8–21.9 m |
| Colonnade, inner radius and depth | 36.9 m and 10.6 m | OSM outline |
| Turn of the monument | 18.2 degrees | OSM outline |
| North pavilion, length by depth | 83.6 m by 53.2 m | OSM outline |
| North pavilion, towers and roof ridge | 24 m and 34.8 m | DHMV II 23–24 m and 33–34 m |
| Curved hall | 9.4 m, clerestory 11.6 m | DHMV II 9–12 m |

Replaced provider outlines: 117837711, 1283317674, 1283317675, 23216264, 235595637, 235595638, 235595636, 235595630, 1381964587, 1381964588, 719670848, 719670849. The south pavilion and the great long halls stay the map’s own.

## Modelling choices and limits

All three passages are open with coffered vaults, and the inner piers are open crosswise as on site. Each colonnade is an open loggia of eighteen bays over a windowed base. Coffers are shallow panels, reliefs are faceted bosses, statues are simplified robed figures. The far model keeps every opening, column and window and drops balusters, garlands, dentils and reliefs. The north pavilion is modelled from photos 6 and 10 with its four corner towers, glass band between piers, barrel roof and glazed west gable; the curved hall behind the colonnade is a plain mass.

The north pavilion and curved hall are part of the model because OpenStreetMap maps them as one building with the arch; the south pavilion and the two long halls stay the plain map’s, so the two sides of the forecourt differ in detail. The back of the north pavilion was not seen in a photograph and repeats its front. The inscriptions, the royal arms and the mosaic scenes are suggested, not copied.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cinquantenaire-arcade`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cinquantenaire-arcade/cinquantenaire-arcade.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cinquantenaire-arcade --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 40781 | 11 | 579408 |
| far | 11245 | 8 | 169744 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
