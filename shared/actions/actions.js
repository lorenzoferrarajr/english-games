// Original drawings of classroom actions (verbs), shared by the Classroom Actions games.
// Each picture is one action; the same child, chair and book come back in several of them.
(function () {
  "use strict";

  const INK = "#253858";
  const SKIN = "#ffd2a8";
  const HAIR = "#7a4a26";
  const SHIRT = "#ff9252";
  const TROUSERS = "#3f6fb5";
  const CHAIR = "#70c5fa";
  const BOOK = "#e4572e";

  // A thick outlined stroke: an arm or a leg
  function limb(d, color, w = 7) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 4) + '"/>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>';
  }

  // The child's head. eyes: "dot" or "big" (looking right); mouth: "smile" or "o"
  function head(cx, cy, r, eyes = "dot", mouth = "smile") {
    const y = cy - r * 0.15;
    let s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + SKIN + '"/>';
    s += '<path d="M' + (cx - r) + " " + y + "A" + r + " " + r + " 0 0 1 " + (cx + r) + " " + y +
      "Q" + (cx + r * 0.3) + " " + (cy - r * 0.6) + " " + cx + " " + (cy - r * 0.35) +
      "Q" + (cx - r * 0.4) + " " + (cy - r * 0.6) + " " + (cx - r) + " " + y + 'Z" fill="' + HAIR + '"/>';
    [-1, 1].forEach((side) => {
      const ex = cx + side * r * 0.36;
      const ey = cy + r * 0.12;
      if (eyes === "closed") {
        s += '<path d="M' + (ex - r * 0.14) + " " + ey + "q" + r * 0.14 + " " + r * 0.12 + " " + r * 0.28 + ' 0" fill="none" stroke-width="2"/>';
      } else if (eyes === "big") {
        s += '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + r * 0.2 + '" ry="' + r * 0.24 + '" fill="#fff" stroke-width="1.5"/>';
        s += '<circle cx="' + (ex + r * 0.08) + '" cy="' + ey + '" r="' + r * 0.11 + '" fill="' + INK + '" stroke="none"/>';
      } else {
        s += '<circle cx="' + ex + '" cy="' + ey + '" r="' + Math.max(1.8, r * 0.08) + '" fill="' + INK + '" stroke="none"/>';
      }
      s += '<circle cx="' + (cx + side * r * 0.6) + '" cy="' + (cy + r * 0.45) + '" r="' + r * 0.13 + '" fill="#ff9aa8" opacity="0.7" stroke="none"/>';
    });
    if (mouth === "talk") {
      s += '<path d="M' + (cx - r * 0.24) + " " + (cy + r * 0.38) + "h" + r * 0.48 + "q0 " + r * 0.34 + " -" + r * 0.24 + " " + r * 0.34 + "q-" + r * 0.24 + " 0 -" + r * 0.24 + ' -' + r * 0.34 + 'Z" fill="#b8475a" stroke-width="1.5"/>';
    } else if (mouth === "o") {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + r * 0.5) + '" rx="' + r * 0.1 + '" ry="' + r * 0.13 + '" fill="#b8475a" stroke-width="1.5"/>';
    } else {
      s += '<path d="M' + (cx - r * 0.25) + " " + (cy + r * 0.42) + "q" + r * 0.25 + " " + r * 0.25 + " " + r * 0.5 + ' 0" fill="none" stroke-width="2"/>';
    }
    return s;
  }

  // A five-pointed star
  function star(cx, cy, R, r, fill) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const d = i % 2 ? r : R;
      pts.push((cx + d * Math.cos(a)).toFixed(1) + " " + (cy + d * Math.sin(a)).toFixed(1));
    }
    return '<path d="M' + pts.join("L") + 'Z" fill="' + fill + '"/>';
  }

  // A chair seen from the side, its back on the right
  function chair(x, y) {
    return '<rect x="' + (x + 30) + '" y="' + (y - 32) + '" width="8" height="36" rx="4" fill="' + CHAIR + '"/>' +
      '<path d="M' + (x + 4) + " " + (y + 6) + "v22M" + (x + 32) + " " + (y + 6) + 'v22" fill="none" stroke-width="4"/>' +
      '<rect x="' + x + '" y="' + y + '" width="38" height="7" rx="3" fill="' + CHAIR + '"/>';
  }

  // A pencil pointing down, its tip at (x, y), turned by angle degrees
  function pencil(x, y, angle) {
    return '<g transform="rotate(' + angle + " " + x + " " + y + ')">' +
      '<path d="M' + (x - 6) + " " + (y - 48) + "h12v34l-6 14-6-14Z" + '" fill="#ffcf52"/>' +
      '<path d="M' + (x - 6) + " " + (y - 48) + 'h12v7h-12Z" fill="#fa8fa9"/>' +
      '<path d="M' + (x - 6) + " " + (y - 14) + 'h12l-6 14Z" fill="#e9bf91"/>' +
      '<path d="M' + (x - 2.5) + " " + (y - 5) + 'l2.5 5 2.5-5Z" fill="' + INK + '" stroke="none"/></g>';
  }

  // The child sitting on a chair (arrow: the "sit down" arrow)
  function sitting(arrow) {
    return chair(28, 60) +
      limb("M50 58H31V86", TROUSERS, 8) +
      '<ellipse cx="27" cy="88" rx="7" ry="4" fill="' + INK + '"/>' +
      '<rect x="40" y="35" width="18" height="27" rx="7" fill="' + SHIRT + '"/>' +
      limb("M47 42 40 52 35 57", SKIN, 6) +
      head(49, 23, 12) +
      (arrow ? '<path d="M78 14h10v26h8L83 57 70 40h8Z" fill="#ffcf52"/>' : "");
  }

  // The child standing next to the chair (arrow: the "stand up" arrow)
  function standing(arrow) {
    return chair(58, 62) +
      limb("M42 58V86", TROUSERS, 8) + limb("M51 58V86", TROUSERS, 8) +
      '<ellipse cx="40" cy="88" rx="6" ry="3.5" fill="' + INK + '"/><ellipse cx="53" cy="88" rx="6" ry="3.5" fill="' + INK + '"/>' +
      '<rect x="37" y="32" width="19" height="29" rx="7" fill="' + SHIRT + '"/>' +
      limb("M39 38 33 56", SKIN, 6) + limb("M54 38 60 56", SKIN, 6) +
      head(46.5, 20, 12) +
      (arrow ? '<path d="M12 84V56H5L17 39l12 17h-7v28Z" fill="#ffcf52"/>' : "");
  }

  function openBook(rays) {
    return '<path d="M5 34h90v50H5Z" fill="' + BOOK + '"/>' +
      '<path d="M50 32c-10-8-28-8-40-4v52c12-4 30-4 40 4Z" fill="#fffdf7"/>' +
      '<path d="M50 32c10-8 28-8 40-4v52c-12-4-30-4-40 4Z" fill="#fffdf7"/>' +
      '<path d="M50 32v52" fill="none"/>' +
      '<path d="M18 40c7-2 16-2 24 0M18 50c7-2 16-2 24 0M18 60c7-2 16-2 24 0M58 40c8-2 17-2 24 0M58 50c8-2 17-2 24 0M58 60c8-2 17-2 24 0" fill="none" stroke="#9fb6c9" stroke-width="2"/>' +
      (rays ? '<path d="M50 20v-9M34 22l-4-7M66 22l4-7" fill="none" stroke="#ffb02e" stroke-width="3"/>' : "");
  }

  function closedBook(motion) {
    return '<path d="M30 20h44a4 4 0 0 1 4 4v62a4 4 0 0 1-4 4H30Z" fill="#fffdf7"/>' +
      '<path d="M26 16h44a4 4 0 0 1 4 4v62a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4Z" fill="' + BOOK + '"/>' +
      '<path d="M30 16v70" fill="none"/>' +
      '<rect x="38" y="28" width="28" height="18" rx="3" fill="#fff4e6"/>' +
      (motion
        ? '<path d="M84 28l8-5M86 50h9M84 72l8 5" fill="none" stroke="#ffb02e" stroke-width="3"/>' +
          '<path d="M13 64C2 46 6 26 20 14" fill="none" stroke="#7b2d8e" stroke-width="3"/>' +
          '<path d="m14 10 10 2-5 9Z" fill="#7b2d8e" stroke="#7b2d8e" stroke-width="2"/>'
        : "");
  }

  // Each action: [word, colour, drawing(done)]. done = true: the action itself (the picture
  // used by every game); done = false: the moment before it, for Teacher Says.
  const actions = [
    ["sit down", "#1f6fb2", (done) => (done ? sitting(true) : standing(false))],
    ["stand up", "#11775d", (done) => (done ? standing(true) : sitting(false))],
    ["look", "#7a40a3", (done) =>
      '<path d="M14 95v-8a11 11 0 0 1 11-11h22a11 11 0 0 1 11 11v8Z" fill="' + SHIRT + '"/>' +
      head(36, 50, 26, done ? "big" : "closed") +
      (done ? '<path d="M53 46 74 34M53 57l21 4" fill="none" stroke="#7a40a3" stroke-dasharray="3 5"/>' : "") +
      star(84, 46, 13, 6, "#ffcf52")],
    ["listen", "#a13467", (done) =>
      '<path d="M18 95v-8a11 11 0 0 1 11-11h22a11 11 0 0 1 11 11v8Z" fill="' + SHIRT + '"/>' +
      '<ellipse cx="65" cy="54" rx="6" ry="9" fill="' + SKIN + '"/>' +
      head(40, 50, 26) +
      (done
        ? limb("M74 64 78 93", SKIN, 8) +
          '<path d="M66 41c11-3 15 6 12 16s-6 10-10 10c4-6 6-12 3-18-1-4-5-6-5-8Z" fill="' + SKIN + '"/>'
        : "") +
      '<path d="M84 44q5 10 0 20M91 37q9 17 0 34" fill="none" stroke="#a13467" stroke-width="3"/>'],
    ["be quiet", "#5650a0", (done) =>
      '<path d="M27 95v-3a10 10 0 0 1 10-10h26a10 10 0 0 1 10 10v3Z" fill="' + SHIRT + '"/>' +
      head(50, 44, 28, "dot", done ? "o" : "talk") +
      (done
        ? limb("M50 80V93", SKIN, 10) +
          '<rect x="38" y="64" width="24" height="18" rx="8" fill="' + SKIN + '"/>' +
          '<path d="M43 69h14M43 75h14" fill="none" stroke-width="1.5"/>' +
          '<rect x="45.5" y="47" width="9" height="24" rx="4.5" fill="' + SKIN + '"/>'
        : '<path d="M82 52l9-4M83 60h10M82 68l9 4" fill="none" stroke="#5650a0" stroke-width="3"/>')],
    ["colour", "#c03a3a", (done) =>
      '<rect x="10" y="14" width="64" height="74" rx="4" fill="#fffdf7" transform="rotate(-5 42 51)"/>' +
      (done ? '<path d="M30 60 38 42l2 22 8-22 2 20 6-12" fill="none" stroke="#fa6968" stroke-width="5"/>' : "") +
      star(42, 52, 24, 10, "none") +
      '<g transform="' + (done ? "rotate(38 58 62)" : "translate(26 32) rotate(-20 58 62)") + '">' +
      '<path d="M52 20h12v30H52Z" fill="#fa6968"/><path d="M52 50h12l-6 12Z" fill="#fa6968"/>' +
      '<path d="M52 27h12M52 43h12" fill="none"/></g>'],
    ["copy", "#176487", (done) =>
      '<rect x="8" y="6" width="84" height="38" rx="4" fill="#2f7d5b" stroke-width="3"/>' +
      '<path d="M37 37V24l13-10 13 10v13ZM46 37v-7h8v7" fill="none" stroke="#fff" stroke-width="2.5"/>' +
      '<rect x="28" y="52" width="48" height="42" rx="3" fill="#fffdf7"/>' +
      (done
        ? '<path d="M42 86V75l11-8 11 8" fill="none" stroke-width="2"/>' +
          '<path d="M14 50v24h-5l9 12 9-12h-5V50Z" fill="#ffcf52"/>' +
          pencil(64, 76, 30)
        : pencil(84, 90, 8))],
    ["cut", "#3d7a1f", (done) =>
      '<rect x="6" y="28" width="62" height="50" rx="3" fill="#8fd0ff" transform="rotate(-6 37 53)"/>' +
      '<path d="M8 56 66 50" fill="none" stroke-dasharray="4 4"/>' +
      (done ? '<path d="M8 54.5 47 51.5 8 58Z" fill="#fffdf7" stroke-width="1.5"/>' : "") +
      '<g' + (done ? "" : ' transform="translate(3 0)"') + '>' +
      '<path d="M70 51 44 40l2-4 28 11Z" fill="#cbd9eb"/>' +
      '<path d="M70 51 44 58l1 4 29-8Z" fill="#cbd9eb"/>' +
      '<path d="m72 48 10-8m-10 12 10 8" fill="none" stroke="#d75728" stroke-width="7"/>' +
      '<ellipse cx="86" cy="36" rx="9" ry="7" fill="#ff9252"/><ellipse cx="86" cy="36" rx="4" ry="3" fill="#fff8ec"/>' +
      '<ellipse cx="86" cy="64" rx="9" ry="7" fill="#ff9252"/><ellipse cx="86" cy="64" rx="4" ry="3" fill="#fff8ec"/>' +
      '<circle cx="71" cy="50.5" r="2.5" fill="#68809b"/></g>'],
    ["glue", "#ab303d", (done) =>
      '<rect x="6" y="40" width="74" height="52" rx="3" fill="#fffdf7" transform="rotate(-4 43 66)"/>' +
      (done
        ? '<path d="M30 76c8-4 14 2 22-2s10-6 14-4" fill="none" stroke="#a9ddff" stroke-width="9"/>' +
          '<g transform="rotate(22 70 70)"><path d="M63 30h14v34H63Z" fill="#ea4249"/>' +
          '<path d="M63 64h14v6H63Z" fill="#8edb4b"/><rect x="66" y="40" width="8" height="12" rx="2" fill="#fff9ed" stroke="none"/></g>' +
          '<path d="M19 45v6M28 47v7M37 45v6" fill="none" stroke-width="2"/>'
        : '<path d="M70 8h14v40H70Z" fill="#ea4249"/><rect x="68" y="4" width="18" height="12" rx="4" fill="#f74348"/>' +
          '<rect x="73" y="22" width="8" height="12" rx="2" fill="#fff9ed" stroke="none"/>') +
      star(28, 24, 15, 7, "#ffcf52")],
    ["open", "#b4501c", (done) => (done ? openBook(true) : closedBook(false))],
    ["close", "#7b2d8e", (done) => (done ? closedBook(true) : openBook(false))],
    ["write", "#87571c", (done) =>
      '<g transform="rotate(-5 42 56)"><rect x="8" y="20" width="66" height="72" rx="3" fill="#fffdf7"/>' +
      '<path d="M14 40h54M14 56h54M14 72h54" fill="none" stroke="#9fd1f0" stroke-width="1.5"/>' +
      (done
        ? '<path d="M16 38c3-9 6-9 6 0s4-9 7 0 4-9 7 0 4-9 7 0 4-9 7 0 4-9 7 0" fill="none" stroke-width="2"/>' +
          '<path d="M16 54c3-9 6-9 6 0s4-9 7 0 4-9 7 0" fill="none" stroke-width="2"/>'
        : "") +
      "</g>" +
      (done ? pencil(44, 52, 35) : pencil(84, 90, 8))],
  ];

  const svg = (drawing) =>
    '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
    '<g stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' + drawing + "</g></svg>";

  window.Actions = {
    words: actions.map(([word, color, drawing]) => ({
      word,
      color,
      picture: svg(drawing(true)), // the action
      before: svg(drawing(false)), // the moment before it (Teacher Says)
    })),
    confetti: ["⭐", "✂️", "🖍️", "📖", "✨"],
  };
})();
