// Christmas Spelling: Spell the Word.
Templates.spellTheWord({
  title: "christmas spelling",
  words: Christmas.words.map((item) => ({ ...item, label: item.picture })),
  confetti: Christmas.confetti,
});
