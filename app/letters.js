// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Italians
// say it, grouped in the order the sounds are learned. Italian is spelled the way it sounds, so once
// these are known, any word can be read aloud.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide
//   kind    – 'vowel', 'consonant' (a spelling), 'double' (a double consonant) or 'stress' (a written accent)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   same    – a spelling that sounds the same; note – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · The five vowels',
        items: [
          S('vowel', 'a', 'casa', 'KA-za', 'a', 'a, as in father. Always clear, never uh', ex('pasta', 'PA-sta', 'pasta')),
          S('vowel', 'e', 'bene', 'BE-ne', 'e', 'e, as in bet. At the end of a word it is still said: be-ne, never been', ex('sete', 'SE-te', 'thirst')),
          S('vowel', 'i', 'vino', 'VI-no', 'i', 'i, as in ski, but short', ex('libro', 'LI-bro', 'book')),
          S('vowel', 'o', 'sole', 'SO-le', 'o', 'o, as in more, short. Never oh-oo', ex('nome', 'NO-me', 'name')),
          S('vowel', 'u', 'luna', 'LU-na', 'u', 'u, as in rule, short', ex('uno', 'U-no', 'one')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 2 · ci, ch, gi, gh',
        items: [
          S('consonant', 'ci', 'ciao', 'CHA-o', 'ch', 'c before e or i sounds like ch in church', ex('cena', 'CHE-na', 'dinner'), { note: 'in ciao, the i is silent: it only makes the c soft' }),
          S('consonant', 'ch', 'chiesa', 'KYE-za', 'k', 'ch is a hard k, never the ch of church', ex('chiave', 'KYA-ve', 'key')),
          S('consonant', 'gi', 'giorno', 'JOR-no', 'j', 'g before e or i sounds like j in jam', ex('gelato', 'je-LA-to', 'ice cream')),
          S('consonant', 'gh', 'spaghetti', 'spa-GET-ti', 'g', 'gh is a hard g, as in go', ex('ghiaccio', 'GYACH-cho', 'ice')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 3 · gn, gli, sci, z, h',
        items: [
          S('consonant', 'gn', 'bagno', 'BA-nyo', 'ny', 'gn sounds like the ny in canyon', ex('signore', 'si-NYO-re', 'sir; the Lord')),
          S('consonant', 'gli', 'famiglia', 'fa-MIL-lya', 'ly', 'gli sounds like the lli in million, held a little longer', ex('figlio', 'FIL-lyo', 'son')),
          S('consonant', 'sci', 'sciarpa', 'SHAR-pa', 'sh', 'sc before e or i sounds like sh', ex('pesce', 'PE-she', 'fish')),
          S('consonant', 'z', 'pizza', 'PIT-tsa', 'ts', 'z sounds like ts, as in cats', ex('grazie', 'GRAT-tsye', 'thank you'), { note: 'in some words it is dz, as in zero: DZE-ro' }),
          S('consonant', 'h', 'ho', 'o', 'silent', 'h is always silent. Ho, I have, sounds just like o', ex('hai', 'A-i', 'you have')),
        ],
      },
      {
        key: 'consonants-3', title: 'Sounds 4 · r and double letters',
        items: [
          S('consonant', 'r', 'Roma', 'RO-ma', 'r', 'r is a rolled r: a quick flutter of the tongue', ex('vero', 'VE-ro', 'true')),
          S('double', 'tt', 'gatto', 'GAT-to', 'hold it', 'a double letter is held longer: gat-to. Fato is fate; fatto is done', ex('notte', 'NOT-te', 'night')),
          S('double', 'll', 'bello', 'BEL-lo', 'hold it', 'hold the l: bel-lo', ex('stella', 'STEL-la', 'star')),
          S('double', 'ss', 'rosso', 'ROS-so', 'hold it', 'hold the s: ros-so', ex('adesso', 'a-DES-so', 'now')),
          S('double', 'nn', 'nonno', 'NON-no', 'hold it', 'hold the n. Nono is ninth; nonno is grandfather', ex('anno', 'AN-no', 'year')),
          S('double', 'pp', 'troppo', 'TROP-po', 'hold it', 'stop on the p for a moment: trop-po', ex('cappello', 'kap-PEL-lo', 'hat')),
        ],
      },
      {
        key: 'accents', title: 'Sounds 5 · The written accent',
        items: [
          S('stress', 'à', 'città', 'chit-TA', 'stress', 'an accent on the last letter means: stress the end. Città, city', ex('papà', 'pa-PA', 'dad')),
          S('stress', 'è', 'caffè', 'kaf-FE', 'stress', 'è with an accent is is: lui è, he is. E without one is and', ex('tè', 'te', 'tea')),
          S('stress', 'ì', 'lunedì', 'lu-ne-DI', 'stress', 'the days of the week end in a stressed ì', ex('così', 'ko-ZI', 'like this, so')),
          S('stress', 'ò', 'però', 'pe-RO', 'stress', 'the future I will ends in ò: andrò, I will go', ex('andrò', 'an-DRO', 'I will go')),
          S('stress', 'ù', 'più', 'pyu', 'stress', 'stress the u at the end', ex('giù', 'ju', 'down')),
        ],
      },
    ],
  };
})();
