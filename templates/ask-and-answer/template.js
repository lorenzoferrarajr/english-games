// Template "Ask and Answer": a character asks a question about a picture ("What shape is it?")
// and the child answers with a whole sentence ("It's a red circle.").
// The answer is built by tapping word tiles into the gaps of a sentence, or, with
// answerBy: "voice", said out loud and checked with the browser's speech recognition
// (tiles are used only when recognition isn't available or doesn't work on the device).
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.askAndAnswer({
//     title: "What Shape Is It?",                   // start screen heading (HTML)
//     question: "what shape is it?",
//     answer: "it's {a} {colour} {shape}",           // {slot}: a gap; {a}: "a" or "an" for the next word
//     slots: {                                       // the words for each gap, in any order
//       colour: [{ word: "red", picture: "<svg…>", color: "#ef4f55", heard: ["read"] }],
//       shape: [{ word: "circle", picture: "<svg…>" }],
//     },
//     picture: (answer) => "<svg…>",                 // the picture asked about; answer = { colour: item, shape: item }
//     example: { colour: "red", shape: "circle" },   // optional: the example on the start screen
//     answerBy: "tiles",                             // optional: "tiles" (default) or "voice"
//     asker: "🦉", answerer: "🧒",                    // optional: who asks, who answers
//     endPicture: "★", endTitle: "Well done!", endSpeech: ["Well done! You did it!"], confetti: ["⭐"], // optional
//     questions: 8, choices: 3, // optional settings
//   });
//
// The page provides the top bar (#progress, #mute), an empty <main> and #celebrate.
// Uses ../../shared/kit.js (window.Kit) and, for answerBy: "voice", ../../shared/listen.js (window.Listen).
window.Templates = window.Templates || {};

window.Templates.askAndAnswer = function (game) {
  "use strict";

  const SLOTS = game.slots;
  const QUESTIONS = game.questions || 8; // questions per round
  const CHOICES = game.choices || 3; // tiles offered for each gap
  const ASKER = game.asker || "🦉";
  const ANSWERER = game.answerer || "🧒";

  // The answer sentence: its parts, its gaps and its words for a choice (see answerText below)
  const { PARTS, SLOT_ORDER, answerWords, sentence } = window.Templates.askAndAnswer.answerText(game);

  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- Screens ----------
  const findItem = (slot, word) => SLOTS[slot].find((x) => x.word === word) || SLOTS[slot][0];
  const exampleChoice = {};
  SLOT_ORDER.forEach((slot) => {
    exampleChoice[slot] = findItem(slot, game.example && game.example[slot]);
  });

  document.querySelector("main").innerHTML = `
    <!-- Start screen: an example question and answer, the words to tap and hear, ▶ -->
    <section id="screen-start" class="screen active">
      <h1 class="title">${game.title}</h1>
      <div class="example">
        <div class="aa-picture example-picture" aria-hidden="true">${Kit.picture(game.picture(exampleChoice))}</div>
        <div class="example-talk">
          <button id="example-q" class="talk-line" type="button">
            <span class="who" aria-hidden="true">${ASKER}</span><span class="talk-bubble">${game.question}</span>
          </button>
          <button id="example-a" class="talk-line answer-line" type="button">
            <span class="who" aria-hidden="true">${ANSWERER}</span><span class="talk-bubble">${sentence(exampleChoice)}</span>
          </button>
        </div>
      </div>
      <div id="learn-tiles" class="learn-tiles"></div>
      <p id="voice-note" class="voice-note" hidden></p>
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <!-- Game screen: the question, the picture, the answer with gaps, and the tiles or the microphone -->
    <section id="screen-game" class="screen">
      <div class="talk-line question-line">
        <button id="ask" class="listen who-btn" type="button" aria-label="Hear the question again">${ASKER}</button>
        <div id="question" class="bubble question">${game.question}</div>
      </div>
      <div id="picture" class="aa-picture" aria-hidden="true"></div>
      <div class="talk-line">
        <span class="who" aria-hidden="true">${ANSWERER}</span>
        <div id="answer" class="bubble answer" aria-live="polite"></div>
      </div>
      <div id="tiles" class="tiles"></div>
      <div id="voice" class="voice" hidden>
        <button id="mic" class="mic pulse" type="button" aria-label="Tap to speak" aria-disabled="true">
          <span aria-hidden="true">🎤</span><span class="mic-label">tap to speak</span>
        </button>
        <div id="heard" class="heard" aria-live="polite"></div>
      </div>
    </section>

    <!-- End screen -->
    <section id="screen-end" class="screen">
      ${Kit.cup(game.endPicture)}
      <h2 class="well-done">${game.endTitle || "Well done!"}</h2>
      <div id="end-stars" class="end-stars" aria-hidden="true"></div>
      <div class="end-buttons">
        <button id="back" class="small-btn" type="button" aria-label="Back to the start">${ASKER}</button>
        <button id="again" class="big-btn" type="button" aria-label="Play again">▶</button>
      </div>
    </section>`;

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const els = {
    learnTiles: $("learn-tiles"),
    exampleQ: $("example-q"),
    exampleA: $("example-a"),
    voiceNote: $("voice-note"),
    play: $("play"),
    ask: $("ask"),
    picture: $("picture"),
    answer: $("answer"),
    tiles: $("tiles"),
    voice: $("voice"),
    mic: $("mic"),
    heard: $("heard"),
    progress: $("progress"),
    mute: $("mute"),
    again: $("again"),
    back: $("back"),
  };

  // ---------- State ----------
  const state = {
    questions: [], // the answers to find this round: [{ slot: item }]
    index: 0,
    filled: {}, // gaps filled so far on this question: { slot: item }
    slotIndex: 0, // the gap to fill next (tiles)
    useTiles: false, // this question is answered with tiles
    voiceOff: false, // speech recognition can't be used on this device: tiles for the rest
    busy: false,
    timers: [],
  };

  const mic =
    game.answerBy === "voice" && window.Listen
      ? Listen.mic(els.mic, els.heard, { enabled: () => !state.busy && !state.useTiles, onResult: (r) => onHeard(r) })
      : null;

  function later(fn, ms) {
    state.timers.push(setTimeout(fn, ms));
  }

  function clearTimers() {
    state.timers.forEach(clearTimeout);
    state.timers = [];
  }

  function show(name) {
    clearTimers();
    if (mic) mic.cancel();
    Kit.show(name);
  }

  // Taps feel instant with pointerdown; click with detail 0 = keyboard
  function onTap(el, fn) {
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      fn();
    });
    el.addEventListener("click", (e) => {
      if (e.detail === 0) fn();
    });
  }

  function makeTile(slot, item) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile";
    btn.dataset.slot = slot;
    btn.dataset.word = item.word;
    btn.setAttribute("aria-label", item.word);
    btn.innerHTML = `${Kit.picture(item.picture)}<span class="tile-word">${item.word}</span>`;
    return btn;
  }

  // ---------- Start screen ----------
  function buildStart() {
    // Before ▶ these speak from click: a touch pointerdown doesn't unlock audio (AGENTS.md)
    els.exampleQ.addEventListener("click", () => {
      Kit.speak(capital(game.question));
      Kit.replayClass(els.exampleQ, "speaking");
    });
    els.exampleA.addEventListener("click", () => {
      Kit.speak(sentence(exampleChoice));
      Kit.replayClass(els.exampleA, "speaking");
    });
    SLOT_ORDER.forEach((slot) => {
      const row = document.createElement("div");
      row.className = "tile-row";
      SLOTS[slot].forEach((item) => {
        const btn = makeTile(slot, item);
        btn.addEventListener("click", () => {
          Kit.speak(item.word);
          Kit.replayClass(btn, "cheer");
        });
        row.appendChild(btn);
      });
      els.learnTiles.appendChild(row);
    });
    if (game.answerBy === "voice") {
      const note = window.Listen ? Listen.note() : "🎤 shared/listen.js isn't loaded.";
      if (note) {
        els.voiceNote.hidden = false;
        els.voiceNote.textContent = note + " The answers will be built with tiles.";
      }
    }
  }

  // ---------- Round ----------
  // Each gap's words in a shuffled cycle, so every word comes up about as often,
  // and the same picture never comes twice in a row.
  function makeQuestions() {
    const cycles = {};
    SLOT_ORDER.forEach((slot) => {
      cycles[slot] = [];
      while (cycles[slot].length < QUESTIONS) cycles[slot] = cycles[slot].concat(Kit.shuffle(SLOTS[slot]));
    });
    const list = [];
    for (let i = 0; i < QUESTIONS; i++) {
      const q = {};
      SLOT_ORDER.forEach((slot) => {
        q[slot] = cycles[slot][i];
      });
      list.push(q);
    }
    // Avoid the very same answer twice in a row
    const key = (q) => SLOT_ORDER.map((s) => q[s].word).join(" ");
    for (let i = 1; i < list.length; i++) {
      if (key(list[i]) === key(list[i - 1]) && i + 1 < list.length) {
        [list[i], list[i + 1]] = [list[i + 1], list[i]];
      }
    }
    return list;
  }

  function current() {
    return state.questions[state.index];
  }

  function startRound() {
    Kit.resetMistakes();
    state.questions = makeQuestions();
    state.index = 0;
    show("game");
    nextQuestion();
  }

  function nextQuestion() {
    state.filled = {};
    state.slotIndex = 0;
    state.busy = false;
    state.useTiles = game.answerBy !== "voice" || state.voiceOff || !mic || !!Listen.note();
    if (mic) mic.cancel();
    Kit.renderProgress(els.progress, state.questions.length, state.index);

    els.picture.innerHTML = Kit.picture(game.picture(current()));
    Kit.replayClass(els.picture, "appear");
    els.answer.classList.remove("done");
    els.heard.textContent = "";
    renderAnswer();
    showAnswerMode();

    if (state.index === 0 && !state.useTiles) askQuestion("Tap the microphone, then speak when it turns green.");
    else askQuestion();
  }

  function showAnswerMode() {
    els.voice.hidden = state.useTiles;
    els.tiles.hidden = !state.useTiles;
    if (state.useTiles) buildTiles();
  }

  function askQuestion(...before) {
    Kit.speak(...before, capital(game.question));
    Kit.replayClass(els.ask, "speaking");
    if (mic && !state.useTiles) mic.waitForSpeech();
  }

  // The answer bubble: the words, with a box for each gap (the next one marked)
  function renderAnswer() {
    const words = answerWords(state.filled);
    let gap = 0;
    els.answer.innerHTML = "";
    PARTS.forEach((p, i) => {
      const span = document.createElement("span");
      if (p.slot) {
        const item = state.filled[p.slot];
        span.className = "gap" + (item ? " filled" : "") + (!item && gap === state.slotIndex && state.useTiles ? " next" : "");
        span.dataset.slot = p.slot;
        span.textContent = item ? item.word : "";
        if (item && item.color) span.style.setProperty("--c", item.color);
        gap++;
      } else {
        span.className = "word" + (p.article ? " article" : "");
        span.textContent = words[i];
      }
      els.answer.appendChild(span);
    });
  }

  function sayAnswer() {
    Kit.speak(sentence(current()), Kit.pick(Kit.PRAISE));
  }

  function answered() {
    state.busy = true;
    SLOT_ORDER.forEach((slot) => {
      state.filled[slot] = current()[slot];
    });
    renderAnswer();
    Kit.replayClass(els.answer, "done");
    Kit.replayClass(els.picture, "cheer");
    Kit.sfx.success();
    sayAnswer();
    Kit.celebrate(10, game.confetti);
    Kit.renderProgress(els.progress, state.questions.length, state.index + 1);
    later(() => {
      Kit.afterSpeech(() => {
        if (document.body.dataset.screen !== "game") return;
        state.index++;
        if (state.index >= state.questions.length) endRound();
        else nextQuestion();
      });
    }, 600);
  }

  // ---------- Tiles ----------
  // One row of tiles for each gap; only the row of the next gap can be used.
  function buildTiles() {
    els.tiles.innerHTML = "";
    SLOT_ORDER.forEach((slot, s) => {
      const row = document.createElement("div");
      row.className = "tile-row";
      row.dataset.slot = slot;
      const right = current()[slot];
      const others = Kit.shuffle(SLOTS[slot].filter((x) => x !== right)).slice(0, CHOICES - 1);
      Kit.shuffle([right, ...others]).forEach((item) => {
        const btn = makeTile(slot, item);
        onTap(btn, () => onTile(btn, s));
        row.appendChild(btn);
      });
      els.tiles.appendChild(row);
    });
    markRows();
  }

  function markRows() {
    Array.from(els.tiles.children).forEach((row, s) => {
      row.classList.toggle("active", s === state.slotIndex);
      row.classList.toggle("used", s < state.slotIndex);
    });
  }

  function onTile(btn, s) {
    if (state.busy || s !== state.slotIndex) return;
    const slot = SLOT_ORDER[s];
    if (btn.dataset.word === current()[slot].word) {
      state.filled[slot] = current()[slot];
      state.slotIndex++;
      btn.classList.add("chosen");
      Kit.sfx.pop();
      renderAnswer();
      const gapEl = els.answer.querySelector(`.gap[data-slot="${slot}"]`);
      if (gapEl) Kit.replayClass(gapEl, "pop");
      if (state.slotIndex >= SLOT_ORDER.length) {
        markRows();
        answered();
      } else {
        Kit.speak(btn.dataset.word);
        markRows();
      }
    } else {
      Kit.recordMistake();
      Kit.sfx.oops();
      Kit.replayClass(btn, "wobble");
    }
  }

  // ---------- Voice (speech recognition, ../../shared/listen.js) ----------
  // Which word of each gap was said, if any: { slot: { item, right } }
  function check(text) {
    const found = {};
    SLOT_ORDER.forEach((slot) => {
      for (const item of SLOTS[slot]) {
        if (Listen.says(text, [item.word, ...(item.heard || [])])) {
          const right = item === current()[slot];
          if (!found[slot] || right) found[slot] = { item, right };
        }
      }
    });
    return found;
  }

  // The best of what may have been said: the one with the most gaps right
  function bestMatch(texts) {
    let best = { found: {}, score: -1 };
    texts.forEach((t) => {
      const found = check(t);
      const score = SLOT_ORDER.filter((s) => found[s] && found[s].right).length;
      if (score > best.score) best = { found, score };
    });
    return best;
  }

  function onHeard({ texts, error }) {
    if (document.body.dataset.screen !== "game") return;
    if (Listen.broken(error)) {
      // Recognition can't work here (no permission, no microphone, offline, …): use tiles
      state.voiceOff = true;
      els.heard.textContent = "";
      els.voiceNote.hidden = false;
      els.voiceNote.textContent = "🎤 Speech recognition didn't work (" + error + "): the answers are built with tiles.";
      switchToTiles();
      return;
    }
    const best = bestMatch(texts);
    if (best.score === SLOT_ORDER.length) {
      answered();
      return;
    }
    // Not (all) right: show the gaps that were right and let the child try again
    SLOT_ORDER.forEach((slot) => {
      if (best.found[slot] && best.found[slot].right) state.filled[slot] = current()[slot];
    });
    renderAnswer();
    if (!error && texts.some((text) => text.trim())) Kit.recordMistake();
    Kit.sfx.oops();
    Kit.replayClass(els.answer, "wobble");
    Kit.speak("Try again!");
    mic.waitForSpeech();
  }

  function switchToTiles() {
    state.useTiles = true;
    mic.cancel();
    // Tiles fill the gaps left to right: keep the first gaps already said right, empty the rest
    state.slotIndex = 0;
    while (state.slotIndex < SLOT_ORDER.length && state.filled[SLOT_ORDER[state.slotIndex]]) state.slotIndex++;
    SLOT_ORDER.forEach((slot, s) => {
      if (s >= state.slotIndex) delete state.filled[slot];
    });
    renderAnswer();
    showAnswerMode();
  }

  // ---------- End ----------
  function endRound() {
    show("end");
    Kit.finishRound(state.questions.length, game);
  }

  // ---------- Wire up ----------
  buildStart();
  Kit.setupMute(els.mute);

  els.play.addEventListener("click", startRound);
  els.again.addEventListener("click", startRound);
  els.back.addEventListener("click", () => show("start"));
  els.ask.addEventListener("click", () => {
    if (state.busy) return;
    if (mic) mic.cancel(); // stop listening while the question is said again
    askQuestion();
  });
};

