# Connect the Pairs

## Goal

Link a written word to its meaning: read (or hear) a word and connect it to the matching picture.

## Rules

- The words of the set are split into **boards** of a few pairs each. A round shows every word once, in random order; a board ends when all its pairs are connected.
- Words are in one column, pictures in the other, each column shuffled.
- A pair can be made **either way**: by dragging a line from one card to the other, or by tapping one card and then its partner. Either side can be chosen first.
- **Right pair:** a pop, a coloured line joins the two cards and the word is said. Praise, success sound and celebration come once the whole board is complete (not after every pair), then the next board.
- **Wrong pair:** a short red line, both cards wobble, the word stays chosen and is said again. No hints: the right pair never shows itself.
- **Pause:** if a word is chosen, it is said again; otherwise a random word that is still open is chosen, said and nudged.
- The round ends after the last board.

## Gameplay

1. **Start screen:** ▶ and a small animated example of a line being drawn between two cards.
2. **Board:** word cards on the left, picture cards on the right. Tapping a word says it; tapping a picture plays a small animation (in Count and Match, the things hop one by one, like counting).
3. **End screen:** a cup, stars, celebration, "Play again".

## Content

`game.js` calls `Templates.connectThePairs({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the start screen (HTML) |
| `words` | required | `[{ word, color }]`: a set whose size is a multiple of the board size (Count and Match: 10 words, 2 boards of 5). On the board, the words shrink so that the longest word of the set fits its card in capitals (rectangle, 9 letters, fits on every tablet size). `color` is used for the line and the matched card. Other fields are passed on to `picture`. |
| `picture(item, i)` | required | Returns `{ html, label }`: the picture card for a word (`label` is for screen readers). Called for each card of a new board in order, `i = 0` first, so a game can pick a different emoji for every card of a board. The children of `html` hop one by one when the card is tapped; Count and Match returns n `<span>🍎</span>` to count. Each picture must match only one word on the same board. The things are small (sized to count up to ten in rows of five); for one big picture per card, set `--set-size` in the game's `style.css` (Shape Match: `clamp(56px, 13vmin, 110px)`). |
| `demo` | optional | `{ word, picture }`: the example pair on the start screen, with an animated line. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in Listen and Find. Defaults: ★, "Well done!", "Well done! You did it!", stars. |

## Settings

| Setting | Default | |
| --- | --- | --- |
| `perBoard` | 5 | Pairs per board. Boards of 4–6 pairs fit a tablet screen; more make the lines hard to follow. |
| `firstIdleMs` | 5000 | Pause before a word is said again, first board |
| `idleMs` | 9000 | Pause before a word is said again, afterwards |
| `nextBoardMs` | 2600 | Minimum wait after a finished board. The next board also waits for speech to finish. |
| `dragThreshold` | 12 | Pixels a finger must move before it counts as a drag |

## Games

- [Count and Match](../../count-and-match/) (reference game): one … ten.
- [Shape Match](../../shape-match/): circle, triangle, square, rectangle, oval, diamond, star, heart (2 boards of 4, one big shape per card).
- [Classroom Match](../../classroom-match/): 12 classroom objects, on three boards of four.

## Ideas

Colours (word ↔ colour splash), animals (word ↔ animal), opposites (big ↔ small, with pictures).
