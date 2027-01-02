# Rotonde de la Villette

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The best kept of Claude-Nicolas Ledoux’s toll houses (1784–1788), between the Bassin de la Villette and place de la Bataille-de-Stalingrad: a round tower with twenty arches on paired columns over a square base with four pediments and porches of square piers.

Claude-Nicolas Ledoux (1736–1806), 1784–1788.

- [Rotonde de la Villette, Wikipedia (dates, architect)](https://fr.wikipedia.org/wiki/Rotonde_de_la_Villette)
- [OSM mapped outline (63971487)](https://www.openstreetmap.org/way/63971487)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Musée architecture Ledoux 120.JPG — Arnaud 25 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_architecture_Ledoux_120.JPG)
- [La Rotonde, Place Stalingrad, Paris 13 August 2016 001.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Rotonde,_Place_Stalingrad,_Paris_13_August_2016_001.jpg)
- [La Rotonde Stalingrad - Paris.jpg — André ALLIOT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Rotonde_Stalingrad_-_Paris.jpg)
- [Paris-Historique - les anciens bureaux de la douane mis à jour à la Villette - btv1b9046256b.jpg — Agence de presse Meurisse. Agence photographique (commanditaire) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Paris-Historique_-_les_anciens_bureaux_de_la_douane_mis_%C3%A0_jour_%C3%A0_la_Villette_-_btv1b9046256b.jpg)
- [La Rotonde à la Villette - btv1b53239734g.jpg — Agence Rol. Agence photographique (commanditaire) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:La_Rotonde_%C3%A0_la_Villette_-_btv1b53239734g.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3696,48.8835]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Base | 29.3 m square, porches 3.1 m deep | OSM way |
| Tower | 23.6 m across, 18.3 m high | LiDAR |
| Pediments | about 8 m to the ridge | LiDAR 8.1 |
| Arcade | 20 arches on paired columns | photographs |

Replaced provider ways: 63971487. 

## Modelling choices and limits

The gallery behind the arcade is a real gap, so the columns stand free against the inner wall.

Café terraces, tents and planting are left out. The glazed centre of the roof follows the orthophoto.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks rotonde-de-la-villette`
- Focused test: `node --test src/peregrine/landmarks/top-cities/rotonde-de-la-villette/rotonde-de-la-villette.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids rotonde-de-la-villette --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7524 | 10 | 119396 |
| far | 2424 | 7 | 45656 |

**Cityscape: verified. Full 3D world: verified.**
