# Gare Saint-Charles

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, square Narvik, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Marseille’s main station above the city: an iron and glass train hall with a tiled roof, a stone entrance range with eleven arched doors, crowned pylons at the corners, and the long glazed Halle Honnorat added on the north side.

Architect: Joseph-Antoine Bouvard, 1893–1896, for the present building; Halle Honnorat, 2007, credited from memory to AREP with Jean-Marie Duthilleul and Etienne Tricaud, not confirmed by a source. 

- [Wikipedia: Gare de Marseille-Saint-Charles](https://fr.wikipedia.org/wiki/Gare_de_Marseille-Saint-Charles)
- [OSM mapped outline (way 67708158)](https://www.openstreetmap.org/way/67708158)
- [OSM mapped outline (way 417092644)](https://www.openstreetmap.org/way/417092644)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [L04 176 Bf Marseille Saint-Charles, Kopfbau.jpg — Falk2 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:L04_176_Bf_Marseille_Saint-Charles,_Kopfbau.jpg)
- [Marquise de la gare de Marseille Saint-Charles.jpg — Raphael2307 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marquise_de_la_gare_de_Marseille_Saint-Charles.jpg)
- [Marquise et quais de la gare de Marseille Saint-Charles.jpg — Raphael2307 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marquise_et_quais_de_la_gare_de_Marseille_Saint-Charles.jpg)
- [Marseille-Saint-Charles61.jpg — Fr.Latreille — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille-Saint-Charles61.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3798246,43.3034761]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Train hall | 159 × 55 m, ridge 27.3 m, eaves 15.6 m | IGN LiDAR HD sections across and along the hall |
| Entrance range | 86 m long, 10.5 and 12.8 m to the cornices | LiDAR HD; OSM way 67708158 |
| Halle Honnorat | 144 × 46 m, 14.4 m, rooflight strip 16.6 m | LiDAR HD; OSM way 67708158 |
| Pylons | about 24 m | scaled on a photograph against the gable |

Replaced provider ways: 67708158, 417092644. 

## Modelling choices and limits

The gable screens are glazed above an open track end, as in the photographs; the side walls carry the arched windows seen inside the hall.

The monumental staircase falls about 14 m below the forecourt level the model stands on, so it is left out and its map outline is cleared. The monumental staircase and its statues are left out: they fall about 15 m below the station forecourt, and Cityscape draws one flat ground. Coats of arms are plain bosses, no lettering, clocks or signs. The rounded office and parking block in the angle is simplified. Platform canopies and tracks are left to the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-saint-charles-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-saint-charles-marseille/gare-saint-charles-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-saint-charles-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18095 | 14 | 229936 |
| far | 4389 | 8 | 57960 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
