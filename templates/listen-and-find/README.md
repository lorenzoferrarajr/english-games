# Listen and Find

## Goal

Recognise new words when they are spoken: hear a word, find its picture.

## Rules

- A round asks every word of the set a fixed number of times (*times each*), in random order, never the same word twice in a row.
- Every question shows **all** the pictures. They change places after every question, so the child has to listen, not remember where a picture was.
- **Right picture:** it cheers, the others fade, the word is said with praise, next question.
- **Wrong picture:** it wobbles and the word is said again. After two wrong taps on the same question, the right picture glows.
- **Pause:** the word is said again; after the second pause on the same question, the right picture also glows.
- The round ends when every question has been answered right.

## Gameplay

1. **Learn screen:** all the pictures with their names. Tap one to hear it. ▶ starts the round.
2. **Game screen:** a speech bubble with the written word, a 🔊 button to hear it again, and the pictures in a grid. The word is said when the question appears. The child taps a picture.
3. **End screen:** stars, celebration, end phrase, "Play again". A button goes back to the learn screen.

## Content

`game.js` calls `Templates.listenAndFind({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the learn screen (HTML), e.g. `"Halloween!"` |
| `words` | required | `[{ word, picture }]`: 6–10 concrete nouns, lowercase, easy to picture and clearly different from each other when spoken (avoid near-homophones like "bat" and "bag" in the same set). `picture` is an SVG drawing or an emoji, recognisable without the word. |
| `backButton` | optional | `{ picture, label }`: the end screen button back to the learn screen (picture: SVG or text; label: for screen readers). Default: the first word's picture. |
| `endPicture` | optional | SVG or emoji on the end screen. Default 🏆. |
| `endTitle` | optional | Heading of the end screen. Default "Well done!". |
| `endSpeech` | optional | Phrases said at the end. Default `["Well done! You did it!"]`. |
| `confetti` | optional | Emoji for the celebrations. Default: stars. |

All the pictures must fit on one screen, without scrolling, on a 1024×768 tablet. The theme (background, colours) comes from the page's stylesheets.

## Settings

Optional fields, with their defaults:

| Setting | Default | |
| --- | --- | --- |
| `timesEach` | 2 | Times each word is asked (8 words → 16 questions). Keep a round between about 10 and 20 questions. |
| `firstHintMs` | 5000 | Pause before the word is said again, first question |
| `hintMs` | 7000 | Pause before the word is said again, afterwards |
| `nextMs` | 2200 | Wait after a right answer |

## Games

- [Halloween](../../halloween-words/) (reference game): ghost, bat, pumpkin, witch, cat, skeleton, monster, spider.
- [Shapes](../../shapes/): circle, triangle, square, rectangle, oval, diamond, star, heart.

## Ideas

Farm animals, fruit, clothes, toys, vehicles, body parts (with a drawing of a child), weather.
