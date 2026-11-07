// Shape Match: a "Connect the Pairs" game (../templates/connect-the-pairs/).
// This file is only the content: words, pictures and texts.
// The shapes and their drawings are in ../shared/shapes/shapes.js (window.SHAPES).
(function () {
  "use strict";

  const svgOf = (word) => SHAPES.find((s) => s.word === word).svg;

  Templates.connectThePairs({
    title: "Shape Match",
    words: SHAPES.map((s) => ({ word: s.word, color: s.color, svg: s.svg })),
    // The picture card: the shape itself (it hops when tapped)
    picture: (item) => ({ html: `<span>${item.svg}</span>`, label: item.word }),
    demo: { word: "star", picture: `<span>${svgOf("star")}</span>` },
    endPicture: svgOf("star"),
    endSpeech: ["Well done!", "You know your shapes!"],
    confetti: ["⭐", "❤️", "🔷", "🔺", "🟠", "🟩", "✨"],
    perBoard: 4, // 8 shapes = 2 boards of 4
  });
})();
