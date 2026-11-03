// Halloween Memory: a "Hidden Cards" game (../templates/hidden-cards/),
// invented by Flora, 6 years old, from Italy.
// This file is only the content: words, pictures and texts.
// The characters and their drawings are in ../shared/halloween/characters.js (window.CHARACTERS).
(function () {
  "use strict";

  Templates.hiddenCards({
    title: "Halloween Memory",
    words: CHARACTERS.map((c) => ({ word: c.word, picture: c.svg })),
    endPicture: CHARACTERS.find((c) => c.word === "pumpkin").svg,
    endTitle: "Happy Halloween!",
    endSpeech: ["Well done!", "Happy Halloween!"],
    confetti: ["🎃", "🦇", "👻", "⭐", "🍬", "✨"],
    swaps: 3, // how many pairs of cards swap places after they flip ("shuffle a bit")
  });
})();
