// Template "Listen and Find": a voice says a word and the child taps the matching picture.
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.listenAndFind({
//     title: "Halloween!",                          // learn screen heading (HTML)
//     words: [{ word: "ghost", picture: "<svg…>" }], // picture: SVG drawing or an emoji
//     backButton: { picture: "<svg…>", label: "Back to the pictures" }, // end screen → learn screen
//     endPicture: "<svg…>",                         // optional, default ★
//     endTitle: "Happy Halloween!",                 // optional, default "Well done!"
//     endSpeech: ["Well done!", "Happy Halloween!"], // optional
//     confetti: ["🎃", "🦇"],                        // optional, default stars
//     timesEach: 2, nextMs: 2200, // optional settings
//   });
//
// The page provides the top bar (#progress, #mute), an empty <main> and #celebrate.
// Uses ../../shared/kit.js (window.Kit) for speech, sounds, mute, progress and celebrations.
window.Templates = window.Templates || {};

window.Templates.listenAndFind = function (game) {
  "use strict";

  const WORDS = game.words;
  const TIMES_EACH = game.timesEach || 2; // every word is asked this many times per round
  const NEXT_MS = game.nextMs || 2200; // pause after a right answer
  const BACK = game.backButton || { picture: WORDS[0].picture, label: "Back to the pictures" };

  // ---------- Screens ----------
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
      ${Kit.cup(game.endPicture)}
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
  };

  // ---------- State ----------
  const state = {
    questions: [], // words to ask this round
    index: 0,
    busy: false,
    timers: [],
  };

  function later(fn, ms) {
    state.timers.push(setTimeout(fn, ms));
  }

  function clearTimers() {
    state.timers.forEach(clearTimeout);
    state.timers = [];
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
    Kit.resetMistakes();
    state.questions = makeQuestions();
    state.index = 0;
    show("game");
    nextQuestion();
  }

  function nextQuestion() {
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
  }

  function sayWord() {
    Kit.speak(current());
    Kit.replayClass(els.listen, "speaking");
  }

  function onChoice(btn) {
    if (state.busy) return;

    if (btn.dataset.word === current()) {
      state.busy = true;
      btn.classList.remove("appear");
      Kit.replayClass(btn, "right");
      els.choices.querySelectorAll(".char").forEach((c) => {
        if (c !== btn) c.classList.add("faded");
      });
      Kit.sfx.success();
      Kit.speak(Kit.pick(Kit.PRAISE));
      Kit.celebrate(8, game.confetti);
      Kit.renderProgress(els.progress, state.questions.length, state.index + 1);
      later(() => Kit.afterSpeech(() => {
        state.index++;
        if (state.index >= state.questions.length) endRound();
        else nextQuestion();
      }, 0), NEXT_MS);
    } else {
      Kit.recordMistake();
      Kit.sfx.oops();
      btn.classList.remove("appear");
      Kit.replayClass(btn, "wobble");
    }
  }

  function endRound() {
    show("end");
    Kit.finishRound(state.questions.length, game);
  }

  // ---------- Wire up ----------
  buildLearnCards();
  Kit.setupMute(els.mute);

  els.play.addEventListener("click", startRound);
  els.again.addEventListener("click", startRound);
  els.learn.addEventListener("click", () => show("start"));
  els.listen.addEventListener("click", () => {
    if (state.busy) return;
    sayWord();
  });
};

// Everything this template can say for a game's content: record.js records it.
window.Templates.listenAndFind.phrases = (game) => [...game.words.map((w) => w.word), ...Kit.commonPhrases(game)];
