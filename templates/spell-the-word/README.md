# Spell the Word

## Goal

Learn how words are written: hear a word, see what it means, and build it letter by letter.

## Rules

- A round asks every word of the set once, in random order.
- The word is shown as a row of **empty boxes**, one per letter: the child spells it from memory (or from the learn screen), not by copying.
- The letter tiles are exactly the letters of the word, shuffled so they are never already in the right order.
- Letters are placed **in order**, left to right; the next box is marked.
- **Right tile:** it moves into the box (pop sound). When the last letter is placed, the word is said with praise and the next word comes.
- **Wrong tile:** it wobbles. After two wrong taps for the same letter, the right tile glows.
- **Pause:** the word is said again and the right tile glows.
- The round ends when every word has been built.

## Gameplay

1. **Learn screen:** a card for every word, with its picture and the written word. Tap one to hear it. ▶ starts the round.
2. **Game screen:** the picture at the top (tap it to hear the word again), the empty boxes in the middle, the letter tiles below. The word is said when it appears. The child taps the tiles.
3. **End screen:** stars, celebration, "Play again". A button goes back to the learn screen.

## Content

`game.js` calls `Templates.spellTheWord({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the learn screen (HTML), e.g. `"1 2 3 <span>one two three</span>"` (the `<span>` is a smaller second line) |
| `words` | required | `[{ word, label, color }]`: 6–12 words of 3–6 letters, only lowercase a–z (no spaces, hyphens or apostrophes; repeated letters are fine, either copy is accepted). `label` is shown big on the learn card and in the game (Number Words: the numeral); `color` colours it. Other fields are passed on to `clue`. |
| `clue(item)` | optional | Returns HTML shown next to the label: something that shows the meaning without giving the spelling away. Number Words shows that many things to count (`<span class="obj">🍎</span>` × n). |
| `backButton` | optional | `{ picture, label }`: the end screen button back to the learn screen. Number Words: `"1 2 3"`. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in the other templates. Defaults: 🏆, "Well done!", "Well done! You did it!", stars. |

Longer words make more tiles: check that the boxes and tiles still fit in one row each on a 1024×768 tablet, in capitals. A game can change the tile colours with the CSS variables `--tile` and `--tile-shadow`.

## Settings

| Setting | Default | |
| --- | --- | --- |
| `firstHintMs` | 3500 | Pause before the first hint, very first word |
| `hintMs` | 7000 | Pause before a hint, afterwards |
| `nextWordMs` | 2600 | Wait after a finished word |

## Games

- [Number Words](../../number-words/) (reference game): one … ten.

## Ideas

Colours (red, blue, green, …, with a colour swatch), animals (cat, dog, cow, pig, hen, …), family (mum, dad, baby, …).
