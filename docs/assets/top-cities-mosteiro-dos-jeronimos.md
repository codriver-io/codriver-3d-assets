# Jerónimos Monastery

Original procedural exterior, Lisbon, Portugal, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The Jerónimos Monastery in Belém: the white Manueline church with its richly carved south portal, crested parapet and domed octagonal tower, the vaulted cloister with cut-off corners behind it, and the 180 m long dormitory range with pointed stair turrets, buttresses and two-light arcades facing the gardens.

- [Jerónimos Monastery (Wikipedia)](https://en.wikipedia.org/wiki/Jer%C3%B3nimos_Monastery)
- [OSM mapped outline (way 974618750)](https://www.openstreetmap.org/way/974618750)
- [Direção-Geral do Território, orthophotos 2018, public map service, licence of this year not stated there: setting-out](https://www.dgterritorio.gov.pt/)
- [Belem-Mosteiro dos Jeronimos-02-Suedfront-2011-gje.jpg — Gerd Eichmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Belem-Mosteiro_dos_Jeronimos-02-Suedfront-2011-gje.jpg)
- [Jerónimos Monastery Tower and Façade, Belém, Lisbon (54697229117).jpg — Dale Cruse - 10M views from San Francisco, CA, USA — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Jer%C3%B3nimos_Monastery_Tower_and_Fa%C3%A7ade%2C_Bel%C3%A9m%2C_Lisbon_%2854697229117%29.jpg)
- [20200901 Mosteiro dos Jerónimos 01.jpg — GualdimG — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20200901_Mosteiro_dos_Jer%C3%B3nimos_01.jpg)
- [Portal of Glory The Ornate Entrance to Jerónimos Monastery (54694206039).jpg — Dale Cruse - 10M views from San Francisco, CA, USA — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Portal_of_Glory_The_Ornate_Entrance_to_Jer%C3%B3nimos_Monastery_%2854694206039%29.jpg)
- [Belem Jerónimos Monastery.jpg — Thomas from Vienna, Austria — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Belem_Jer%C3%B3nimos_Monastery.jpg)
- [Mosteiro dos Jerónimos - Blick auf den Turm.jpg — JensKunstfreund — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Mosteiro_dos_Jer%C3%B3nimos_-_Blick_auf_den_Turm.jpg)
- [20200901 Mosteiro dos Jerónimos 03.jpg — GualdimG — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20200901_Mosteiro_dos_Jer%C3%B3nimos_03.jpg)
- [Belem-Monasterio Jeronimos, Lisboa.jpg — chicadelatele — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Belem-Monasterio_Jeronimos%2C_Lisboa.jpg)
- [- 14 - PRAÇA DO IMPÉRIO E MOSTEIRO DOS JERÓNIMOS - LISBOA, PORTUGAL. (4295726091).jpg — Celestino Manuel from Vendas Novas, Portugal — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:-_14_-_PRA%C3%87A_DO_IMP%C3%89RIO_E_MOSTEIRO_DOS_JER%C3%93NIMOS_-_LISBOA%2C_PORTUGAL._%284295726091%29.jpg)
- [33314-Lisbon-Pano (36340987836).jpg — xiquinhosilva from Cacau — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:33314-Lisbon-Pano_%2836340987836%29.jpg)
- [Mosteiro dos Jerónimos Claustro. (Cloisters Jerónimos Monastery) (54713885407).jpg — londonexpat — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Mosteiro_dos_Jer%C3%B3nimos_Claustro._%28Cloisters_Jer%C3%B3nimos_Monastery%29_%2854713885407%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-9.2065605, 38.6977652]. Rigid local ground plane y=0 at the south portal; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole complex | 302 m by 128 m along its own axes | OSM outline |
| Church | 50 m nave with three buttressed bays, transept 24.6 m by 33 m | OSM outline and orthophoto |
| Nave cornice and cresting | 21.6 m and 24.2 m | photograph 5, scaled on the mapped front |
| Portal | 12.7 m wide, cross at 29.6 m | photograph 5; the published height is 32 m |
| Tower | 11 m square, cornice 33 m, dome 44.4 m, mast 49.5 m | photograph 9, scaled on the mapped front |
| Dormitory range | cresting 16 m, ridge 19.6 m, bays of 6.6 m | photographs 2 and 9, orthophoto |
| Cloister | outer 54 m by 57 m, court 40 m across with cut corners | orthophoto; published as 55 m by 55 m |

Replaced provider outlines: 974618750. 

## Modelling choices and limits

Statues, foliage and coats of arms are simplified to figures under canopies, buds and friezes at the same places and in the same number. The long ranges around the western courtyard repeat one bay per side; their inner side is plainer than in reality.

No open elevation model of Lisbon was available; heights come from photographs scaled on the mapped front. The north and east sides of the cloister ranges are not covered by photographs and are kept plain. The modern annex in the western courtyard and the Casa Pia school behind the monastery are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks mosteiro-dos-jeronimos`
- Focused test: `node --test src/peregrine/landmarks/top-cities/mosteiro-dos-jeronimos/mosteiro-dos-jeronimos.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids mosteiro-dos-jeronimos --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 59646 | 9 | 762688 |
| far | 9582 | 6 | 128936 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
