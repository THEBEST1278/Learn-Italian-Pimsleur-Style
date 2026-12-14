// Songs for the Song tab. Only songs whose words are free to use: traditional Italian songs (dominio
// pubblico) and a Bible verse from the Diodati Bible of 1649. (A modern song needs its writer's
// permission; one without it can still be "words only", with sections: [], teaching its vocabulary while
// the lyrics are read at the source.)
//   sections: lines of th (Italian; spaces mark the pieces used for reverse building), rom
//             (pronunciation guide, one per word), en (meaning), gloss: [English, Italian] pairs in
//             English order, so the meaning lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// Traditional songs are sung with small differences from place to place; these are common versions.
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'fra-martino',
    title: 'fra Martino',
    titleEn: 'Fra Martino',
    artist: 'Traditional · a children\'s round',
    source: yt('Fra Martino campanaro canzone'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Brother Martin, the bell-ringer, are you asleep? The Italian Frère Jacques: you already know the tune. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        { th: 'fra Martino campanaro', rom: 'fra mar-TI-no kam-pa-NA-ro', en: 'Brother Martin, bell-ringer',
          gloss: [['Brother', 'fra'], ['Martin', 'Martino'], ['bell-ringer', 'campanaro']] },
        { th: 'dormi tu? dormi tu?', rom: 'DOR-mi tu? DOR-mi tu?', en: 'are you sleeping? are you sleeping?',
          gloss: [['are you', 'tu'], ['sleeping', 'dormi']] },
        { th: 'suona le campane, suona le campane', rom: 'SWO-na le kam-PA-ne, SWO-na le kam-PA-ne', en: 'ring the bells, ring the bells',
          gloss: [['ring', 'suona'], ['the', 'le'], ['bells', 'campane']] },
        { th: 'din don dan, din don dan', rom: 'din don dan, din don dan', en: 'ding, dong, dang',
          gloss: [['ding', 'din'], ['dong', 'don'], ['dang', 'dan']] },
      ] },
    ],
    words: [
      { id: 'song-fra', en: 'brother (a friar)', th: 'fra', rom: 'fra' },
      { id: 'song-campanaro', en: 'bell-ringer', th: 'campanaro', rom: 'kam-pa-NA-ro' },
      { id: 'song-dormi', en: 'you sleep, are you sleeping', th: 'dormi', rom: 'DOR-mi' },
      { id: 'song-suona', en: 'ring! play!', th: 'suona', rom: 'SWO-na' },
      { id: 'song-campane', en: 'bells', th: 'campane', rom: 'kam-PA-ne' },
    ],
  },
  {
    id: 'giro-tondo',
    title: 'giro giro tondo',
    titleEn: 'Giro Giro Tondo',
    artist: 'Traditional · a ring game',
    source: yt('giro giro tondo casca il mondo'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Ring around the rosie, Italian style: children hold hands, go round, and all fall down at the end.',
    sections: [
      { name: 'Song', lines: [
        { th: 'giro giro tondo', rom: 'JI-ro JI-ro TON-do', en: 'round and round in a ring',
          gloss: [['round and round', 'giro'], ['in a ring', 'tondo']] },
        { th: 'casca il mondo', rom: 'KA-ska il MON-do', en: 'the world falls down',
          gloss: [['the', 'il'], ['world', 'mondo'], ['falls down', 'casca']] },
        { th: 'casca la terra', rom: 'KA-ska la TER-ra', en: 'the earth falls down',
          gloss: [['the', 'la'], ['earth', 'terra'], ['falls down', 'casca']] },
        { th: 'tutti giù per terra!', rom: 'TUT-ti JU per TER-ra!', en: 'everybody down on the ground!',
          gloss: [['everybody', 'tutti'], ['down', 'giù'], ['on', 'per'], ['the ground', 'terra']] },
      ] },
    ],
    words: [
      { id: 'song-giro', en: 'a turn, round', th: 'giro', rom: 'JI-ro' },
      { id: 'song-casca', en: 'falls', th: 'casca', rom: 'KA-ska' },
      { id: 'song-mondo', en: 'world', th: 'mondo', rom: 'MON-do' },
      { id: 'song-terra', en: 'earth, ground', th: 'terra', rom: 'TER-ra' },
      { id: 'song-giu', en: 'down', th: 'giù', rom: 'ju' },
    ],
  },
  {
    id: 'santa-lucia',
    title: 'Santa Lucia',
    titleEn: 'Santa Lucia',
    artist: 'Traditional Neapolitan song · Teodoro Cottrau, 1849',
    source: yt('Santa Lucia canzone napoletana'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'A boatman in Naples invites people onto his boat on a calm, moonlit evening. One of the best-known Italian songs in the world.',
    sections: [
      { name: 'Verse', lines: [
        { th: "sul mare luccica l'astro d'argento", rom: 'sul MA-re LUCH-chi-ka LA-stro dar-JEN-to', en: 'on the sea shines the silver star',
          gloss: [['on the', 'sul'], ['sea', 'mare'], ['shines', 'luccica'], ['the star', "l'astro"], ['silver', "d'argento"]] },
        { th: "placida è l'onda, prospero è il vento", rom: 'PLA-chi-da e LON-da, PRO-spe-ro e il VEN-to', en: 'calm is the wave, kind is the wind',
          gloss: [['calm', 'placida'], ['is', 'è'], ['the wave', "l'onda"], ['kind', 'prospero'], ['the', 'il'], ['wind', 'vento']] },
        { th: "venite all'agile barchetta mia", rom: 've-NI-te AL-la-ji-le bar-KET-ta MI-a', en: 'come to my nimble little boat',
          gloss: [['come', 'venite'], ['to the nimble', "all'agile"], ['little boat', 'barchetta'], ['my', 'mia']] },
        { th: 'Santa Lucia! Santa Lucia!', rom: 'SAN-ta lu-CHI-a! SAN-ta lu-CHI-a!', en: 'Santa Lucia! Santa Lucia!',
          gloss: [['Saint', 'Santa'], ['Lucy', 'Lucia']] },
      ] },
    ],
    words: [
      { id: 'song-mare', en: 'the sea', th: 'mare', rom: 'MA-re' },
      { id: 'song-luccica', en: 'shines, sparkles', th: 'luccica', rom: 'LUCH-chi-ka' },
      { id: 'song-onda', en: 'the wave', th: "l'onda", rom: 'LON-da' },
      { id: 'song-vento', en: 'wind', th: 'vento', rom: 'VEN-to' },
      { id: 'song-barchetta', en: 'little boat', th: 'barchetta', rom: 'bar-KET-ta' },
    ],
  },
  {
    id: 'tu-scendi',
    title: 'tu scendi dalle stelle',
    titleEn: 'Tu Scendi dalle Stelle',
    artist: 'Christmas carol · Saint Alphonsus Liguori, 1754',
    source: yt('Tu scendi dalle stelle'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'You come down from the stars, O King of Heaven: the best-loved Italian Christmas carol, sung by every family and church.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'tu scendi dalle stelle', rom: 'tu SHEN-di DAL-le STEL-le', en: 'you come down from the stars',
          gloss: [['you', 'tu'], ['come down', 'scendi'], ['from the', 'dalle'], ['stars', 'stelle']] },
        { th: 'o Re del Cielo', rom: 'o re del CHE-lo', en: 'O King of Heaven',
          gloss: [['O', 'o'], ['King', 'Re'], ['of', 'del'], ['Heaven', 'Cielo']] },
        { th: 'e vieni in una grotta', rom: 'e VYE-ni in U-na GROT-ta', en: 'and you come into a cave',
          gloss: [['and', 'e'], ['you come', 'vieni'], ['into', 'in'], ['a', 'una'], ['cave', 'grotta']] },
        { th: 'al freddo e al gelo', rom: 'al FRED-do e al JE-lo', en: 'in the cold and the frost',
          gloss: [['in the', 'al'], ['cold', 'freddo'], ['and', 'e'], ['frost', 'gelo']] },
      ] },
    ],
    words: [
      { id: 'song-scendi', en: 'you come down', th: 'scendi', rom: 'SHEN-di' },
      { id: 'song-stelle', en: 'stars', th: 'stelle', rom: 'STEL-le' },
      { id: 'song-re', en: 'king', th: 'Re', rom: 're' },
      { id: 'song-cielo', en: 'heaven, sky', th: 'Cielo', rom: 'CHE-lo' },
      { id: 'song-grotta', en: 'cave', th: 'grotta', rom: 'GROT-ta' },
    ],
  },
  {
    id: 'mio-pastore',
    title: 'il Signore è il mio pastore',
    titleEn: 'Il Signore È il Mio Pastore',
    artist: 'Psalm 23:1 · many melodies',
    source: yt('Il Signore è il mio pastore canto'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want, in the words of the Diodati Bible.',
    sections: [
      { name: 'Song', lines: [
        { th: 'il Signore è il mio pastore', rom: 'il si-NYO-re e il MI-o pa-STO-re', en: 'The Lord is my shepherd',
          gloss: [['The', 'il'], ['Lord', 'Signore'], ['is', 'è'], ['my', 'mio'], ['shepherd', 'pastore']] },
        { th: 'nulla mi mancherà', rom: 'NUL-la mi man-ke-RA', en: 'I shall not want for anything',
          gloss: [['I', 'mi'], ['shall want', 'mancherà'], ['for anything', 'nulla']] },
      ] },
    ],
    words: [
      { id: 'song-signore', en: 'the Lord; sir', th: 'Signore', rom: 'si-NYO-re' },
      { id: 'song-pastore', en: 'shepherd; pastor', th: 'pastore', rom: 'pa-STO-re' },
      { id: 'song-manchera', en: 'will be lacking', th: 'mancherà', rom: 'man-ke-RA' },
    ],
  },
];

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
