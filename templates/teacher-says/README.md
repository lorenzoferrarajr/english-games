# Teacher Says

## Goal

Understand instructions (verbs and short commands) by **doing** them: total physical response on a tablet. The child hears "Open the book!" and opens the book.

## Rules

- A round asks every action of the set once, in a new random order.
- The teacher (🧑‍🏫) says the instruction once; it is also written. Tap 🔊 to hear it again.
- The board shows a few pictures (4 by default), each in its **before** state: a closed book, an empty star, a child standing next to a chair. One of them is the picture the instruction is about.
- **Wrong picture:** touching another picture is a mistake: a gentle "oops" and a wobble. Nothing is lost; the child tries again.
- **Right picture:** touching it chooses it (a coloured border). Then the child does the action:
  - **tap:** done at once;
  - **swipe** (`up`, `down`, `left`, `right`): move the finger that way, by about 40% of the picture's size. The picture changes as the finger moves; a swipe that stops half way goes back;
  - **rub:** move the finger back and forth over the picture (about 2.5 picture sizes of finger travel). The picture fills in as the child rubs and keeps what is done if the finger lifts.
- While the action is not started, a hand (👆 👇 👈) shows how to do it. It only appears on the picture the child has already chosen, so it never gives the answer away.
- **Done:** the picture turns into the action ("before" → "done"), a success sound, praise, a small celebration, one more progress dot.
- On a keyboard, Enter on the right picture does the action at once.

## Gameplay

1. **Start screen:** all the actions, drawn as they are done, with their words. Tap one to hear it. ▶ starts the round.
2. **Question:** the teacher, 🔊 and the written instruction at the top; the pictures below. Choose the picture, then do the action.
3. **End screen:** a cup, stars, celebration, "Play again", and a button back to the start screen.

## Content

`game.js` calls `Templates.teacherSays({ … })` with:

| Field | | What it is |
| --- | --- | --- |
| `title` | required | Heading of the start screen (HTML) |
| `words` | required | `[{ word, say, before, picture, gesture }]`, 6–12 actions. `word`: the word taught, shown on the start screen (at most 9 letters, it must fit in capitals). `say` (optional, default `word`): the instruction, spoken and written, lowercase, about 20 letters at most ("colour the star!"). `before`: the picture before the action. `picture`: the same scene with the action done. `gesture`: `"tap"` (default), `"up"`, `"down"`, `"left"`, `"right"` or `"rub"`. |
| `teacher` | optional | Who gives the instructions (emoji). Default 🧑‍🏫. |
| `backButton` | optional | `{ picture, label }`: the end screen button back to the start screen. Default: the first action's picture. |
| `endPicture`, `endTitle`, `endSpeech`, `confetti` | optional | As in Listen and Find. Defaults: ★, "Well done!", "Well done! You did it!", stars. |

Every **before** picture must clearly be different from the others, and must not already show the action: the child finds the right one by understanding the instruction. When two actions share an object (open / close the book; sit down / stand up), one's before is the other's done picture. Pictures are SVG drawings or emoji, drawn in the same 100×100 box so that the before and done pictures line up.

## Settings

| Setting | Default | |
| --- | --- | --- |
| `choices` | 4 | Pictures on the board (4 fit in a row on a landscape tablet, 2×2 in portrait) |
| `swipe` | 0.4 | Length of a swipe, as a fraction of the picture's size |
| `rub` | 2.5 | Finger travel needed for a rub, in picture sizes |
| `nextMs` | 2200 | Minimum wait after a done action. The next question also waits for speech to finish. |

## Games

- [Teacher Says](../../actions-teacher-says/) (reference game): 12 classroom actions, with the drawings in `shared/actions/actions.js`.

## Ideas

Morning routine (wash, brush your teeth, get dressed), playground actions (jump, run, climb), kitchen verbs (pour, mix, cut), feelings with a face that changes.
