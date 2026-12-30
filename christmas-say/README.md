# Say the Christmas Words

The snowman shows a Christmas picture and says it; the child says it too, into the microphone. The lines get longer during a round: "Bell." → "A bell." → "I can see a bell." **Experimental** (speech recognition).

**Words:** bell, star, Christmas tree, Christmas ball, lights, stocking, Christmas card, candy cane, holly, pine cone, reindeer, Santa Claus
**Lines:** *word* (4 turns) · a *word* (4 turns) · I can see a *word*. (4 turns). Every word comes up once per round. Lights and holly take "some" ("I can see some lights."), and Santa Claus takes no article ("I can see Santa Claus.").

**Template:** [Repeat After Me](../templates/repeat-after-me/)

## How to play

1. **Start screen:** the snowman's "Repeat after me!" and the 12 pictures; tap them to hear them. Press ▶.
2. The snowman shows a picture and says it (the very first time: "Repeat after me! Bell."). The line is also written, with the Christmas word underlined. Tap the snowman to hear it again.
3. Tap 🎤 after the game speaks. When it turns green, say the same thing. The game checks the answer automatically. The Christmas word must be heard ("a", "some" and "I can see" are not checked, because recognisers often drop small words). What the microphone heard is written under it.
4. If the snowman says "Try again!", tap it to replay the line.
5. Each round has 12 turns and ends with a celebration.

## Speech recognition

This game uses the browser's speech recognition, which needs the internet and may send the child's voice to Apple or Google. The browser asks for permission to use the microphone. It checks that the words were understood, not the accent.

- Works in Chrome (Android, computers) and Safari on iPad (Siri and Dictation on). Not in Firefox.
- Needs **https or localhost**. To test on a tablet: `python3 serve.py --https`, open the https address it prints and accept the certificate warning once.
- Without speech recognition (or if it fails), the 🎤 becomes 👍: a grown-up listens and taps it when the child has said the line.
