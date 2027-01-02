# Arco da Rua Augusta

Original procedural exterior, Lisbon, Portugal, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The triumphal arch between Praça do Comércio and Rua Augusta in Lisbon, finished in 1875: paired columns and river gods, four statues before the attic, the royal arms towards the square, the great clock towards the street, and Glory crowning Valour and Genius on top.

- [Rua Augusta Arch (Wikipedia)](https://en.wikipedia.org/wiki/Rua_Augusta_Arch)
- [OSM mapped outline (way 41683195)](https://www.openstreetmap.org/way/41683195)
- [Direção-Geral do Território, orthophotos 2018, public map service, licence of this year not stated there: setting-out](https://www.dgterritorio.gov.pt/)
- [2019.05.01-Arco da Rua Augusta.jpg — MonicaHenriquesT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2019.05.01-Arco_da_Rua_Augusta.jpg)
- [Arco da rua Augusta with detail of top structure.jpg — Utilisateur ouikipedia — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arco_da_rua_Augusta_with_detail_of_top_structure.jpg)
- [Arco Triunfal da Rua Augusta 33.jpg — Kent Wang — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arco_Triunfal_da_Rua_Augusta_33.jpg)
- [Lisboa, Arco da Rua Augusta (11).jpg — ho visto nina volare from Italy — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisboa%2C_Arco_da_Rua_Augusta_%2811%29.jpg)
- [Glory rewarding Valor and Genius (Lisbon) 49.jpg — Kent Wang — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Glory_rewarding_Valor_and_Genius_%28Lisbon%29_49.jpg)
- [Magiczna Lizbona (36307052884).jpg — ZSPNrdwa Krosno from Krosno, Polska — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Magiczna_Lizbona_%2836307052884%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-9.1368, 38.7084]. Rigid local ground plane y=0 at Praça do Comércio; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 20.2 m by 16.5 m | OSM outline and its four mapped piers |
| Passage | 8.4 m wide, crown at 19.4 m | mapped piers; photograph 6 |
| Columns | 10.4 m on a 2 m plinth | photograph 6; about 11 m published |
| Top cornice and parapet | 28 m and 29.7 m | photograph 6 against the mapped width; about 30 m published |
| Top of Glory | 37.8 m | photograph 6 against the mapped width |
| Clock | dial about 4 m across | photograph 4 |

Replaced provider outlines: 41683195. 

## Modelling choices and limits

The two short stone wings with their arches and river gods belong to the ministries beside the arch; they are included as shallow screens just in front of the mapped fronts, because the arch is not recognizable without them. Letters are drawn as small blocks and are not legible. Reliefs are suggested.

No open elevation model of Lisbon was available, so heights come from photographs scaled on the mapped width, within about a metre. The side arches inside the passage are closed niches.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks arco-da-rua-augusta`
- Focused test: `node --test src/peregrine/landmarks/top-cities/arco-da-rua-augusta/arco-da-rua-augusta.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids arco-da-rua-augusta --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14301 | 10 | 220776 |
| far | 3455 | 7 | 61300 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
