# Gare d’Aix-en-Provence TGV

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, plateau de l’Arbois, Aix-en-Provence, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

A TGV station under one long metal roof that swells over the tracks, with a bowed western hall behind courses of pale louvre panels, glass towards the platforms and timber columns branching into steel struts.

Architect: AREP: Jean-Marie Duthilleul (reported to have died in November 2026) and Etienne Tricaud, 2001. 

- [Wikipedia: Gare d’Aix-en-Provence TGV](https://fr.wikipedia.org/wiki/Gare_d%27Aix-en-Provence_TGV)
- [OSM mapped outline (way 88768178)](https://www.openstreetmap.org/way/88768178)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare aix en provence tgv14.jpg — Ketounette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_aix_en_provence_tgv14.jpg)
- [Aix-TGV92.JPG — Fr.Latreille — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-TGV92.JPG)
- [Gare aix en provence tgv8.jpg — Ketounette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_aix_en_provence_tgv8.jpg)
- [Gare aix en provence tgv2.jpg — Ketounette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_aix_en_provence_tgv2.jpg)
- [AIX EN PROVENCE TGV (7073790575).jpg — patrick janicek from Courbevoie, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:AIX_EN_PROVENCE_TGV_(7073790575).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3173,43.4551]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 169 × 61 m, 8.2 m at the ends, 18.5 m in the middle | IGN LiDAR HD profile along the tracks; OSM way 88768178 |
| Western hall | 153 m long, bowed up to 14 m deep | OSM way 427414577 |
| Columns | spacing about 14 m | estimated on photographs |

Replaced provider ways: 88768178. 

## Modelling choices and limits

The louvred front is drawn as courses of panels with ribbon gaps; the number of courses is estimated on a photograph.

The trunk road and the busway run under both ends of the hall, so its foot is open there. The tracks run about 8 m below the forecourt in reality; the model stands on the forecourt level, and the open middle of the hall is left empty for the map’s railway. Platform canopies outside the roof, footbridges, access roads, the forecourt clock and all signs are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-aix-en-provence-tgv`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-aix-en-provence-tgv/gare-aix-en-provence-tgv.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-aix-en-provence-tgv --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6309 | 11 | 104804 |
| far | 1741 | 8 | 38644 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
