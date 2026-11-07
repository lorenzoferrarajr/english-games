// Shapes: the words taught by the shape games and a friendly SVG drawing of each.
// All drawings use a 100x100 viewBox. Each shape has its own colour and a small smiling face:
//   { word, color, fill, line, svg }   svg = the shape in its own colours (fill, outline line)
//   draw(fill, line)       the same shape in any colours (What Shape Is It? asks for "a red circle")
// Keep the shapes geometrically clear: the rectangle clearly longer than the square,
// the oval clearly flatter than the circle, the diamond standing on a corner.
window.SHAPES = (function () {
  "use strict";

  const FACE_INK = "#3b3a5c";

  const svg = (inner) =>
    `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${inner}</svg>`;

  // A small face centred on (x, y); s scales it.
  const face = (x, y, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="-9" cy="-4" r="3.6" fill="${FACE_INK}"/>
      <circle cx="9" cy="-4" r="3.6" fill="${FACE_INK}"/>
      <circle cx="-7.8" cy="-5.2" r="1.2" fill="#fff"/>
      <circle cx="10.2" cy="-5.2" r="1.2" fill="#fff"/>
      <circle cx="-16" cy="4" r="3.6" fill="#fff" opacity="0.45"/>
      <circle cx="16" cy="4" r="3.6" fill="#fff" opacity="0.45"/>
      <path d="M-6 4 Q0 10 6 4" fill="none" stroke="${FACE_INK}" stroke-width="2.6" stroke-linecap="round"/>
    </g>`;

  // fill, darker outline
  const style = (fill, line) =>
    `fill="${fill}" stroke="${line}" stroke-width="4" stroke-linejoin="round"`;

  const shapes = [
    {
      word: "circle",
      fill: "#4aa3ff",
      line: "#1f6fc4",
      color: "#2f8cf0",
      draw: (fill, line) =>
        svg(`<circle cx="50" cy="50" r="42" ${style(fill, line)}/>${face(50, 52)}`),
    },
    {
      word: "triangle",
      fill: "#4cc777",
      line: "#1f8a47",
      color: "#2faf5f",
      draw: (fill, line) =>
        svg(`<path d="M50 8 L94 88 L6 88 Z" ${style(fill, line)}/>${face(50, 66, 0.9)}`),
    },
    {
      word: "square",
      fill: "#ff6b70",
      line: "#c43238",
      color: "#ef4f55",
      draw: (fill, line) =>
        svg(`<rect x="12" y="12" width="76" height="76" rx="5" ${style(fill, line)}/>${face(50, 52)}`),
    },
    {
      word: "rectangle",
      fill: "#ff9a4a",
      line: "#c45a0c",
      color: "#f57a1f",
      draw: (fill, line) =>
        svg(`<rect x="3" y="26" width="94" height="48" rx="4" ${style(fill, line)}/>${face(50, 52)}`),
    },
    {
      word: "oval",
      fill: "#b07bff",
      line: "#7434c9",
      color: "#9a4cf5",
      draw: (fill, line) =>
        svg(`<ellipse cx="50" cy="50" rx="46" ry="29" ${style(fill, line)}/>${face(50, 52)}`),
    },
    {
      word: "diamond",
      fill: "#2fc4b4",
      line: "#0e7a6f",
      color: "#16a395",
      draw: (fill, line) =>
        svg(`<path d="M50 4 L86 50 L50 96 L14 50 Z" ${style(fill, line)}/>${face(50, 52, 0.85)}`),
    },
    {
      word: "star",
      fill: "#ffd23f",
      line: "#c98f00",
      color: "#e0a800",
      draw: (fill, line) =>
        svg(`<path d="M50 7 L61.2 38.6 L94.7 39.5 L68.1 59.9 L77.6 92 L50 73 L22.4 92 L31.9 59.9 L5.3 39.5 L38.8 38.6 Z"
        ${style(fill, line)}/>${face(50, 56, 0.75)}`),
    },
    {
      word: "heart",
      fill: "#ff6fc0",
      line: "#c42d87",
      color: "#ea4aa8",
      draw: (fill, line) =>
        svg(`<path d="M50 90 C30 76 6 60 6 36 C6 20 18 10 31 10 C40 10 46 15 50 23 C54 15 60 10 69 10 C82 10 94 20 94 36 C94 60 70 76 50 90 Z"
        ${style(fill, line)}/>${face(50, 42)}`),
    },
  ];

  // Each shape's own drawing, in its own colours
  shapes.forEach((shape) => {
    shape.svg = shape.draw(shape.fill, shape.line);
  });
  return shapes;
})();
