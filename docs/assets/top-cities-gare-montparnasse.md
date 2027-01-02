# Gare Montparnasse

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The main station building of Gare Montparnasse, opened in 1969: a low, wide podium with chamfered corners under a 166 m long, 62 m high office slab with close white vertical fins, and the arched glass front "Porte Océane" of 1990 between two concrete lift towers on the square.

Architect: Eugène Beaudouin, Urbain Cassan, Louis Hoÿm de Marien, Raymond Lopez and Jean Saubot (station group, 1960s); Porte Océane front, 1990, architect not confirmed.

- [Wikipedia: Gare Montparnasse](https://fr.wikipedia.org/wiki/Gare_de_Paris-Montparnasse)
- [OSM mapped outline (way 80292544)](https://www.openstreetmap.org/way/80292544)
- [OSM mapped outline (way 229412474)](https://www.openstreetmap.org/way/229412474)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vue de la gare Montparnasse.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_de_la_gare_Montparnasse.jpg)
- [Paris - Orthophotographie - 2018 - Gare de Paris-Montparnasse 01.jpg — Institut national de l'information géographique et forestière — Licence Ouverte; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Orthophotographie_-_2018_-_Gare_de_Paris-Montparnasse_01.jpg)
- [Gare montparnasse vue de la tour.JPG — Pline — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_montparnasse_vue_de_la_tour.JPG)
- [Gare de Montparnasse.jpg — Jean &amp; Nathalie — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Montparnasse.jpg)
- [Gare Montparnasse.jpg — Revue Le Génie civil. — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Montparnasse.jpg)
- [Gare-Montparnasse CRW 1565.jpg — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare-Montparnasse_CRW_1565.jpg)
- [Gare-Montparnasse-Paris-02-2018.jpg — Gunnar Klack — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare-Montparnasse-Paris-02-2018.jpg)
- [Gare Montparnasse, Paris 6 April 2014 008.jpg — Chris Sampson — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Montparnasse,_Paris_6_April_2014_008.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3203, 48.8408]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

y = 0 is the square before the arched glass front. The terrain pad follows the outline and takes its level there. The land really rises behind the building, by about 3 m at its back wall and more beyond, so the foot of the podium is in the ground on the track side.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Podium | 16 m high, 245 m across | LiDAR |
| Slab | 166 x 22 m, 62.5 m high | LiDAR |
| Lift towers | 18 m | LiDAR |
| Arched glass front | 85 m wide, about 14 m high | LiDAR and photographs |
| Hall roof | 89 x 20 m at 13 m | LiDAR |

Replaced provider ways: 80292544, 229412474.

## Modelling choices and limits

The slab is drawn as glazing behind real fins and floor bands rather than as separate windows, and its eastern third keeps the squarer grid seen on site.

Only the station front building is modelled; the two side slabs, the Jardin Atlantique deck and the tracks stay with the base map. Signs and logos are left out, and the glass roof of the hall is simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-montparnasse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-montparnasse/gare-montparnasse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-montparnasse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9827 | 9 | 138192 |
| far | 2919 | 7 | 46224 |

**Cityscape: verified. Full 3D world: verified.**
