// Original Christmas drawings, shared by the Christmas games.
(function () {
  "use strict";

  const things = [
    ["bell", "#1f7a3a", `
      <circle cx="50" cy="12" r="6" fill="none" stroke="#c98a00" stroke-width="4"/>
      <path d="M50 17C33 17 27 30 27 46v15q0 8-10 15h66q-10-7-10-15V46c0-16-6-29-23-29Z" fill="#34a853"/>
      <path d="M38 29q-5 12-4 31" fill="none" stroke="#a8e6b5" stroke-width="4"/>
      <circle cx="50" cy="86" r="7" fill="#ffc93c"/>
      <rect x="13" y="73" width="74" height="10" rx="5" fill="#1f8a3e"/>`],
    ["pine cone", "#7a4a1c", `
      <path d="M50 22V9" fill="none" stroke="#6b3f17" stroke-width="5"/>
      <path d="M50 92C29 77 23 52 29 34c5-15 37-15 42 0 6 18 0 43-21 58Z" fill="#a8672c"/>
      <path d="M31 35q9 7 19 0 10 7 19 0M28 49q11 8 22 0 11 8 22 0M30 63q10 8 20 0 10 8 20 0M37 77q6 6 13 0 7 6 13 0" fill="none"/>
      <path d="M40 40l4-3m12 3 4-3M37 54l5-3m14 3 5-3M38 68l4-3m14 3 4-3" stroke="#e0a56a" stroke-width="2"/>`],
    ["candy cane", "#b3262b", `
      <path d="M64 90V36a15 15 0 0 0-30 0v7" fill="none" stroke="#253858" stroke-width="18"/>
      <path d="M64 90V36a15 15 0 0 0-30 0v7" fill="none" stroke="#fff" stroke-width="13"/>
      <path d="M64 90V36a15 15 0 0 0-30 0v7" fill="none" stroke="#e53935" stroke-width="13" stroke-linecap="butt" stroke-dasharray="7 7"/>`],
    ["holly", "#1d6b35", `
      <path transform="translate(47 56) rotate(-150) scale(1.05)" d="M0 0Q6-3 6-9Q11-6 15-12Q19-7 25-12Q28-6 34-9Q35-3 42 0Q35 3 34 9Q28 6 25 12Q19 7 15 12Q11 6 6 9Q6 3 0 0Z" fill="#2e9e4f"/>
      <path transform="translate(47 56) rotate(-150) scale(1.05)" d="M4 0H36" stroke="#1d6b35" stroke-width="2"/>
      <path transform="translate(53 56) rotate(-30) scale(1.05)" d="M0 0Q6-3 6-9Q11-6 15-12Q19-7 25-12Q28-6 34-9Q35-3 42 0Q35 3 34 9Q28 6 25 12Q19 7 15 12Q11 6 6 9Q6 3 0 0Z" fill="#38b05a"/>
      <path transform="translate(53 56) rotate(-30) scale(1.05)" d="M4 0H36" stroke="#1d6b35" stroke-width="2"/>
      <path transform="translate(50 60) rotate(95) scale(.8)" d="M0 0Q6-3 6-9Q11-6 15-12Q19-7 25-12Q28-6 34-9Q35-3 42 0Q35 3 34 9Q28 6 25 12Q19 7 15 12Q11 6 6 9Q6 3 0 0Z" fill="#2a8f47"/>
      <circle cx="42" cy="58" r="8" fill="#e53935"/>
      <circle cx="58" cy="58" r="8" fill="#e53935"/>
      <circle cx="50" cy="66" r="8" fill="#d32f2f"/>
      <circle cx="40" cy="55" r="2" fill="#fff" stroke="none"/>
      <circle cx="56" cy="55" r="2" fill="#fff" stroke="none"/>
      <circle cx="48" cy="63" r="2" fill="#fff" stroke="none"/>`],
    ["ribbon", "#b3262b", `
      <path d="M46 46 30 86l8-3 4 8 13-43Z" fill="#c62828"/>
      <path d="M54 46l16 40-8-3-4 8-13-43Z" fill="#d32f2f"/>
      <path d="M50 42C36 24 11 24 13 40c2 15 25 11 37 2Z" fill="#e53935"/>
      <path d="M50 42c14-18 39-18 37-2-2 15-25 11-37 2Z" fill="#e53935"/>
      <path d="M21 38c8-5 18-2 27 4m31-4c-8-5-18-2-27 4" fill="none" stroke="#9e1c1c" stroke-width="2"/>
      <rect x="43" y="35" width="14" height="15" rx="4" fill="#c62828"/>`],
    ["star", "#a36d00", `
      <path d="M50 10L61.2 38.6L91.8 40.4L68.1 59.9L75.9 89.6L50 73L24.1 89.6L31.9 59.9L8.2 40.4L38.8 38.6Z" fill="#ffc93c"/>
      <path d="M50 22l-6 16" fill="none" stroke="#fff3b0" stroke-width="3"/>`],
    ["reindeer", "#6b4120", `
      <g fill="none">
        <path d="M40 38C36 27 31 19 23 11m9 15-13-2m15 10-9 3M60 38c4-11 9-19 17-27m-9 15 13-2M66 34l9 3" stroke="#253858" stroke-width="9"/>
        <path d="M40 38C36 27 31 19 23 11m9 15-13-2m15 10-9 3M60 38c4-11 9-19 17-27m-9 15 13-2M66 34l9 3" stroke="#d9a066" stroke-width="4"/>
      </g>
      <ellipse cx="27" cy="48" rx="11" ry="6" transform="rotate(-25 27 48)" fill="#a86b3c"/>
      <ellipse cx="73" cy="48" rx="11" ry="6" transform="rotate(25 73 48)" fill="#a86b3c"/>
      <ellipse cx="50" cy="61" rx="21" ry="25" fill="#a86b3c"/>
      <ellipse cx="50" cy="75" rx="14" ry="11" fill="#ecc8a0"/>
      <ellipse cx="50" cy="69" rx="6.5" ry="5" fill="#4a2c1a"/>
      <path d="M45 80q5 4 10 0" fill="none"/>
      <circle cx="41" cy="55" r="3.5" fill="#253858" stroke="none"/>
      <circle cx="59" cy="55" r="3.5" fill="#253858" stroke="none"/>`],
    ["marbles", "#1f5f99", `
      <circle cx="50" cy="34" r="16" fill="#ffca28"/>
      <path d="M38 36q6-10 13-4t12-4" fill="none" stroke="#e08a00" stroke-width="4"/>
      <circle cx="30" cy="66" r="18" fill="#4fc3f7"/>
      <path d="M16 68q8-12 15-4t14-4" fill="none" stroke="#1f7fc2" stroke-width="4"/>
      <circle cx="69" cy="67" r="17" fill="#ef5350"/>
      <path d="M56 70q7-11 14-4t13-4" fill="none" stroke="#b71c1c" stroke-width="4"/>
      <circle cx="44" cy="28" r="3.5" fill="#fff" stroke="none"/>
      <circle cx="23" cy="58" r="4" fill="#fff" stroke="none"/>
      <circle cx="62" cy="59" r="4" fill="#fff" stroke="none"/>`],
    ["lights", "#7b3fa0", `
      <g transform="translate(0 12)">
      <path d="M4 24Q27 50 50 28T96 30" fill="none" stroke="#2e7d32" stroke-width="3"/>
      <g transform="translate(19.2 35.9) rotate(12) scale(1.3)">
        <circle cx="0" cy="18" r="12" fill="#ff5252" opacity=".3" stroke="none"/>
        <rect x="-4.5" y="-1" width="9" height="8" rx="2" fill="#6d7a8a"/>
        <path d="M-5 7Q-10 18 0 28Q10 18 5 7Z" fill="#ff5252"/>
        <path d="M-2.5 11q-2 6 0 10" stroke="#fff" stroke-width="2" fill="none"/>
      </g>
      <g transform="translate(43.1 33.5) rotate(-8) scale(1.3)">
        <circle cx="0" cy="18" r="12" fill="#ffd54f" opacity=".3" stroke="none"/>
        <rect x="-4.5" y="-1" width="9" height="8" rx="2" fill="#6d7a8a"/>
        <path d="M-5 7Q-10 18 0 28Q10 18 5 7Z" fill="#ffd54f"/>
        <path d="M-2.5 11q-2 6 0 10" stroke="#fff" stroke-width="2" fill="none"/>
      </g>
      <g transform="translate(63.8 18.9) rotate(10) scale(1.3)">
        <circle cx="0" cy="18" r="12" fill="#4fc3f7" opacity=".3" stroke="none"/>
        <rect x="-4.5" y="-1" width="9" height="8" rx="2" fill="#6d7a8a"/>
        <path d="M-5 7Q-10 18 0 28Q10 18 5 7Z" fill="#4fc3f7"/>
        <path d="M-2.5 11q-2 6 0 10" stroke="#fff" stroke-width="2" fill="none"/>
      </g>
      <g transform="translate(83.1 20.2) rotate(-12) scale(1.3)">
        <circle cx="0" cy="18" r="12" fill="#69f0ae" opacity=".3" stroke="none"/>
        <rect x="-4.5" y="-1" width="9" height="8" rx="2" fill="#6d7a8a"/>
        <path d="M-5 7Q-10 18 0 28Q10 18 5 7Z" fill="#69f0ae"/>
        <path d="M-2.5 11q-2 6 0 10" stroke="#fff" stroke-width="2" fill="none"/>
      </g></g>`],
    ["toy car", "#1565c0", `
      <path d="M56 27v-9" fill="none" stroke-width="3"/>
      <ellipse cx="50" cy="15" rx="6" ry="4" fill="#ffc93c"/>
      <ellipse cx="62" cy="15" rx="6" ry="4" fill="#ffc93c"/>
      <path d="M8 68V55q0-7 9-8l13-1 10-16q2-3 6-3h21q4 0 6 3l10 16q9 1 9 8v13Z" fill="#1e88e5"/>
      <path d="M44 33h10v13H35Zm16 0h7l8 13H60Z" fill="#c8eeff"/>
      <circle cx="86" cy="55" r="3" fill="#ffe36e"/>
      <circle cx="29" cy="69" r="10" fill="#37474f"/>
      <circle cx="71" cy="69" r="10" fill="#37474f"/>
      <circle cx="29" cy="69" r="4" fill="#cfd8dc"/>
      <circle cx="71" cy="69" r="4" fill="#cfd8dc"/>`],
    ["building blocks", "#a3471d", `
      <path d="M12 58l9-9h30l-9 9Z" fill="#ff8a80"/>
      <path d="M42 58l9-9v30l-9 9Z" fill="#c62828"/>
      <rect x="12" y="58" width="30" height="30" rx="2" fill="#ef5350"/>
      <circle cx="27" cy="73" r="8" fill="#fff" stroke="none"/>
      <path d="M46 58l9-9h30l-9 9Z" fill="#90caf9"/>
      <path d="M76 58l9-9v30l-9 9Z" fill="#1565c0"/>
      <rect x="46" y="58" width="30" height="30" rx="2" fill="#42a5f5"/>
      <path d="M61 65l9 15h-18Z" fill="#fff" stroke="none"/>
      <path d="M29 19l9-9h30l-9 9Z" fill="#ffe082"/>
      <path d="M59 19l9-9v30l-9 9Z" fill="#e09a00"/>
      <rect x="29" y="19" width="30" height="30" rx="2" fill="#ffca28"/>
      <rect x="37" y="27" width="14" height="14" fill="#fff" stroke="none"/>`],
    ["santa claus", "#b3262b", `
      <path d="M21 42c4-24 24-34 42-30 12 3 19 12 21 22l-8 2c-4-8-10-10-14-8 8 4 14 10 16 14Z" fill="#e53935"/>
      <ellipse cx="50" cy="57" rx="21" ry="15" fill="#ffd7b5"/>
      <path d="M24 53q-4 27 26 39 30-12 26-39-6 16-26 16T24 53Z" fill="#fff"/>
      <circle cx="37" cy="61" r="4" fill="#ffab9c" stroke="none"/>
      <circle cx="63" cy="61" r="4" fill="#ffab9c" stroke="none"/>
      <circle cx="42" cy="55" r="3" fill="#253858" stroke="none"/>
      <circle cx="58" cy="55" r="3" fill="#253858" stroke="none"/>
      <path d="M50 67q-9-5-15 2 9 5 15 1 6 4 15-1-6-7-15-2Z" fill="#fff"/>
      <circle cx="50" cy="62" r="4" fill="#f4a38c"/>
      <rect x="18" y="38" width="64" height="12" rx="6" fill="#fff"/>
      <circle cx="82" cy="38" r="7" fill="#fff"/>`],
  ];

  window.Christmas = {
    words: things.map(([word, color, drawing]) => ({
      word,
      color,
      picture: `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <g stroke="#253858" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
      </svg>`,
    })),
    confetti: ["⭐", "🎄", "🔔", "❄️", "✨"],
  };
})();
