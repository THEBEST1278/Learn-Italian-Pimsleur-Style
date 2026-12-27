// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Italian, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["aperto", "a-PER-to", "Open"],
    ["oggi chiuso", "OJ-ji KYU-zo", "Closed today"],
    ["uscita", "u-SHI-ta", "Exit"],
    ["bagno", "BA-nyo", "Toilet"],
    ["farmacia", "far-ma-CHI-a", "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Giulia introduces herself", kind: "An introduction", lines: [
    ["ciao! mi chiamo Giulia.", "CHA-o! mi KYA-mo JU-lya.", "Hello! My name is Giulia."],
    ["abito a Roma.", "A-bi-to a RO-ma.", "I live in Rome."],
    ["ho trent'anni e sono insegnante.", "o tren-TAN-ni e SO-no in-se-NYAN-te.", "I'm thirty, and I'm a teacher."],
    ["sono sposata e ho due figli.", "SO-no spo-ZA-ta e o DU-e FIL-li.", "I'm married and I have two children."],
    ["mi piace la musica.", "mi PYA-che la MU-zi-ka.", "I like music."],
  ], questions: [
    ["How old is Giulia?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["ciao! scusa, sono in ritardo.", "CHA-o! SKU-za, SO-no in ri-TAR-do.", "Hi! Sorry, I'm late."],
    ["piove molto.", "PYO-ve MOL-to.", "It's raining a lot."],
    ["sono sull'autobus.", "SO-no sul-LAU-to-bus.", "I'm on the bus."],
    ["arrivo al bar tra dieci minuti.", "ar-RI-vo al bar tra DYE-chi mi-NU-ti.", "I'll be at the café in ten minutes."],
    ["ho molta fame! a dopo!", "o MOL-ta FA-me! a DO-po!", "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["vai al mercato, per favore.", "VA-i al mer-KA-to, per fa-VO-re.", "Please go to the market."],
    ["abbiamo bisogno di pane, latte e uova.", "ab-BYA-mo bi-ZO-nyo di PA-ne, LAT-te e WO-va.", "We need bread, milk and eggs."],
    ["e un chilo di pomodori.", "e un KI-lo di po-mo-DO-ri.", "And a kilo of tomatoes."],
    ["non comprare il pesce: è troppo caro.", "non kom-PRA-re il PE-she: e TROP-po KA-ro.", "Don't buy fish: it's too expensive."],
    ["grazie! a stasera.", "GRAT-tsye! a sta-SE-ra.", "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Milan", kind: "A message", lines: [
    ["ciao! adesso sono a Milano.", "CHA-o! a-DES-so SO-no a mi-LA-no.", "Hi! I'm in Milan now."],
    ["è la mia prima volta qui, è molto bello.", "e la MI-a PRI-ma VOL-ta kwi, e MOL-to BEL-lo.", "This is my first time here, and it's very beautiful."],
    ["ieri sono andata al museo.", "YE-ri SO-no an-DA-ta al mu-ZE-o.", "Yesterday I went to the museum."],
    ["il cibo è molto buono, e non è caro.", "il CHI-bo e MOL-to BWO-no, e non e KA-ro.", "The food is very good, and it's not expensive."],
    ["domani piove, quindi resto in albergo.", "do-MA-ni PYO-ve, KWIN-di RE-sto in al-BER-go.", "Tomorrow it will rain, so I'm staying at the hotel."],
    ["mi manchi!", "mi MAN-ki!", "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["ciao, amore! come stai oggi?", "CHA-o, a-MO-re! KO-me STA-i OJ-ji?", "Hello, my dear! How are you today?"],
    ["tua mamma dice che hai la febbre.", "TU-a MAM-ma DI-che ke A-i la FEB-bre.", "Your mum says you have a fever."],
    ["bevi il tè e dormi molto.", "BE-vi il te e DOR-mi MOL-to.", "Drink tea and sleep a lot."],
    ["domani non andare al lavoro.", "do-MA-ni non an-DA-re al la-VO-ro.", "Don't go to work tomorrow."],
    ["prego per te.", "PRE-go per te.", "I'm praying for you."],
    ["guarisci presto! che Dio ti benedica!", "gwa-RI-shi PRE-sto! ke DI-o ti be-ne-DI-ka!", "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["un giorno Anna è andata al mercato.", "un JOR-no AN-na e an-DA-ta al mer-KA-to.", "One day Anna went to the market."],
    ["all'improvviso ha detto: \"dov'è il mio portafoglio?\"", "al-lim-prov-VI-zo a DET-to: \"do-VE il MI-o por-ta-FOL-lyo?\"", "Suddenly she said: “Where is my wallet?”"],
    ["era molto preoccupata.", "E-ra MOL-to pre-ok-ku-PA-ta.", "She was very worried."],
    ["un uomo ha detto: \"è il suo portafoglio?\"", "un WO-mo a DET-to: \"e il SU-o por-ta-FOL-lyo?\"", "A man said: “Is this your wallet?”"],
    ["\"sì! grazie!\" ha detto Anna.", "\"si! GRAT-tsye!\" a DET-to AN-na.", "“Yes! Thank you!” said Anna."],
    ["alla fine era contenta. \"grazie a Dio!\"", "AL-la FI-ne E-ra kon-TEN-ta. \"GRAT-tsye a DI-o!\"", "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
