// Original classroom drawings, shared by all four classroom games.
(function () {
  "use strict";

  const objects = [
    ["ruler", "#946100", `
      <g transform="rotate(-32 50 50)">
        <rect x="5" y="35" width="90" height="30" rx="5" fill="#ffcf52"/>
        <path d="M15 36v14m9-14v8m9-8v14m9-14v8m9-8v14m9-14v8m9-8v14m9-14v8m9-8v14" fill="none"/>
        <path d="M14 59h72" stroke="#fff1a6"/>
      </g>`],
    ["sharpener", "#11775d", `
      <path d="M18 37 73 24l12 11v31L32 79 18 65Z" fill="#209d77"/>
      <path d="m18 37 14 11 53-13-12-11Z" fill="#74e0b7"/>
      <path d="M32 48v31m5-22v12m6-14v12m6-13v12" fill="none"/>
      <path d="m36 40 34-8 4 5-34 8Z" fill="#f2f7ff"/>
      <circle cx="55" cy="38" r="2" fill="#253858" stroke="none"/>
      <ellipse cx="25" cy="55" rx="4" ry="7" fill="#253858"/>`],
    ["pen", "#204caa", `
      <g transform="rotate(34 50 50)">
        <path d="M45 23h10v53l-5 10-5-10Z" fill="#a9ddff"/>
        <path d="M45 73h10l-5 13Z" fill="#d9e5ee"/>
        <path d="M50 86v4" fill="none"/>
        <rect x="42" y="10" width="16" height="31" rx="5" fill="#326bd5"/>
        <path d="M57 17h4v17" fill="none" stroke="#326bd5" stroke-width="4"/>
        <path d="M50 44v25" stroke="#326bd5" stroke-width="2"/>
      </g>`],
    ["felt-tip pen", "#a13467", `
      <g transform="rotate(36 50 50)">
        <path d="M37 14h18a3 3 0 0 1 3 3v47l-5 7H39l-5-7V17a3 3 0 0 1 3-3Z" fill="#f486b8"/>
        <path d="M34 23h24m-24 34h24" fill="none"/>
        <path d="M42 71h8v9l-8 5Z" fill="#b73672"/>
        <path d="M40 31h12v17H40Z" fill="#fff0f7" stroke="none"/>
      </g>
      <rect x="68" y="59" width="16" height="26" rx="4" transform="rotate(12 76 72)" fill="#b73672"/>`],
    ["glue", "#ab303d", `
      <path d="M33 66h34v22a4 4 0 0 1-4 4H37a4 4 0 0 1-4-4Z" fill="#34384b"/>
      <path d="M33 28h34v51H33Z" fill="#ea4249"/>
      <path d="M33 63h34v16H33Z" fill="#8edb4b" stroke="none"/>
      <rect x="30" y="8" width="40" height="26" rx="5" fill="#f74348"/>
      <path d="M31 23h38m-38 5h38" stroke="#ac2633" stroke-width="1.5"/>
      <rect x="39" y="42" width="22" height="16" rx="3" fill="#fff9ed" stroke="none"/>
      <path d="M40 84v4m7-4v4m7-4v4m7-4v4" stroke="#697185" stroke-width="1.5"/>`],
    ["chair", "#124e9b", `
      <path d="M32 59 24 89m48-30 7 30M45 68l-4 22m37-27 7 19M32 38v20m32-20v20" fill="none" stroke-width="5"/>
      <rect x="22" y="13" width="52" height="29" rx="10" fill="#70c5fa"/>
      <path d="M29 54h42l13 10q2 5-4 5H23q-6 0-3-5Z" fill="#3985df"/>
      <path d="M31 22h22" stroke="#d2f1ff"/>`],
    ["scissors", "#a54918", `
      <path d="M44 60 25 12q10 1 16 13l16 30-7 9Zm9-6 19-42q5 10 1 18L58 67l-8-6Z" fill="#cbd9eb"/>
      <path d="m47 55-8 15m16-15 9 15" fill="none" stroke="#d75728" stroke-width="8"/>
      <ellipse cx="32" cy="76" rx="12" ry="14" transform="rotate(34 32 76)" fill="#ff9252"/>
      <ellipse cx="70" cy="76" rx="12" ry="14" transform="rotate(-34 70 76)" fill="#ff9252"/>
      <circle cx="32" cy="76" r="6" fill="#fff8ec"/>
      <circle cx="70" cy="76" r="6" fill="#fff8ec"/>
      <circle cx="51" cy="51" r="3" fill="#68809b"/>`],
    ["crayons", "#7a40a3", `
      <path d="M30 49 26 21l4-10 7 8 5 30" fill="#fa6968"/>
      <path d="m44 47 1-31 6-9 6 9-1 31" fill="#aa79ee"/>
      <path d="m60 50 7-29 8-8 3 10-5 30" fill="#55c8ae"/>
      <path d="M24 40h52v42a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6Z" fill="#ffca59"/>
      <path d="M24 45h52m-52 29h52" fill="none"/>
      <circle cx="40" cy="60" r="4" fill="#fa6968" stroke="none"/>
      <circle cx="50" cy="60" r="4" fill="#aa79ee" stroke="none"/>
      <circle cx="60" cy="60" r="4" fill="#209d77" stroke="none"/>`],
    ["pencil case", "#5650a0", `
      <g transform="rotate(-12 50 50)">
        <rect x="7" y="30" width="86" height="42" rx="17" fill="#a59cf4"/>
        <path d="M11 45h78" fill="none"/>
        <path d="M17 45h66" stroke="#f2eeff" stroke-dasharray="2 3"/>
        <rect x="65" y="43" width="12" height="6" rx="2" fill="#ffd353"/>
        <path d="m34 55 2 4 5 1-4 3 1 5-4-2-5 2 1-5-4-3 5-1Z" fill="#ffeb86" stroke="none"/>
      </g>`],
    ["exercise book", "#176487", `
      <g transform="rotate(-12 50 50)">
        <path d="M22 10h53a5 5 0 0 1 5 5v70a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5Z" fill="#4bb2e9"/>
        <path d="M27 10v80m-10-9h62" fill="none"/>
        <path d="M29 85h46" stroke="#f5faff"/>
        <rect x="37" y="24" width="32" height="23" rx="3" fill="#f5faff"/>
        <path d="M43 32h20m-20 7h14" stroke="#6c9bb2" stroke-width="1.5"/>
      </g>`],
    ["rubber", "#9c3a60", `
      <g transform="rotate(-27 50 50)">
        <rect x="15" y="34" width="70" height="32" rx="7" fill="#ff9ab4"/>
        <path d="M64 34h14a7 7 0 0 1 7 7v18a7 7 0 0 1-7 7H64Z" fill="#7bb8f1"/>
        <path d="M23 41h32" stroke="#ffe5ef"/>
      </g>`],
    ["pencil", "#87571c", `
      <g transform="rotate(38 50 50)">
        <path d="M43 14a7 7 0 0 1 14 0v60l-7 16-7-16Z" fill="#ffcf52"/>
        <path d="M43 15a7 7 0 0 1 14 0v8H43Z" fill="#fa8fa9"/>
        <path d="M43 23h14v8H43Z" fill="#d9e5ee"/>
        <path d="M50 33v39" stroke="#fff1a6"/>
        <path d="M43 74h14l-7 16Z" fill="#e9bf91"/>
        <path d="m47 84 3 6 3-6Z" fill="#253858" stroke="none"/>
      </g>`],
  ];

  window.Classroom = {
    words: objects.map(([word, color, drawing]) => ({
      word,
      color,
      picture: `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <g stroke="#253858" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
      </svg>`,
    })),
    confetti: ["⭐", "✏️", "📏", "📘", "✨"],
  };
})();
