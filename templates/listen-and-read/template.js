// Listen and Read: hear a word and tap its written card.
// Templates.listenAndRead({ title: "classroom listen and read", words: ["glue", …] });
window.Templates = window.Templates || {};

window.Templates.listenAndRead = function (game) {
  "use strict";

  const main = document.querySelector("main");
  const wordLengths = game.words.flatMap((label) => label.split(/[\s-]+/).map((word) => word.length));
  main.style.setProperty("--longest-word", Math.max(...wordLengths));
  main.innerHTML = `
    <section id="screen-start" class="screen active">
      <h1 id="game-title" class="title"></h1>
      <div id="learn-cards" class="word-cards"></div>
      <button id="play" class="big-btn pulse" type="button" aria-label="Play">▶</button>
    </section>

    <section id="screen-game" class="screen">
      <button id="listen" class="listen" type="button" aria-label="Listen again">🔊</button>
      <div id="choices" class="word-cards"></div>
    </section>

    <section id="screen-end" class="screen">
      ${Kit.cup(game.endPicture)}
      <h2 class="well-done">well done!</h2>
      <div id="end-stars" class="end-stars" aria-hidden="true"></div>
      <div class="end-buttons">
        <button id="learn" class="small-btn" type="button" aria-label="Back to the words">abc</button>
        <button id="again" class="big-btn" type="button" aria-label="Play again">▶</button>
      </div>
    </section>`;

  const get = (id) => document.getElementById(id);
  const listen = get("listen");
  const choices = get("choices");
  const progress = get("progress");
  const state = { questions: [], index: 0, answering: false };

  function wordCard(word) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "word-card";
    const label = document.createElement("span");
    label.textContent = word;
    card.append(label);
    return card;
  }

  function sayPrompt(introduction) {
    if (!state.answering) return;
    const word = state.questions[state.index];
    if (introduction) Kit.speak("Listen and tap the word.", word);
    else Kit.speak(word);
    Kit.replayClass(listen, "speaking");
  }

  function choose(card, word) {
    if (!state.answering) return;

    if (word !== state.questions[state.index]) {
      Kit.recordMistake();
      Kit.sfx.oops();
      Kit.replayClass(card, "wobble");
      return;
    }

    state.answering = false;
    Kit.replayClass(card, "right");
    Kit.sfx.success();
    Kit.speak(Kit.pick(Kit.PRAISE));
    Kit.celebrate(8);
    state.index++;
    Kit.renderProgress(progress, state.questions.length, state.index);
    Kit.afterSpeech(() => {
      if (state.index === state.questions.length) endRound();
      else showQuestion();
    }, 850);
  }

  function showQuestion(introduction) {
    const restoreFocus = choices.contains(document.activeElement);
    choices.replaceChildren(...Kit.shuffle(game.words).map((word) => {
      const card = wordCard(word);
      card.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || !event.isPrimary) return;
        event.preventDefault();
        choose(card, word);
      });
      card.addEventListener("click", (event) => {
        if (event.detail === 0) choose(card, word);
      });
      return card;
    }));
    if (restoreFocus || state.index === 0) listen.focus();
    state.answering = true;
    sayPrompt(introduction);
  }

  function startRound() {
    Kit.resetMistakes();
    state.questions = Kit.shuffle(game.words);
    state.index = 0;
    Kit.show("game");
    Kit.renderProgress(progress, state.questions.length, 0);
    showQuestion(true);
  }

  function endRound() {
    Kit.show("end");
    get("again").focus();
    Kit.finishRound(state.questions.length, game);
  }

  get("game-title").textContent = game.title;
  get("learn-cards").append(...game.words.map((word) => {
    const card = wordCard(word);
    card.addEventListener("click", () => {
      Kit.speak(word);
      Kit.replayClass(card, "heard");
    });
    return card;
  }));

  Kit.setupMute(get("mute"));
  get("play").addEventListener("click", startRound);
  get("again").addEventListener("click", startRound);
  get("learn").addEventListener("click", () => {
    Kit.hush();
    Kit.show("start");
    get("play").focus();
  });
  listen.addEventListener("click", () => sayPrompt());
};

// Everything this template can say for a game's content: record.js records it.
window.Templates.listenAndRead.phrases = (game) => ["Listen and tap the word.", ...game.words, ...Kit.commonPhrases(game)];
