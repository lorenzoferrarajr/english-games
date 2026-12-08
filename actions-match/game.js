// Action Match: Connect the Pairs.
Templates.connectThePairs({
  title: "action match",
  words: Actions.words,
  picture: (item) => ({ html: item.picture, label: "picture of " + item.word }),
  demo: Actions.words.find((item) => item.word === "open"),
  perBoard: 4,
  confetti: Actions.confetti,
});
