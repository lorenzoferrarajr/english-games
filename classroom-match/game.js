// Classroom Match: Connect the Pairs.
Templates.connectThePairs({
  title: "classroom match",
  words: Classroom.words,
  picture: (item) => ({ html: item.picture, label: "picture of " + item.word }),
  demo: Classroom.words[0],
  perBoard: 4,
  confetti: Classroom.confetti,
});
