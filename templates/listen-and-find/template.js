// Template "Listen and Find": a voice says a word and the child taps the matching picture.
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.listenAndFind({
//     title: "Halloween!",                          // learn screen heading (HTML)
//     words: [{ word: "ghost", picture: "<svg…>" }], // picture: SVG drawing or an emoji
//     backButton: { picture: "<svg…>", label: "Back to the pictures" }, // end screen → learn screen
//     endPicture: "<svg…>",                         // optional, default 🏆
//     endTitle: "Happy Halloween!",                 // optional, default "Well done!"
//     endSpeech: ["Well done!", "Happy Halloween!"], // optional
//     confetti: ["🎃", "🦇"],                        // optional, default stars
//     timesEach: 2, firstHintMs: 5000, hintMs: 7000, nextMs: 2200, // optional settings
//   });
//
// The page provides the top bar (#progress, #mute), an empty <main> and #celebrate.
// Uses ../../shared/kit.js (window.Kit) for speech, sounds, mute, progress and celebrations.
window.Templates = window.Templates || {};

window.Templates.listenAndFind = function (game) {
  "use strict";

  const WORDS = game.words;
  const TIMES_EACH = game.timesEach || 2; // every word is asked this many times per round
  const FIRST_HINT_MS = game.firstHintMs || 5000; // idle time before repeating the word on the first question
  const HINT_MS = game.hintMs || 7000; // idle time before repeating the word afterwards
  const NEXT_MS = game.nextMs || 2200; // pause after a right answer
  const END_PICTURE = game.endPicture || "🏆";
  const BACK = game.backButton || { picture: WORDS[0].picture, label: "Back to the pictures" };

  // ---------- Screens ----------
  const isSvg = (html) => String(html).trim().startsWith("<");
  document.querySelector("main").innerHTML = `
    <!-- Learn screen: tap a picture to hear its name -->
    <section id="screen-start" class="screen active">
      <h1 class="title">${game.title}</h1>
      <div id="learn-cards" class="chars learn"></div>
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <!-- Game screen: listen and tap the right picture -->
    <section id="screen-game" class="screen">
      <div class="prompt">
        <button id="listen" class="listen" type="button" aria-label="Listen again">🔊</button>
        <div id="bubble" class="bubble" aria-live="polite"></div>
      </div>
      <div id="choices" class="chars"></div>
    </section>

    <!-- End screen -->
    <section id="screen-end" class="screen">
      <div class="trophy${isSvg(END_PICTURE) ? " end-picture" : ""}" aria-hidden="true">${END_PICTURE}</div>
      <h2 class="well-done">${game.endTitle || "Well done!"}</h2>
      <div id="end-stars" class="end-stars" aria-hidden="true"></div>
      <div class="end-buttons">
        <button id="learn" class="small-btn" type="button" aria-label="${BACK.label}">${BACK.picture}</button>
        <button id="again" class="big-btn" type="button" aria-label="Play again">▶</button>
      </div>
    </section>`;

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const els = {
    learnCards: $("learn-cards"),
    play: $("play"),
    listen: $("listen"),
    bubble: $("bubble"),
    choices: $("choices"),
    progress: $("progress"),
    mute: $("mute"),
    again: $("again"),
    learn: $("learn"),
    endStars: $("end-stars"),
  };

  // ---------- State ----------
  const state = {
    questions: [], // words to ask this round
    index: 0,
    wrong: 0, // wrong taps on this question
    idles: 0, // how many times the idle timer fired on this question
    busy: false,
    timers: [],
    idleTimer: 0,
  };

  function later(fn, ms) {
    state.timers.push(setTimeout(fn, ms));
  }

  function clearTimers() {
    state.timers.forEach(clearTimeout);
    state.timers = [];
    clearTimeout(state.idleTimer);
  }

  function show(name) {
    clearTimers();
    Kit.show(name);
  }

  function makeCharButton(item, withLabel) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "char";
    btn.dataset.word = item.word;
    btn.setAttribute("aria-label", item.word);
    btn.innerHTML = Kit.picture(item.picture) + (withLabel ? `<span class="char-word">${item.word}</span>` : "");
    btn.style.setProperty("--delay", -Kit.rand(0, 3).toFixed(2) + "s"); // float out of step
    return btn;
  }

  // ---------- Learn screen ----------
  function buildLearnCards() {
    WORDS.forEach((item) => {
      const btn = makeCharButton(item, true);
      btn.addEventListener("click", () => {
        Kit.speak(item.word);
        Kit.replayClass(btn, "cheer");
      });
      els.learnCards.appendChild(btn);
    });
  }

  // ---------- Game ----------
  // Each word TIMES_EACH times, shuffled, never the same word twice in a row.
  function makeQuestions() {
    const words = [];
    WORDS.forEach((item) => {
      for (let i = 0; i < TIMES_EACH; i++) words.push(item.word);
    });
    let list = Kit.shuffle(words);
    for (let tries = 0; tries < 200 && list.some((w, i) => w === list[i - 1]); tries++) {
      list = Kit.shuffle(words);
    }
    return list;
  }

  function current() {
    return state.questions[state.index];
  }

  function startRound() {
    state.questions = makeQuestions();
    state.index = 0;
    show("game");
    nextQuestion();
  }

  function nextQuestion() {
    state.wrong = 0;
    state.idles = 0;
    state.busy = false;
    Kit.renderProgress(els.progress, state.questions.length, state.index);
    els.bubble.textContent = current();

    // All pictures, in a new random order each time
    els.choices.innerHTML = "";
    Kit.shuffle(WORDS).forEach((item, i) => {
      const btn = makeCharButton(item, false);
      btn.classList.add("appear");
      btn.style.setProperty("--appear-delay", i * 0.04 + "s");
      // pointerdown feels instant on touch; click with detail 0 = keyboard
      btn.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        onChoice(btn);
      });
      btn.addEventListener("click", (e) => {
        if (e.detail === 0) onChoice(btn);
      });
      els.choices.appendChild(btn);
    });

    sayWord();
    resetIdle();
  }

  function sayWord() {
    Kit.speak(current());
    Kit.replayClass(els.listen, "speaking");
  }

  function targetButton() {
    return Array.from(els.choices.children).find((b) => b.dataset.word === current());
  }

  function showHint() {
    const btn = targetButton();
    if (btn) btn.classList.add("hint");
  }

  // If the child stops for a while, say the word again; the second time, also show it.
  function resetIdle() {
    clearTimeout(state.idleTimer);
    state.idleTimer = setTimeout(() => {
      if (state.busy) return;
      state.idles++;
      sayWord();
      if (state.idles >= 2) showHint();
      resetIdle();
    }, state.index === 0 && state.idles === 0 ? FIRST_HINT_MS : HINT_MS);
  }

  function onChoice(btn) {
    if (state.busy) return;
    resetIdle();

    if (btn.dataset.word === current()) {
      state.busy = true;
      clearTimeout(state.idleTimer);
      btn.classList.remove("hint", "appear");
      Kit.replayClass(btn, "right");
      els.choices.querySelectorAll(".char").forEach((c) => {
        if (c !== btn) c.classList.add("faded");
      });
      Kit.sfx.success();
      Kit.speak(current() + "!", Kit.pick(Kit.PRAISE));
      Kit.celebrate(8, game.confetti);
      Kit.renderProgress(els.progress, state.questions.length, state.index + 1);
      later(() => {
        state.index++;
        if (state.index >= state.questions.length) endRound();
        else nextQuestion();
      }, NEXT_MS);
    } else {
      state.wrong++;
      Kit.sfx.oops();
      btn.classList.remove("appear");
      Kit.replayClass(btn, "wobble");
      // say the word again so the child can listen once more
      later(sayWord, 400);
      if (state.wrong >= 2) showHint();
    }
  }

  function endRound() {
    show("end");
    els.endStars.textContent = "⭐".repeat(state.questions.length);
    Kit.sfx.fanfare();
    Kit.speak(...(game.endSpeech || ["Well done! You did it!"]));
    Kit.celebrate(28, game.confetti);
  }

  // ---------- Wire up ----------
  buildLearnCards();
  Kit.setupMute(els.mute);

  els.play.addEventListener("click", startRound);
  els.again.addEventListener("click", startRound);
  els.learn.addEventListener("click", () => show("start"));
  els.listen.addEventListener("click", () => {
    sayWord();
    resetIdle();
  });
};
