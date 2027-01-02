# Namur station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Namur, Belgium, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The main station of Namur: a 145 m long front in pale stone with a clock gable over three great arches, and behind it a deck across the tracks with glass sides that carries the bus station under a wide white framed roof.

**Architect:** 19th century station building (designer not found); bus station deck by Ney & Partners, 2016 to 2023 (living designers: owner to decide on rights before publishing).

- [Namur station, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Namur)
- [Willemen: Multimodal station, Namur (Ney & Partners, 2016 to 2023)](https://www.willemen.be/en/project/gare-multimodale-namur)
- [Service public de Wallonie, MNS/MNT 2021-2022 and Orthophotos (CC BY 4.0): heights and setting-out](https://geoportail.wallonie.be/)
- [Namur gare1.jpg — author unnamed — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Namur_gare1.jpg)
- [Gare de Namur - 2019.jpg — NEW - Namur — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Namur_-_2019.jpg)
- [Station Namen Gebouw.jpg — Japplemedia — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_Namen_Gebouw.jpg)
- [Namur - Gare de Namur.jpg — Rutger van der Maar — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Namur_-_Gare_de_Namur.jpg)
- [Gare de Namur IMG 0216.jpg — Roehrensee — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Namur_IMG_0216.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.862569,50.468726]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 145 m long, end pavilions 18 m wide | OSM way 83634012 |
| Deck | 147 × 82 m, top about 14.6 m | OSM way 83634012; Walloon height model |
| Bus station roof | about 84 × 57 m, edge 19 m, middle 21 m | aerial; Walloon height model |
| Clock gable | about 21 m, crest 23 m | height model; photograph |

Replaced mapped objects: none. 

## Modelling choices and limits

The town name on the glass sides, shop signs and vehicles are left out. The cable-stayed ramp for the buses is not modelled.

The hall under the bus station roof is inferred from building photographs. The rear of the old station is hidden by the deck and kept plain.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-namur`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-namur/gare-de-namur.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-namur --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17,236 | 10 | 239,188 |
| far | 2,963 | 7 | 49,128 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
