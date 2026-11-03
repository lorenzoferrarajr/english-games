// Number Words: a "Spell the Word" game (../templates/spell-the-word/).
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
  const OBJECTS = ["🍎", "🐟", "🐞", "⭐", "🎈", "🐥", "🌸", "🍓", "🚗", "🦋", "🐸", "🍌"];

  Templates.spellTheWord({
    title: "1 2 3 <span>one two three</span>",
    words: NUMBERS.map((x) => ({ word: x.word, label: String(x.n), color: x.color, n: x.n })),
    // Next to the big number: that many things to count, in rows of five
    clue(item) {
      const emoji = Kit.pick(OBJECTS);
      let html = "";
      for (let i = 0; i < item.n; i++) {
        html += `<span class="obj" style="animation-delay: ${i * 0.07}s">${emoji}</span>`;
      }
      return html;
    },
    backButton: { picture: "1 2 3", label: "Back to the numbers" },
  });
})();
