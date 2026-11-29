# What Shape Is It? (speak)

The voice version of [What Shape Is It?](../what-shape/): the owl asks "What shape is it?" and the child **says** the answer, "It's a red circle.", into the microphone. **Experimental.**

**Question:** What shape is it?
**Answer:** It's a (an) *colour* *shape*.
**Words:** red, blue, green, yellow, orange, purple · circle, triangle, square, rectangle, oval, diamond, star, heart

**Template:** [Ask and Answer](../templates/ask-and-answer/), with `answerBy: "voice"`

## How to play

1. **Start screen:** as in What Shape Is It?. Press ▶.
2. The owl shows a shape and asks "What shape is it?".
3. Tap 🎤 after the game speaks. When it turns green, say the answer. The game checks it automatically. The colour and the shape must both be right: "It's a red circle", "It is a red circle" and "red circle" are all fine. What the microphone heard is written under it.
4. Not understood: "Try again!" (the parts that were right are filled in; the answer is never said). Keep trying with the microphone: there are no tiles in this version, unless the microphone can't be used at all.
5. Each round has 8 questions and ends with a celebration.

## Speech recognition

This version uses the browser's speech recognition, which needs the internet and may send the child's voice to Apple or Google. The browser asks for permission to use the microphone.

- Works in Chrome (Android, computers) and Safari on iPad (Siri and Dictation on). Not in Firefox.
- Needs **https or localhost**. To test on a tablet: `python3 serve.py --https`, open the https address it prints and accept the certificate warning once.
- Without speech recognition (or if it fails), the game uses tiles, like What Shape Is It?.
