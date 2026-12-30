# English Games

**▶ Play online: https://lorenzoferrarajr.github.io/english-games/**

Simple browser games that help young children (around 6 years old) who are not native English speakers learn their first English words. Every word is spoken aloud, so the games work even before children can read.

The games are made for **touch tablets** (iPad and Android) and also work on a computer. They need no installation, no account and no internet connection once loaded, and they collect no data.

## The games

| Game | What it teaches |
| --- | --- |
| [Number Words](number-words/) | How the numbers 1–10 are written: build each word from letter tiles |
| [Count and Match](count-and-match/) | Number words: connect each word to a card with that many things |
| [Listen and Read Numbers](number-listen-and-read/) | Hear a number from one to ten and tap its written match |
| [Halloween](halloween-words/) | Eight Halloween words: listen and tap the right picture |
| [Halloween Memory](halloween-memory/) | The same words, as a listening and memory game. Invented by Flora, 6 years old, from Italy |
| [Classroom Words](classroom-words/) | Twelve classroom words: listen and tap the matching picture |
| [Classroom Memory](classroom-memory/) | Listen and find the hidden classroom pictures |
| [Classroom Match](classroom-match/) | Connect each classroom word to its picture |
| [Classroom Spelling](classroom-spelling/) | Build each classroom word from letter tiles |
| [Classroom Listen and Read](classroom-listen-and-read/) | Hear a classroom word and tap its written match |
| [Teacher Says](actions-teacher-says/) | Twelve classroom actions (sit down, stand up, look, listen, be quiet, colour, copy, cut, glue, open, close, write): hear an instruction ("Open the book!") and do it on the picture |
| [Action Words](actions-words/) | The same actions: listen and tap the matching picture |
| [Action Memory](actions-memory/) | Listen and find the hidden action pictures |
| [Action Match](actions-match/) | Connect each action word to its picture |
| [Action Spelling](actions-spelling/) | Build each action word from letter tiles |
| [Listen and Read Actions](actions-listen-and-read/) | Hear an action and tap its written match |
| [Christmas Words](christmas-words/) | Twelve Christmas words (bell, star, Christmas tree, Christmas ball, lights, stocking, Christmas card, candy cane, holly, pine cone, reindeer, Santa Claus): listen and tap the matching picture |
| [Christmas Memory](christmas-memory/) | Listen and find the hidden Christmas pictures |
| [Christmas Match](christmas-match/) | Connect each Christmas word to its picture |
| [Christmas Spelling](christmas-spelling/) | Build each Christmas word from letter tiles |
| [Christmas Listen and Read](christmas-listen-and-read/) | Hear a Christmas word and tap its written match |
| [Say the Christmas Words](christmas-say/) | Saying the Christmas words out loud, copying the snowman: "Bell." – "A bell." – "I can see a bell." (experimental, speech recognition) |
| [Toy Words](toys-words/) | Ten presents and toys (present, ribbon, teddy bear, doll, ball, kite, toy car, building blocks, marbles, video game): listen and tap the matching picture |
| [Toy Memory](toys-memory/) | Listen and find the hidden presents and toys |
| [Toy Match](toys-match/) | Connect each present or toy word to its picture |
| [Toy Spelling](toys-spelling/) | Build each present or toy word from letter tiles |
| [Listen and Read Toys](toys-listen-and-read/) | Hear a present or toy word and tap its written match |
| [Say the Toy Words](toys-say/) | Saying the presents and toys out loud, copying the snowman (experimental, speech recognition) |
| [Shapes](shapes/) | Eight shapes (circle, triangle, square, rectangle, oval, diamond, star, heart): listen and tap the right shape |
| [Shape Match](shape-match/) | How the shape names are written: connect each name to its shape |
| [Shape Memory](shape-memory/) | The same shapes, as a listening and memory game |
| [What Shape Is It?](what-shape/) | Answering a question with a sentence: "What shape is it?" – "It's a red circle." |
| [What Shape Is It? (speak)](what-shape-voice/) | The same, answered out loud with speech recognition (experimental) |
| [Say the Shapes](say-the-shapes/) | Saying shapes and colours out loud, copying the parrot: "Circle." – "A red circle." – "It's a red circle." (experimental, speech recognition) |

