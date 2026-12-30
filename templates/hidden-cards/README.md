# Hidden Cards

## Goal

Recognise spoken words and remember where things are: the words are first seen and heard, then hidden, and the child has to find the one the voice asks for.

## Rules

- A round uses one card per word. Each card is found once; the round ends when all are found.
- Each turn asks for a card not found yet, and **different from the card asked last turn** (right or wrong), unless only one is left.
- **Right card:** it flips face up, the child hears praise, and the card disappears.
- **Wrong card:** it flips face up, then turns back over. The next turn asks for a different card.
- **No hints:** cards never glow or give themselves away.
- Taps are ignored while cards are flipping, swapping or celebrating.

## Gameplay

1. **Start:** all the cards face up, in random places, each with its picture and written name. Tap a card to hear it. ▶ starts the round.
2. The cards flip face down one after another, then a few pairs of cards **swap places** with a sliding animation the child can follow.
3. **Turn:** the voice says a word, also written in the speech bubble; a 🔊 button repeats it. The child taps a face-down card.
4. **End screen:** a cup, stars, celebration, end phrase, "Play again" (which shows the cards face up again).

## Content

`game.js` calls `Templates.hiddenCards({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading shown before playing (HTML) |
| `words` | required | `[{ word, picture }]`: 6–12 words, each with a picture different enough to remember. For larger sets, use fewer swaps and check that three rows fit on a tablet. `picture` is an SVG drawing or an emoji, recognisable at card size. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in Listen and Find. Defaults: ★, "Well done!", "Well done! You did it!", stars. |

The card back uses the theme's `--accent` colour; the cards are laid out 4 per row (Toy Memory sets 5 per row in its `style.css`).

## Settings

| Setting | Default | |
| --- | --- | --- |
| `swaps` | 3 | Pairs of cards that swap places after flipping. The main difficulty setting: 0 is a pure memory game, more swaps make the child follow the cards with their eyes. |
| `distinctSwaps` | false | Use each card in at most one swap. Caps the number of swaps at the number of complete pairs on the board. |
| `showWrongMs` | 1500 | Time a wrong card stays face up |
| `nextMs` | 1600 | Shortest wait after a right card (it also always waits for the praise to finish) |

## Games

- [Halloween Memory](../../halloween-memory/) (reference game), invented by Flora, 6 years old, from Italy: ghost, bat, pumpkin, witch, cat, skeleton, monster, spider.
- [Shape Memory](../../shape-memory/): circle, triangle, square, rectangle, oval, diamond, star, heart.
- [Classroom Memory](../../classroom-memory/): 12 classroom objects, with eight cards swapping in four distinct pairs.
- [Action Memory](../../actions-memory/): 12 classroom actions, with eight cards swapping in four distinct pairs.
- [Christmas Memory](../../christmas-memory/): 12 Christmas words, with eight cards swapping in four distinct pairs.
- [Toy Memory](../../toys-memory/): 10 presents and toys, in two rows of five, with eight cards swapping in four distinct pairs.

## Ideas

Fruit, farm animals, toys, sea animals.
