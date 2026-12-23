# Stories

Short narrated stories about the places in this library, written for people
driving past them. codriver's guided visit plays them in the car when the car
comes near a place, and shows the place's 3D model while the car is parked.

| City | Places | Languages |
|---|---|---|
| [Montréal and Nuns' Island](montreal/README.md) | 32 | English, French, Spanish |

Each place has a page with:

- the story in each language;
- its key facts;
- **every source** the facts come from, and research notes saying which source
  backs which fact;
- the claims we found in circulation that the sources contradict
  (**Don't say**), so they are not repeated;
- photo credits (the photos themselves are not in this repository);
- the tagged script (`script.md`), in which each claim names the fact it comes from.

[`montreal/places.json`](montreal/places.json) holds the same in a form a
program can read: names, the point and area that start each story, the
camera frame used when parked, the 3D model, the stories, facts, sources,
photo credits and audio timings.

## How a story is written

1. **Research.** A fact sheet per place, from primary or institutional
   sources: the owner or operator, the city, heritage registers, archives,
   peer-reviewed papers, the press for recent events. Wikipedia and
   Wikivoyage are never a source, and their text is never copied. Every fact
   carries its source; a fact backed by one weak source is marked ⚠️ and kept
   out of the story.
2. **Writing.** Original text written from the fact sheet, 60 to 90 seconds
   long: a hook, one story, two or three anecdotes, and a closing line about
   what can be seen from the road, without left or right directions. French
   and Spanish are written from the facts, not translated from the English.
   Every claim is tagged with the fact it comes from.
3. **Checks.** An automated check compares each script with the fact sheet
   (numbers, years, names, units, length, sentence length, words copied from
   a source), and an independent reviewer checks every fact against its
   source before the story is recorded.
4. **Voice.** The text is read by a synthetic voice and transcribed back by
   speech recognition; a take that does not say the text is recorded again.

## Licences

- **Text** (stories, facts, research notes, `places.json`): Creative Commons
  Attribution 4.0 International ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)),
  © Codriver / 9570-6198 Québec inc. and contributors. Suggested credit:

  > "[Place] story" by Codriver / 9570-6198 Québec inc., CC BY 4.0,
  > https://github.com/codriver-io/codriver-3d-assets/tree/main/stories
  > [Describe any changes.]

- **Facts** are not owned by anyone. The sources linked on each page remain
  with their authors; linking them does not relicense them.
- **Photos** are not included. Each page links the photo's Wikimedia Commons
  page, with its author and licence.
- **Areas and coordinates** come from Wikidata (CC0) or are drawn by hand;
  outlines simplified from OpenStreetMap stay © OpenStreetMap contributors,
  ODbL 1.0.
- **Audio**: see below.

See [LICENSES.md](../LICENSES.md) and [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).

## Audio

The recordings are attached to this repository's releases as
`stories-montreal-audio.zip` (one MP3 per place, language and voice, about
70 to 90 seconds each), not committed, so the repository stays light.
`places.json` gives each clip's length and the start of each sentence.

They are released under CC BY 4.0. **The voice is synthetic**: it was
generated with Supertonic 3, whose OpenRAIL-M licence requires us to say so
wherever we publish its output. Please keep saying so when you play or
republish a clip; the zip's `NOTICE.txt` has the wording.

## Corrections and suggestions

Everyone is welcome to help, whether or not you drive with codriver.

- **A fact is wrong, outdated or missing a source:**
  [report a correction](https://github.com/codriver-io/codriver-3d-assets/issues/new?template=story-correction.yml).
  A link to a better source helps most.
- **A name is mispronounced:**
  [fix a pronunciation](https://github.com/codriver-io/codriver-3d-assets/issues/new?template=pronunciation.yml).
- **A place deserves a story:**
  [suggest a place](https://github.com/codriver-io/codriver-3d-assets/issues/new?template=suggest-place.yml).
- **In the car:** the story card has a **Suggest a correction** button,
  which sends a note to the codriver team with the place already filled in.

Every page has these links with its place filled in.

These files are generated from codriver's own repository, where the stories
are recorded. A pull request here is welcome as a way to propose new text;
a maintainer applies accepted changes at the source and exports them again,
so a merged change can come back reworded. Proposing original text is a
contribution: it follows the same [contributor licence](../CONTRIBUTOR-LICENSE.md)
and [acceptance procedure](../docs/contribution-acceptance.md) as a model.
A correction or a source link reported in an issue needs neither.
