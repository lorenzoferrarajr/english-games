// Christmas Match: Connect the Pairs.
Templates.connectThePairs({
  title: "christmas match",
  words: Christmas.words,
  picture: (item) => ({ html: item.picture, label: "picture of " + item.word }),
  demo: Christmas.words[0],
  perBoard: 4,
  confetti: Christmas.confetti,
});
