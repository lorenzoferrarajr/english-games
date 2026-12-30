# Spell the Word

## Goal

Learn how words are written: hear a word, see what it means, and build it letter by letter.

## Rules

- A round asks every word of the set once, in random order.
- The word is shown as a row of **empty boxes**, one per letter. Spaces and hyphens are already in place.
- The letter tiles are exactly the letters of the word, shuffled so they are never already in the right order.
- Letters are placed **in order**, left to right; the next box is marked.
- **Right tile:** it moves into the box (pop sound). When the last letter is placed, the child hears praise and the next word comes.
- **Wrong tile:** it wobbles. No hints: the right tile never shows itself.
- The round ends when every word has been built.

## Gameplay

1. **Learn screen:** a card for every word, with its picture and the written word. Tap one to hear it. ▶ starts the round.
2. **Game screen:** the picture at the top (tap it to hear the word again), the empty boxes in the middle, the letter tiles below. The word is said when it appears. The child taps the tiles.
3. **End screen:** a cup, stars, celebration, "Play again". A button goes back to the learn screen.

## Content

`game.js` calls `Templates.spellTheWord({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the learn screen (HTML), e.g. `"1 2 3 <span>one two three</span>"` (the `<span>` is a smaller second line) |
| `words` | required | `[{ word, label, color }]`: 6–12 entries using lowercase a–z, with optional spaces and hyphens between parts. Repeated letters are fine, either copy is accepted. `label` is shown big on the learn card and in the game (Number Words: a numeral; Classroom Spelling: an SVG picture). `color` colours text labels. Other fields are passed on to `clue`. |
| `clue(item)` | optional | Returns HTML shown next to the label: something that shows the meaning without giving the spelling away. Number Words shows that many things to count (`<span class="obj">🍎</span>` × n). |
| `backButton` | optional | `{ picture, label }`: the end screen button back to the learn screen. Number Words: `"1 2 3"`. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in Listen and Find. Defaults: ★, "Well done!", "Well done! You did it!", stars. |

For longer words, size the boxes and tiles in the game's stylesheet. Check that every box fits in a single row and all tiles stay on screen, including when the tiles wrap on a portrait tablet. A game can change the tile colours with the CSS variables `--tile` and `--tile-shadow`.

## Settings

| Setting | Default | |
| --- | --- | --- |
| `nextWordMs` | 2600 | Minimum wait after a finished word. The next word also waits for speech to finish. |

## Games

- [Number Words](../../number-words/) (reference game): one … ten.
- [Classroom Spelling](../../classroom-spelling/): 12 classroom objects, including names with spaces and a hyphen.
- [Action Spelling](../../actions-spelling/): 12 classroom actions, including "sit down", "stand up" and "be quiet".
- [Christmas Spelling](../../christmas-spelling/): 12 Christmas words, up to "christmas tree" (13 letters).
- [Toy Spelling](../../toys-spelling/): 10 presents and toys, up to "building blocks" (14 letters).

## Ideas

Colours (red, blue, green, …, with a colour swatch), animals (cat, dog, cow, pig, hen, …), family (mum, dad, baby, …).