Open `index.html` to see the games grouped by topic. To change the group order, move the corresponding `section.game-group` blocks in that file. Move a game card within or between sections to change where the game appears. In each game, the ℹ️ button shows the rules.

Every completed round earns a cup. Children can always retry and finish the round. Starting a new round resets the mistake count.

Each game is made from a **game template**: a kind of game (its goal, rules, gameplay and code) that can be reused with other words and pictures. A game itself is only its content. See [templates/](templates/).

The **⚙️** button on the games page opens **Settings**. They apply to every game and are remembered on each device:

- **Letters:** UPPERCASE (ABC) or lowercase (abc).
- **Speed:** slow, normal or fast speech.
- **Rewards:** Single cup gives the same completion cup for every round. Three cups is the default and awards gold for zero mistakes, silver for one or two, and bronze for three or more.
- **Voice:** a recorded voice, *Brian* (the default) or *Amy*, or any British English voice the device has. Tap ▶ next to a voice to hear a sample. If a saved device voice isn't available (another tablet, a system update), the games use Brian. Anything without a recording is said by the device's voice.

The **ℹ️** button on the games page opens **Accessibility help**, with steps for adding a UK English voice and allowing the microphone for the two speaking games on iOS, iPadOS, macOS and Android.

## Running locally

```
python3 serve.py
```

Then open the address it prints, on the computer or on a tablet connected to the same Wi-Fi. (`serve.py` is a plain web server with browser caching turned off, so tablets always load the latest version.) For a quick look, you can also just open `index.html` in a browser.

Playing needs no build step: everything is plain HTML, CSS and JavaScript. See [AGENTS.md](AGENTS.md) for how the project is organised and how to add a game.

## Recorded voices

The words and sentences are pre-recorded with [Amazon Polly](https://aws.amazon.com/polly/) (generative voices Brian and Amy), so they sound the same on every device and need no internet. Each game has a `recordings.js` with its phrases as mp3 files. After adding a game or changing its words, record what is new:

```
node record.js            # record the missing phrases of every game (only new phrases are paid for)
node record.js --check    # just list what is missing
```

It needs [Node](https://nodejs.org/) (no packages) and the AWS command line tool logged in with the `polly-voice-generation` profile (an IAM user allowed only `polly:SynthesizeSpeech`). Phrases without a recording are spoken by the device's voice.

## Publishing

Every push to `main` publishes the games on GitHub Pages (`.github/workflows/pages.yml`). `stamp.py` adds a fingerprint of each file to its address, so tablets always load the latest files after an update, even from a home-screen app; unchanged files stay cached.

## Stand-alone games

```
python3 build.py
```

This makes one self-contained HTML file per game in `dist/` (plus `dist/index.html`, the games page). Each file has everything inside it and works on its own, with no internet and no other files: open it from disk, send it by email or copy it to a tablet. `python3 build.py number-words` builds just one game.

## License

© 2026 Lorenzo Ferrara.

Free for **personal, family, classroom and other noncommercial use**. You may play, copy, share and adapt the games for those purposes. **Commercial use is not allowed** without permission; the author may offer commercial versions (for example a paid app).

- **Code** (HTML, CSS, JavaScript, Python): [PolyForm Noncommercial License 1.0.0](LICENSE.md)
- **Drawings and texts** (including the characters in `shared/halloween/characters.js`, the shapes and colours in `shared/shapes/`, the rules and the information texts): [Creative Commons Attribution-NonCommercial 4.0 International](LICENSE-CONTENT.txt). When you share or adapt them, credit "Lorenzo Ferrara" and, for Halloween Memory, its inventor "Flora, 6 years old, from Italy".

For commercial licensing, please get in touch through this repository.
