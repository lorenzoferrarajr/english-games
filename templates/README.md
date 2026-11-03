# Game templates

A **game template** is a kind of game, independent of what it teaches. It fixes three things:

- **Goal:** what the child learns by playing it (for example: recognise new words when they hear them, or learn how words are written).
- **Rules:** what makes an answer right or wrong, what happens then, how a round is built and when it ends.
- **Gameplay:** what the child sees and does: the screens, what to tap or drag, the hints.

Everything else is **content**, and changes from game to game: the word set, the pictures, the theme (colours, background, confetti), the praise and end phrases, and a few numbers the template lets you tune (how many times each word is asked, how many cards swap, …).

So a new game can often be made by picking a template and giving it new content: "Listen and Find" with farm animals, "Spell the Word" with colours, "Hidden Cards" with fruits.

## The templates

| Template | Goal | The child… | Games |
| --- | --- | --- | --- |
| [Listen and Find](listen-and-find.md) | Recognise spoken words | hears a word and taps the right picture | [Halloween](../halloween-words/) |
| [Spell the Word](spell-the-word.md) | Learn how words are written | hears a word and builds it from letter tiles | [Number Words](../number-words/) |
| [Hidden Cards](hidden-cards.md) | Recognise spoken words, and remember | hears a word and finds its card among face-down cards | [Halloween Memory](../halloween-memory/) |
| [Connect the Pairs](connect-the-pairs.md) | Link a written word to its meaning | draws a line from each word to its picture | [Count and Match](../count-and-match/) |

## Rules every template follows

These come from [AGENTS.md](../AGENTS.md) and are not repeated in each template:

- A ▶ button starts the round (it also unlocks audio on tablets). Before it, the child can look at the words and tap them to hear them.
- Every word is spoken: when it is asked, when it is answered right, and whenever its picture or card is tapped outside the game.
- A word on screen is also written (UPPERCASE or lowercase, from Settings).
- **Right answer:** a happy sound, the word said again, one more progress dot; praise ("Well done!", "Great job!", …) and a small celebration for each finished question or board.
- **Wrong answer:** a gentle "oops" sound and a wobble. Nothing is lost; the child tries again.
- **Pause:** if the child does nothing for a while, the word is said again (and, in most templates, a hint is shown).
- No timers, no lives, no score other than the stars at the end.
- A round takes 1–3 minutes, asks every word of the set, in a new random order each time, and ends with a celebration screen and a "Play again" button.

## Writing a template

Each template file has the same sections:

1. **Goal**
2. **Rules**: the fixed behaviour.
3. **Gameplay**: screens and interaction, step by step.
4. **Content**: what a game must provide, with limits (how many words, how long, what kind of picture).
5. **Settings**: numbers a game may tune, with the reference game's values.
6. **Games**: the games that use it. The first one is the **reference game**.
7. **Ideas**: word sets that would work well.

## Making a game from a template

1. Pick a template and check that your word set fits its **Content** limits.
2. Copy the reference game's folder to a new `kebab-case` folder.
3. Change only the content and the settings: the word list at the top of `game.js`, the pictures, the theme in `style.css`, titles and texts. If you need to change a rule or the gameplay, it is a new template (or a change to this one: update the file and every game that uses it).
4. In the new game's `README.md`, name its template: `**Template:** [Listen and Find](../templates/listen-and-find.md)`.
5. Add the game to the template's **Games** list, and finish the checklist in [AGENTS.md](../AGENTS.md).

When a template has two or more games, its code can move to `shared/` (as the AGENTS.md rule for shared code says), so that each game only provides its content.
