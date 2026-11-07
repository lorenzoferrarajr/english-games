// Template "Connect the Pairs": connect each word to its picture.
// Connect by dragging a line between two cards, or by tapping one card and then the other.
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.connectThePairs({
//     title: "Count and Match",                  // start screen heading (HTML)
//     words: [{ word: "three", color: "#d99000" }], // color: the line and the matched card
//     picture: (item, i) => ({ html, label }),   // the card that goes with a word. Called for each
//                                                // card of a new board in order, i = 0 first.
//                                                // Its children hop when the card is tapped.
//     demo: { word: "two", picture: "<span>🐥</span><span>🐥</span>" }, // start screen example
//     endPicture: "🏆", endTitle: "Well done!", endSpeech: ["Well done! You did it!"], // optional
//     confetti: ["⭐"],                           // optional, default stars
//     perBoard: 5, firstHintMs: 5000, hintMs: 9000, nextBoardMs: 2600, dragThreshold: 12, // optional
//   });
//
// The page provides the top bar (#progress, #mute), an empty <main> and #celebrate.
// Uses ../../shared/kit.js (window.Kit).
window.Templates = window.Templates || {};

window.Templates.connectThePairs = function (game) {
  "use strict";

  const WORDS = game.words;
  const PER_BOARD = game.perBoard || 5; // pairs per board; a round shows every word once
  const FIRST_HINT_MS = game.firstHintMs || 5000; // idle time before a hint on the first board
  const HINT_MS = game.hintMs || 9000; // idle time before a hint afterwards
  const NEXT_BOARD_MS = game.nextBoardMs || 2600; // pause after a board is finished
  const DRAG_THRESHOLD = game.dragThreshold || 12; // px a finger must move before it counts as a drag
  const END_PICTURE = game.endPicture || "🏆";

  // ---------- Screens ----------
  const isSvg = (html) => String(html).trim().startsWith("<");
  const demo = game.demo;
  document.querySelector("main").innerHTML = `
    <!-- Start screen: a small animated example of a connection -->
    <section id="screen-start" class="screen active">
      <h1 class="title">${game.title}</h1>
      ${demo ? `<div class="demo" aria-hidden="true">
        <div class="mcard word-card demo-card">${demo.word}</div>
        <div class="demo-line"><span class="demo-finger">👆</span></div>
        <div class="mcard set-card demo-card"><span class="set">${demo.picture}</span></div>
      </div>` : ""}
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <!-- Game screen: connect each word to its picture -->
    <section id="screen-game" class="screen">
      <div id="board" class="board">
        <div id="words" class="col words"></div>
        <div id="sets" class="col sets"></div>
        <svg id="lines" class="lines" aria-hidden="true"></svg>
      </div>
    </section>

    <!-- End screen -->
    <section id="screen-end" class="screen">
      <div class="trophy${isSvg(END_PICTURE) ? " end-picture" : ""}" aria-hidden="true">${END_PICTURE}</div>
      <h2 class="well-done">${game.endTitle || "Well done!"}</h2>
      <div id="end-stars" class="end-stars" aria-hidden="true"></div>
      <div class="end-buttons">
        <button id="again" class="big-btn" type="button" aria-label="Play again">▶</button>
      </div>
    </section>`;

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const els = {
    play: $("play"),
    again: $("again"),
    board: $("board"),
    words: $("words"),
    sets: $("sets"),
    lines: $("lines"),
    progress: $("progress"),
    mute: $("mute"),
    endStars: $("end-stars"),
  };
  const SVG_NS = "http://www.w3.org/2000/svg";

  // The word cards shrink their text so the longest word of the set fits (template.css)
  els.words.style.setProperty("--longest", Math.max(...WORDS.map((w) => w.word.length)));

  // ---------- State ----------
  const state = {
    boards: [], // the words of the round, in boards of PER_BOARD
    boardIndex: 0,
    done: 0, // matches made this round
    pairs: [], // matched {word, set, color} elements, for redrawing lines
    selected: null, // card chosen by a tap, waiting for its partner
    drag: null, // {card, pointerId, x0, y0, moved, line}
    wrong: {}, // wrong tries per word on this board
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

  function total() {
    return WORDS.length;
  }

  // ---------- Round and boards ----------
  function startRound() {
    const order = Kit.shuffle(WORDS); // every round covers all the words
    state.boards = [];
    for (let i = 0; i < order.length; i += PER_BOARD) {
      state.boards.push(order.slice(i, i + PER_BOARD));
    }
    state.boardIndex = 0;
    state.done = 0;
    show("game");
    buildBoard();
  }

  // Order the cards so that no word sits right across from its own picture.
  function arrange(items) {
    const words = Kit.shuffle(items);
    let sets = Kit.shuffle(items);
    for (let tries = 0; tries < 50 && sets.some((s, i) => s === words[i]); tries++) {
      sets = Kit.shuffle(items);
    }
    return { words, sets };
  }

  function buildBoard() {
    const items = state.boards[state.boardIndex];
    const { words, sets } = arrange(items);

    state.pairs = [];
    state.selected = null;
    state.drag = null;
    state.wrong = {};
    state.busy = false;
    els.words.innerHTML = "";
    els.sets.innerHTML = "";
    els.lines.innerHTML = "";

    words.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mcard word-card";
      card.dataset.word = item.word;
      card.dataset.side = "word";
      card.textContent = item.word;
      card.style.setProperty("--c", item.color);
      card.setAttribute("aria-label", item.word);
      els.words.appendChild(card);
    });

    sets.forEach((item, i) => {
      const pic = game.picture(item, i);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mcard set-card";
      card.dataset.word = item.word;
      card.dataset.side = "set";
      card.style.setProperty("--c", item.color);
      card.setAttribute("aria-label", pic.label || item.word);
      card.innerHTML = `<span class="set">${pic.html}</span>`;
      els.sets.appendChild(card);
    });

    Kit.renderProgress(els.progress, total(), state.done);
    resetIdle();
  }

  // ---------- Lines ----------
  // Point (relative to the board) where a line attaches to a card: its connector dot.
  // Uses offset* (layout position) rather than getBoundingClientRect, so cards that are
  // bouncing or scaled up don't pull the line out of place.
  function anchor(card) {
    const x = card.dataset.side === "word" ? card.offsetLeft + card.offsetWidth : card.offsetLeft;
    return { x, y: card.offsetTop + card.offsetHeight / 2 };
  }

  function makeLine(cls, color) {
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("class", cls);
    if (color) line.setAttribute("stroke", color);
    els.lines.appendChild(line);
    return line;
  }

  function setLine(line, a, b) {
    line.setAttribute("x1", a.x);
    line.setAttribute("y1", a.y);
    line.setAttribute("x2", b.x);
    line.setAttribute("y2", b.y);
  }

  function redrawLines() {
    els.lines.querySelectorAll(".match-line").forEach((l) => l.remove());
    state.pairs.forEach((p) => {
      setLine(makeLine("match-line", p.color), anchor(p.word), anchor(p.set));
    });
  }

  // ---------- Input: drag a line, or tap one card then the other ----------
  function cardAt(x, y) {
    const el = document.elementFromPoint(x, y);
    const card = el && el.closest(".mcard");
    return card && els.board.contains(card) ? card : null;
  }

  function isOpen(card) {
    return card && !card.classList.contains("matched");
  }

  function clearTargets() {
    els.board.querySelectorAll(".mcard.target").forEach((c) => c.classList.remove("target"));
  }

  els.board.addEventListener("pointerdown", (e) => {
    if (state.busy || state.drag) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const card = e.target.closest(".mcard");
    if (!isOpen(card)) return;
    e.preventDefault();
    els.board.setPointerCapture(e.pointerId);
    state.drag = { card, pointerId: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false, line: null };
    resetIdle();
  });

  els.board.addEventListener("pointermove", (e) => {
    const d = state.drag;
    if (!d || e.pointerId !== d.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > DRAG_THRESHOLD) {
      d.moved = true;
      select(d.card);
      d.line = makeLine("drag-line");
    }
    if (!d.moved) return;
    const b = els.board.getBoundingClientRect();
    setLine(d.line, anchor(d.card), { x: e.clientX - b.left, y: e.clientY - b.top });
    clearTargets();
    const over = cardAt(e.clientX, e.clientY);
    if (isOpen(over) && over.dataset.side !== d.card.dataset.side) over.classList.add("target");
  });

  els.board.addEventListener("pointerup", (e) => {
    const d = state.drag;
    if (!d || e.pointerId !== d.pointerId) return;
    state.drag = null;
    clearTargets();
    if (d.line) d.line.remove();
    if (d.moved) {
      const over = cardAt(e.clientX, e.clientY);
      if (isOpen(over) && over.dataset.side !== d.card.dataset.side) tryMatch(d.card, over);
    } else {
      onTap(d.card);
    }
  });

  els.board.addEventListener("pointercancel", () => {
    if (state.drag && state.drag.line) state.drag.line.remove();
    state.drag = null;
    clearTargets();
  });

  // Keyboard: Enter/Space on a card behaves like a tap.
  els.board.addEventListener("click", (e) => {
    if (e.detail !== 0 || state.busy) return;
    const card = e.target.closest(".mcard");
    if (isOpen(card)) onTap(card);
  });

  function select(card) {
    if (state.selected) state.selected.classList.remove("selected");
    state.selected = card;
    if (card) {
      card.classList.add("selected");
      if (card.dataset.side === "word") Kit.speak(card.dataset.word);
    }
  }

  function onTap(card) {
    const sel = state.selected;
    if (sel && sel !== card && sel.dataset.side !== card.dataset.side) {
      tryMatch(sel, card);
    } else {
      select(card);
      if (card.dataset.side === "set") hopObjects(card);
    }
  }

  // ---------- Matching ----------
  function tryMatch(a, b) {
    const word = a.dataset.side === "word" ? a : b;
    const set = a.dataset.side === "set" ? a : b;
    const key = word.dataset.word;

    if (word.dataset.word === set.dataset.word) {
      select(null);
      clearHints();
      word.classList.add("matched");
      set.classList.add("matched");
      const color = getComputedStyle(word).getPropertyValue("--c").trim();
      state.pairs.push({ word, set, color });
      setLine(makeLine("match-line", color), anchor(word), anchor(set));
      Kit.sfx.pop();
      Kit.speak(word.dataset.word);
      Kit.replayClass(word, "bounce");
      hopObjects(set);
      state.done++;
      Kit.renderProgress(els.progress, total(), state.done);
      if (els.board.querySelectorAll(".mcard:not(.matched)").length === 0) boardDone();
      else resetIdle();
    } else {
      const line = makeLine("wrong-line");
      setLine(line, anchor(word), anchor(set));
      setTimeout(() => line.remove(), 700);
      Kit.sfx.oops();
      Kit.replayClass(word, "wobble");
      Kit.replayClass(set, "wobble");
      // keep the word chosen and say it again, so the child can listen and look again
      select(word);
      state.wrong[key] = (state.wrong[key] || 0) + 1;
      if (state.wrong[key] >= 2) showHint(word);
      resetIdle();
    }
  }

  // Make the things in a picture card jump one after another (like counting them).
  function hopObjects(card) {
    Array.from(card.querySelectorAll(".set > *")).forEach((obj, i) => {
      obj.classList.remove("hop");
      void obj.getBoundingClientRect();
      obj.style.animationDelay = i * 0.12 + "s";
      obj.classList.add("hop");
    });
  }

  function partnerOf(card) {
    const side = card.dataset.side === "word" ? els.sets : els.words;
    return Array.from(side.children).find((c) => c.dataset.word === card.dataset.word);
  }

  function showHint(card) {
    clearHints();
    card.classList.add("hint");
    const partner = partnerOf(card);
    if (partner) partner.classList.add("hint");
  }

  function clearHints() {
    els.board.querySelectorAll(".mcard.hint").forEach((c) => c.classList.remove("hint"));
  }

  // If the child stops for a while: say a word again and nudge it;
  // if a word was already chosen, show where it goes.
  function resetIdle() {
    clearTimeout(state.idleTimer);
    const first = state.boardIndex === 0 && state.done === 0;
    state.idleTimer = setTimeout(() => {
      if (state.busy) return;
      const sel = state.selected;
      if (sel && sel.dataset.side === "word") {
        Kit.speak(sel.dataset.word);
        showHint(sel);
      } else {
        const open = Array.from(els.words.querySelectorAll(".mcard:not(.matched)"));
        if (open.length) {
          const word = Kit.pick(open);
          select(word);
          Kit.replayClass(word, "nudge");
        }
      }
      resetIdle();
    }, first ? FIRST_HINT_MS : HINT_MS);
  }

  function boardDone() {
    state.busy = true;
    clearTimeout(state.idleTimer);
    clearHints();
    later(() => {
      Kit.sfx.success();
      Kit.speak(Kit.pick(Kit.PRAISE));
      Kit.celebrate(16, game.confetti);
    }, 700);
    later(() => {
      state.boardIndex++;
      if (state.boardIndex >= state.boards.length) endRound();
      else buildBoard();
    }, NEXT_BOARD_MS);
  }

  function endRound() {
    show("end");
    els.endStars.textContent = "⭐".repeat(total());
    Kit.sfx.fanfare();
    Kit.speak(...(game.endSpeech || ["Well done! You did it!"]));
    Kit.celebrate(28, game.confetti);
  }

  // ---------- Wire up ----------
  Kit.setupMute(els.mute);
  els.play.addEventListener("click", startRound);
  els.again.addEventListener("click", startRound);
  window.addEventListener("resize", () => {
    if (document.body.dataset.screen === "game") redrawLines();
  });
};
