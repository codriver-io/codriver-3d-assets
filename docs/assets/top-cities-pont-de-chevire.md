# Pont de Cheviré

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nantes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The high motorway viaduct over the Loire west of Nantes: a kilometre and a half of slender concrete girder with a red edge, rising in a curve to a 242 m river span whose middle is a rust-red steel box, on tall split piers with flared feet.

**Architect:** Philippe Fraleu, 1991.

- [Pont de Cheviré (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_de_Chevir%C3%A9)
- [OSM mapped outline (way 327590565)](https://www.openstreetmap.org/way/327590565)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont de Cheviré (1).jpg — Glabb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Chevir%C3%A9_%281%29.jpg)
- [Pont de Cheviré (3).jpg — Glabb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Chevir%C3%A9_%283%29.jpg)
- [Pont cheviré.jpg — Jujubier44 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_chevir%C3%A9.jpg)
- [Nantes - Pont de Cheviré - 01.jpg — François de Dijon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes_-_Pont_de_Chevir%C3%A9_-_01.jpg)
- [Pont de Cheviré.JPG — Glabb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Chevir%C3%A9.JPG)
- [Pont de Cheviré002.jpg — MOSSOT — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Chevir%C3%A9002.jpg)
- [W5574 Nantes Chevire 0001N8.jpg — Llann Wé² — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:W5574_Nantes_Chevire_0001N8.jpg)
- [Nantes Pont de Cheviré.JPG — Jibi44, avec l'aimable autorisation de LP de Nantes — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes_Pont_de_Chevir%C3%A9.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.6145, 47.1923]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 1.53 km between abutments | LiDAR; published total 1,563 m |
| River span | 242 m | published; orthophoto shadows |
| Steel middle section | 162 m | published |
| Road level at the crown | 54.5 m | LiDAR 58.9 m above the river, 53 m above the banks |
| Deck width | 24.6 m | LiDAR and orthophoto 24 to 25 m |

Replaced provider ways: 28200548, 293742437, 293742439, 379199964, 714716507, 714763395, 327590565.

## Modelling choices and limits

Pier positions are read from the shadows on the orthophoto, to a few metres; those on the northern curve are spaced evenly. The approach embankments beyond the abutments are not modelled.

Traffic signs, wind screens, cameras, lettering and the ships below are left out.

## Road fitting

1536 m from street to street; the road rises to 40.5 m over the line between its two ends, 8.0 % at the steepest. The structure reaches 29.8 m below the streets, and 50.8 m above them with its lamps and railings. Axis, carriageways and road height: `pont-de-chevire-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets. Near the north end the deck is still low where Rue de la Fontaine Salée (7 to 15 m from the end) and Rue de la Janvraie (70 m) pass under the real viaduct: on the flat map it covers them, with no passage drawn. The deck is drawn 25.4 m wide, 0.8 m more than in life, so that the mapped edge lines lie inside its parapets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-chevire`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-chevire/pont-de-chevire.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-chevire --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9690 | 9 | 300036 |
| far | 4134 | 7 | 139780 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
