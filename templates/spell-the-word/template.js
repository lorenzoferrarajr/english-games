// Template "Spell the Word": hear a word, see what it means, build it from letter tiles.
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.spellTheWord({
//     title: "1 2 3 <span>one two three</span>",  // learn screen heading (HTML)
//     words: [{ word: "three", label: "3", color: "#d99000" }], // label: big text on cards and clue
//     clue: (item) => "<span class='obj'>🍎</span>…", // optional: HTML shown next to the label
//     backButton: { picture: "1 2 3", label: "Back to the numbers" }, // end screen → learn screen
//     endPicture: "🏆",                           // optional, default 🏆
//     endTitle: "Well done!",                     // optional
//     endSpeech: ["Well done! You did it!"],      // optional
//     confetti: ["⭐"],                            // optional, default stars
//     firstHintMs: 3500, hintMs: 7000, nextWordMs: 2600, // optional settings
//   });
//
// Words are lowercase a–z only. The page provides the top bar (#progress, #mute), an empty
// <main> and #celebrate. Uses ../../shared/kit.js (window.Kit).
window.Templates = window.Templates || {};

window.Templates.spellTheWord = function (game) {
  "use strict";

  const WORDS = game.words;
  const FIRST_HINT_MS = game.firstHintMs || 3500; // idle time before a hint on the very first word
  const HINT_MS = game.hintMs || 7000; // idle time before a hint afterwards
  const NEXT_WORD_MS = game.nextWordMs || 2600; // pause after a word is completed
  const END_PICTURE = game.endPicture || "🏆";
  const BACK = game.backButton || { picture: WORDS[0].label, label: "Back to the words" };

  // ---------- Screens ----------
  const isSvg = (html) => String(html).trim().startsWith("<");
  document.querySelector("main").innerHTML = `
    <!-- Learn screen: tap a card to hear the word, then press play -->
    <section id="screen-start" class="screen active">
      <h1 class="title">${game.title}</h1>
      <div id="cards" class="cards"></div>
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <!-- Game screen: build the word from letter tiles -->
    <section id="screen-game" class="screen">
      <div class="clue">
        <button id="numeral" class="numeral" type="button" aria-label="Hear the word">
          <span id="numeral-text"></span>
          <span class="speaker" aria-hidden="true">🔊</span>
        </button>
        <div id="objects" class="objects" aria-hidden="true"></div>
      </div>
      <div id="slots" class="slots" aria-hidden="true"></div>
      <div id="tiles" class="tiles"></div>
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
    cards: $("cards"),
    play: $("play"),
    numeral: $("numeral"),
    numeralText: $("numeral-text"),
    objects: $("objects"),
    slots: $("slots"),
    tiles: $("tiles"),
    progress: $("progress"),
    mute: $("mute"),
    again: $("again"),
    learn: $("learn"),
    endStars: $("end-stars"),
  };

  // ---------- State ----------
  const state = {
    round: [], // the words for this round
    index: 0, // which word of the round we are on
    filled: 0, // letters placed so far
    wrong: 0, // wrong taps for the current letter
    busy: false, // true while celebrating a finished word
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

  // ---------- Learn screen ----------
  function buildCards() {
    WORDS.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.style.setProperty("--c", item.color);
      card.setAttribute("aria-label", item.word);
      card.innerHTML = `<span class="card-num">${item.label}</span><span class="card-word">${item.word}</span>`;
      card.addEventListener("click", () => {
        Kit.speak(item.word);
        Kit.replayClass(card, "bounce");
      });
      els.cards.appendChild(card);
    });
  }

  // ---------- Game ----------
  function current() {
    return state.round[state.index];
  }

  function startRound() {
    state.round = Kit.shuffle(WORDS); // every round covers all the words, in random order
    state.index = 0;
    show("game");
    nextWord();
  }

  // Shuffle the letters so they are not already in the right order.
  function scramble(word) {
    let letters = word.split("");
    for (let tries = 0; tries < 20 && letters.join("") === word; tries++) {
      letters = Kit.shuffle(letters);
    }
    return letters;
  }

  function nextWord() {
    const item = current();
    state.filled = 0;
    state.wrong = 0;
    state.busy = false;
    Kit.renderProgress(els.progress, state.round.length, state.index);

    els.numeralText.innerHTML = item.label;
    els.numeral.style.setProperty("--c", item.color);
    els.objects.innerHTML = game.clue ? game.clue(item) : "";

    // One empty box per letter: the child spells the word from memory
    els.slots.innerHTML = "";
    els.slots.classList.remove("done");
    item.word.split("").forEach((letter) => {
      const slot = document.createElement("span");
      slot.className = "slot";
      slot.dataset.letter = letter;
      els.slots.appendChild(slot);
    });

    // Letter tiles to tap
    els.tiles.innerHTML = "";
    scramble(item.word).forEach((letter) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "tile";
      tile.textContent = letter;
      tile.dataset.letter = letter;
      tile.setAttribute("aria-label", letter);
      // pointerdown feels instant on touch; click with detail 0 = keyboard
      tile.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        onTile(tile);
      });
      tile.addEventListener("click", (e) => {
        if (e.detail === 0) onTile(tile);
      });
      els.tiles.appendChild(tile);
    });

    markNextSlot();
    sayWord();
    resetIdle();
  }

  function sayWord() {
    Kit.speak(current().word);
    Kit.replayClass(els.numeral, "speaking");
  }

  function markNextSlot() {
    Array.from(els.slots.children).forEach((slot, i) => {
      slot.classList.toggle("next", i === state.filled);
    });
  }

  function showHint() {
    const expected = current().word[state.filled];
    const tile = Array.from(els.tiles.children).find(
      (t) => !t.classList.contains("used") && t.dataset.letter === expected
    );
    if (tile) tile.classList.add("hint");
  }

  function clearHint() {
    Array.from(els.tiles.children).forEach((t) => t.classList.remove("hint"));
  }

  // If the child stops for a while, repeat the word and show which tile is next.
  function resetIdle() {
    clearTimeout(state.idleTimer);
    const firstEver = state.index === 0 && state.filled === 0;
    state.idleTimer = setTimeout(() => {
      if (state.busy) return;
      sayWord();
      showHint();
      resetIdle();
    }, firstEver ? FIRST_HINT_MS : HINT_MS);
  }

  function onTile(tile) {
    if (state.busy || tile.classList.contains("used")) return;
    resetIdle();
    const item = current();

    if (tile.dataset.letter === item.word[state.filled]) {
      tile.classList.add("used");
      tile.disabled = true;
      const slot = els.slots.children[state.filled];
      slot.textContent = slot.dataset.letter;
      slot.classList.add("filled");
      Kit.replayClass(slot, "bounce");
      state.filled++;
      state.wrong = 0;
      clearHint();
      markNextSlot();
      if (state.filled === item.word.length) wordDone();
      else Kit.sfx.pop();
    } else {
      state.wrong++;
      Kit.sfx.oops();
      Kit.replayClass(tile, "wobble");
      if (state.wrong >= 2) showHint();
    }
  }

  function wordDone() {
    state.busy = true;
    clearTimeout(state.idleTimer);
    Kit.sfx.success();
    Kit.replayClass(els.slots, "done");
    Kit.speak(current().word, Kit.pick(Kit.PRAISE));
    Kit.celebrate(14, game.confetti);
    Kit.renderProgress(els.progress, state.round.length, state.index + 1);

    later(() => {
      state.index++;
      if (state.index >= state.round.length) endRound();
      else nextWord();
    }, NEXT_WORD_MS);
  }

  function endRound() {
    show("end");
    els.endStars.textContent = "⭐".repeat(state.round.length);
    Kit.sfx.fanfare();
    Kit.speak(...(game.endSpeech || ["Well done! You did it!"]));
    Kit.celebrate(28, game.confetti);
  }

  // ---------- Wire up ----------
  buildCards();
  Kit.setupMute(els.mute);

  els.play.addEventListener("click", startRound);
  els.again.addEventListener("click", startRound);
  els.learn.addEventListener("click", () => show("start"));
  els.numeral.addEventListener("click", () => {
    sayWord();
    resetIdle();
  });
};
