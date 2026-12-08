// Teacher Says: classroom instructions, acted out on the pictures.
// For each action: the instruction the teacher gives, and how the child does it.
const INSTRUCTIONS = {
  "sit down": { say: "sit down!", gesture: "down" },
  "stand up": { say: "stand up!", gesture: "up" },
  look: { say: "look at the star!", gesture: "tap" },
  listen: { say: "listen!", gesture: "tap" },
  "be quiet": { say: "be quiet!", gesture: "tap" },
  colour: { say: "colour the star!", gesture: "rub" },
  copy: { say: "copy the house!", gesture: "rub" },
  cut: { say: "cut the paper!", gesture: "left" },
  glue: { say: "glue the star!", gesture: "rub" },
  open: { say: "open the book!", gesture: "tap" },
  close: { say: "close the book!", gesture: "tap" },
  write: { say: "write!", gesture: "rub" },
};

Templates.teacherSays({
  title: "teacher says",
  words: Actions.words.map((item) => ({ ...item, ...INSTRUCTIONS[item.word] })),
  confetti: Actions.confetti,
});
