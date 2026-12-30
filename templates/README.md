# Game templates

A **game template** is a kind of game, independent of what it teaches. It fixes three things:

- **Goal:** what the child learns by playing it (for example: recognise new words when they hear them, or learn how words are written).
- **Rules:** what makes an answer right or wrong, what happens then, how a round is built and when it ends.
- **Gameplay:** what the child sees and does: the screens, what to tap or drag.

A template is also **code**: it draws the screens and runs the game. Everything else is **content**, and changes from game to game: the word set, the pictures, the theme (colours, background, confetti), the titles, the praise and end phrases, and a few numbers the template lets you tune (how many times each word is asked, how many cards swap, …).

So a new game is made by picking a template and giving it new content: "Listen and Find" with farm animals, "Spell the Word" with colours, "Hidden Cards" with fruits. The game itself is a few lines of data.

## The templates

| Template | Goal | The child… | Games |
| --- | --- | --- | --- |
| [Listen and Find](listen-and-find/) | Recognise spoken words | hears a word and taps the right picture | [Halloween](../halloween-words/), [Shapes](../shapes/), [Classroom Words](../classroom-words/), [Action Words](../actions-words/), [Christmas Words](../christmas-words/), [Toy Words](../toys-words/) |
| [Listen and Read](listen-and-read/) | Match spoken words to their spelling | hears a word and taps the right written card | [Classroom Listen and Read](../classroom-listen-and-read/), [Listen and Read Numbers](../number-listen-and-read/), [Listen and Read Actions](../actions-listen-and-read/), [Christmas Listen and Read](../christmas-listen-and-read/), [Listen and Read Toys](../toys-listen-and-read/) |
| [Spell the Word](spell-the-word/) | Learn how words are written | hears a word and builds it from letter tiles | [Number Words](../number-words/), [Classroom Spelling](../classroom-spelling/), [Action Spelling](../actions-spelling/), [Christmas Spelling](../christmas-spelling/), [Toy Spelling](../toys-spelling/) |
| [Hidden Cards](hidden-cards/) | Recognise spoken words, and remember | hears a word and finds its card among face-down cards | [Halloween Memory](../halloween-memory/), [Shape Memory](../shape-memory/), [Classroom Memory](../classroom-memory/), [Action Memory](../actions-memory/), [Christmas Memory](../christmas-memory/), [Toy Memory](../toys-memory/) |
| [Connect the Pairs](connect-the-pairs/) | Link a written word to its meaning | draws a line from each word to its picture | [Count and Match](../count-and-match/), [Shape Match](../shape-match/), [Classroom Match](../classroom-match/), [Action Match](../actions-match/), [Christmas Match](../christmas-match/), [Toy Match](../toys-match/) |
| [Teacher Says](teacher-says/) | Understand instructions by doing them | hears "Open the book!" and does it on the right picture: taps, swipes or rubs it | [Teacher Says](../actions-teacher-says/) |
| [Ask and Answer](ask-and-answer/) | Ask and answer questions with a sentence | hears a question about a picture and answers "It's a red circle" with word tiles, or out loud | [What Shape Is It?](../what-shape/), [(speak)](../what-shape-voice/) |
| [Repeat After Me](repeat-after-me/) | Say words and sentences out loud | hears a line about a picture ("A red circle.") and says it into the microphone | [Say the Shapes](../say-the-shapes/), [Say the Christmas Words](../christmas-say/), [Say the Toy Words](../toys-say/) |

## What is in a template, what is in a game

```
templates/listen-and-find/
├── README.md        # goal, rules, gameplay, content, settings, games (see below)
├── template.js      # the code: Templates.listenAndFind(content) draws the screens and runs the game
└── template.css     # the layout of its screens

halloween-words/     # a game made from it
├── index.html       # the page: title, theme, top bar, information panel, which files to load
├── game.js          # the content: Templates.listenAndFind({ title, words, … })
├── style.css        # optional: the game's own colours or decorations
└── README.md        # what it teaches, the word list, its template
```

