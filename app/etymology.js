// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Italian, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'ciao': { en: 'hi; bye', parts: [['ciao', 'CHA-o', 'from Venetian s-ciavo, (I am your) servant']], note: 'Venetians greeted each other with s-ciào vostro, your servant. The polite phrase shrank to ciao and went around the world.' },
  'arrivederci': { en: 'goodbye', parts: [['a', 'a', 'until'], ['rivedere', 'ri-ve-DE-re', 'to see again'], ['ci', 'chi', 'each other']], note: 'Until we see each other again.' },
  'buongiorno': { en: 'good morning, hello', parts: [['buon', 'bwon', 'good'], ['giorno', 'JOR-no', 'day']], note: 'Good day. Buonasera is good evening, buonanotte good night.' },
  'buonanotte': { en: 'good night', parts: [['buona', 'BWO-na', 'good'], ['notte', 'NOT-te', 'night']] },
  'benvenuto': { en: 'welcome (to a man)', parts: [['ben', 'ben', 'well'], ['venuto', 've-NU-to', 'come']], note: 'Well come, just like English welcome. To a woman: benvenuta.' },
  'benvenuta': { en: 'welcome (to a woman)', parts: [['ben', 'ben', 'well'], ['venuta', 've-NU-ta', 'come']] },
  'prego': { en: "you're welcome; please, go ahead", parts: [['prego', 'PRE-go', 'I pray, I beg']], note: 'Prego is I pray: once (I pray you) go ahead. The same verb gives pregherò, I will pray.' },
  'magari': { en: 'I wish! maybe', parts: [['magari', 'ma-GA-ri', 'from Greek makárie, O blessed one']], note: 'Greek was spoken in southern Italy for centuries. Blessed (would it be)! became: if only!' },
  'colazione': { en: 'breakfast', parts: [['colazione', 'ko-lat-TSYO-ne', 'from Latin collatio, a bringing together']], note: 'Once a light meal monks shared after the evening reading; now the first meal of the day.' },
  'compleanno': { en: 'birthday', parts: [['compie', 'KOM-pye', 'completes'], ['anno', 'AN-no', 'year']], note: 'The day you complete a year.' },
  'aeroporto': { en: 'airport', parts: [['aero', 'a-E-ro', 'air'], ['porto', 'POR-to', 'port']] },
  'passaporto': { en: 'passport', parts: [['passa', 'PAS-sa', 'pass'], ['porto', 'POR-to', 'port, harbor']], note: 'Permission to pass through a port.' },
  'Ferragosto': { en: 'August fifteenth, the summer holiday', parts: [['Feriae Augusti', 'FE-rye au-GU-sti', "Latin: the holidays of Augustus"]], note: 'The emperor Augustus gave Romans a rest in August. The Church later put the feast of the Assumption on the same day.' },
  'domenica': { en: 'Sunday', parts: [['domenica', 'do-ME-ni-ka', "from Latin dominica, the Lord's (day)"]], note: 'Sabato comes from Sabbath. Monday to Friday are named after the moon (lunedì), Mars (martedì), Mercury (mercoledì), Jupiter (giovedì) and Venus (venerdì): the -dì at the end is day.' },
  'lunedì': { en: 'Monday', parts: [['luna', 'LU-na', 'moon'], ['dì', 'di', 'day']], note: 'Moon day, like English Monday.' },
  'mezzogiorno': { en: 'noon', parts: [['mezzo', 'MED-dzo', 'half, middle'], ['giorno', 'JOR-no', 'day']], note: 'The middle of the day. Mezzanotte is midnight.' },
  'pomodori': { en: 'tomatoes', parts: [['pomo', 'PO-mo', 'apple'], ['d\'oro', 'DO-ro', 'of gold']], note: 'Golden apples: the first tomatoes to reach Italy were yellow.' },
  'cappuccino': { en: 'cappuccino', parts: [['cappuccino', 'kap-puch-CHI-no', 'a Capuchin friar']], note: 'Named after the brown hooded robes of the Capuchin friars: the colour of coffee with milk.' },
  'pronto': { en: 'hello? (on the phone); ready', parts: [['pronto', 'PRON-to', 'ready']], note: 'Italians answer the phone with: ready!' },
  'panettone': { en: 'Christmas bread', parts: [['panetto', 'pa-NET-to', 'a little loaf'], ['-one', 'O-ne', 'big']], note: 'A big little loaf. -one makes things big: porta, door; portone, the big front door.' },
  'aperitivo': { en: 'early-evening drink', parts: [['aperire', 'a-pe-RI-re', 'Latin: to open']], note: 'It opens the appetite before dinner.' },
  'buonissimo': { en: 'delicious, very good', parts: [['buono', 'BWO-no', 'good'], ['-issimo', 'IS-si-mo', 'very']], note: 'Add -issimo to make anything very: bello, bellissimo.' },
};

