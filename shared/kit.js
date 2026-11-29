// Shared helpers for all games: speech, sound effects, mute, screens, progress, celebrations.
// Load it before the game script:  <script src="../shared/kit.js"></script>
// Everything is exposed on window.Kit.
window.Kit = (function () {
  "use strict";

  const MUTE_KEY = "english-games.muted";
  let muted = false;
  let infoOpen = false; // the game's information panel is showing: stay quiet

  function quiet() {
    return muted || infoOpen;
  }

  // ---------- Small helpers ----------
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  // Restart a one-shot CSS animation class.
  function replayClass(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  // A picture for a word, as HTML: an SVG drawing is used as it is; anything else
  // (an emoji) is wrapped in an SVG, so both kinds scale the same way in the templates.
  function picture(p) {
    if (String(p).trim().startsWith("<")) return p;
    return (
      `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">` +
      `<text x="50" y="54" font-size="78" text-anchor="middle" dominant-baseline="middle">${p}</text></svg>`
    );
  }

  function load(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* storage unavailable: ignore */
    }
  }

  // ---------- Speech ----------
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const LANG = "en-GB";
  // Well-known, clear voices, best first. iOS/macOS also list novelty voices
  // (Eddy, Flo, Grandma, Rocko, ...) that can sound odd or stay silent, so we
  // only pick a voice by name; otherwise we just set the language and let the
  // device use its default voice for it, which is the most reliable option.
  const GOOD_VOICES = [
    "Google UK English Female",
    "Google UK English Male",
    "Serena",
    "Kate",
    "Daniel",
    "Arthur",
    "Martha",
    "Stephanie",
    "Microsoft Libby",
    "Microsoft Sonia",
    "Microsoft Hazel",
    "Microsoft George",
  ];
  const NORMAL_RATE = 0.8; // used when shared/settings.js isn't loaded

  function britishVoices() {
    if (window.Settings) return Settings.britishVoices();
    if (!synth) return [];
    return synth.getVoices().filter((v) => (v.lang || "").replace("_", "-").toLowerCase() === "en-gb");
  }

  // "Default" voice: a known good British voice by name, or null = let the device
  // choose its own voice for LANG.
  function defaultVoice(voices) {
    for (const name of GOOD_VOICES) {
      const v = voices.find((x) => x.name === name || x.name.startsWith(name + " "));
      if (v) return v;
    }
    return null;
  }

  // The voice to use: the one asked for (or saved on the games page) if this device
  // has it, otherwise Default. Looked up every time, so new settings apply at once
  // and a voice missing on this device (other tablet, system update) is never used.
  // `wanted` is a voice name (or an older saved voiceURI); "" means Default.
  function chooseVoice(wanted) {
    const voices = britishVoices();
    if (wanted === undefined) wanted = window.Settings ? Settings.getVoice() : "";
    const found = !wanted
      ? null
      : window.Settings
      ? Settings.voiceFor(wanted)
      : voices.find((v) => v.name === wanted || v.voiceURI === wanted);
    return found || defaultVoice(voices);
  }

  // Some browsers only list voices after "voiceschanged"; asking once makes them load.
  if (synth) synth.getVoices();

  // iOS only plays speech after something was spoken inside a real tap (click, keydown).
  // A speak() from pointerdown, or one delayed by a timer, doesn't count.
  let speechUnlocked = false;
  let inGesture = false; // inside a click/keydown right now
  let spokeInGesture = false; // synth.speak() was called during this click/keydown

  // A short "space" before each word. Tablets put their audio output to sleep after
  // some silence, and the first part of a word can be lost while it wakes up. So we
  // first wake the output with a very quiet signal, then start speaking a moment later.
  const LEAD_MS = 300;

  function wakeOutput() {
    if (!audioCtx || audioCtx.state === "closed") return;
    // If the first tap is still resuming the context, this starts when it runs.
    const t0 = audioCtx.currentTime;
    const end = t0 + LEAD_MS / 1000 + 0.6;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = 180; // less likely to be filtered out than a sub-bass signal
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(0.001, t0 + 0.025);
    gain.gain.setValueAtTime(0.001, end - 0.025);
    gain.gain.linearRampToValueAtTime(0, end);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(end);
  }

  let pendingSpeech = 0; // timer of a word waiting for its "space"

  // Speak one or more phrases in order, interrupting anything already playing.
  // Uses the voice and speed saved on the games page.
  function speak(...phrases) {
    speakWith({}, ...phrases);
  }

  // Like speak(), with options: { voice: name ("" = Default), speed: "slow" | "normal" | "fast" }.
  // Used by the ▶ sample buttons on the games page.
  function speakWith(options, ...phrases) {
    if (!synth || quiet()) return;
    clearTimeout(pendingSpeech); // a newer request replaces one still waiting
    // The first tap unlocks the synthesizer with a silent utterance while the output
    // warms up. With no Web Audio context, keep speech available directly in the tap.
    const lead = audioCtx && audioCtx.state !== "closed" ? LEAD_MS : 0;
    if (lead) wakeOutput();
    const run = () => {
      pendingSpeech = 0;
      if (quiet()) return; // muted or info panel opened while waiting
      const voice = chooseVoice(options.voice);
      const rate = window.Settings ? Settings.getRate(options.speed) : NORMAL_RATE;
      phrases.forEach((text) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = LANG;
        if (voice) u.voice = voice;
        u.rate = rate;
        u.pitch = 1.1;
        synth.speak(u);
      });
      if (inGesture) spokeInGesture = true;
    };
    if (synth.paused) synth.resume();
    if (synth.speaking || synth.pending) {
      // Safari drops an utterance queued right after cancel(), so wait a moment.
      synth.cancel();
      pendingSpeech = setTimeout(run, Math.max(80, lead));
    } else if (lead) {
      pendingSpeech = setTimeout(run, lead);
    } else {
      run();
    }
  }

  // Stop speaking now, and drop a word still waiting for its "space"
  // (e.g. before listening with the microphone, so it doesn't hear the voice).
  function hush() {
    clearTimeout(pendingSpeech);
    pendingSpeech = 0;
    if (synth && (synth.speaking || synth.pending)) synth.cancel();
  }

  // Run fn once nothing is being said any more (a word waiting for its "space" counts
  // as being said), after a short pause. Use it to start the next question, so it never
  // cuts off praise like "Pumpkin! Brilliant!", whatever the speed. Muted = no waiting.
  // Gives up waiting after maxMs, in case a browser never reports the end of speech.
  function afterSpeech(fn, pauseMs = 400, maxMs = 8000) {
    const start = Date.now();
    const talking = () =>
      synth && !quiet() && (pendingSpeech || synth.speaking || synth.pending);
    const check = () => {
      if (talking() && Date.now() - start < maxMs) setTimeout(check, 100);
      else setTimeout(fn, pauseMs);
    };
    check();
  }

  // ---------- Sound effects (Web Audio, no files needed) ----------
  let audioCtx = null;

  function tone(freq, at, dur, type, vol) {
    if (!audioCtx || quiet()) return;
    const t0 = audioCtx.currentTime + at;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  const sfx = {
    // a small step done right
    pop() {
      tone(700, 0, 0.15, "triangle", 0.25);
      tone(1050, 0.06, 0.15, "triangle", 0.2);
    },
    // a wrong try: soft and low, never a buzzer
    oops() {
      tone(330, 0, 0.2, "sine", 0.15);
      tone(262, 0.15, 0.25, "sine", 0.12);
    },
    // a bigger success (a word or a board finished)
    success() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.3, "triangle", 0.2));
    },
    // end of round
    fanfare() {
      [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.35, "triangle", 0.22));
    },
  };

  // Browsers (especially iOS Safari) only allow audio after a user gesture.
  // On touch, pointerdown is NOT a user activation, so unlock on touchend/click.

  // Let sounds play even when the iPad is in silent mode (Safari 17+; ignored elsewhere).
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback";
  } catch (e) {
    /* not supported: ignore */
  }

  // Web Audio: create/resume the context inside a gesture. iOS can also leave it
  // "interrupted" after switching apps, so resume whenever it isn't running.
  function unlockSounds() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state !== "running") audioCtx.resume().catch(() => {});
  }
  ["touchend", "click", "keydown"].forEach((type) =>
    document.addEventListener(type, unlockSounds, { capture: true, passive: true })
  );

  // Speech: iOS only allows speech once something has been spoken inside a gesture.
  // markGesture runs first (capture phase), unlockSpeech last (bubble phase on window),
  // AFTER the game's own click handlers: if the game spoke during this click, that
  // unlocked speech; if not (nothing said, a pointerdown speak, or a word waiting for
  // its "space"), speak a silent utterance now. (Doing it before the game's handler would
  // make the game cancel it straight away, which Safari doesn't handle well.)
  function markGesture() {
    inGesture = true;
    spokeInGesture = false;
  }
  function unlockSpeech() {
    inGesture = false;
    if (!synth || speechUnlocked) return;
    speechUnlocked = true;
    if (spokeInGesture) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.lang = LANG;
    u.volume = 0;
    synth.speak(u);
  }
  ["click", "keydown"].forEach((type) => {
    window.addEventListener(type, markGesture, true);
    window.addEventListener(type, unlockSpeech);
  });

  // ---------- Mute (remembered across all games) ----------
  function setupMute(button) {
    function setMuted(value) {
      muted = value;
      button.textContent = muted ? "🔇" : "🔊";
      button.setAttribute("aria-pressed", String(muted));
      if (muted) hush();
      save(MUTE_KEY, muted);
    }
    setMuted(load(MUTE_KEY, false));
    button.addEventListener("click", () => setMuted(!muted));
  }

  // ---------- Information panel (optional, per game) ----------
  // If the page has <template id="game-info"> (rules, who invented the game, ...),
  // add an ℹ️ button to the top bar that shows it in a panel. Without the template,
  // nothing is added. While the panel is open, speech and sounds are paused.
  function setupInfo() {
    const tpl = document.getElementById("game-info");
    const topbar = document.querySelector(".topbar");
    const mute = document.getElementById("mute");
    if (!tpl || !topbar || !mute) return;

    // Group the ℹ️ and mute buttons on the right of the top bar
    const right = document.createElement("div");
    right.className = "topbar-right";
    mute.replaceWith(right);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "icon-btn";
    button.id = "info";
    button.textContent = "ℹ️";
    button.setAttribute("aria-label", "About this game");
    right.append(button, mute);

    const dialog = document.createElement("dialog");
    dialog.className = "info-panel";
    dialog.setAttribute("aria-label", "About this game");
    const close = document.createElement("button");
    close.type = "button";
    close.className = "info-close";
    close.textContent = "✕";
    close.setAttribute("aria-label", "Close");
    const body = document.createElement("div");
    body.className = "info-body";
    body.appendChild(tpl.content.cloneNode(true));
    const cupRules = document.createElement("p");
    cupRules.textContent = "Choose rewards in Settings on the games list. Single cup gives the same cup for every completed round. With three cups, gold is for zero mistakes, silver for one or two, and bronze for three or more.";
    body.appendChild(cupRules);
    dialog.append(close, body);
    document.body.appendChild(dialog);

    button.addEventListener("click", () => {
      infoOpen = true;
      hush();
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute("open", "");
    });
    close.addEventListener("click", () => dialog.close ? dialog.close() : dialog.removeAttribute("open"));
    // Tapping the dark area around the panel also closes it
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      infoOpen = false;
    });
  }

  // ---------- Screens ----------
  // Shows <section id="screen-NAME" class="screen"> and sets body[data-screen].
  function show(name) {
    document.querySelectorAll(".screen").forEach((s) => {
      s.classList.toggle("active", s.id === "screen-" + name);
    });
    document.body.dataset.screen = name;
  }

  // ---------- Progress dots in the top bar ----------
  function renderProgress(el, total, done) {
    el.innerHTML = "";
    el.style.setProperty("--dots", total); // dots shrink to fit when there are many (base.css)
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("span");
      dot.className = "dot";
      if (i < done) {
        dot.classList.add("done");
        dot.textContent = "⭐";
      } else if (i === done) {
        dot.classList.add("current");
      }
      el.appendChild(dot);
    }
  }

  // ---------- Round cups ----------
  let mistakes = 0;

  function resetMistakes() {
    mistakes = 0;
  }

  function recordMistake() {
    mistakes++;
  }

  const CUP_PALETTES = {
    gold: ["#fff0a8", "#e4a21d", "#946007", "#664008"],
    silver: ["#f6fcff", "#a7b7c9", "#596d83", "#435367"],
    bronze: ["#ffd1a0", "#c47a4a", "#85482f", "#633021"],
    single: ["#c6efff", "#66afd9", "#326792", "#234a70"],
  };
  let cupCount = 0;

  function cupPalette(award) {
    const [light, mid, dark, edge] = CUP_PALETTES[award];
    return `--cup-light:${light};--cup-mid:${mid};--cup-dark:${dark};--cup-edge:${edge}`;
  }

  function cupArtwork(award, illustration = "★") {
    const id = `cup-${++cupCount}`;
    const emblem = picture(illustration);
    return `<svg class="cup-trophy" style="${cupPalette(award)}" viewBox="0 0 200 194" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${id}-metal">
          <stop stop-color="var(--cup-edge)"/>
          <stop offset=".16" stop-color="var(--cup-light)"/>
          <stop offset=".37" stop-color="var(--cup-dark)"/>
          <stop offset=".54" stop-color="var(--cup-mid)"/>
          <stop offset=".82" stop-color="var(--cup-light)"/>
          <stop offset="1" stop-color="var(--cup-dark)"/>
        </linearGradient>
        <linearGradient id="${id}-opening" x2="0" y2="1">
          <stop stop-color="var(--cup-edge)"/>
          <stop offset="1" stop-color="var(--cup-mid)"/>
        </linearGradient>
        <linearGradient id="${id}-bowl-shade" x2="0" y2="1">
          <stop offset=".55" stop-color="var(--cup-edge)" stop-opacity="0"/>
          <stop offset="1" stop-color="var(--cup-edge)" stop-opacity=".45"/>
        </linearGradient>
        <linearGradient id="${id}-wood" x2="0" y2="1">
          <stop stop-color="#a75c2c"/>
          <stop offset=".42" stop-color="#82401e"/>
          <stop offset="1" stop-color="#4e2317"/>
        </linearGradient>
        <path id="${id}-handle" d="M49 32C37 18 17 23 10 36 0 55 20 70 36 81c10 7 15 12 11 16-2 2-7 2-10 0 3 7 16 7 19 0 5-9-5-19-20-32-12-10-16-19-12-26 5-8 19-8 20-1 1 4-1 7-4 9 9-1 14-8 9-15Z"/>
        <path id="${id}-bowl" d="M44 23c2 45 10 82 38 96 6 3 11 6 12 9h12c1-3 6-6 12-9 28-14 36-51 38-96Z"/>
      </defs>
      <g fill="url(#${id}-metal)" stroke="var(--cup-edge)" stroke-width="1.1">
        <use href="#${id}-handle"/>
        <use href="#${id}-handle" transform="translate(200 0) scale(-1 1)"/>
        <path d="M88 124h24c-7 11-2 24 7 27h-38c9-3 14-16 7-27Z"/>
        <path d="M78 148c5-5 39-5 44 0l7 5v6H71v-6Z"/>
        <use href="#${id}-bowl"/>
      </g>
      <use href="#${id}-bowl" fill="url(#${id}-bowl-shade)"/>
      <ellipse cx="100" cy="23" rx="56" ry="9" fill="url(#${id}-opening)" stroke="url(#${id}-metal)" stroke-width="3"/>
      <path d="M47 24c13 9 93 9 106 0" fill="none" stroke="var(--cup-light)" stroke-width="1.6" opacity=".75"/>
      <path d="M85 125q15 5 30 0l2 4q-17 6-34 0Z" fill="url(#${id}-metal)" stroke="var(--cup-dark)"/>
      <path d="M72 155q28 5 56 0" fill="none" stroke="var(--cup-light)" stroke-width="2"/>
      <path d="M56 153h88l6 6v22h9q8 0 10 11H31q2-11 10-11h9v-22Z" fill="url(#${id}-wood)" stroke="#562616" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M58 158h84v21H58Z" fill="url(#${id}-metal)" stroke="#552a16" stroke-width="1.5"/>
      <path d="M46 184h108" stroke="#c07b45" stroke-linecap="round" opacity=".65"/>
      <svg x="91" y="159.5" width="18" height="18" fill="var(--cup-edge)">${emblem}</svg>
    </svg>`;
  }

  // The game can use its own illustration as the emblem on the trophy plate.
  function cup(illustration) {
    return `<div id="round-cup" class="round-cup">
      <div class="cup-art">${cupArtwork("gold", illustration)}</div>
      <p class="cup-label"></p>
    </div>`;
  }

  function finishRound(total, { endSpeech = ["Well done! You did it!"], confetti } = {}) {
    const single = window.Settings?.getCupReward() === "single";
    let award = "single";
    if (!single) {
      if (mistakes === 0) award = "gold";
      else if (mistakes <= 2) award = "silver";
      else award = "bronze";
    }
    const result = document.getElementById("round-cup");
    const label = single ? "completion cup" : award + " cup";
    result.dataset.award = award;
    result.querySelector(".cup-trophy").style.cssText = cupPalette(award);
    result.querySelector(".cup-label").textContent = label;
    document.getElementById("end-stars").textContent = "⭐".repeat(total);
    sfx.fanfare();
    speak(...endSpeech, single ? "You earned a cup!" : label + "!");
    celebrate(28, confetti);
  }

  // ---------- Celebration burst ----------
  const CONFETTI = ["⭐", "🌟", "🎉", "✨", "🎈"];

  // icons: optional list of emoji to use instead of the default confetti
  function celebrate(count, icons) {
    const layer = document.getElementById("celebrate");
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "burst";
      s.textContent = pick(icons || CONFETTI);
      s.style.left = rand(3, 92) + "%";
      s.style.fontSize = Math.round(rand(32, 64)) + "px";
      s.style.animationDelay = Math.round(rand(0, 350)) + "ms";
      s.style.setProperty("--dx", Math.round(rand(-100, 100)) + "px");
      s.style.setProperty("--rot", Math.round(rand(-90, 90)) + "deg");
      layer.appendChild(s);
      setTimeout(() => s.remove(), 2200);
    }
  }

  // Trackpad swipes and pinches can arrive as wheel or Safari gesture events.
  // The launcher and information panels need ordinary vertical scrolling.
  const isGame = document.body.hasAttribute("data-screen");
  if (isGame || document.body.hasAttribute("data-no-zoom")) {
    const preventGesture = (event) => {
      if (!infoOpen) event.preventDefault();
    };
    document.addEventListener("wheel", (event) => {
      if (isGame || event.ctrlKey) preventGesture(event);
    }, { passive: false });
    ["gesturestart", "gesturechange"].forEach((type) => {
      document.addEventListener(type, preventGesture, { passive: false });
    });
  }

  setupInfo(); // kit.js is loaded at the end of <body>, so the page is ready

  return {
    shuffle,
    pick,
    rand,
    replayClass,
    picture,
    load,
    save,
    speak,
    speakWith,
    hush,
    afterSpeech,
    sfx,
    setupMute,
    show,
    renderProgress,
    resetMistakes,
    recordMistake,
    cup,
    cupArtwork,
    finishRound,
    celebrate,
    // for the games page: which voice "Default" means on this device (null = device's own)
    defaultVoice: () => defaultVoice(britishVoices()),
    // for shared/audio-check.html
    debugInfo: () => {
      const voice = chooseVoice();
      return {
        voice: voice ? voice.name + " (" + voice.lang + ")" : "device default for " + LANG,
        speed: window.Settings ? Settings.getSpeed() + " (" + Settings.getRate() + "×)" : "normal",
        sounds: audioCtx ? audioCtx.state : "not started yet",
        muted,
      };
    },
    PRAISE: ["Well done!", "Great job!", "Super!", "Brilliant!", "Fantastic!", "Yes!"],
  };
})();
