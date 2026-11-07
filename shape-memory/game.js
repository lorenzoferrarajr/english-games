// Shape Memory: a "Hidden Cards" game (../templates/hidden-cards/).
// This file is only the content: words, pictures and texts.
// The shapes and their drawings are in ../shared/shapes/shapes.js (window.SHAPES).
(function () {
  "use strict";

  Templates.hiddenCards({
    title: "Shape Memory",
    words: SHAPES.map((s) => ({ word: s.word, picture: s.svg })),
    endPicture: SHAPES.find((s) => s.word === "star").svg,
    endSpeech: ["Well done!", "You know your shapes!"],
    confetti: ["⭐", "❤️", "🔷", "🔺", "🟠", "🟩", "✨"],
    swaps: 3, // how many pairs of cards swap places after they flip
  });
})();
