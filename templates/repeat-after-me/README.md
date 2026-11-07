# Repeat After Me

## Goal

Say English words and sentences out loud, copying a model voice: "Circle." – "A red circle." – "It's a red circle." The child practises pronunciation and gains the confidence to speak, with lines that get longer during a round.

## Rules

- A round is a list of **lines**, each said a set number of times (8 turns in all by default for the first game). Every turn has a new picture; the words come up about equally often and the same picture never comes twice in a row.
- The teacher (🦜) shows the picture and says the line once. The line is also written, with the **key words** underlined (in their colour, if they have one).
- Then the microphone listens by itself: the 🎤 turns green and the child says the line (no tap needed). Speech recognition writes down what it heard (in small letters under the microphone).
  - **Heard:** every key word of the line was heard, in any order, in one of the recogniser's guesses. Plain words ("it's") and articles ("a") are not checked, because recognisers often drop them. Plurals and a few look-alikes ("read" for "red") are accepted.
  - **Right:** the key words turn green, a success sound, praise, a small celebration, one more progress dot.
  - **Not right:** the key words that were heard turn green, a gentle "oops", "Try again!", and the teacher says the line again. Repeating the model is the task itself, not a hint; nothing else is shown.
- **Pause:** the line is said again.
- **Without speech recognition** (not in this browser, not https, no permission, no microphone, offline): the 🎤 becomes 👍, a note on the start screen says why, and a grown-up listens and taps 👍 when the child has said the line.
- The round ends after the last turn.

## Gameplay

1. **Start screen:** the teacher's "Repeat after me!" (tap to hear it) and all the words as tiles (tap to hear them); ▶.
2. **Turn:** the teacher and the written line at the top, the picture in the middle, 🎤 below. The very first turn starts with "Repeat after me!". Tap the teacher to hear the line again.
3. **End screen:** stars, celebration, "Play again", and a button back to the start screen.

Speech recognition checks that the words were **understood**, not the accent: it does not correct pronunciation.

## Content

`game.js` calls `Templates.repeatAfterMe({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the start screen (HTML) |
| `slots` | required | The words to say, by kind: `{ colour: [ … ], shape: [ … ] }`. Each word is `{ word, picture, color, heard }`: `picture` (SVG or emoji) is shown on its tile; `color` (optional) underlines it in the line; `heard` (optional) other spellings speech recognition may write for it. Other fields are passed on to `picture`. 3–8 words per kind, at most 9 letters. |
| `picture(choice)` | required | Returns the picture (SVG or emoji) for a choice `{ colour: item, shape: item }`, with one word of every kind. |
| `lines` | required | What to say, in order: `[{ say, count }]`. `say` is lowercase, with `{kind}` for a word and `{a}` for "a" or "an" (chosen from the next word): `"it's {a} {colour} {shape}"`. A line with a plain word is a sentence (capital letter, full stop). |
| `teacher` | optional | Who says the lines (emoji). Default 🦜. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in the other templates. Defaults: 🏆, "Well done!", "Well done! You did it!", stars. |

A one-kind game is fine too: `slots: { animal: [ … ] }`, `lines: [{ say: "{animal}", count: 8 }]`. Keep the longest line to about 25 letters ("IT'S AN ORANGE RECTANGLE.").

## Settings

| Setting | Default | |
| --- | --- | --- |
| `firstIdleMs` | 6000 | Pause before the line is said again, first turn |
| `idleMs` | 10000 | Pause before the line is said again, afterwards |

## Speech recognition

Uses `../../shared/listen.js` (`window.Listen`), shared with [Ask and Answer](../ask-and-answer/). This is an **experiment** and breaks two rules of [AGENTS.md](../../AGENTS.md): it needs the network, and the child's voice may be sent to Apple or Google to be recognised. Say so in the game's information panel.

- **Where it works:** Chrome on Android and on computers; Safari on iPad (iPadOS 14.5+, with Siri and Dictation turned on). Not in Firefox. The page must be on **https or localhost**: for tablets, `python3 serve.py --https`.
- Listening starts by itself once the voice has finished asking (or saying the line), and the 🎤 turns **green** while it listens; no tap needed. It stops when the child stops talking, or after 8 seconds. Silence is not a wrong answer: nothing happens until the pause runs out, then the line is said again and the microphone listens again; after 3 silences in a row it waits for a tap on 🎤. A tap on 🎤 also listens (a second tap stops and checks). Some browsers refuse to listen without a tap the first time (permission): then the 🎤 waits for a tap, and listens by itself again afterwards. Common code: `Listen.mic()` in `../../shared/listen.js`. The voice is stopped first, so the microphone doesn't hear the teacher.

## Games

- [Say the Shapes](../../say-the-shapes/) (reference game): 6 colours × 8 shapes; "Circle." ×3, "A red circle." ×3, "It's a red circle." ×2.

## Ideas

Animals ("A dog."), numbers ("Three apples."), feelings ("I'm happy."), weather ("It's sunny."). Every line needs at least one `{kind}` word: only those are checked.
