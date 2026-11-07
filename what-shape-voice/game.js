// What Shape Is It?: an "Ask and Answer" game (../templates/ask-and-answer/).
// This file is only the content: the question, the answer, its words and pictures.
// Shapes and colours come from ../shared/shapes/shapes.js and colours.js.
(function () {
  "use strict";

  const NEUTRAL = { fill: "#ecebf3", line: "#6d6a8c" }; // shape tiles: no colour, so colour is no clue

  Templates.askAndAnswer({
    title: "What Shape Is It?",
    question: "what shape is it?",
    answer: "it's {a} {colour} {shape}",
    slots: {
      colour: COLOURS.map((c) => ({ word: c.word, picture: c.svg, color: c.color, heard: c.heard, c })),
      shape: SHAPES.map((s) => ({
        word: s.word,
        picture: s.draw(NEUTRAL.fill, NEUTRAL.line),
        heard: s.word === "heart" ? ["hart"] : [],
        s,
      })),
    },
    // The shape asked about, in its colour
    picture: (answer) => answer.shape.s.draw(answer.colour.c.fill, answer.colour.c.line),
    example: { colour: "red", shape: "circle" },
    answerBy: "voice", // the child says the answer (speech recognition), tiles as a fallback
    endPicture: SHAPES.find((s) => s.word === "star").svg,
    endSpeech: ["Well done!", "You can answer in English!"],
    confetti: ["⭐", "❤️", "🔷", "🔺", "🟠", "🟩", "✨"],
    questions: 8,
  });
})();
