// Classroom Spelling: Spell the Word.
Templates.spellTheWord({
  title: "classroom spelling",
  words: Classroom.words.map((item) => ({ ...item, label: item.picture })),
  confetti: Classroom.confetti,
});
