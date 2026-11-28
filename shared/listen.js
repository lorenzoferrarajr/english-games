// Speech recognition for the games that let the child answer out loud (an experiment:
// see "Speech recognition" in AGENTS.md). Load it after kit.js:
//   <script src="../shared/listen.js"></script>
// Both voice templates use Listen.mic() for their hold-to-speak button.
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
    let stopTimer = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(stopTimer);
      detach();
      running = null;
      setAudioSession("playback");
      onDone({ texts, error });
    };

    rec.onaudiostart = () => onAudio(true);
    rec.onaudioend = () => onAudio(false);
    rec.onresult = (e) => {
      const results = Array.from(e.results);
      onText(results.map((r) => r[0].transcript).join(" ").trim());
      const last = results[results.length - 1];
      if (last && last.isFinal) {
        const before = results.slice(0, -1).map((r) => r[0].transcript).join(" ");
        texts = Array.from(last, (alt) => (before + " " + alt.transcript).trim());
      }
    };
    rec.onerror = (e) => {
      error = e.error || "error";
      finish();
    };
    rec.onend = finish;

    function detach() {
      rec.onaudiostart = rec.onaudioend = rec.onresult = rec.onerror = rec.onend = null;
    }

    function abort() {
      detach();
      try {
        rec.abort();
      } catch (e) {
        /* already stopped */
      }
    }

    running = {
      stop() {
        // Allow time for the final transcript, but recover if the end event never arrives.
        stopTimer = setTimeout(() => {
          abort();
          finish();
        }, 4000);
        try {
          rec.stop();
        } catch (e) {
          /* already stopped */
        }
      },
      cancel() {
        finished = true;
        clearTimeout(stopTimer);
        running = null;
        abort();
        setAudioSession("playback");
      },
    };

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

  // Recognition can finish on a pause before the child lets go. Keep the result
  // until release, and discard it if the press was interrupted.
  function mic(button, heardEl, { enabled, onResult }) {
    let prompt = 0;
    let ready = false;
    let held = null;
    let result = null;

    function setReady(value) {
      ready = value;
      button.setAttribute("aria-disabled", String(!value));
    }

    function waitForSpeech() {
      const current = ++prompt;
      setReady(false);
      Kit.afterSpeech(() => {
        if (current === prompt) setReady(true);
      }, 0);
    }

    function deliver() {
      const answer = result;
      result = null;
      if (broken(answer.error)) {
        heardEl.textContent = "";
        onResult(answer);
      } else if (answer.texts.length) {
        onResult(answer);
      } else {
        heardEl.textContent = "🤷";
      }
    }

    function begin(input) {
      if (!ready || !enabled() || held !== null || running || document.querySelector(".info-panel[open]")) return false;
      held = input;
      heardEl.textContent = "";
      start({
        onAudio: (listening) => button.classList.toggle("listening", listening && held !== null),
        onText: (text) => { heardEl.textContent = "“" + text + "”"; },
        onDone: (answer) => {
          button.classList.remove("listening");
          result = answer;
          if (broken(answer.error)) held = null;
          if (held === null) deliver();
        },
      });
      return held === input;
    }

    function release(input) {
      if (held !== input) return;
      held = null;
      button.classList.remove("listening");
      if (result) deliver();
      else if (running) running.stop();
    }

    function discard() {
      const input = held;
      held = null;
      result = null;
      if (typeof input === "number" && button.hasPointerCapture(input)) {
        button.releasePointerCapture(input);
      }
      if (running) running.cancel();
      button.classList.remove("listening");
    }

    function cancel() {
      prompt++;
      setReady(false);
      discard();
    }

    button.addEventListener("pointerdown", (e) => {
      if (e.isPrimary && e.button === 0 && begin(e.pointerId)) button.setPointerCapture(e.pointerId);
    });
    button.addEventListener("pointerup", (e) => release(e.pointerId));
    for (const event of ["pointercancel", "lostpointercapture"]) {
      button.addEventListener(event, (e) => {
        if (held === e.pointerId) discard();
      });
    }
    button.addEventListener("contextmenu", (e) => e.preventDefault());

    function isHoldKey(key) {
      return key === " " || key === "Enter";
    }

    button.addEventListener("keydown", (e) => {
      if (!isHoldKey(e.key)) return;
      e.preventDefault();
      if (!e.repeat) begin(e.key);
    });
    button.addEventListener("keyup", (e) => {
      if (!isHoldKey(e.key)) return;
      e.preventDefault();
      release(e.key);
    });
    button.addEventListener("blur", () => {
      if (typeof held === "string") discard();
    });

    document.getElementById("info")?.addEventListener("click", discard);
    window.addEventListener("pagehide", discard);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) discard();
    });

    return { waitForSpeech, cancel, active: () => held !== null || !!running };
  }

  return { available, note, broken, says, mic };
})();
