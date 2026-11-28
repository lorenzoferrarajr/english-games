# Say the Shapes

The parrot shows a coloured shape and says it; the child says it too, into the microphone. The lines get longer during a round: "Circle." → "A red circle." → "It's a red circle." **Experimental** (speech recognition).

**Words:** red, blue, green, yellow, orange, purple · circle, triangle, square, rectangle, oval, diamond, star, heart
**Lines:** *shape* (3 turns) · a (an) *colour* *shape* (3 turns) · It's a (an) *colour* *shape*. (2 turns)

**Template:** [Repeat After Me](../templates/repeat-after-me/)

## How to play

1. **Start screen:** the parrot's "Repeat after me!" and the colours and shapes; tap them to hear them. Press ▶.
2. The parrot shows a shape and says it (the very first time: "Repeat after me! Circle."). The line is also written; the colour and shape words are underlined. Tap the parrot to hear it again.
3. Hold 🎤 after the game speaks. When it turns green, say the same thing, then let go. The colour and shape words must be heard ("a" and "it's" are not checked, because recognisers often drop them). What the microphone heard is written under it.
4. Not understood: "Try again!" and the parrot says the line again; the words that were heard turn green. No hints beyond the model line, which is the point of the game.
5. Each round has 8 turns and ends with a celebration. It leads into [What Shape Is It? (speak)](../what-shape-voice/), where the child answers "It's a red circle." without hearing it first.

## Speech recognition

This game uses the browser's speech recognition, which needs the internet and may send the child's voice to Apple or Google. The browser asks for permission to use the microphone. It checks that the words were understood, not the accent.

- Works in Chrome (Android, computers) and Safari on iPad (Siri and Dictation on). Not in Firefox.
- Needs **https or localhost**. To test on a tablet: `python3 serve.py --https`, open the https address it prints and accept the certificate warning once.
- Without speech recognition (or if it fails), the 🎤 becomes 👍: a grown-up listens and taps it when the child has said the line.
