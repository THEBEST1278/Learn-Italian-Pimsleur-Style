// Italian has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Italian, pronunciation, meaning], ...] }
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const SOUNDS = [
    { key: 'double-1', kind: 'double', title: 'single or double', words: [['pala', 'PA-la', 'shovel'], ['palla', 'PAL-la', 'ball']] },
    { key: 'double-2', kind: 'double', title: 'single or double', words: [['caro', 'KA-ro', 'dear; expensive'], ['carro', 'KAR-ro', 'cart, wagon']] },
    { key: 'double-3', kind: 'double', title: 'single or double', words: [['sete', 'SE-te', 'thirst'], ['sette', 'SET-te', 'seven']] },
    { key: 'double-4', kind: 'double', title: 'single or double', words: [['nono', 'NO-no', 'ninth'], ['nonno', 'NON-no', 'grandfather']] },
    { key: 'double-5', kind: 'double', title: 'single or double', words: [['capello', 'ka-PEL-lo', 'a hair'], ['cappello', 'kap-PEL-lo', 'hat']] },
    { key: 'double-6', kind: 'double', title: 'single or double', words: [['fato', 'FA-to', 'fate'], ['fatto', 'FAT-to', 'done; a fact']] },
    { key: 'stress-1', kind: 'stress', title: 'which syllable is stressed', words: [['papa', 'PA-pa', 'pope'], ['papà', 'pa-PA', 'dad']] },
    { key: 'stress-2', kind: 'stress', title: 'which syllable is stressed', words: [['pero', 'PE-ro', 'pear tree'], ['però', 'pe-RO', 'but']] },
    { key: 'stress-3', kind: 'stress', title: 'which syllable is stressed', words: [['meta', 'ME-ta', 'goal, destination'], ['metà', 'me-TA', 'half']] },
    { key: 'vowel-1', kind: 'vowel', title: 'one vowel apart', words: [['letto', 'LET-to', 'bed'], ['lotto', 'LOT-to', 'lot; the lottery']] },
    { key: 'vowel-2', kind: 'vowel', title: 'one vowel apart', words: [['mare', 'MA-re', 'sea'], ['more', 'MO-re', 'blackberries']] },
    { key: 'vowel-3', kind: 'vowel', title: 'one vowel apart', words: [['pasta', 'PA-sta', 'pasta'], ['posta', 'PO-sta', 'mail, post office']] },
  ];
  const KINDS = { double: 'Single or double', stress: 'Stress', vowel: 'Vowels' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
