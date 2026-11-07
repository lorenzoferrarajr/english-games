// Shapes: a "Listen and Find" game (../templates/listen-and-find/).
// This file is only the content: words, pictures and texts.
// The shapes and their drawings are in ../shared/shapes/shapes.js (window.SHAPES).
(function () {
  "use strict";

  const svgOf = (word) => SHAPES.find((s) => s.word === word).svg;

  Templates.listenAndFind({
    title: "Shapes!",
    words: SHAPES.map((s) => ({ word: s.word, picture: s.svg })),
    backButton: { picture: svgOf("circle"), label: "Back to the shapes" },
    endPicture: svgOf("star"),
    endSpeech: ["Well done!", "You know your shapes!"],
    confetti: ["⭐", "❤️", "🔷", "🔺", "🟠", "🟩", "✨"],
    timesEach: 2, // 8 words x 2 = 16 questions
  });
})();
