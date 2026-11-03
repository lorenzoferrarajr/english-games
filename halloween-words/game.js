// Halloween Words: a "Listen and Find" game (../templates/listen-and-find/).
// This file is only the content: words, pictures and texts.
// The characters and their drawings are in ../shared/halloween/characters.js (window.CHARACTERS).
(function () {
  "use strict";

  const svgOf = (word) => CHARACTERS.find((c) => c.word === word).svg;

  Templates.listenAndFind({
    title: "Halloween!",
    words: CHARACTERS.map((c) => ({ word: c.word, picture: c.svg })),
    backButton: { picture: svgOf("ghost"), label: "Back to the pictures" },
    endPicture: svgOf("pumpkin"),
    endTitle: "Happy Halloween!",
    endSpeech: ["Well done!", "Happy Halloween!"],
    confetti: ["🎃", "🦇", "👻", "⭐", "🍬", "✨"],
    timesEach: 2, // 8 words x 2 = 16 questions
  });
})();
