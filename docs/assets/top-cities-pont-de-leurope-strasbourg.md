# Pont de l'Europe

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strasbourg, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The road bridge over the Rhine between Strasbourg and Kehl, opened in 1960: two steel box girders, deepest over a single stone pier in mid-river, carrying four lanes and two pavements.

**Architect:** Designer not named in the sources read; built 1959-1960, opened 23 September 1960.

- [Pont de l'Europe, Wikipedia](https://fr.wikipedia.org/wiki/Pont_de_l%27Europe_(Strasbourg))
- [OSM mapped outline (way 415636880)](https://www.openstreetmap.org/way/415636880)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Europabrücke kehl 2.JPG — PhiCo — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Europabr%C3%BCcke_kehl_2.JPG)
- [Car bridge @ Pont de l'Europe @ Rhine @ Garten der zwei Ufer @ Kehl (44822608624).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Car_bridge_@_Pont_de_l%27Europe_@_Rhine_@_Garten_der_zwei_Ufer_@_Kehl_(44822608624).jpg)
- [Straßburg (Frankreich)- Neue Rheinbrücke; Gesamtansicht vom französischen Ufer - LABW - Staatsarchiv Freiburg W 134 Nr. 060577a.jpeg — Willy Pragher — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stra%C3%9Fburg_(Frankreich)-_Neue_Rheinbr%C3%BCcke;_Gesamtansicht_vom_franz%C3%B6sischen_Ufer_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._060577a.jpeg)
- [Straßburg (Frankreich)- Neue Rheinbrücke; Gesamtansicht vom französischen Ufer - LABW - Staatsarchiv Freiburg W 134 Nr. 060577d.jpeg — Willy Pragher — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stra%C3%9Fburg_(Frankreich)-_Neue_Rheinbr%C3%BCcke;_Gesamtansicht_vom_franz%C3%B6sischen_Ufer_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._060577d.jpeg)
- [Europabrücke von unten.JPG — PhiCo — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Europabr%C3%BCcke_von_unten.JPG)
- [Rhine between Strasbourg and Kehl.jpg — Pakeha — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rhine_between_Strasbourg_and_Kehl.jpg)
- [Europabrücke - Blick von deutscher Seite.png — Enth'ust'eac — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Europabr%C3%BCcke_-_Blick_von_deutscher_Seite.png)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.8013,48.5736]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Girder length | 245.4 m, two spans of 122.7 m | French Wikipedia; aerial photo shows the deck joints 247 m apart and the pier foam at mid-length |
| Deck width | 18.5 m (carriageway 12.2 m, pavements 3.15 m) | Wikipedia 18.5; BD ORTHO |
| Girder depth | 4.9 m over the pier, 2.5 m at the abutments | Wikipedia |
| Boxes | two, 3 m wide, 9.15 m apart | Wikipedia |
| Road height | 11.2 m at the crown, about 9.5 m at the ends, above the bank (137.6 m NGF); water about 2.1 m below the bank | LiDAR HD |
| Pier | one, about 7 m thick and 20 m long with pointed ends | estimated from photographs |

Replaced mapped objects: way 415636880. The tram bridge (Beatus Rhenanus) and the railway bridge are left to the base map.

## Modelling choices and limits

Deck axis follows the mapped OSM carriageway; the aerial photo puts it about 1.2 m further south. The model reaches 13 m past the girder on the Strasbourg bank and 19 m on the Kehl bank, as stone abutments that hold the ground under the road ends.

Estimated: the pier section, abutment shapes, lamp positions (spacing 38 m read from shadows), railing spacing and the girder soffit curve between its published depths.

The carriageway is modelled 14.6 m wide between its edges, against 12.2 m in reality, because the lanes the map draws need that width.

Road: the structure ends 9 m above the bank, so the model goes on along the mapped streets, 144 m on the Strasbourg side and 161 m in Kehl, between retaining walls (7.4 % and 6.3 % at the steepest on the flat map). In Kehl the two carriageways part round a verge, up to 25 m from axis to axis, as mapped. The real streets stand on embankments with planted slopes; walls keep the neighbouring streets free. In Full 3D world the ends meet the ground of the streets, about 5 m (Strasbourg) and 2 m (Kehl) above the bank, and the girders are set out from the bank at the two abutments (terrain policy `bank-fit`).

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-leurope-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-leurope-strasbourg/pont-de-leurope-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-leurope-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18966 | 14 | 564196 |
| far | 2848 | 10 | 114468 |

**Cityscape: not tested. Full 3D world: not tested.**
