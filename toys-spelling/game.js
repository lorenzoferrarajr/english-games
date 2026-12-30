// Toy Spelling: Spell the Word.
Templates.spellTheWord({
  title: "toy spelling",
  words: Christmas.moreWords.map((item) => ({ ...item, label: item.picture })),
  confetti: Christmas.confetti,
});
