// Shapes: the words taught by the shape games and a friendly SVG drawing of each.
// All drawings use a 100x100 viewBox. Each shape has its own colour and a small smiling face.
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

  return [
    {
      word: "circle",
      color: "#2f8cf0",
      svg: svg(`<circle cx="50" cy="50" r="42" ${style("#4aa3ff", "#1f6fc4")}/>${face(50, 52)}`),
    },
    {
      word: "triangle",
      color: "#2faf5f",
      svg: svg(`<path d="M50 8 L94 88 L6 88 Z" ${style("#4cc777", "#1f8a47")}/>${face(50, 66, 0.9)}`),
    },
    {
      word: "square",
      color: "#ef4f55",
      svg: svg(`<rect x="12" y="12" width="76" height="76" rx="5" ${style("#ff6b70", "#c43238")}/>${face(50, 52)}`),
    },
    {
      word: "rectangle",
      color: "#f57a1f",
      svg: svg(`<rect x="3" y="26" width="94" height="48" rx="4" ${style("#ff9a4a", "#c45a0c")}/>${face(50, 52)}`),
    },
    {
      word: "oval",
      color: "#9a4cf5",
      svg: svg(`<ellipse cx="50" cy="50" rx="46" ry="29" ${style("#b07bff", "#7434c9")}/>${face(50, 52)}`),
    },
    {
      word: "diamond",
      color: "#16a395",
      svg: svg(`<path d="M50 4 L86 50 L50 96 L14 50 Z" ${style("#2fc4b4", "#0e7a6f")}/>${face(50, 52, 0.85)}`),
    },
    {
      word: "star",
      color: "#e0a800",
      svg: svg(`<path d="M50 7 L61.2 38.6 L94.7 39.5 L68.1 59.9 L77.6 92 L50 73 L22.4 92 L31.9 59.9 L5.3 39.5 L38.8 38.6 Z"
        ${style("#ffd23f", "#c98f00")}/>${face(50, 56, 0.75)}`),
    },
    {
      word: "heart",
      color: "#ea4aa8",
      svg: svg(`<path d="M50 90 C30 76 6 60 6 36 C6 20 18 10 31 10 C40 10 46 15 50 23 C54 15 60 10 69 10 C82 10 94 20 94 36 C94 60 70 76 50 90 Z"
        ${style("#ff6fc0", "#c42d87")}/>${face(50, 42)}`),
    },
  ];
})();
