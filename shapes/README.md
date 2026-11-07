# Shapes

A listening game: a voice says the name of a shape and the child taps the matching shape.

**Words:** circle, triangle, square, rectangle, oval, diamond, star, heart

**Template:** [Listen and Find](../templates/listen-and-find/)

## How to play

1. **Learn:** the first screen shows all the shapes with their names. Tap one to hear it.
2. **Play (▶):** the voice says a shape, which is also written in the bubble at the top. Tap the right shape.
   - Tap the orange 🔊 button to hear the word again.
   - A wrong shape just wobbles and the word is said again. After two wrong taps, or a long pause, the right shape glows.
3. Each round asks every shape twice (16 questions), in random order, never the same shape twice in a row.
   The shapes change places after every question, so the child has to listen, not remember positions.

The shapes are drawn as SVG in `../shared/shapes/shapes.js`, shared with Shape Match and Shape Memory. Words are spoken with the browser's speech synthesis (British English voice when available).
