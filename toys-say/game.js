// Say the Toy Words: a "Repeat After Me" game (../templates/repeat-after-me/).
// This file is only the content: the words, the pictures and the lines to repeat.
// The drawings come from ../shared/christmas/things.js.
(function () {
  "use strict";

  // Other spellings speech recognition may write (plurals with -s are always accepted)
  const HEARD = {
    marbles: ["marble"],
    "building blocks": ["building block"],
    "toy car": ["toycar"],
    "video game": ["videogame"],
    kite: ["kyte"],
    ball: ["bowl", "bawl"],
    doll: ["dol"],
    "teddy bear": ["teddybear", "teddy bare"],
  };
  // Said instead of "a": "some marbles"
  const ARTICLE = {
    marbles: "some",
    "building blocks": "some",
  };

  Templates.repeatAfterMe({
    title: "say the toy words",
    slots: {
      thing: Christmas.moreWords.map((item) => ({ ...item, heard: HEARD[item.word] || [], article: ARTICLE[item.word] })),
    },
    picture: (choice) => choice.thing.picture,
    // Longer and longer: the word, then with "a", then a sentence. 10 turns: every word once.
    lines: [
      { say: "{thing}", count: 3 },
      { say: "{a} {thing}", count: 3 },
      { say: "i can see {a} {thing}", count: 4 },
    ],
    teacher: "⛄",
    endPicture: Christmas.moreWords.find((item) => item.word === "present").picture,
    endSpeech: ["Well done!", "You can speak English!"],
    confetti: Christmas.confetti,
  });
})();
