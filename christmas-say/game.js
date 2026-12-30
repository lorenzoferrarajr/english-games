// Say the Christmas Words: a "Repeat After Me" game (../templates/repeat-after-me/).
// This file is only the content: the words, the pictures and the lines to repeat.
// The drawings come from ../shared/christmas/things.js.
(function () {
  "use strict";

  // Other spellings speech recognition may write (plurals with -s are always accepted)
  const HEARD = {
    bell: ["belle"],
    "pine cone": ["pinecone"],
    "candy cane": ["candycane"],
    holly: ["hollie"],
    reindeer: ["rain deer", "reindeers"],
    lights: ["light"],
    "santa claus": ["santa clause", "santa claws"],
  };
  // Said instead of "a": "some lights", "Santa Claus"
  const ARTICLE = {
    holly: "some",
    lights: "some",
    "santa claus": "",
  };

  Templates.repeatAfterMe({
    title: "say the christmas words",
    slots: {
      thing: Christmas.words.map((item) => ({ ...item, heard: HEARD[item.word] || [], article: ARTICLE[item.word] })),
    },
    picture: (choice) => choice.thing.picture,
    // Longer and longer: the word, then with "a", then a sentence. 12 turns: every word once.
    lines: [
      { say: "{thing}", count: 4 },
      { say: "{a} {thing}", count: 4 },
      { say: "i can see {a} {thing}", count: 4 },
    ],
    teacher: "⛄",
    endPicture: Christmas.words.find((item) => item.word === "star").picture,
    endSpeech: ["Well done!", "You can speak English!"],
    confetti: Christmas.confetti,
  });
})();