// The answer of a game as text, used by the game and by phrases():
// PARTS (the answer as a list of parts: { text } plain words, { slot } a gap, { article: true }),
// SLOT_ORDER (the gaps, left to right), answerWords(choice) and sentence(choice).
window.Templates.askAndAnswer.answerText = function (game) {
  const PARTS = game.answer.split(/\s+/).map((w) => {
    const m = w.match(/^\{(\w+)\}$/);
    if (!m) return { text: w };
    if (m[1] === "a") return { article: true };
    return { slot: m[1] };
  });
  const SLOT_ORDER = PARTS.filter((p) => p.slot).map((p) => p.slot); // the gaps, left to right

  const startsWithVowel = (word) => /^[aeiou]/i.test(word);

  // The words of the answer for a choice { slot: item }; gaps not chosen yet are null.
  function answerWords(choice) {
    return PARTS.map((p, i) => {
      if (p.text) return p.text;
      if (p.slot) return choice[p.slot] ? choice[p.slot].word : null;
      // article: "an" before a vowel sound (we go by the letter: "an orange", "an oval")
      const next = PARTS.slice(i + 1).find((q) => !q.article);
      const nextWord = next && (next.text || (choice[next.slot] && choice[next.slot].word));
      return nextWord && startsWithVowel(nextWord) ? "an" : "a";
    });
  }

  function sentence(choice) {
    const s = answerWords(choice).join(" ") + ".";
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  return { PARTS, SLOT_ORDER, answerWords, sentence };
};

// Everything this template can say for a game's content: record.js records it.
window.Templates.askAndAnswer.phrases = (game) => {
  const { SLOT_ORDER, sentence } = window.Templates.askAndAnswer.answerText(game);
  // Every answer: one item for each gap, in every combination
  const choices = SLOT_ORDER.reduce(
    (list, slot) => list.flatMap((c) => game.slots[slot].map((item) => ({ ...c, [slot]: item }))),
    [{}]
  );
  return [
    game.question.charAt(0).toUpperCase() + game.question.slice(1),
    ...(game.answerBy === "voice" ? ["Tap the microphone, then speak when it turns green."] : []),
    ...Object.values(game.slots).flatMap((items) => items.map((item) => item.word)),
    ...choices.map(sentence),
    "Try again!",
    ...Kit.commonPhrases(game),
  ];
};
