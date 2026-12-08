// Action Spelling: Spell the Word.
Templates.spellTheWord({
  title: "action spelling",
  words: Actions.words.map((item) => ({ ...item, label: item.picture })),
  confetti: Actions.confetti,
});
