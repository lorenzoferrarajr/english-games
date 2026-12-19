// Template "Repeat After Me": a character shows a picture and says a word or a sentence
// ("A red circle."); the child taps the microphone and says it too. The browser's speech
// recognition checks that the key words were heard. Without speech recognition, a grown-up
// listens and taps 👍 instead.
// Rules and gameplay: README.md in this folder. A game provides only its content:
//
//   Templates.repeatAfterMe({
//     title: "Say the Shapes",                       // start screen heading (HTML)
//     slots: {                                       // the words to say, by kind
//       colour: [{ word: "red", picture: "<svg…>", color: "#ef4f55", heard: ["read"] }],
//       shape: [{ word: "circle", picture: "<svg…>" }],
//     },
//     picture: (choice) => "<svg…>",                 // the picture for a choice { colour: item, shape: item }
//     lines: [                                       // what to say, in order: {slot} a word, {a} "a" or "an"
//       { say: "{shape}", count: 3 },
//       { say: "{a} {colour} {shape}", count: 3 },
//       { say: "it's {a} {colour} {shape}", count: 2 },
//     ],
//     teacher: "🦜",                                  // optional: who says the lines
//     endPicture: "★", endTitle: "Well done!", endSpeech: ["Well done! You did it!"], confetti: ["⭐"], // optional
//   });
//
// The page provides the top bar (#progress, #mute), an empty <main> and #celebrate.
// Uses ../../shared/kit.js (window.Kit) and ../../shared/listen.js (window.Listen).
window.Templates = window.Templates || {};

