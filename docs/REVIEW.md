# Checking the Italian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native Italian's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would an Italian actually say it this way?** The course teaches everyday spoken Italian, not
   textbook Italian. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{stanco|stanca}`
   (the speaker) or `{>stanco|stanca}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is written for English speakers, the stressed syllable in capitals:
   *GRAT-tsye*, *bwo-na-NOT-te*. Is the stress right? Does it give a fair idea of the sound?
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*pala* / *palla*).
- **Word patterns** in [app/etymology.js](../app/etymology.js): English and Italian words that match.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `id-like-coffee` | *vorrei un caffè*: or *prendo un caffè* / *un caffè, per favore* at the bar? |
| `discount` | *mi fa uno sconto?*: natural in a shop? |
| `show-map` | *può mostrarmi sulla mappa?*: or *me lo può far vedere sulla mappa?* |
| `validate` | *devo convalidare il biglietto?*: still what people ask? |
| `call-back` | *ti richiamo più tardi* or *ti richiamo dopo*? |
| `who-knows` | *boh!*: fine to teach beginners? |
| `i-wish` | *magari!*: is "I wish!" a fair meaning? |
| `dont-mention` | *figurati!*: as an answer to *grazie*, natural? |
| Pronunciation | The guide writes *z* as *ts* or *dz* word by word, and open and closed *e*/*o* the same. Good defaults? |
