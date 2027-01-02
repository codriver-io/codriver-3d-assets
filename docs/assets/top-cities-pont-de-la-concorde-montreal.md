# Pont de la Concorde

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Five-span steel box-girder bridge of 1965 that carries avenue Pierre-Dupuy from Cité du Havre to Île Sainte-Hélène, built for Expo 67: a pale blue girder of constant depth on four concrete piers with raked ice-breaking noses and split heads.

Architect and year: Engineers Beaulieu, Trudeau et Associés, 1964–1965; contractor Dominion Bridge. Engineering work less than 70 years old: noted for the owner.

- [Pont de la Concorde (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_de_la_Concorde_(Montr%C3%A9al))
- [Structurae: Pont de la Concorde (1965)](https://structurae.net/en/structures/pont-de-la-concorde-1965)
- [Pont de la Concorde (encyclopedia, fr)](https://fr.wikipedia.org/wiki/Pont_de_la_Concorde_(Montr%C3%A9al))
- [Repainting contract, 2019](https://canada.constructconnect.com/dcn/news/projects/2019/09/montreals-concorde-bridge-to-get-protective-paint-job)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Pont de la Concorde.JPG — No machine-readable author provided. Colocho assumed (based on copyright claims). — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_la_Concorde.JPG)
- [Pont de la Concorde ile Sainte-Helene 04.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_la_Concorde_ile_Sainte-Helene_04.jpg)
- [Pont de la Concorde hiver 2014.jpg — Idej Elixe — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_la_Concorde_hiver_2014.jpg)
- [St. Lawrence Seaway at Montreal Old Port, Quebec Province, Canada - panoramio (10).jpg — David Broad — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:St._Lawrence_Seaway_at_Montreal_Old_Port,_Quebec_Province,_Canada_-_panoramio_(10).jpg)
- [View from Pont de la Concorde Montreal 01.jpg — Bohemian Baltimore — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:View_from_Pont_de_la_Concorde_Montreal_01.jpg)
- [Pont de la Concorde 2020.jpg — André-Philippe Drapeau Picard — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_la_Concorde_2020.jpg)
- [Saint-Lawrence River @ Parc Jean Drapeau @ Ile Sainte-Hélène @ Montreal (30129311050).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Lawrence_River_@_Parc_Jean_Drapeau_@_Ile_Sainte-H%C3%A9l%C3%A8ne_@_Montreal_(30129311050).jpg)
- [Saint-Lawrence river @ Parc de la Cité-du-Havre @ Montréal (29909507434).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Lawrence_river_@_Parc_de_la_Cit%C3%A9-du-Havre_@_Montr%C3%A9al_(29909507434).jpg)
- [Pont de la Concorde @ Montréal (30539665925).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_la_Concorde_@_Montr%C3%A9al_(30539665925).jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.53819, 45.50558]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Spans | 103.7 + 3 × 160 + 103.7 m, 690 m between abutments | Structurae; aerial joints 689 m apart |
| Width | 28.3 m (28.6 m published) | OSM relation 7740262; encyclopedia |
| Deck level | 17.6 m above the river in the middle, 15.4 m at the west end, 16.3 m at the east end | LiDAR |
| Girder | about 5.8 m deep, constant | proportions on photos 1, 3 and 4, estimated |
| Carriageway | 19 m, four lanes, with the cycle path and sidewalk on the north side behind a concrete barrier | mapped lines; photos 5 and 9; aerial |

Replaced provider objects: none.

## Modelling choices and limits

The straight box girder, the cantilevered deck with its dark brackets, the raked concrete piers with two bearing pedestals each, the blue railings and the two rows of gooseneck lamp posts are separate parts. The deck is asymmetric about the road, as mapped.

The two concrete pylons seen in many photos stand on the next bridge, Pont des Îles, which is not part of this model. Overhead signs are left out. With lane details on, both ends meet the map's own raised road, 5 m up on the flat map, the east end before the road junction on the island; without them they come down to the ground; the real banks are 6 to 9 m above the river.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-la-concorde-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-la-concorde-montreal/pont-de-la-concorde-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-la-concorde-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19510 | 11 | 591104 |
| far | 6460 | 9 | 220468 |

**Cityscape and Full 3D world: looked at in the app, both ends and the middle. Its road is fitted and the bridge is switched on.**
