// Count and Match: a "Connect the Pairs" game (../templates/connect-the-pairs/).
// This file is only the content: the numbers 1-10, their colours and the things to count.
(function () {
  "use strict";

  const NUMBERS = [
    { n: 1, word: "one", color: "#ef4f55" },
    { n: 2, word: "two", color: "#f57a1f" },
    { n: 3, word: "three", color: "#d99000" },
    { n: 4, word: "four", color: "#2faf5f" },
    { n: 5, word: "five", color: "#16a395" },
    { n: 6, word: "six", color: "#2f8cf0" },
    { n: 7, word: "seven", color: "#5b5ef0" },
    { n: 8, word: "eight", color: "#9a4cf5" },
    { n: 9, word: "nine", color: "#ea4aa8" },
    { n: 10, word: "ten", color: "#8a5a3c" },
  ];
  const OBJECTS = ["🍎", "🐟", "🐞", "⭐", "🎈", "🐥", "🌸", "🍓", "🚗", "🦋", "🐸", "🍌", "⚽", "🐶"];

  let emojis = []; // a different thing on each card of a board

  Templates.connectThePairs({
    title: "Count and Match",
    words: NUMBERS,
    // A card with that many things to count
    picture(item, i) {
      if (i === 0) emojis = Kit.shuffle(OBJECTS);
      return {
        html: `<span>${emojis[i]}</span>`.repeat(item.n),
        label: item.n + " " + emojis[i],
      };
    },
    demo: { word: "two", picture: "<span>🐥</span><span>🐥</span>" },
    perBoard: 5, // 10 numbers = 2 boards of 5
  });
})();
