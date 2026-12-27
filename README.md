# Learn Italian by Ear

*Impara l'italiano a orecchio*

A free, audio-first course in **Italian** for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Italian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how Italians say the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Italian → English, trains the ear) and *How do you say…?* (English →
  Italian, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Marco and Giulia
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how Italians say the alphabet you already know
  ([app/letters.js](app/letters.js)): the five pure vowels, the spellings that sound different from
  English (*ci*, *chi*, *gi*, *ghi*, *gn*, *gli*, *sci*, *z*, the silent *h*, the rolled *r*), the double
  consonants, and the written accent. **Read** shows phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound
  pairs (*pala* / *palla*, *papa* / *papà*, *pasta* / *posta*), and new sentences made only of words you know.
- **Patterns** (Words › Patterns): Italian and English share thousands of words from Latin. English
  *-tion* is *-zione*, *-ty* is *-tà*, *-ly* is *-mente*: learn the pattern and guess the word.
- **Songs:** traditional Italian songs, taught line by line: *Fra Martino*, *Giro giro tondo*,
  *Santa Lucia*, *Tu scendi dalle stelle* and Psalm 23.
- **Follow along:** while Italian plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Each Italian word has a guide written for English speakers, the stressed syllable in capitals:
*grazie* is *GRAT-tsye*, *buonanotte* is *bwo-na-NOT-te*. Vowels are always short and pure
(*a* as in father, *e* as in bet, *i* as in ski, *o* as in note without the glide, *u* as in rule), and
every one is said, even at the end of a word. *ci*/*ce* is *ch*, *chi*/*che* is *k*, *gi*/*ge* is *j*,
*gn* is *ny*, *gli* is *ly*, *sci*/*sce* is *sh*, *z* is *ts* or *dz*, *h* is silent, and *r* is
tapped or rolled. Double letters are written twice in the guide (*BEL-lo*, *kaf-FE*): hold them longer.

### Him or her

Some Italian words change with who is speaking and who is being spoken to. "I'm tired" is *sono
stanco* from a man and *sono stanca* from a woman. "Are you tired?" is *sei stanco?* to a man and
*sei stanca?* to a woman. The app asks two things and fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms. The question says which it wants:
  *are you tired? (to a woman)*.

In a Talk lesson, each person speaks in their own forms and talks to the other.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings).

## Status

- **Phases 0 and 1:** the engine works for Italian: computer voices (Microsoft's Diego and Isabella, from
  Italy, called Marco and Giulia in the app), follow-along text with the pronunciation guide, both gender
  settings, native speaker audio.
- **Phase 2:** A1, Units 1 to 28 (greetings, numbers and euros, the bar, food, shopping, directions,
  trains and buses, the airport, the hotel, family, free time and calcio, days and time, weather,
  feelings, health, the phone, holidays from Ferragosto to Christmas, faith, reactions, around town,
  problems, opinions), each with a Talk conversation.
- **Phase 3:** spelling and sounds (Letters), Sounds flashcards and a list of every sound (the spelling
  that makes it, like the gn in bagno, stands out in each word and lights up while it is said), Read, a
  printable chart.
- **Phase 4:** Listen drills (to him or to her, 12 sound pairs, new sentences in 21 sets) and 12 word
  patterns.
- **Phase 5:** A2, Units 29 to 38 (past and future, want to / have to / can, a day's routine, verb
  patterns, but / because / if, already / never, telling a story), the How to use guide and Today card,
  five songs, and sync between devices.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Italian the engine needs: codes, voices, gender forms
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds (Italian has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word patterns (Words › Patterns)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-coffee', en: "I'd like a coffee", th: 'vorrei un caffè', rom: 'vor-RE-i un kaf-FE' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: pronunciation guide, gender marks, missing meanings
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