window.Templates.repeatAfterMe = function (game) {
  "use strict";

  const SLOTS = game.slots;
  const TEACHER = game.teacher || "🦜";

  const { parse, lineWords, lineText } = window.Templates.repeatAfterMe.lineHelpers;
  const LINES = game.lines.map((l) => ({ parts: parse(l.say), count: l.count || 1 }));
  // The kinds of words used, in the order they first appear
  const SLOT_ORDER = [];
  LINES.forEach((l) =>
    l.parts.forEach((p) => {
      if (p.slot && !SLOT_ORDER.includes(p.slot)) SLOT_ORDER.push(p.slot);
    })
  );

  // ---------- Screens ----------
  document.querySelector("main").innerHTML = `
    <!-- Start screen: the teacher's call, the words to tap and hear, ▶ -->
    <section id="screen-start" class="screen active">
      <h1 class="title">${game.title}</h1>
      <button id="intro" class="talk-line" type="button">
        <span class="who" aria-hidden="true">${TEACHER}</span><span class="talk-bubble">Repeat after me!</span>
      </button>
      <div id="learn-tiles" class="learn-tiles"></div>
      <p id="voice-note" class="voice-note" hidden></p>
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <!-- Game screen: the teacher says the line about the picture; the child says it too -->
    <section id="screen-game" class="screen">
      <div class="talk-line">
        <button id="teacher" class="listen who-btn" type="button" aria-label="Hear it again">${TEACHER}</button>
        <div id="line" class="bubble line" aria-live="polite"></div>
      </div>
      <div id="picture" class="ra-picture" aria-hidden="true"></div>
      <div class="voice">
        <button id="mic" class="mic pulse" type="button" aria-label="Tap to speak" aria-disabled="true">
          <span aria-hidden="true">🎤</span><span class="mic-label">tap to speak</span>
        </button>
        <button id="said" class="mic said pulse" type="button" aria-label="We said it" hidden>👍</button>
        <div id="heard" class="heard" aria-live="polite"></div>
      </div>
    </section>

    <!-- End screen -->
    <section id="screen-end" class="screen">
      ${Kit.cup(game.endPicture)}
      <h2 class="well-done">${game.endTitle || "Well done!"}</h2>
      <div id="end-stars" class="end-stars" aria-hidden="true"></div>
      <div class="end-buttons">
        <button id="back" class="small-btn" type="button" aria-label="Back to the start">${TEACHER}</button>
        <button id="again" class="big-btn" type="button" aria-label="Play again">▶</button>
      </div>
    </section>`;

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const els = {
    intro: $("intro"),
    learnTiles: $("learn-tiles"),
    voiceNote: $("voice-note"),
    play: $("play"),
    teacher: $("teacher"),
    line: $("line"),
    picture: $("picture"),
    mic: $("mic"),
    said: $("said"),
    heard: $("heard"),
    progress: $("progress"),
    mute: $("mute"),
    again: $("again"),
    back: $("back"),
  };

  // ---------- State ----------
  const state = {
    turns: [], // this round: [{ parts, choice }]
    index: 0,
    voiceOff: false, // speech recognition can't be used here: a grown-up taps 👍 instead
    busy: false,
    timers: [],
  };

  const mic = Listen.mic(els.mic, els.heard, { enabled: () => !state.busy && useVoice(), onResult: (r) => onHeard(r) });

  function later(fn, ms) {
    state.timers.push(setTimeout(fn, ms));
  }

  function clearTimers() {
    state.timers.forEach(clearTimeout);
    state.timers = [];
  }

  function show(name) {
    clearTimers();
    mic.cancel();
    Kit.show(name);
  }

  // ---------- Start screen ----------
  function buildStart() {
    // Before ▶ these speak from click: a touch pointerdown doesn't unlock audio (AGENTS.md)
    els.intro.addEventListener("click", () => {
      Kit.speak("Repeat after me!");
      Kit.replayClass(els.intro, "speaking");
    });
    SLOT_ORDER.forEach((slot) => {
      const row = document.createElement("div");
      row.className = "tile-row";
      SLOTS[slot].forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tile";
        btn.setAttribute("aria-label", item.word);
        btn.innerHTML = `${Kit.picture(item.picture)}<span class="tile-word">${item.word}</span>`;
        btn.addEventListener("click", () => {
          Kit.speak(item.word);
          Kit.replayClass(btn, "cheer");
        });
        row.appendChild(btn);
      });
      els.learnTiles.appendChild(row);
    });
    const note = Listen.note();
    if (note) showNote(note);
  }

  function showNote(text) {
    els.voiceNote.hidden = false;
    els.voiceNote.textContent = text + " Say the words out loud, and a grown-up taps 👍 when they are said.";
  }

  // ---------- Round ----------
  // Each kind of word in a shuffled cycle, so every word comes up about as often,
  // and the same picture never comes twice in a row.
  function makeTurns() {
    const total = LINES.reduce((n, l) => n + l.count, 0);
    const cycles = {};
    SLOT_ORDER.forEach((slot) => {
      cycles[slot] = [];
      while (cycles[slot].length < total) cycles[slot] = cycles[slot].concat(Kit.shuffle(SLOTS[slot]));
    });
    const choices = [];
    for (let i = 0; i < total; i++) {
      const choice = {};
      SLOT_ORDER.forEach((slot) => {
        choice[slot] = cycles[slot][i];
      });
      choices.push(choice);
    }
    const key = (c) => SLOT_ORDER.map((s) => c[s].word).join(" ");
    for (let i = 1; i < choices.length; i++) {
      if (key(choices[i]) === key(choices[i - 1]) && i + 1 < choices.length) {
        [choices[i], choices[i + 1]] = [choices[i + 1], choices[i]];
      }
    }
    const turns = [];
    LINES.forEach((l) => {
      for (let i = 0; i < l.count; i++) turns.push({ parts: l.parts, choice: choices[turns.length] });
    });
    return turns;
  }

  function current() {
    return state.turns[state.index];
  }

  function useVoice() {
    return !state.voiceOff && Listen.available() && window.isSecureContext;
  }

  function startRound() {
    Kit.resetMistakes();
    state.turns = makeTurns();
    state.index = 0;
    show("game");
    nextTurn();
  }

  function nextTurn() {
    const turn = current();
    state.busy = false;
    Kit.renderProgress(els.progress, state.turns.length, state.index);
    els.mic.hidden = !useVoice();
    els.said.hidden = useVoice();
    els.heard.textContent = "";
    mic.cancel();
    els.picture.innerHTML = Kit.picture(game.picture(turn.choice));
    Kit.replayClass(els.picture, "appear");
    renderLine();
    // The very first turn starts with the call that names the game
    if (state.index === 0 && useVoice()) sayLine("Repeat after me!", "Tap the microphone, then speak when it turns green.");
    else if (state.index === 0) sayLine("Repeat after me!");
    else sayLine();
  }

  // The line, written; the words to say are marked (and turn green when heard)
  function renderLine(heard) {
    const turn = current();
    els.line.innerHTML = "";
    lineWords(turn.parts, turn.choice).forEach((w, i) => {
      const span = document.createElement("span");
      span.className = "word" + (w.item ? " key" : "") + (heard && heard.includes(w.item) ? " ok" : "");
      if (w.item && w.item.color) span.style.setProperty("--c", w.item.color);
      // capital first letter and full stop, as in lineText()
      span.textContent = i === 0 ? w.text.charAt(0).toUpperCase() + w.text.slice(1) : w.text;
      if (i > 0) els.line.appendChild(document.createTextNode(" ")); // for screen readers; the gap is CSS
      els.line.appendChild(span);
    });
    // a sentence ends with a full stop (drawn by CSS, so it isn't underlined with the word)
    if (turn.parts.some((p) => p.text)) els.line.lastChild.classList.add("stop");
  }

  function sayLine(...before) {
    const turn = current();
    Kit.speak(...before, lineText(turn.parts, turn.choice));
    Kit.replayClass(els.teacher, "speaking");
    if (useVoice()) mic.waitForSpeech();
  }

  function saidIt() {
    state.busy = true;
    const turn = current();
    renderLine(SLOT_ORDER.map((s) => turn.choice[s]));
    Kit.replayClass(els.line, "done");
    Kit.replayClass(els.picture, "cheer");
    Kit.replayClass(els.teacher, "speaking");
    Kit.sfx.success();
    Kit.speak(Kit.pick(Kit.PRAISE));
    Kit.celebrate(10, game.confetti);
    Kit.renderProgress(els.progress, state.turns.length, state.index + 1);
    later(() => {
      Kit.afterSpeech(() => {
        if (document.body.dataset.screen !== "game") return;
        state.index++;
        if (state.index >= state.turns.length) endRound();
        else nextTurn();
      });
    }, 600);
  }

  // ---------- Voice ----------
  // The key words of the line that were heard in one of the guesses (the best guess)
  function heardWords(texts) {
    const turn = current();
    const keys = turn.parts.filter((p) => p.slot).map((p) => turn.choice[p.slot]);
    let best = [];
    texts.forEach((t) => {
      const found = keys.filter((item) => Listen.says(t, [item.word, ...(item.heard || [])]));
      if (found.length > best.length) best = found;
    });
    return { best, all: best.length === keys.length };
  }

  function onHeard({ texts, error }) {
    if (document.body.dataset.screen !== "game") return;
    if (Listen.broken(error)) {
      // Recognition can't work here (no permission, no microphone, offline, …): a grown-up listens
      state.voiceOff = true;
      els.heard.textContent = "";
      mic.cancel();
      showNote("🎤 Speech recognition didn't work (" + error + ").");
      els.mic.hidden = true;
      els.said.hidden = false;
      return;
    }
    const result = heardWords(texts);
    if (texts.length && result.all) {
      saidIt();
      return;
    }
    // Mark the words that were heard and let the child retry.
    renderLine(result.best);
    if (!error && texts.some((text) => text.trim())) Kit.recordMistake();
    Kit.sfx.oops();
    Kit.replayClass(els.line, "wobble");
    Kit.speak("Try again!");
    mic.waitForSpeech();
  }

  // ---------- End ----------
  function endRound() {
    show("end");
    Kit.finishRound(state.turns.length, game);
  }

  // ---------- Wire up ----------
  buildStart();
  Kit.setupMute(els.mute);

  els.play.addEventListener("click", startRound);
  els.again.addEventListener("click", startRound);
  els.back.addEventListener("click", () => show("start"));
  els.teacher.addEventListener("click", () => {
    if (state.busy) return;
    mic.cancel(); // stop listening while the line is said again
    sayLine();
  });
  els.said.addEventListener("click", () => {
    if (!state.busy) saidIt();
  });
};

