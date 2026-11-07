// Say the Shapes: a "Repeat After Me" game (../templates/repeat-after-me/).
// This file is only the content: the words, the pictures and the lines to repeat.
// Shapes and colours come from ../shared/shapes/shapes.js and colours.js.
(function () {
  "use strict";

  const NEUTRAL = { fill: "#ecebf3", line: "#6d6a8c" }; // shape cards on the start screen

  Templates.repeatAfterMe({
    title: "Say the Shapes",
    slots: {
      colour: COLOURS.map((c) => ({ word: c.word, picture: c.svg, color: c.color, heard: c.heard, c })),
      shape: SHAPES.map((s) => ({
        word: s.word,
        picture: s.draw(NEUTRAL.fill, NEUTRAL.line),
        heard: s.word === "heart" ? ["hart"] : [],
        s,
      })),
    },
    // The shape, in its colour
    picture: (choice) => choice.shape.s.draw(choice.colour.c.fill, choice.colour.c.line),
    // Longer and longer: a word, then a phrase, then the sentence of What Shape Is It?
    lines: [
      { say: "{shape}", count: 3 },
      { say: "{a} {colour} {shape}", count: 3 },
      { say: "it's {a} {colour} {shape}", count: 2 },
    ],
    teacher: "🦜",
    endPicture: SHAPES.find((s) => s.word === "star").svg,
    endSpeech: ["Well done!", "You can speak English!"],
    confetti: ["⭐", "❤️", "🔷", "🔺", "🟠", "🟩", "✨"],
  });
})();