The game's `index.html` loads, in this order:

- `<head>`: `../shared/settings.js`, `../shared/base.css`, a theme if any (`../shared/halloween/theme.css`), `../templates/<name>/template.css`, the game's `style.css` if any.
- End of `<body>`: `../shared/kit.js`, `../templates/<name>/template.js`, any shared content (`../shared/halloween/characters.js`), the game's `game.js`, then its `recordings.js` (the recorded voices, made by `node record.js`).

The page itself only has the parts every game has: the top bar (🏠, progress, 🔊), the `<template id="game-info">` panel, an empty `<main>` that the template fills, and the `#celebrate` layer. A theme can add background markup (the Halloween night sky).

The templates write all their texts in lowercase (the letter case comes from Settings) and use the theme's colours (`--card`, `--card-light`, `--accent`, `--hint`, … from `shared/base.css` or a theme), so the same template works on a light page or on the Halloween night sky.

Every `template.js` also has `Templates.<name>.phrases(game)`: everything the template can say for a game's content, including `Kit.commonPhrases(game)` (praise and the end of a round). `record.js` uses it to record every phrase; anything missing from it is said by the device's voice instead.

## Rules every template follows

These come from [AGENTS.md](../AGENTS.md) and are not repeated in each template:

- A ▶ button starts the round (it also unlocks audio on tablets). Before it, the child can look at the words and tap them to hear them.
- Each prompt is spoken once per turn. The child uses the replay control to hear it again. Tapping a picture or word card on a learn screen says its word.
- A word on screen is also written (UPPERCASE or lowercase, from Settings).
- **Right answer:** a happy sound and one more progress dot. Praise ("Well done!", "Great job!", …) and a small celebration for each finished question or board.
- **Wrong answer:** a gentle "oops" sound and a wobble. Nothing is lost; the child tries again.
- **No hints:** the game never shows or says the right answer (no glowing tiles or pictures).
- Every completed round earns a cup. The homepage reward setting selects a completion cup or three levels. Gold takes zero mistakes, silver takes one or two, and bronze is awarded after three or more. Only incorrect answers count. Empty recordings and speech recognition errors are free retries.
- A round takes 1–3 minutes, asks every word of the set, in a new random order each time, and ends with a celebration screen and a "Play again" button.

## A template's README

Each template's `README.md` has the same sections:

1. **Goal**
2. **Rules**: the fixed behaviour.
3. **Gameplay**: screens and interaction, step by step.
4. **Content**: what a game passes to the template (field by field), with limits (how many words, how long, what kind of picture).
5. **Settings**: optional numbers a game may tune, with their defaults.
6. **Games**: the games that use it. The first one is the **reference game**.
7. **Ideas**: word sets that would work well.

The comment at the top of `template.js` repeats the content fields as an example call.

## Making a game from a template

1. Pick a template and check that your word set fits its **Content** limits.
2. Copy the reference game's folder to a new `kebab-case` folder.
3. In `index.html`, change the title, the information panel and the theme. In `game.js`, change the content. Don't change the template for one game: if you need different rules or gameplay, it is a new template (or a change to this one: update its code, its README and check every game that uses it).
4. In the new game's `README.md`, name its template: `**Template:** [Listen and Find](../templates/listen-and-find/)`.
5. Add the game to the template's **Games** list, and finish the checklist in [AGENTS.md](../AGENTS.md).

## Making a new template

Start from the template closest to what you want. A template is a function `Templates.<name>(content)` in `template.js` that fills `<main>` with its screens and runs the game with `Kit` (speech, sounds, progress, celebrations). Keep everything a game could want to change in the content, with sensible defaults; keep the rules and gameplay in the code. Write its `README.md` with the sections above, make its first game, and add it to the table at the top of this file.

## Stand-alone games

`python3 build.py` (in the repository root) turns every game into a single self-contained HTML file in `dist/`: the shared code, the template and the content are all copied into the page. Such a file works on its own: opened from disk, sent by email, copied to a tablet. See the comment at the top of `build.py`.
