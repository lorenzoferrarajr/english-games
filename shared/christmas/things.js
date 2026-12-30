// Original Christmas drawings, shared by the Christmas games.
(function () {
  "use strict";

  // The first set, Christmas decorations and characters: Christmas Words, Christmas Memory, …
  const things = [
    ["bell", "#1f7a3a", `
      <circle cx="50" cy="12" r="6" fill="none" stroke="#c98a00" stroke-width="4"/>
      <path d="M50 17C33 17 27 30 27 46v15q0 8-10 15h66q-10-7-10-15V46c0-16-6-29-23-29Z" fill="#34a853"/>
      <path d="M38 29q-5 12-4 31" fill="none" stroke="#a8e6b5" stroke-width="4"/>
      <circle cx="50" cy="86" r="7" fill="#ffc93c"/>
      <rect x="13" y="73" width="74" height="10" rx="5" fill="#1f8a3e"/>`],
    ["star", "#a36d00", `
      <path d="M50 10L61.2 38.6L91.8 40.4L68.1 59.9L75.9 89.6L50 73L24.1 89.6L31.9 59.9L8.2 40.4L38.8 38.6Z" fill="#ffc93c"/>
      <path d="M50 22l-6 16" fill="none" stroke="#fff3b0" stroke-width="3"/>`],
    ["christmas tree", "#1d6b35", `
      <rect x="43" y="80" width="14" height="14" rx="2" fill="#8d5a2b"/>
      <path d="M50 46 16 82q34 9 68 0Z" fill="#2e9e4f"/>
      <path d="M50 30 23 61q27 8 54 0Z" fill="#34a853"/>
      <path d="M50 14 31 41q19 6 38 0Z" fill="#43b964"/>
      <path d="M50 3l3.5 7.5 8 .9-6 5.5 1.7 8L50 21l-7.2 3.9 1.7-8-6-5.5 8-.9Z" fill="#ffc93c" stroke-width="2"/>
      <g stroke-width="2">
        <circle cx="45" cy="36" r="4" fill="#e53935"/>
        <circle cx="38" cy="55" r="4" fill="#ffca28"/>
        <circle cx="59" cy="53" r="4" fill="#42a5f5"/>
        <circle cx="31" cy="76" r="4" fill="#42a5f5"/>
        <circle cx="50" cy="73" r="4" fill="#e53935"/>
        <circle cx="68" cy="76" r="4" fill="#ffca28"/>
      </g>`],
    ["christmas ball", "#7b3fa0", `
      <circle cx="50" cy="11" r="6" fill="none" stroke="#c98a00" stroke-width="4"/>
      <circle cx="50" cy="59" r="34" fill="#ab47bc"/>
      <path d="M17.5 49q32.5 10 65 0 3 10 0 20-32.5 10-65 0-3-10 0-20Z" fill="#ffe082"/>
      <path d="M18 60l8-5 8 9 8-7 8 9 8-9 8 7 8-9 8 5" fill="none" stroke="#c62828" stroke-width="3.5"/>
      <path d="M31 40q5-7 12-9" fill="none" stroke="#f3d1fa" stroke-width="5"/>
      <rect x="40" y="17" width="20" height="11" rx="3" fill="#ffc93c"/>`],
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
    ["stocking", "#b3262b", `
      <path d="M66 14q12-12 14 0 0 9-12 8" fill="none" stroke="#c98a00" stroke-width="4"/>
      <path d="M36 26h34v36q0 8-6 13L45 90q-11 8-21 0-10-10 0-20l9-8q3-3 3-8Z" fill="#e53935"/>
      <path d="M70 55v7q0 8-6 13l-4 3q-9-9-3-18 5-6 13-5Z" fill="#2e9e4f"/>
      <path d="M45 90q-11 8-21 0-10-10 0-20l3-2.500Q42 72 45 90Z" fill="#2e9e4f"/>
      <path d="M53 41l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5Z" fill="#ffc93c" stroke="none"/>
      <rect x="30" y="13" width="46" height="17" rx="8" fill="#fff"/>`],
    ["christmas card", "#b3262b", `
      <path d="M28 16 88 8v74l-60 8Z" fill="#e3e8ee"/>
      <path d="M28 16 74 22v76L28 90Z" fill="#e53935"/>
      <path d="M33 22.5 69 27v64.500L33 86Z" fill="#fffdf7" stroke="none"/>
      <path d="M51 33 37 55l7 1-8 16 30 4-8-17 7 1Z" fill="#34a853" stroke-width="2"/>
      <path d="M48 74v7l6 .8v-7Z" fill="#8d5a2b" stroke-width="2"/>
      <circle cx="51" cy="33" r="4" fill="#ffc93c" stroke-width="2"/>
      <circle cx="47" cy="64" r="2.5" fill="#e53935" stroke="none"/>
      <circle cx="55" cy="69" r="2.5" fill="#ffca28" stroke="none"/>
      <circle cx="51" cy="50" r="2.5" fill="#e53935" stroke="none"/>`],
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
    ["pine cone", "#7a4a1c", `
      <path d="M50 22V9" fill="none" stroke="#6b3f17" stroke-width="5"/>
      <path d="M50 92C29 77 23 52 29 34c5-15 37-15 42 0 6 18 0 43-21 58Z" fill="#a8672c"/>
      <path d="M31 35q9 7 19 0 10 7 19 0M28 49q11 8 22 0 11 8 22 0M30 63q10 8 20 0 10 8 20 0M37 77q6 6 13 0 7 6 13 0" fill="none"/>
      <path d="M40 40l4-3m12 3 4-3M37 54l5-3m14 3 5-3M38 68l4-3m14 3 4-3" stroke="#e0a56a" stroke-width="2"/>`],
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

  // The second set, presents and toys: Toy Words, Toy Memory, …
  const moreThings = [
    ["present", "#1f5f99", `
      <rect x="16" y="48" width="68" height="44" rx="4" fill="#42a5f5"/>
      <rect x="10" y="33" width="80" height="17" rx="4" fill="#64b5f6"/>
      <path d="M43 33h14v59H43Z" fill="#ffca28"/>
      <path d="M50 32C40 8 18 8 22 22c3 9 17 11 28 10Z" fill="#ffca28"/>
      <path d="M50 32C60 8 82 8 78 22c-3 9-17 11-28 10Z" fill="#ffca28"/>
      <path d="M31 22q8 1 13 7m25-7q-8 1-13 7" fill="none" stroke="#c98a00" stroke-width="2"/>
      <rect x="43" y="25" width="14" height="12" rx="4" fill="#ffb300"/>
      <g fill="#fff" stroke="none">
        <circle cx="29" cy="62" r="3.5"/><circle cx="34" cy="80" r="3.5"/>
        <circle cx="71" cy="62" r="3.5"/><circle cx="66" cy="80" r="3.5"/>
      </g>`],
    ["ribbon", "#b3262b", `
      <path d="M46 46 30 86l8-3 4 8 13-43Z" fill="#c62828"/>
      <path d="M54 46l16 40-8-3-4 8-13-43Z" fill="#d32f2f"/>
      <path d="M50 42C36 24 11 24 13 40c2 15 25 11 37 2Z" fill="#e53935"/>
      <path d="M50 42c14-18 39-18 37-2-2 15-25 11-37 2Z" fill="#e53935"/>
      <path d="M21 38c8-5 18-2 27 4m31-4c-8-5-18-2-27 4" fill="none" stroke="#9e1c1c" stroke-width="2"/>
      <rect x="43" y="35" width="14" height="15" rx="4" fill="#c62828"/>`],
    ["teddy bear", "#7a4a1c", `
      <ellipse cx="24" cy="62" rx="8" ry="14" transform="rotate(35 24 62)" fill="#c68642"/>
      <ellipse cx="76" cy="62" rx="8" ry="14" transform="rotate(-35 76 62)" fill="#c68642"/>
      <ellipse cx="50" cy="70" rx="24" ry="23" fill="#c68642"/>
      <ellipse cx="50" cy="72" rx="14" ry="14" fill="#f0cf9e" stroke="none"/>
      <circle cx="28" cy="86" r="11" fill="#c68642"/><circle cx="28" cy="86" r="5.5" fill="#f0cf9e" stroke="none"/>
      <circle cx="72" cy="86" r="11" fill="#c68642"/><circle cx="72" cy="86" r="5.5" fill="#f0cf9e" stroke="none"/>
      <circle cx="29" cy="14" r="10" fill="#c68642"/><circle cx="29" cy="14" r="5" fill="#f0cf9e" stroke="none"/>
      <circle cx="71" cy="14" r="10" fill="#c68642"/><circle cx="71" cy="14" r="5" fill="#f0cf9e" stroke="none"/>
      <ellipse cx="50" cy="29" rx="27" ry="23" fill="#c68642"/>
      <ellipse cx="50" cy="37" rx="12" ry="9" fill="#f0cf9e"/>
      <ellipse cx="50" cy="33" rx="4.5" ry="3.5" fill="#4a2c1a" stroke="none"/>
      <path d="M50 36v3m-5 1q5 4 10 0" fill="none" stroke-width="2"/>
      <circle cx="38" cy="26" r="3.5" fill="#253858" stroke="none"/>
      <circle cx="62" cy="26" r="3.5" fill="#253858" stroke="none"/>
      <path d="M50 55l-13-6v12Zm0 0 13-6v12Z" fill="#e53935"/>
      <circle cx="50" cy="55" r="4" fill="#c62828"/>`],
    ["doll", "#a83279", `
      <path d="M41 78v13m18-13v13" stroke="#253858" stroke-width="11"/>
      <path d="M41 78v13m18-13v13" stroke="#ffd7b5" stroke-width="6"/>
      <path d="M35 94h10m10 0h10" stroke="#c62828" stroke-width="7"/>
      <path d="M38 55 22 68m40-13 16 13" stroke="#253858" stroke-width="11"/>
      <path d="M38 55 22 68m40-13 16 13" stroke="#ffd7b5" stroke-width="6"/>
      <path d="M40 48h20l13 34q-23 7-46 0Z" fill="#ec5fa5"/>
      <path d="M29.5 76q20.5 6 41 0" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="50" cy="58" r="2.5" fill="#fff" stroke="none"/>
      <circle cx="50" cy="67" r="2.5" fill="#fff" stroke="none"/>
      <circle cx="21" cy="37" r="8" fill="#e07b28"/><circle cx="17" cy="49" r="6" fill="#e07b28"/>
      <circle cx="79" cy="37" r="8" fill="#e07b28"/><circle cx="83" cy="49" r="6" fill="#e07b28"/>
      <circle cx="50" cy="29" r="23" fill="#ffd7b5"/>
      <path d="M27 31C25 0 75 0 73 31 67 27 62 22 60 16 54 24 38 28 27 31Z" fill="#e07b28"/>
      <circle cx="41" cy="34" r="3.5" fill="#253858" stroke="none"/>
      <circle cx="59" cy="34" r="3.5" fill="#253858" stroke="none"/>
      <circle cx="34" cy="41" r="3.5" fill="#ffab9c" stroke="none"/>
      <circle cx="66" cy="41" r="3.5" fill="#ffab9c" stroke="none"/>
      <path d="M44 42q6 5 12 0" fill="none"/>
      <path d="M26 27l-9-5v11Zm0 0 7-6 1 10Z" fill="#ec5fa5" stroke-width="2"/>
      <path d="M74 27l9-5v11Zm0 0-7-6-1 10Z" fill="#ec5fa5" stroke-width="2"/>`],
    ["ball", "#1f5f99", `
      <circle cx="50" cy="50" r="40" fill="#fff"/>
      <path d="M44 32Q28 24 25.5 18.500A40 40 0 0 1 62 11.900Q48 20 44 32Z" fill="#e53935"/>
      <path d="M44 32Q66 22 79 22.500A40 40 0 0 1 89.7 55Q70 34 44 32Z" fill="#fff"/>
      <path d="M44 32Q70 34 89.7 55A40 40 0 0 1 68 85.700Q66 54 44 32Z" fill="#42a5f5"/>
      <path d="M44 32Q66 54 68 85.700A40 40 0 0 1 30 84.600Q32 56 44 32Z" fill="#fff"/>
      <path d="M44 32Q32 56 30 84.600A40 40 0 0 1 10.2 46Q24 32 44 32Z" fill="#ffca28"/>
      <circle cx="44" cy="32" r="6" fill="#fff"/>`],
    ["kite", "#b34700", `
      <path d="M41 66q-16 3-12 13t-19 13" fill="none" stroke-width="3"/>
      <path d="M31 73l-10-5 1 11Zm0 0 9 7 1-11Z" fill="#42a5f5" stroke-width="2"/>
      <path d="M22 88l-7-8-3 10Zm0 0 4 9 6-8Z" fill="#ab47bc" stroke-width="2"/>
      <path d="M70 6 36 24l22 11Z" fill="#ffca28"/>
      <path d="M70 6 58 35l28 13Z" fill="#ef5350"/>
      <path d="M36 24l5 42 17-31Z" fill="#42a5f5"/>
      <path d="M86 48 41 66l17-31Z" fill="#66bb6a"/>`],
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
    ["video game", "#4a3fa3", `
      <rect x="6" y="26" width="88" height="50" rx="16" fill="#7e6be0"/>
      <rect x="28" y="33" width="44" height="36" rx="4" fill="#9be7ff"/>
      <path d="M29.5 60h41v5.5a2 2 0 0 1-2 2h-37a2 2 0 0 1-2-2Z" fill="#43a047" stroke="none"/>
      <path d="M52 52h14" stroke="#b5651d" stroke-width="5" stroke-linecap="butt"/>
      <circle cx="59" cy="43" r="3.5" fill="#ffca28" stroke-width="1.5"/>
      <path d="M35 60v-4h8v4M37 56v-5h4v5" fill="#e53935" stroke-width="1.5"/>
      <path d="M14.5 45h4v-4h5v4h4v5h-4v4h-5v-4h-4Z" transform="translate(-3.5 0)" fill="#fff" stroke-width="2"/>
      <circle cx="83" cy="42" r="4.5" fill="#ffca28" stroke-width="2"/>
      <circle cx="80" cy="56" r="4.5" fill="#ef5350" stroke-width="2"/>`],
  ];

  const toWord = ([word, color, drawing]) => ({
    word,
    color,
    picture: `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <g stroke="#253858" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
      </svg>`,
  });

  window.Christmas = {
    words: things.map(toWord),
    moreWords: moreThings.map(toWord),
    confetti: ["⭐", "🎄", "🔔", "❄️", "✨"],
  };
})();