// The lines as text, used by the game and by phrases(): parse(say) splits a line into
// parts, lineWords(parts, choice) gives its words and lineText(parts, choice) its text.
window.Templates.repeatAfterMe.lineHelpers = (function () {
  "use strict";

  // Each line as a list of parts: { text } a plain word, { slot } a word to say, { article: true }
  const parse = (say) =>
    say.split(/\s+/).map((w) => {
      const m = w.match(/^\{(\w+)\}$/);
      if (!m) return { text: w };
      if (m[1] === "a") return { article: true };
      return { slot: m[1] };
    });

  // The words of a line for a choice { slot: item }; "a" becomes "an" before a vowel letter,
  // or the next word's own article if it has one ("some" marbles, "" for Santa Claus)
  function lineWords(parts, choice) {
    return parts
      .map((p, i) => {
        if (p.text) return { text: p.text };
        if (p.slot) return { text: choice[p.slot].word, item: choice[p.slot] };
        const next = parts.slice(i + 1).find((q) => !q.article);
        const nextItem = next && next.slot && choice[next.slot];
        if (nextItem && typeof nextItem.article === "string") return { text: nextItem.article };
        const nextWord = next && (next.text || nextItem.word);
        return { text: nextWord && /^[aeiou]/i.test(nextWord) ? "an" : "a" };
      })
      .filter((w) => w.text);
  }

  // As spoken and written: a capital first letter; a full stop when it is a sentence
  function lineText(parts, choice) {
    const s = lineWords(parts, choice).map((w) => w.text).join(" ");
    const sentence = parts.some((p) => p.text);
    return s.charAt(0).toUpperCase() + s.slice(1) + (sentence ? "." : "");
  }

  return { parse, lineWords, lineText };
})();

// Everything this template can say for a game's content: record.js records it.
window.Templates.repeatAfterMe.phrases = (game) => {
  const { parse, lineText } = window.Templates.repeatAfterMe.lineHelpers;
  const lines = game.lines.map((l) => {
    const parts = parse(l.say);
    // Every choice of one item for each word to say, in every combination
    const choices = parts
      .filter((p) => p.slot)
      .reduce((list, p) => list.flatMap((c) => game.slots[p.slot].map((item) => ({ ...c, [p.slot]: item }))), [{}]);
    return choices.map((choice) => lineText(parts, choice));
  });
  return [
    "Repeat after me!",
    "Tap the microphone, then speak when it turns green.",
    ...Object.values(game.slots).flatMap((items) => items.map((item) => item.word)),
    ...lines.flat(),
    "Try again!",
    ...Kit.commonPhrases(game),
  ];
};
