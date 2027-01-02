# Allianz Riviera

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nice, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The stadium of Nice, opened in 2013: a rounded translucent envelope behind a white steel lattice, waving from 40 metres over the long sides down to 33 metres at the corners, with a ring of dark solar panels and a white membrane roof round the open pitch, on a terrace six metres above the street.

Architect: Jean-Michel Wilmotte (born 1948, living), opened 2013.

- [Allianz Riviera, Wikipedia (French)](https://fr.wikipedia.org/wiki/Allianz_Riviera)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Allianzcoupdenvoi.jpg — Mirasol — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Allianzcoupdenvoi.jpg)
- [Nice 232DSC 0059 (49796901547).jpg — János Korom Dr. &gt;17 Million views from Wien, Austria — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_232DSC_0059_(49796901547).jpg)
- [AllianzRivieraSud.jpg — Mirasol — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:AllianzRivieraSud.jpg)
- [Estadi Allianz Riviera, Niça (agost 2013) - panoramio.jpg — EliziR — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Estadi_Allianz_Riviera,_Ni%C3%A7a_(agost_2013)_-_panoramio.jpg)
- [Vue d'ensemble le 3 Janvier 2013.jpg — Reenatoo06 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_d'ensemble_le_3_Janvier_2013.jpg)
- [Ligne 3 Tram de Nice 07-20.jpg — Snoopy 31 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ligne_3_Tram_de_Nice_07-20.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.1926,43.7051]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Envelope | 196 × 227 m at its widest line | LiDAR |
| Roof edge | 40.5 m on the long sides, 37.3 m at the ends, 33.5 m near the corners | LiDAR |
| Opening | 79 × 121 m, lip 31.3 to 34.6 m | LiDAR and aerial photograph |
| Terrace | 6 m above the street | LiDAR |
| Pitch | 105 × 68 m | standard size |
| Lattice and tiers | estimated | photographs |

Replaced provider ways: . 

## Modelling choices and limits

The provided map extract has no outline for the stadium itself, so the plan is measured in the height data, averaged over its four quarters. The tiers inside are estimated from photographs; the timber and steel lattice under the roof is one plain warm surface.

The translucent film is drawn as an opaque pale blue surface. The lettering, the separate shops on the terrace, the canopy frame at the north entrance and the lamps are left out. The real lattice has about twice as many bars.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks allianz-riviera`
- Focused test: `node --test src/peregrine/landmarks/top-cities/allianz-riviera/allianz-riviera.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids allianz-riviera --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8446 | 12 | 134680 |
| far | 3144 | 8 | 60768 |

**Cityscape: verified. Full 3D world: verified.**
