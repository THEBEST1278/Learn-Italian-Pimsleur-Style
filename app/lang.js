// The language this app teaches. Everything the engine (app.js) needs to know about Italian is here.
(function () {
  const api = {
    code: 'it',
    bcp47: 'it-IT',           // browser speech and speech recognition
    name: 'Italian',
    dir: 'ltr',
    // The two people in every conversation (the voices are Microsoft's Diego and Isabella, from Italy; the app calls them Marco and Giulia).
    speakers: { male: 'Marco', female: 'Giulia' },
    testPhrase: 'ciao, come stai?',
    // Anything that is not part of a word: letters with their accents stay, and so does the apostrophe
    // of l'acqua, c'è, un'altra (one word each).
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ']/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // The pronunciation guide has one guide word per Italian word, syllables split by hyphens, the
    // stressed syllable in capitals: GRAT-tsye. A whole word is one unit when lighting it up.
    romUnit: /[^\s]+/g,
    // Italian has no vowel points: what you read is what is printed.
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without accents, capitals, apostrophes or punctuation.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-italian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false per
    // character), so they can stand out and light up: the gn in gnocchi, the gli in famiglia.
    //   a vowel: its first place in the word, with or without an accent
    //   a spelling: everywhere it is (ci also ce, gi also ge, sci also sce, c also ch's k sound…)
    //   a double consonant (tt, ll…): the pair
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const bare = c => c.normalize('NFD').replace(/[̀-́]/g, '').normalize('NFC');
      const sp = [...it.th.toLowerCase()];
      const at = i => sp.every((c, k) => low[i + k] != null && low[i + k] === c);
      if (it.kind === 'vowel') {
        const i = low.findIndex(c => bare(c) === bare(sp[0]));
        if (i >= 0) on[i] = true;
        return on;
      }
      for (let i = 0; i + sp.length <= chars.length; i++) {
        if (!at(i)) continue;
        // a single c or g card: not when it is part of ci, ce, gi, ge, ch, gh, gn, gl, sc
        if ((it.th === 'c' || it.th === 'g') && 'eièéìhnl'.includes(low[i + 1] || '-')) continue;
        if (it.th === 'c' && low[i - 1] === 's') continue;
        sp.forEach((c, k) => { on[i + k] = true; });
      }
      if (on.some(Boolean)) return on;
      const soft = (c, v) => low.flatMap((x, i) => (x === c && 'eèé'.includes(low[i + 1] || '-') ? [i] : []));
      const other = {
        ci: () => soft('c'), gi: () => soft('g'),
        sci: () => low.flatMap((x, i) => (x === 's' && low[i + 1] === 'c' && 'eèé'.includes(low[i + 2] || '-') ? [i, i + 1] : [])),
        ch: () => low.flatMap((x, i) => (x === 'c' && 'aouàòù'.includes(low[i + 1] || '-') ? [i] : [])),
        gh: () => low.flatMap((x, i) => (x === 'g' && 'aouàòù'.includes(low[i + 1] || '-') ? [i] : [])),
      }[it.th];
      if (other) other().forEach(i => { on[i] = true; });
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', consonant: 'spelling', double: 'double consonant', stress: 'written accent' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the five vowels, the spellings that sound different from English, double consonants and the written accents, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Gendered words, written inline in the course text:
    //   {stanco|stanca}          the speaker's form: male | female
    //   {>benvenuto|benvenuta}   the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