// Word patterns: Italian and English share thousands of words from Latin, and their endings change in
// regular ways. The word card shows a tapped word's pattern and other words that follow it, and
// Words › Patterns lists them all. (The engine calls them roots, from the Hebrew course.)
window.ROOTS = [
  { root: '-zione', en: 'English -tion', words: [['stazione', 'stat-TSYO-ne', 'station'], ['informazione', 'in-for-mat-TSYO-ne', 'information'], ['prenotazione', 'pre-no-tat-TSYO-ne', 'reservation'], ['educazione', 'e-du-kat-TSYO-ne', 'education; good manners'], ['nazione', 'nat-TSYO-ne', 'nation']] },
  { root: '-tà', en: 'English -ty', words: [['città', 'chit-TA', 'city'], ['università', 'u-ni-ver-si-TA', 'university'], ['possibilità', 'pos-si-bi-li-TA', 'possibility'], ['qualità', 'kwa-li-TA', 'quality']] },
  { root: '-mente', en: 'English -ly', words: [['normalmente', 'nor-mal-MEN-te', 'normally, usually'], ['esattamente', 'e-zat-ta-MEN-te', 'exactly'], ['finalmente', 'fi-nal-MEN-te', 'finally'], ['rapidamente', 'ra-pi-da-MEN-te', 'rapidly']] },
  { root: '-bile', en: 'English -ble', words: [['incredibile', 'in-kre-DI-bi-le', 'incredible'], ['possibile', 'pos-SI-bi-le', 'possible'], ['terribile', 'ter-RI-bi-le', 'terrible'], ['probabile', 'pro-BA-bi-le', 'probable']] },
  { root: '-ante, -ente', en: 'English -ant, -ent', words: [['importante', 'im-por-TAN-te', 'important'], ['interessante', 'in-te-res-SAN-te', 'interesting'], ['ristorante', 'ri-sto-RAN-te', 'restaurant'], ['differente', 'dif-fe-REN-te', 'different'], ['intelligente', 'in-tel-li-JEN-te', 'intelligent']] },
  { root: '-ia', en: 'English -y', words: [['farmacia', 'far-ma-CHI-a', 'pharmacy'], ['polizia', 'po-lit-TSI-a', 'police'], ['energia', 'e-ner-JI-a', 'energy'], ['tecnologia', 'tek-no-lo-JI-a', 'technology'], ['famiglia', 'fa-MIL-lya', 'family']] },
  { root: '-ario', en: 'English -ary', words: [['anniversario', 'an-ni-ver-SA-ryo', 'anniversary'], ['dizionario', 'dit-tsyo-NA-ryo', 'dictionary'], ['vocabolario', 'vo-ka-bo-LA-ryo', 'vocabulary'], ['necessario', 'ne-ches-SA-ryo', 'necessary']] },
  { root: '-oso', en: 'English -ous', words: [['delizioso', 'de-lit-TSYO-zo', 'delicious'], ['famoso', 'fa-MO-zo', 'famous'], ['nervoso', 'ner-VO-zo', 'nervous'], ['generoso', 'je-ne-RO-zo', 'generous']] },
  { root: '-ista', en: 'English -ist', words: [['turista', 'tu-RI-sta', 'tourist'], ['artista', 'ar-TI-sta', 'artist'], ['dentista', 'den-TI-sta', 'dentist']] },
  { root: '-ema, -amma', en: 'English -em, -am', words: [['problema', 'pro-BLE-ma', 'problem'], ['sistema', 'si-STE-ma', 'system'], ['programma', 'pro-GRAM-ma', 'program']], note: 'These end in -a but are masculine: il problema.' },
  { root: '-ico', en: 'English -ic, -ical', words: [['medico', 'ME-di-ko', 'doctor; medical'], ['fantastico', 'fan-TA-sti-ko', 'fantastic'], ['storico', 'STO-ri-ko', 'historic'], ['musica', 'MU-zi-ka', 'music']] },
  { root: '-ale', en: 'English -al', note: 'Add an e and say it the Italian way.', words: [['ospedale', 'o-spe-DA-le', 'hospital'], ['normale', 'nor-MA-le', 'normal'], ['finale', 'fi-NA-le', 'final'], ['capitale', 'ka-pi-TA-le', 'capital']] },
];
