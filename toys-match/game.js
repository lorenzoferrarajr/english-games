// Toy Match: Connect the Pairs.
Templates.connectThePairs({
  title: "toy match",
  words: Christmas.moreWords,
  picture: (item) => ({ html: item.picture, label: "picture of " + item.word }),
  demo: Christmas.moreWords.find((item) => item.word === "kite"),
  perBoard: 5,
  confetti: Christmas.confetti,
});
