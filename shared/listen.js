// Speech recognition for the games that let the child answer out loud (an experiment:
// see "Speech recognition" in AGENTS.md). Load it after kit.js:
//   <script src="../shared/listen.js"></script>
// Both voice templates use Listen.mic() for their tap-to-speak button.
window.Listen = (function () {
  "use strict";

  const LANG = "en-GB";
  // Errors that will happen again on every try: no permission, no microphone, offline, …
  const BROKEN = ["not-allowed", "service-not-allowed", "audio-capture", "network", "start-failed", "language-not-supported"];

  let running = null; // the running recognition, if any

  function recognizer() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function available() {
    return !!recognizer();
  }

  function note() {
    if (!available()) return "🎤 Speech recognition isn't available in this browser.";
    if (!window.isSecureContext) return "🎤 The microphone only works over https or on localhost: try python3 serve.py --https";
    return "";
  }

  function broken(error) {
    return BROKEN.includes(error);
  }

  // iPad: let the microphone and the speaker work together while listening, then go back
  // to plain playback (which also plays in silent mode). Ignored where not supported.
  function setAudioSession(type) {
    try {
      if (navigator.audioSession) navigator.audioSession.type = type;
    } catch (e) {
      /* not supported */
    }
  }

  function start({ onAudio, onText, onDone }) {
    Kit.hush();
    const SR = recognizer();
    const rec = new SR();
    rec.lang = LANG;
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;

    let texts = [];
    let error = null;
    let timer = 0;
    let finished = false;

    function cleanup() {
      if (finished) return false;
      finished = true;
      clearTimeout(timer);
      rec.onaudiostart = rec.onaudioend = rec.onspeechend = rec.onresult = rec.onerror = rec.onend = null;
      running = null;
      return true;
    }

    function finish() {
      if (!cleanup()) return;
      setAudioSession("playback");
      onDone({ texts, error });
    }

    function abort() {
      if (!cleanup()) return false;
      try {
        rec.abort();
      } catch (e) {
        /* already stopped */
      }
      setAudioSession("playback");
      return true;
    }

    function finishAfterTimeout() {
      if (abort()) onDone({ texts, error });
    }

    // Give the recogniser time to return the final transcript and end the session.
    function waitForEnd() {
      clearTimeout(timer);
      timer = setTimeout(finishAfterTimeout, 4000);
    }

    rec.onaudiostart = () => onAudio(true);
    rec.onspeechend = waitForEnd;
    rec.onaudioend = () => {
      onAudio(false);
      waitForEnd();
    };
    rec.onresult = (e) => {
      const results = Array.from(e.results);
      onText(results.map((r) => r[0].transcript).join(" ").trim());
      const last = results[results.length - 1];
      if (last && last.isFinal) {
        const before = results.slice(0, -1).map((r) => r[0].transcript).join(" ");
        texts = Array.from(last, (alt) => (before + " " + alt.transcript).trim()).filter(Boolean);
        waitForEnd();
      }
    };
    rec.onerror = (e) => {
      error = e.error || "error";
      finish();
    };
    rec.onend = finish;

    running = abort;
    // Recover if a recogniser never reports the end of a one-shot session.
    timer = setTimeout(finishAfterTimeout, 25000);
    setAudioSession("play-and-record");
    try {
      rec.start();
    } catch (e) {
      error = "start-failed";
      finish();
    }
  }

  // Lowercase words with spaces around them: " it's a red circle "
  function normalise(text) {
    return " " + String(text).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  }

  function says(text, forms) {
    const said = normalise(text);
    return forms.some((f) => said.includes(" " + f + " ") || said.includes(" " + f + "s ") || said.includes(" " + f + "es "));
  }

  // A tap starts one recognition session. The browser detects the end of speech.
  function mic(button, heardEl, { enabled, onResult }) {
    const label = button.querySelector(".mic-label");
    let prompt = 0;
    let ready = false;

    function updateButton() {
      button.setAttribute("aria-disabled", String(!ready || !!running || !enabled()));
    }

    function showStatus(text, listening = false) {
      button.classList.toggle("listening", listening);
      button.setAttribute("aria-label", text);
      label.textContent = text;
    }

    function waitForSpeech() {
      const current = ++prompt;
      ready = false;
      updateButton();
      Kit.afterSpeech(() => {
        if (current !== prompt) return;
        ready = true;
        updateButton();
      }, 0);
    }

    function discard() {
      if (!running) return;
      running();
      showStatus("tap to speak");
      updateButton();
    }

    function cancel() {
      prompt++;
      ready = false;
      discard();
      updateButton();
    }

    // Native button activation handles touch, mouse and keyboard.
    button.addEventListener("click", () => {
      if (!ready || !enabled() || running || document.querySelector(".info-panel[open]")) return;
      heardEl.textContent = "";
      showStatus("starting…");
      start({
        onAudio: (listening) => showStatus(listening ? "speak now" : "checking…", listening),
        onText: (text) => { heardEl.textContent = "“" + text + "”"; },
        onDone: (answer) => {
          showStatus("tap to speak");
          if (broken(answer.error) || answer.texts.length) onResult(answer);
          else heardEl.textContent = "🤷";
          updateButton();
        },
      });
      updateButton();
    });

    document.getElementById("info")?.addEventListener("click", discard);
    window.addEventListener("pagehide", discard);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) discard();
    });

    return { waitForSpeech, cancel };
  }

  return { available, note, broken, says, mic };
})();
