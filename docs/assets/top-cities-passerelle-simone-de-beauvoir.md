# Passerelle Simone-de-Beauvoir

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

A footbridge over the Seine without a pier in the water, opened in 2006. A shallow arch and a hanging ribbon cross twice, so the walking paths weave through each other and leave an eye-shaped platform over the river.

Architect: Dietmar Feichtinger, with RFR engineers (2006; the architect is living). Recent architect: the owner decides.

- [Wikipedia: Passerelle Simone-de-Beauvoir](https://fr.wikipedia.org/wiki/Passerelle_Simone-de-Beauvoir)
- [AFGC: Passerelle Simone de Beauvoir](https://www.afgc.asso.fr/history-heritage/passerelle-simone-de-beauvoir-a-paris/)
- [OSM mapped outline (way 440494789)](https://www.openstreetmap.org/way/440494789)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Passerelle Simone-de-Beauvoir @ Seine @ Paris (28410220012).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Passerelle_Simone-de-Beauvoir_@_Seine_@_Paris_(28410220012).jpg)
- [Passerelle Simone-de-Beauvoir @ Seine @ Paris (27898949234).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Passerelle_Simone-de-Beauvoir_@_Seine_@_Paris_(27898949234).jpg)
- [Passerelle Simone-de-Beauvoir.jpg — AHert — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Passerelle_Simone-de-Beauvoir.jpg)
- [Paris 13e Passerelle Simone-de-Beauvoir 744.jpg — GFreihalter — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_13e_Passerelle_Simone-de-Beauvoir_744.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.378, 48.8353]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole bridge | 277 m between the terraces drawn here | LiDAR and mapped outline; 304 m published with its links |
| Width | 12 m: a 5.6 m middle path and two 3 m outer paths | LiDAR cross-sections |
| Walking levels | -0 to 8.6 m, read every 10 m | LiDAR |
| Lens | 106 m | published; paths meet at the measured points |
| Quay legs | five rows | estimated from photographs |

Replaced provider ways: 440494789.

## Modelling choices and limits

Both landings end in short terraces with steps, because the flat map has neither the library esplanade nor the raised park.

The cable net of the railings is drawn as three thin lines. The number and place of the inclined legs on the quays is estimated from photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks passerelle-simone-de-beauvoir`
- Focused test: `node --test src/peregrine/landmarks/top-cities/passerelle-simone-de-beauvoir/passerelle-simone-de-beauvoir.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids passerelle-simone-de-beauvoir --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19698 | 6 | 282784 |
| far | 3416 | 6 | 59788 |

**Cityscape: verified. Full 3D world: verified.**
