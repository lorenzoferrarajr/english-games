// Speech recognition for the games that let the child answer out loud (an experiment:
// see "Speech recognition" in AGENTS.md). Load it after kit.js:
//   <script src="../shared/listen.js"></script>
// Everything is exposed on window.Listen:
//   Listen.available()        the browser has speech recognition
//   Listen.note()             why the microphone can't be used here, or "" if it can
//   Listen.start({ onText, onDone })  listen once (call it from a click: browsers require a tap)
//       onText(text)          what has been heard so far, while the child talks
//       onDone({ texts, error }) at the end: what may have been said (best guess first)
//   Listen.stop()             stop listening and check what was heard so far (a second tap)
//   Listen.cancel()           stop listening and forget it (leaving the screen)
//   Listen.active()           listening right now
//   Listen.broken(error)      the error means recognition can't work on this device
//   Listen.says(text, forms)  the text contains one of the words (or its plural)
//   Listen.mic(button, heardEl, { enabled, onResult })  run a 🎤 button that listens by
//                             itself when an answer is expected (see below)
window.Listen = (function () {
  "use strict";

  const LANG = "en-GB";
  const MAX_MS = 8000; // stop listening after this long, whatever happens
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

  function start({ onText, onDone }) {
    cancel();
    Kit.hush(); // don't let the microphone hear the voice
    const SR = recognizer();
    const rec = new SR();
    rec.lang = LANG;
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;

    let texts = [];
    let error = null;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(safety);
      if (running === rec) running = null;
      setAudioSession("playback");
      onDone({ texts, error });
    };
    const safety = setTimeout(() => {
      try {
        rec.stop();
      } catch (e) {
        /* already stopped */
      }
      setTimeout(finish, 1200); // some browsers never send "end"
    }, MAX_MS);

    rec.onresult = (e) => {
      const results = Array.from(e.results);
      if (onText) onText(results.map((r) => r[0].transcript).join(" ").trim());
      const last = results[results.length - 1];
      if (last.isFinal) {
        const before = results.slice(0, -1).map((r) => r[0].transcript).join(" ");
        texts = Array.from(last).map((alt) => (before + " " + alt.transcript).trim());
      }
    };
    rec.onerror = (e) => {
      error = e.error || "error";
    };
    rec.onend = finish;
    rec.cancel = () => {
      finished = true;
      clearTimeout(safety);
    };

    running = rec;
    setAudioSession("play-and-record");
    try {
      rec.start();
    } catch (e) {
      error = "start-failed";
      finish();
    }
  }

  function stop() {
    if (!running) return;
    try {
      running.stop();
    } catch (e) {
      /* already stopped */
    }
  }

  function cancel() {
    const rec = running;
    if (!rec) return;
    running = null;
    rec.cancel();
    rec.onresult = rec.onerror = rec.onend = null;
    try {
      rec.abort();
    } catch (e) {
      /* already stopped */
    }
    setAudioSession("playback");
  }

  function active() {
    return !!running;
  }

  // Lowercase words with spaces around them: " it's a red circle "
  function normalise(text) {
    return " " + String(text).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  }

  function says(text, forms) {
    const said = normalise(text);
    return forms.some((f) => said.includes(" " + f + " ") || said.includes(" " + f + "s ") || said.includes(" " + f + "es "));
  }

  // ---------- The 🎤 button ----------
  // Listen.mic(button, heardEl, { enabled, onResult }) runs a microphone button:
  //   - mic.listenSoon(): listen by itself as soon as the voice has finished speaking
  //     (call it after asking; the child then just answers, no tap needed)
  //   - a tap listens too (or, while listening, stops and checks what was heard)
  //   - green while listening; what is heard is written in heardEl
  //   - onResult({ texts, error }) is called when something was heard, or when
  //     recognition can't work at all (Listen.broken(error)). Silence is not reported:
  //     the game just asks again after a pause, and listens again.
  //   - after a few silences in a row it stops listening by itself and waits for a tap,
  //     so it doesn't listen forever to an empty room
  //   - mic.cancel(): stop listening and forget anything planned (new question, new screen)
  //   - mic.newQuestion(): forget the silences of the last question
  // Browsers may refuse to listen without a tap (permission): then it waits for a tap,
  // and listens by itself again once a tap has worked.
  const MAX_SILENCES = 3;

  function mic(button, heardEl, { enabled, onResult }) {
    let plan = 0; // increases to cancel a listenSoon() still waiting
    let silences = 0;
    let autoOff = false; // listening without a tap was refused by the browser

    function begin(byTap) {
      heardEl.textContent = "";
      button.classList.add("listening");
      start({
        onText: (text) => {
          heardEl.textContent = "“" + text + "”";
        },
        onDone: ({ texts, error }) => {
          button.classList.remove("listening");
          if (!byTap && broken(error)) {
            autoOff = true; // maybe only because there was no tap: wait for one
            return;
          }
          if (byTap && !error) autoOff = false;
          if (broken(error)) {
            heardEl.textContent = "";
            onResult({ texts: [], error });
          } else if (!texts.length) {
            heardEl.textContent = byTap ? "🤷" : "";
            silences++; // nothing said: no "oops", the game asks again after a pause
          } else {
            silences = 0;
            onResult({ texts, error });
          }
        },
      });
    }

    function listenSoon() {
      const mine = ++plan;
      Kit.afterSpeech(() => {
        if (mine !== plan || active() || autoOff || silences >= MAX_SILENCES || !enabled()) return;
        if (document.querySelector(".info-panel[open]")) return; // a grown-up is reading the rules
        begin(false);
      }, 300);
    }

    function cancelMic() {
      plan++;
      cancel();
      button.classList.remove("listening");
    }

    // Recognition must start inside a real tap (click), like speech on iOS
    button.addEventListener("click", () => {
      if (!enabled()) return;
      plan++;
      if (active()) {
        stop(); // a second tap: stop listening and check what was heard
        return;
      }
      silences = 0;
      begin(true);
    });

    return {
      listenSoon,
      cancel: cancelMic,
      newQuestion: () => {
        silences = 0;
      },
    };
  }

  return { available, note, start, stop, cancel, active, broken, says, mic };
})();
