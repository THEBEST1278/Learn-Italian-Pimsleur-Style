// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Italian, pronunciation, meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['buongiorno, come stai?', 'bwon-JOR-no, KO-me STA-i?', 'Good morning, how are you?'],
    ['buonasera, come stai?', 'bwo-na-SE-ra, KO-me STA-i?', 'Good evening, how are you?'],
    ['bene, e tu?', 'BE-ne, e tu?', 'Fine, and you?'],
    ['no, grazie', 'no, GRAT-tsye', 'No, thank you.'],
    ['sì, per favore', 'si, per fa-VO-re', 'Yes, please.'],
  ] },
  { unit: 'getting-by', items: [
    ['non parlo inglese', 'non PAR-lo in-GLE-ze', "I don't speak English."],
    ["parli un po' di inglese?", 'PAR-li un PO di in-GLE-ze?', 'Do you speak a little English?'],
    ["capisco un po'", 'ka-PI-sko un PO', 'I understand a little.'],
    ['non so', 'non SO', "I don't know."],
  ] },
  { unit: 'numbers', items: [
    ['uno, due, tre', 'U-no, DU-e, tre', 'one, two, three'],
    ['quattro, cinque, sei', 'KWAT-tro, CHIN-kwe, SE-i', 'four, five, six'],
    ['sette, otto, nove', 'SET-te, OT-to, NO-ve', 'seven, eight, nine'],
    ['dieci, nove, otto', 'DYE-chi, NO-ve, OT-to', 'ten, nine, eight'],
  ] },
  { unit: 'money', items: [
    ['costa venti euro', 'KO-sta VEN-ti EU-ro', 'It costs twenty euros.'],
    ['costa cento euro', 'KO-sta CHEN-to EU-ro', 'It costs a hundred euros.'],
    ['è troppo caro per me', 'e TROP-po KA-ro per me', "It's too expensive for me."],
    ['posso pagare in contanti?', 'POS-so pa-GA-re in kon-TAN-ti?', 'Can I pay in cash?'],
  ] },
  { unit: 'want-have-can', items: [
    ['vorrei un cornetto', 'vor-RE-i un kor-NET-to', "I'd like a croissant."],
    ['non ho fame', 'non o FA-me', "I'm not hungry."],
    ['hai sete?', 'A-i SE-te?', 'Are you thirsty?'],
    ['non ho bisogno di aiuto', 'non o bi-ZO-nyo di a-YU-to', "I don't need help."],
  ] },
  { unit: 'question-words', items: [
    ["dov'è il bar?", 'do-VE il bar?', 'Where is the bar?'],
    ['a che ora apre il bar?', 'a ke O-ra A-pre il bar?', 'What time does the bar open?'],
    ['il bagno è chiuso', 'il BA-nyo e KYU-zo', 'The bathroom is closed.'],
    ['quando chiude?', 'KWAN-do KYU-de?', 'When does it close?'],
  ] },
  { unit: 'cafe', items: [
    ['due caffè, per favore', 'DU-e kaf-FE, per fa-VO-re', 'Two espressos, please.'],
    ['un cappuccino al banco', 'un kap-puch-CHI-no al BAN-ko', 'A cappuccino at the counter.'],
    ['un altro cornetto', 'un AL-tro kor-NET-to', 'Another croissant.'],
    ['acqua frizzante, per favore', 'AK-kwa frit-TSAN-te, per fa-VO-re', 'Sparkling water, please.'],
  ] },
  { unit: 'food', items: [
    ['il gelato è buonissimo', 'il je-LA-to e bwo-NIS-si-mo', 'The gelato is delicious.'],
    ['un bicchiere di vino, per favore', 'un bik-KYE-re di VI-no, per fa-VO-re', 'A glass of wine, please.'],
    ['la pizza è buonissima', 'la PIT-tsa e bwo-NIS-si-ma', 'The pizza is delicious.'],
    ['non sono {vegetariano|vegetariana}', 'non SO-no {ve-je-ta-RYA-no|ve-je-ta-RYA-na}', "I'm not vegetarian."],
  ] },
  { unit: 'shopping', items: [
    ['è troppo piccolo', 'e TROP-po PIK-ko-lo', "It's too small."],
    ['posso provare questo?', 'POS-so pro-VA-re KWE-sto?', 'Can I try this on?'],
    ['un chilo di pomodori, per favore', 'un KI-lo di po-mo-DO-ri, per fa-VO-re', 'A kilo of tomatoes, please.'],
    ['mezzo chilo, per favore', 'MED-dzo KI-lo, per fa-VO-re', 'Half a kilo, please.'],
  ] },
  { unit: 'directions', items: [
    ['il museo è a destra', 'il mu-ZE-o e a DE-stra', 'The museum is on the right.'],
    ['la stazione è a sinistra', 'la stat-TSYO-ne e a si-NI-stra', 'The station is on the left.'],
    ['la piazza è lontana?', 'la PYAT-tsa e lon-TA-na?', 'Is the square far?'],
    ['cinque minuti a piedi', 'CHIN-kwe mi-NU-ti a PYE-di', 'Five minutes on foot.'],
  ] },
  { unit: 'transport', items: [
    ['un biglietto per Firenze', 'un bil-LYET-to per fi-REN-tse', 'A ticket to Florence.'],
    ["l'autobus è in ritardo", 'LAU-to-bus e in ri-TAR-do', 'The bus is late.'],
    ['scendo alla prossima fermata', 'SHEN-do AL-la PROS-si-ma fer-MA-ta', "I'm getting off at the next stop."],
    ['quale treno va a Roma?', 'KWA-le TRE-no va a RO-ma?', 'Which train goes to Rome?'],
  ] },
  { unit: 'about-you', items: [
    ['sono {italiano|italiana}', 'SO-no {i-ta-LYA-no|i-ta-LYA-na}', "I'm Italian."],
    ['abito in Italia', 'A-bi-to in i-TA-lya', 'I live in Italy.'],
    ['lavoro in America', 'la-VO-ro in a-ME-ri-ka', 'I work in America.'],
    ['non sono {sposato|sposata}', 'non SO-no {spo-ZA-to|spo-ZA-ta}', "I'm not married."],
  ] },
  { unit: 'family', items: [
    ['ho un fratello', 'o un fra-TEL-lo', 'I have a brother.'],
    ['ho una sorella', 'o U-na so-REL-la', 'I have a sister.'],
    ['mia figlia ha sei anni', 'MI-a FIL-lya a SE-i AN-ni', 'My daughter is six.'],
    ['i miei nonni abitano a Roma', 'i MYE-i NON-ni A-bi-ta-no a RO-ma', 'My grandparents live in Rome.'],
  ] },
  { unit: 'free-time', items: [
    ['mi piace il cinema', 'mi PYA-che il CHI-ne-ma', 'I like the movies.'],
    ['non mi piace il calcio', 'non mi PYA-che il KAL-cho', "I don't like soccer."],
    ['andiamo al mare?', 'an-DYA-mo al MA-re?', 'Shall we go to the sea?'],
    ['ti piace cucinare?', 'ti PYA-che ku-chi-NA-re?', 'Do you like cooking?'],
  ] },
  { unit: 'days', items: [
    ['oggi è lunedì', 'OJ-ji e lu-ne-DI', 'Today is Monday.'],
    ['domani è sabato', 'do-MA-ni e SA-ba-to', 'Tomorrow is Saturday.'],
    ['ieri era domenica', 'YE-ri E-ra do-ME-ni-ka', 'Yesterday was Sunday.'],
    ['ci vediamo venerdì', 'chi ve-DYA-mo ve-ner-DI', 'See you on Friday.'],
  ] },
  { unit: 'telling-time', items: [
    ['sono le otto', 'SO-no le OT-to', "It's eight o'clock."],
    ['sono le due e mezza', 'SO-no le DU-e e MED-dza', "It's half past two."],
    ['ci vediamo alle sette', 'chi ve-DYA-mo AL-le SET-te', "See you at seven o'clock."],
    ['sono le dieci e un quarto', 'SO-no le DYE-chi e un KWAR-to', "It's a quarter past ten."],
  ] },
  { unit: 'weather', items: [
    ['oggi fa caldo', 'OJ-ji fa KAL-do', "It's hot today."],
    ['domani fa freddo', 'do-MA-ni fa FRED-do', "It'll be cold tomorrow."],
    ['oggi piove', 'OJ-ji PYO-ve', "It's raining today."],
    ["oggi c'è il sole", 'OJ-ji CHE il SO-le', "It's sunny today."],
  ] },
  { unit: 'feelings', items: [
    ['sono molto {stanco|stanca}', 'SO-no MOL-to {STAN-ko|STAN-ka}', "I'm very tired."],
    ['non sono triste', 'non SO-no TRI-ste', "I'm not sad."],
    ['sei {>contento|contenta}?', 'SE-i {>kon-TEN-to|kon-TEN-ta}?', 'Are you happy?'],
    ['sei {>preoccupato|preoccupata}?', 'SE-i {>pre-ok-ku-PA-to|pre-ok-ku-PA-ta}?', 'Are you worried?'],
  ] },
  { unit: 'health', items: [
    ['mi fa male la gamba', 'mi fa MA-le la GAM-ba', 'My leg hurts.'],
    ['ho bisogno di una farmacia', 'o bi-ZO-nyo di U-na far-ma-CHI-a', 'I need a pharmacy.'],
    ['non ho la febbre', 'non o la FEB-bre', "I don't have a fever."],
    ['mia figlia è malata', 'MI-a FIL-lya e ma-LA-ta', 'My daughter is sick.'],
  ] },
  { unit: 'past-1', items: [
    ['ieri ho mangiato una pizza', 'YE-ri o man-JA-to U-na PIT-tsa', 'Yesterday I ate a pizza.'],
    ['ho comprato un gelato', 'o kom-PRA-to un je-LA-to', 'I bought a gelato.'],
    ['non ho dormito bene', 'non o dor-MI-to BE-ne', "I didn't sleep well."],
    ['hai visto il film?', 'A-i VI-sto il film?', 'Did you see the film?'],
  ] },
  { unit: 'future-1', items: [
    ['domani vado al mare', 'do-MA-ni VA-do al MA-re', "Tomorrow I'm going to the sea."],
    ['stasera vado al cinema', 'sta-SE-ra VA-do al CHI-ne-ma', "Tonight I'm going to the movies."],
    ['la settimana prossima vado a Roma', 'la set-ti-MA-na PROS-si-ma VA-do a RO-ma', "Next week I'm going to Rome."],
    ['cosa fai stasera?', 'KO-za FA-i sta-SE-ra?', 'What are you doing tonight?'],
  ] },
];
