# Ask and Answer

## Goal

Ask and answer questions with a whole sentence: a character asks "What shape is it?" about a picture, and the child answers "It's a red circle." The child learns the question, the shape of the answer, and the word order (in English the colour comes before the thing: "a red circle", not "a circle red").

## Rules

- A round asks the same question about a new picture each time (8 by default). The words of each gap come up about equally often, and the same answer never comes twice in a row.
- The answer is shown with **gaps**: "It's a [ ] [ ]". The child fills them **in order**, left to right.
- "a" becomes **"an"** when the next word starts with a vowel: "It's an orange star".
- **Answer with tiles** (`answerBy: "tiles"`, the default): one row of tiles for each gap (the right word and two others); only the row of the next gap can be used.
  - **Right tile:** a pop, the word goes into its gap and is said.
  - **Wrong tile:** it wobbles. No hints: the right tile never shows itself.
- **Answer by voice** (`answerBy: "voice"`, experimental): after the question, the microphone listens by itself (the 🎤 turns green) and the child says the answer. The browser's speech recognition writes down what it heard (shown in small letters under the microphone); the answer is right when **every gap's word** is heard ("red circle", "It's a red circle", "It is a red circle" are all right; plurals and a few look-alikes such as "read" for "red" are accepted).
  - **Not right:** the gaps that were right are filled in, a gentle "oops" and "Try again!". The answer is never said for the child, and the tiles never appear: the child tries again with the microphone as often as needed.
  - If speech recognition isn't available or doesn't work (no permission, no microphone, offline, not https), the game uses tiles, and a note on the start screen says why.
- **Complete answer:** the whole sentence is said with praise, a small celebration, one more progress dot.
- **Pause:** the question is asked again.
- The round ends after the last question.

## Gameplay

1. **Start screen:** an example: the picture, the asker's question and the answerer's answer (tap each to hear it); all the words of the gaps as tiles (tap to hear); ▶.
2. **Question:** the asker (🦉) asks the question, written in a bubble; tap the asker to hear it again. The picture appears below.
3. **Answer:** the answerer (🧒) has the answer with gaps. Below it, the tiles, or the 🎤 microphone.
4. **End screen:** stars, celebration, "Play again", and a button back to the start screen.

## Content

`game.js` calls `Templates.askAndAnswer({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the start screen (HTML) |
| `question` | required | The question, lowercase: `"what shape is it?"` |
| `answer` | required | The answer, with `{slot}` for each gap and `{a}` for an article chosen from the next word: `"it's {a} {colour} {shape}"`. |
| `slots` | required | The words of each gap: `{ colour: [ … ], shape: [ … ] }`. Each word is `{ word, picture, color, heard }`: `picture` (SVG or emoji) is shown on its tile; `color` (optional) underlines it in the answer; `heard` (optional, voice) other spellings speech recognition may write for it. Other fields are passed on to `picture`. 3–8 words per gap, at most 9 letters (they must fit a tile in capitals). |
| `picture(answer)` | required | Returns the picture asked about (SVG or emoji) for an answer `{ colour: item, shape: item }`. Every combination must be clearly that answer. |
| `example` | optional | The start screen example, by word: `{ colour: "red", shape: "circle" }`. Default: the first word of each gap. |
| `answerBy` | optional | `"tiles"` (default) or `"voice"`. |
| `asker`, `answerer` | optional | Who asks and who answers (emoji). Default 🦉 and 🧒. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in the other templates. Defaults: 🏆, "Well done!", "Well done! You did it!", stars. |

The sentence must fit the screen on one line, in capitals, on a 1024×768 tablet: keep it to about 25 letters ("IT'S AN ORANGE RECTANGLE.").

## Settings

| Setting | Default | |
| --- | --- | --- |
| `questions` | 8 | Questions per round |
| `choices` | 3 | Tiles offered for each gap |
| `firstIdleMs` | 6000 | Pause before the question is asked again, first question |
| `idleMs` | 9000 | Pause before the question is asked again, afterwards |

## Speech recognition (voice)

The voice version uses the browser's Web Speech API (`SpeechRecognition`, `lang = "en-GB"`) through `../../shared/listen.js` (`window.Listen`), shared with [Repeat After Me](../repeat-after-me/); a voice game loads it before the template. This is an **experiment** and breaks two rules of [AGENTS.md](../../AGENTS.md): it needs the network, and the child's voice may be sent to Apple or Google to be recognised. Say so in the game's information panel.

- **Where it works:** Chrome on Android and on computers; Safari on iPad (iPadOS 14.5+, with Siri and Dictation turned on). Not in Firefox. The page must be on **https or localhost**: for tablets, `python3 serve.py --https`. Opened as a file or over plain http on the network, the game uses tiles.
- Listening starts by itself once the voice has finished asking (or saying the line), and the 🎤 turns **green** while it listens; no tap needed. It stops when the child stops talking, or after 8 seconds. Silence is not a wrong answer: nothing happens until the pause runs out, then the question is said again and the microphone listens again; after 3 silences in a row it waits for a tap on 🎤. A tap on 🎤 also listens (a second tap stops and checks). Some browsers refuse to listen without a tap the first time (permission): then the 🎤 waits for a tap, and listens by itself again afterwards. Common code: `Listen.mic()` in `../../shared/listen.js`.
- The voice is stopped before listening, so the microphone doesn't hear the owl. On iPad the audio session switches to `play-and-record` while listening and back to `playback` afterwards.
- Children's voices and non-native accents are hard for speech recognition: the check is lenient (only the gap words matter, and a few look-alikes are accepted). What was heard is shown under the microphone, so a grown-up can see when the recogniser, not the child, is wrong.

## Games

- [What Shape Is It?](../../what-shape/) (reference game, tiles): "What shape is it?" – "It's a red circle." 6 colours × 8 shapes.
- [What Shape Is It? (speak)](../../what-shape-voice/): the same, answered by voice.

## Ideas

"What colour is it?" – "It's blue." · "What animal is it?" – "It's a dog." · "How many apples?" – "Three apples." · "What's the weather like?" – "It's sunny." · "Where is the cat?" – "It's under the table."
