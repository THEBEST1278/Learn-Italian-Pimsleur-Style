# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Italian:** standard Italian as people say it today, in everyday situations (*dai!*,
  *magari*, *figurati*, *boh*). Use *tu* with friends and *Lei* (*scusi*, *mi può aiutare?*) with strangers.
- **Lowercase:** write the Italian in lowercase except names (Roma, Dio, Natale), so a tapped word
  always finds its meaning in `app/lexicon.js`. Keep the apostrophes: *l'acqua*, *c'è* and *dov'è* are one word each.
- **Pronunciation guide:** one guide word for each Italian word, syllables split by hyphens, the
  stressed syllable in capitals: *GRAT-tsye*. ci/ce = ch, chi/che = k, gi/ge = j, gn = ny, gli = ly,
  sci/sce = sh, z = ts or dz, h silent, and double consonants written twice (*BEL-lo*).
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener, in the Italian and in the guide (see `app/course.js`).
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
