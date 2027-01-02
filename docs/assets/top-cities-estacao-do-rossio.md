# Rossio station

Original procedural exterior, Lisbon, Portugal, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Lisbon’s Rossio station of 1890: a Neo-Manueline limestone front with two interlaced horseshoe portals, triple round windows under rich mouldings, an openwork parapet with twisted pinnacles and a small clock turret; behind it the long wing along Calçada do Carmo and the wide train hall on the upper level.

- [Rossio railway station (Wikipedia)](https://en.wikipedia.org/wiki/Rossio_railway_station)
- [OSM mapped outline (way 96530649)](https://www.openstreetmap.org/way/96530649)
- [OSM mapped outline (way 1337161018)](https://www.openstreetmap.org/way/1337161018)
- [Direção-Geral do Território, orthophotos 2018, public map service, licence of this year not stated there: setting-out](https://www.dgterritorio.gov.pt/)
- [Lisbon, Portugal (52961278283).jpg — thirdsphoto — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisbon%2C_Portugal_%2852961278283%29.jpg)
- [Estação do Rossio - Fachada.jpg — Leandro Neumann Ciuffo — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_do_Rossio_-_Fachada.jpg)
- [Estação do Rossio (Lisboa) III.jpg — Maragato1976 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_do_Rossio_%28Lisboa%29_III.jpg)
- [Estação do Rossio, Lisboa, 2016 (02).jpg — Draceane — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_do_Rossio%2C_Lisboa%2C_2016_%2802%29.jpg)
- [Estación de Rossio, Lisboa, Portugal, 2022-07-24, DD 02.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Rossio%2C_Lisboa%2C_Portugal%2C_2022-07-24%2C_DD_02.jpg)
- [21 Bahnhof Rossio (25925189164).jpg — Brigitte from Österreich — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:21_Bahnhof_Rossio_%2825925189164%29.jpg)
- [Interior of Rossio Railway Station in Lisbon, Portugal (55155504563).jpg — Philip Mallis from Melbourne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Interior_of_Rossio_Railway_Station_in_Lisbon%2C_Portugal_%2855155504563%29.jpg)
- [BAR000286 - Estação do Rossio e o hotel Avenida Palace.jpg — José Artur Leitão Bárcia — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:BAR000286_-_Esta%C3%A7%C3%A3o_do_Rossio_e_o_hotel_Avenida_Palace.jpg)
- [Estação do Rossio em Dezembro de 2013.jpg — Anne-Lotte O´Dwyer — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_do_Rossio_em_Dezembro_de_2013.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-9.1407475, 38.7144437]. Rigid local ground plane y=0 at the entrance on Praça Dom João da Câmara; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 45.4 m | OSM outline |
| Parapet and turret | 22.1 m and 27.9 m, pinnacles to 29.6 m | photograph 6 against the mapped front |
| Portals | 4.6 m openings, 5.9 m high | photograph 6 |
| Wing | 83 m by 18 m | OSM outline |
| Train hall | 122 m by 62 m, glazed ridge 13 m wide | OSM outline and orthophoto |
| Train-hall roof | eave 17 m, ridge 26 m | estimated: the hall is hidden from the square |

Replaced provider outlines: 96530649, 1337161018. 

## Modelling choices and limits

The ground is taken at the entrance on the square. Behind it the hill rises to the platforms, so on terrain the lower walls of the hall and of the wing disappear into the slope as they do in reality. Inscriptions, shop signs and flags are left out.

No open elevation model of Lisbon was available. The heights of the train hall and its far end are estimates, and the openings of the wing repeat one bay seen on photographs 4 and 5.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks estacao-do-rossio`
- Focused test: `node --test src/peregrine/landmarks/top-cities/estacao-do-rossio/estacao-do-rossio.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids estacao-do-rossio --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 33326 | 11 | 445204 |
| far | 3509 | 6 | 53932 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
