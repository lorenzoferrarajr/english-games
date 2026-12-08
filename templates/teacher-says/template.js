// Template "Teacher Says": the teacher gives an instruction ("Open the book!") and the child
// does it on the matching picture: taps it, swipes it or rubs it, and the picture changes
// from "before" to "done". Total physical response, on a screen.
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.teacherSays({
//     title: "classroom actions",                 // start screen heading (HTML)
//     words: [{
//       word: "open",                               // the word taught (start screen)
//       say: "open the book!",                      // optional: the instruction, spoken and written
//       before: "<svg…>",                           // the picture before the action
//       picture: "<svg…>",                          // the picture of the action, done
//       gesture: "tap",                             // "tap", "up", "down", "left", "right" or "rub"
//     }],
//     teacher: "🧑‍🏫",                               // optional: who gives the instructions
//     endPicture: "★", endTitle: "Well done!", endSpeech: ["Well done! You did it!"], confetti: ["⭐"], // optional
//     choices: 4, swipe: 0.4, rub: 2.5, nextMs: 2200, // optional settings
//   });
//
// The page provides the top bar (#progress, #mute), an empty <main> and #celebrate.
// Uses ../../shared/kit.js (window.Kit) for speech, sounds, mute, progress and celebrations.
window.Templates = window.Templates || {};

window.Templates.teacherSays = function (game) {
  "use strict";

  const WORDS = game.words;
  const TEACHER = game.teacher || "🧑‍🏫";
  const CHOICES = Math.min(game.choices || 4, WORDS.length); // pictures on the board
  const SWIPE = game.swipe || 0.4; // a swipe: this fraction of the picture's size
  const RUB = game.rub || 2.5; // rubbing: this many picture sizes of finger travel
  const NEXT_MS = game.nextMs || 2200; // pause after a right answer
  const BACK = game.backButton || { picture: WORDS[0].picture, label: "Back to the pictures" };

  // Direction of each swipe gesture; the guide hand for every gesture
  const DIRECTIONS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const HANDS = { tap: "👆", up: "👆", down: "👇", left: "👈", right: "👉", rub: "👆" };

  // ---------- Screens ----------
  document.querySelector("main").innerHTML = `
    <!-- Start screen: tap an action to hear it -->
    <section id="screen-start" class="screen active">
      <h1 class="title">${game.title}</h1>
      <div id="learn-cards" class="ts-learn"></div>
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <!-- Game screen: listen and do it -->
    <section id="screen-game" class="screen">
      <div class="prompt">
        <span class="ts-teacher" aria-hidden="true">${TEACHER}</span>
        <button id="listen" class="listen" type="button" aria-label="Listen again">🔊</button>
        <div id="bubble" class="bubble ts-bubble" aria-live="polite"></div>
      </div>
      <div id="choices" class="ts-board"></div>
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
    questions: [], // the words of this round, in order
    index: 0,
    chosen: null, // the right card, once the child has touched it
    busy: false, // true once the action is done, until the next question
    drag: null, // the finger doing the action: { id, x, y, x0, y0 }
    timers: [],
  };

  function later(fn, ms) {
    state.timers.push(setTimeout(fn, ms));
  }

  function show(name) {
    state.timers.forEach(clearTimeout);
    state.timers = [];
    Kit.show(name);
  }

  // ---------- Start screen ----------
  function buildLearnCards() {
    WORDS.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ts-learn-card";
      btn.setAttribute("aria-label", item.word);
      btn.innerHTML = Kit.picture(item.picture) + `<span class="ts-word">${item.word}</span>`;
      btn.addEventListener("click", () => {
        Kit.speak(item.word);
        Kit.replayClass(btn, "cheer");
      });
      els.learnCards.appendChild(btn);
    });
  }

  // ---------- Game ----------
  function current() {
    return state.questions[state.index];
  }

  function startRound() {
    Kit.resetMistakes();
    state.questions = Kit.shuffle(WORDS); // every action once
    state.index = 0;
    show("game");
    nextQuestion();
  }

  function nextQuestion() {
    state.busy = false;
    state.chosen = null;
    state.drag = null;
    Kit.renderProgress(els.progress, state.questions.length, state.index);
    const item = current();
    els.bubble.textContent = item.say || item.word;

    // The right action and some others, in a random order, all showing "before"
    const others = Kit.shuffle(WORDS.filter((w) => w !== item)).slice(0, CHOICES - 1);
    els.choices.innerHTML = "";
    Kit.shuffle([item, ...others]).forEach((w, i) => {
      els.choices.appendChild(makeCard(w, i));
    });

    sayInstruction();
  }

  function sayInstruction() {
    const item = current();
    Kit.speak(item.say || item.word);
    Kit.replayClass(els.listen, "speaking");
  }

  function makeCard(item, i) {
    const gesture = item.gesture || "tap";
    const card = document.createElement("button");
    card.type = "button";
    card.className = "ts-card appear";
    card.style.setProperty("--appear-delay", i * 0.05 + "s");
    card.setAttribute("aria-label", item.word);
    card.dataset.gesture = gesture;
    card.innerHTML =
      `<span class="ts-layer ts-before">${Kit.picture(item.before)}</span>` +
      `<span class="ts-layer ts-after">${Kit.picture(item.picture)}</span>` +
      `<span class="ts-guide" aria-hidden="true">${HANDS[gesture] || "👆"}</span>`;
    card._item = item;
    card._rub = 0; // finger travel so far, for "rub"

    card.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      onDown(card, e);
    });
    card.addEventListener("pointermove", (e) => onMove(card, e));
    card.addEventListener("pointerup", (e) => onUp(card, e));
    card.addEventListener("pointercancel", (e) => onUp(card, e));
    // Keyboard (click with detail 0): choosing the right picture does the action at once
    card.addEventListener("click", (e) => {
      if (e.detail !== 0 || state.busy) return;
      if (card._item !== current()) wrong(card);
      else done(card);
    });
    return card;
  }

  function setProgress(card, p) {
    card.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
  }

  function onDown(card, e) {
    if (state.busy) return;
    if (state.chosen && state.chosen !== card) return; // the right one is already chosen
    if (card._item !== current()) {
      wrong(card);
      return;
    }
    if (!state.chosen) {
      state.chosen = card;
      card.classList.remove("appear");
      card.classList.add("chosen");
    }
    if (card.dataset.gesture === "tap") {
      done(card);
      return;
    }
    card.setPointerCapture(e.pointerId);
    card.classList.add("dragging");
    state.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY };
  }

  function onMove(card, e) {
    const d = state.drag;
    if (!d || d.id !== e.pointerId || state.busy) return;
    const size = card.getBoundingClientRect().width;
    const gesture = card.dataset.gesture;
    let p;
    if (gesture === "rub") {
      // Every bit of finger travel counts: the picture fills in as the child rubs
      card._rub += Math.hypot(e.clientX - d.x, e.clientY - d.y);
      p = card._rub / (size * RUB);
    } else {
      const [vx, vy] = DIRECTIONS[gesture] || [0, 1];
      p = ((e.clientX - d.x0) * vx + (e.clientY - d.y0) * vy) / (size * SWIPE);
    }
    d.x = e.clientX;
    d.y = e.clientY;
    if (p > 0.05) card.classList.add("moving");
    setProgress(card, p);
    if (p >= 1) done(card);
  }

  function onUp(card, e) {
    const d = state.drag;
    if (!d || d.id !== e.pointerId) return;
    state.drag = null;
    card.classList.remove("dragging");
    if (state.busy) return;
    // A swipe that stopped half way goes back; rubbing keeps what was done
    if (card.dataset.gesture !== "rub") {
      card.classList.remove("moving");
      setProgress(card, 0);
    }
  }

  function wrong(card) {
    Kit.recordMistake();
    Kit.sfx.oops();
    card.classList.remove("appear");
    Kit.replayClass(card, "wobble");
  }

  function done(card) {
    if (state.busy) return;
    state.busy = true;
    state.drag = null;
    card.classList.remove("appear", "dragging");
    card.classList.add("chosen", "moving");
    setProgress(card, 1);
    Kit.replayClass(card, "right");
    els.choices.querySelectorAll(".ts-card").forEach((c) => {
      if (c !== card) c.classList.add("faded");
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
    sayInstruction();
  });
};

// Everything this template can say for a game's content: record.js records it.
window.Templates.teacherSays.phrases = (game) => [
  ...game.words.flatMap((w) => [w.word, w.say || w.word]),
  ...Kit.commonPhrases(game),
];
