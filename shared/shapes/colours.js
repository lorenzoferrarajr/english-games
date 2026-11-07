// Colours: the colour words of the shape games, and a paint splat drawing of each
// (a splat, not a circle, so a colour never looks like a shape).
//   { word, fill, line, color, heard, svg }
//   fill, line: to draw a shape in this colour (SHAPES[i].draw(fill, line))
//   color: a strong version for lines and underlines
//   heard: other ways speech recognition may write the word ("read" for "red")
// All drawings use a 100x100 viewBox.
window.COLOURS = (function () {
  "use strict";

  const splat = (fill, line) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <g fill="${fill}" stroke="${line}" stroke-width="3.5" stroke-linejoin="round">
      <path d="M50 12 C60 12 61 24 70 22 C81 20 87 30 82 40 C78 47 89 52 86 61 C83 71 73 70 69 78
               C65 87 55 89 50 82 C45 89 33 87 30 78 C27 70 16 70 14 61 C11 52 22 47 18 40
               C13 30 20 20 30 22 C39 24 40 12 50 12 Z"/>
      <circle cx="89" cy="20" r="5"/>
      <circle cx="11" cy="84" r="6"/>
      <circle cx="88" cy="86" r="3.5"/>
    </g>
    <ellipse cx="38" cy="36" rx="9" ry="5" fill="#fff" opacity="0.45" transform="rotate(-30 38 36)"/>
  </svg>`;

  const colours = [
    { word: "red", fill: "#ff5a5f", line: "#c43238", color: "#ef4f55", heard: ["read", "bread"] },
    { word: "blue", fill: "#4aa3ff", line: "#1f6fc4", color: "#2f8cf0", heard: ["blew"] },
    { word: "green", fill: "#4cc777", line: "#1f8a47", color: "#2faf5f", heard: [] },
    { word: "yellow", fill: "#ffd23f", line: "#c98f00", color: "#e0a800", heard: ["hello"] },
    { word: "orange", fill: "#ff9a4a", line: "#c45a0c", color: "#f57a1f", heard: [] },
    { word: "purple", fill: "#b07bff", line: "#7434c9", color: "#9a4cf5", heard: [] },
  ];
  colours.forEach((c) => {
    c.svg = splat(c.fill, c.line);
  });
  return colours;
})();
