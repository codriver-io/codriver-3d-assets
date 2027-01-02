# Hôtel de la Marine

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The eastern of Gabriel’s twin palaces on the north side of the place de la Concorde (1757–1774): an open loggia of giant Corinthian columns over an arcade, between two pavilions with pediments and trophies of arms.

Ange-Jacques Gabriel (1698–1782), built 1757–1774. The glass roof over the Cour de l’Intendant (2020–2021) is a recent work by Hugh Dutton Associés; it is only indicated here.

- [Hôtel de la Marine, Wikipedia (dates, architect, layout)](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_la_Marine)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Hôtel de la Marine 01-2012.jpg — Siren-Com — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine_01-2012.jpg)
- [Hôtel de la Marine agosto 2013.jpg — Miguel Hermoso Cuesta — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine_agosto_2013.jpg)
- [Hôtel de la Marine en février 2014 3.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine_en_f%C3%A9vrier_2014_3.jpg)
- [Hôtel de la Marine en février 2014 5.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine_en_f%C3%A9vrier_2014_5.jpg)
- [Hôtel Marine Paris 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Marine_Paris_3.jpg)
- [Hôtel de la Marine, Paris 20 April 2015.jpg — Alexandre Prevot from Nancy, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine,_Paris_20_April_2015.jpg)
- [French flag and the Hôtel de la Marine, Paris.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:French_flag_and_the_H%C3%B4tel_de_la_Marine,_Paris.jpg)
- [Hôtel de la Marine seen from the Place de la Concorde.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine_seen_from_the_Place_de_la_Concorde.jpg)
- [Hôtel de la Marine seen from the Place de la Concorde (cropped).jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Marine_seen_from_the_Place_de_la_Concorde_(cropped).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.32345,48.867]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Concorde front | 92.4 m wide; the loggia stands 1.7 m behind the pavilions | LiDAR |
| Balustrade | 21.6 m | LiDAR 21.7–22.7 |
| Pediment tops | 22.3 m | LiDAR 22.7 |
| Roof ridges | 24.2–25.4 m | LiDAR 24–25.8 |
| Great court | 41 × 19.6 m | LiDAR |

Ground owned by the model, set out on the LiDAR ranges, with the pavement where café terraces are mapped as blocks: none. The remaining northern ranges of the same block stay with the base map.

## Modelling choices and limits

Twelve full columns stand clear of a lit back wall, so the loggia reads as a real shadowed depth from the square. The ground floor is bossed. The roofs stay low behind the balustrades.

Sculpture in the pediments, medallions and trophies is suggested by plain bosses and figures. The glass over the small court is a simplified faceted lens. Ranges north of the great court are left to the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-la-marine`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-la-marine/hotel-de-la-marine.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-la-marine --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23324 | 14 | 322384 |
| far | 3891 | 8 | 56692 |

**Cityscape: verified. Full 3D world: verified.**
