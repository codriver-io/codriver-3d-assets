# Pont des Amours

Original procedural exterior, Annecy, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The iron footbridge of 1907 where the Vassé canal meets the lake of Annecy, between the Pâquier and the Jardins de l’Europe. The model shows its flat arch of five riveted ribs, the slender posts that carry the gently curved deck, the lattice railings, and the stone landings with ramps along the quays and lamp posts at the corners.

Architect: Gaspard Fraüf, municipal architect, 1907.

- [Ville d’Annecy: pont des Amours](https://annecy-ville.fr/pont-des-amours)
- [Structurae: Pont des Amours](https://structurae.net/fr/ouvrages/pont-des-amours)
- [OSM mapped position](https://www.openstreetmap.org/way/25963323)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [0306 Annecy - Pont des Amours.jpg — fr:User:Semnoz — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:0306_Annecy_-_Pont_des_Amours.jpg)
- [Annecy-4-Pont des Amours.jpg — Dingy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy-4-Pont_des_Amours.jpg)
- [Annecy, Pont des Amours.jpg — Tony Grist — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Annecy,_Pont_des_Amours.jpg)
- [Annecy Canal du Vassé Pont des Amours.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy_Canal_du_Vass%C3%A9_Pont_des_Amours.jpg)
- [Pont des Amours (51072664463).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_des_Amours_%2851072664463%29.jpg)
- [Annecy (74) Canal du Vassé 042.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy_%2874%29_Canal_du_Vass%C3%A9_042.jpg)
- [Pont des Amours @ Promenade Jacquet 01.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_des_Amours_@_Promenade_Jacquet_01.jpg)
- [Pont des Amours @ Promenade Jacquet 02.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_des_Amours_@_Promenade_Jacquet_02.jpg)
- [Annecy in April 2025, France3.jpg — Karlheinz Klingbeil — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy_in_April_2025,_France3.jpg)
- [Annecy, France - April 2025 (55023458555).jpg — Karlheinz Klingbeil from Germany — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy,_France_-_April_2025_%2855023458555%29.jpg)
- [Annecy - France - 2025 (55060085650).jpg — Karlheinz Klingbeil from Germany — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy_-_France_-_2025_%2855060085650%29.jpg)
- [Annecy, April 2026.jpg — karlheinz klingbeil — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Annecy,_April_2026.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.131428, 45.900157]. Local flat-map y=0 is the level of the quay streets; metres, +X east, +Y up, +Z south. The deck stands just proud of it and the river, piers and arches hang below. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Span | 23.5 m between the stone faces | quay lines on the air photograph and LiDAR |
| Deck | 5.7 m wide, crown 2.6 m above the quay paths, 2.1 m at the landings | measured on LiDAR |
| Water | 0.8 m below the quay paths | measured on LiDAR |
| Ramps along the quays | about 9 m long | LiDAR under the trees and photographs |
| Ribs, posts, railing and lamps |  | scaled from photographs |

Replaced provider ways: none. The bridge has no building outline; the footpath over it stays with the map.

## Modelling choices and limits

Only people cross this bridge, so it stands on its own feet and needs no road fitting. y=0 is the quay path; the arch springs just above the water.

Tall plane trees hide the south landing on LiDAR and on the air photograph, so it mirrors the north one. Sources give two opening days in 1907, 9 June and 8 November. The navigation sign and the scrolls of the railing are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-des-amours-annecy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-des-amours-annecy/pont-des-amours-annecy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-des-amours-annecy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11,680 | 11 | 147,088 |
| far | 3,072 | 7 | 49,924 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
