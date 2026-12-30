# Listen and Find

## Goal

Recognise new words when they are spoken: hear a word, find its picture.

## Rules

- A round asks every word of the set a fixed number of times (*times each*), in random order, never the same word twice in a row.
- Every question shows **all** the pictures. They change places after every question, so the child has to listen, not remember where a picture was.
- **Right picture:** it cheers, the others fade, the child hears praise, next question.
- **Wrong picture:** it wobbles. Tap 🔊 to hear the word again. No hints: the right picture never shows itself.
- The round ends when every question has been answered right.

## Gameplay

1. **Learn screen:** all the pictures with their names. Tap one to hear it. ▶ starts the round.
2. **Game screen:** a speech bubble with the written word, a 🔊 button to hear it again, and the pictures in a grid. The word is said when the question appears. The child taps a picture.
3. **End screen:** a cup, stars, celebration, end phrase, "Play again". A button goes back to the learn screen.

## Content

`game.js` calls `Templates.listenAndFind({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the learn screen (HTML), e.g. `"Halloween!"` |
| `words` | required | `[{ word, picture }]`: 6–12 concrete nouns, lowercase, easy to picture and clearly different from each other when spoken (avoid near-homophones like "bat" and "bag" in the same set). Sets of 11–12 may need smaller cards to fit three rows. `picture` is an SVG drawing or an emoji, recognisable without the word. |
| `backButton` | optional | `{ picture, label }`: the end screen button back to the learn screen (picture: SVG or text; label: for screen readers). Default: the first word's picture. |
| `endPicture` | optional | SVG or emoji emblem on the cup. Default ★. |
| `endTitle` | optional | Heading of the end screen. Default "Well done!". |
| `endSpeech` | optional | Phrases said at the end. Default `["Well done! You did it!"]`. |
| `confetti` | optional | Emoji for the celebrations. Default: stars. |

All the pictures must fit on one screen, without scrolling, on a 1024×768 tablet. The theme (background, colours) comes from the page's stylesheets.

## Settings

Optional fields, with their defaults:

| Setting | Default | |
| --- | --- | --- |
| `timesEach` | 2 | Times each word is asked (8 words → 16 questions). Keep a round between about 10 and 20 questions. |
| `nextMs` | 2200 | Minimum wait after a right answer. The next question also waits for speech to finish. |

## Games

- [Halloween](../../halloween-words/) (reference game): ghost, bat, pumpkin, witch, cat, skeleton, monster, spider.
- [Shapes](../../shapes/): circle, triangle, square, rectangle, oval, diamond, star, heart.
- [Classroom Words](../../classroom-words/): 12 classroom objects, each asked once per round.
- [Action Words](../../actions-words/): 12 classroom actions (verbs), drawn as a child doing them, each asked once per round.
- [Christmas Words](../../christmas-words/): 12 Christmas words, each asked once per round.
- [Toy Words](../../toys-words/): 10 presents and toys, each asked once per round.

## Ideas

Farm animals, fruit, clothes, toys, vehicles, body parts (with a drawing of a child), weather.
