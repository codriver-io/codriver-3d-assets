# Nouvelle Route du Littoral

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Denis to La Possession, La Réunion, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The sea viaduct of the Nouvelle Route du Littoral: 5.4 km of curved concrete box girder standing in the Indian Ocean below the cliffs between Saint-Denis and La Possession, 120 m spans on 48 elliptical piers, the deck about 30 m above the sea at its summit.

**Architect:** Thomas Lavigne and Christophe Chéron (architects); Egis (engineering); built 2014–2022 by Vinci Construction Grands Projets, Bouygues TP, Dodin Campenon Bernard and Demathieu Bard; opened to traffic in August 2022.

- [Nouvelle Route du Littoral, Wikipedia](https://fr.wikipedia.org/wiki/Nouvelle_route_du_Littoral)
- [AFGC, the two viaducts of the Nouvelle Route du Littoral (engineers’ paper: spans, box, piers, cross-section)](https://www.afgc.asso.fr/app/uploads/2016/10/02-Viaducs-de-la-nouvelle-route-du-littoral-VF.pdf)
- [AFGC, Lavigne & Chéron, architects’ presentation](https://afgc.asso.fr/app/uploads/2018/04/02_LAVIGNE_AFGC_NOUVELLE_ROUTE_DU_LITTORAL.pdf)
- [OSM way 953899735 (carriageway, sea side)](https://www.openstreetmap.org/way/953899735)
- [OSM way 953899736 (carriageway, cliff side)](https://www.openstreetmap.org/way/953899736)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Nouvelle Route du Littoral @ Barachois Saint-Denis 02.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_Route_du_Littoral_@_Barachois_Saint-Denis_02.jpg)
- [Nouvelle Route du Littoral @ Barachois Saint-Denis 01.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_Route_du_Littoral_@_Barachois_Saint-Denis_01.jpg)
- [Nouvelle Route du Littoral 02.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_Route_du_Littoral_02.jpg)
- [Nouvelle Route du Littoral 01.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_Route_du_Littoral_01.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [55.404527,-20.882112]. y = 0 at mean sea level; metres, +X east, +Y up, +Z south. Curve and long vertical profile baked in. Piers run down to -0.4 m.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 5,409 m: seven decks of 84.6 + 5 × 120 + 84.6 m, bearings 4 m apart at the joints | AFGC |
| Piers | 48 sea piers, two abutments; hollow ellipse 10 m across × 7.4 m, head 11 m | AFGC |
| Box depth | 7.3 m on a pier to 3.8 m mid-span, power 2.5 law | AFGC |
| Box width | bottom slab 10 m at the pier, 14 m at the key; webs at 30°; top slab 28.9 m | AFGC |
| Deck level | 20.7 m at Saint-Denis, 29.85 m summit, 20 m at La Possession, above sea level | IGN LiDAR HD, every 300 m; published summit 29.7 m |
| Plan | midway between the two mapped carriageways | OSM; LiDAR deck edges 28–30 m apart about the same line |
| Cross-section | 2.35 m path on the sea side, 11 m carriageway, 2.2 m reserve, 12.1 m carriageway; each with two lanes and a wide outer lane | BD ORTHO, as built (the AFGC drawing shows an earlier layout) |
| Barriers | concrete 0.72 m with a steel rail to 1.3 m; median 1.05 m | AFGC drawing and driver photographs |

Replaced mapped objects: none. Station 0 is at Saint-Denis. The digue (causeway) towards La Possession and the cliff are left to the base map.

## Modelling choices and limits

The whole viaduct is modelled, not a sample stretch: the repeated span is cheap enough to fit the bridge budget, and a partial viaduct would stop in mid-ocean. Cut into five pieces along its length for culling. Underwater footings are omitted.

Estimated: the profile of the cantilever haunch, the pier head flare and ribs, the bearings, the abutment blocks, rail post spacing and lane lines. No free close-up photograph of the piers was found: their shape follows the architects’ renders and the engineers’ text. No lamp posts are drawn because the driver photographs show none. The road is drawn level across; the real one falls 2.5 % to each edge.

Road: the real abutments stand 20 m above the sea on embankments that neither the flat map nor the open terrain has, so the first and last 460 m come down to the road (7.4 % at the steepest), on walls up to a height of 10 m and on piers beyond; four of the 48 piers are left out there. Between them the deck keeps its surveyed height above the sea (terrain policy `absolute-deck`). In Full 3D world the open terrain smears the cliff 3 to 11 m high over the sea along the viaduct; the piers stand on it and the deck stays clear of it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks nouvelle-route-littoral-reunion`
- Focused test: `node --test src/peregrine/landmarks/top-cities/nouvelle-route-littoral-reunion/nouvelle-route-littoral-reunion.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids nouvelle-route-littoral-reunion --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 94326 | 35 | 2162964 |
| far | 16796 | 3 | 419692 |

**Cityscape and Full 3D world: looked at in the app, both ends and the middle. Its road is fitted and the bridge is switched on.**
