#!/usr/bin/env node
// Record the voices: every phrase a game can say, spoken by Amazon Polly.
//
// Each game (and the games page) gets a recordings.js next to its index.html, loaded
// with <script src="recordings.js"> after game.js. It holds every phrase as an mp3,
// for each voice in VOICES; Kit.speak() (shared/kit.js) plays them, and uses the
// device's voice for anything without a recording. build.py packs it like any script.
//
// Usage:
//   node record.js                 record what is missing, for every game and the games page
//   node record.js number-words    only these games
//   node record.js --check         list what is missing, without recording (exit code 1 if any)
//
// Needs Node (no packages) and the AWS command line tool, `aws`, logged in with the
// profile in PROFILE (or the one in the AWS_PROFILE environment variable). Its IAM user
// only needs polly:SynthesizeSpeech. Phrases already recorded, in any game, are reused,
// so running it again only pays for new phrases.
//
// Which phrases: each template's phrases(game) lists everything it can say for the
// game's content (plus Kit.commonPhrases(): praise and the end of a round). The page's
// scripts run here with a stand-in for the browser, and the template is not started.
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = __dirname;
const NOT_GAMES = new Set(["shared", "templates", "dist"]);
const PROFILE = process.env.AWS_PROFILE || "polly-voice-generation";
const REGION = "eu-central-1"; // has Polly's generative voices
// The recorded voices, as listed in Settings; keep in sync with RECORDED_VOICES in shared/kit.js
const VOICES = [
  { name: "Brian", voiceId: "Brian", engine: "generative" },
  { name: "Amy", voiceId: "Amy", engine: "generative" },
];
const FILE = "recordings.js";

// Same as phraseKey() in shared/kit.js: capitals and extra spaces don't matter
const phraseKey = (text) => String(text).trim().replace(/\s+/g, " ").toLowerCase();

// ---------- Finding the phrases ----------

// Something that accepts any use: reading any property, calling, `new`.
// Stands in for the browser (document, navigator, …) while the page's scripts load.
function anything() {
  const target = function () {};
  return new Proxy(target, {
    get: (t, key) => {
      if (key === Symbol.toPrimitive) return () => "";
      if (key === "then") return undefined; // not a promise
      if (key === "length") return 0;
      return anything();
    },
    set: () => true,
    apply: () => anything(),
    construct: () => anything(),
    has: () => false,
  });
}

function browser() {
  const context = {
    console,
    // like an inlined script: no currentScript (settings.js then skips its release check)
    document: new Proxy({ currentScript: null }, { get: (t, key) => (key in t ? t[key] : anything()) }),
    navigator: anything(),
    location: anything(),
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    addEventListener() {},
    removeEventListener() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    requestAnimationFrame: () => 0,
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    getComputedStyle: () => anything(),
  };
  context.window = context;
  context.self = context;
  return vm.createContext(context);
}

// The <script src> files of a page, in order (without recordings.js itself)
function scripts(page) {
  const html = fs.readFileSync(path.join(ROOT, page, "index.html"), "utf8");
  return [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]
    .map((m) => m[1])
    .filter((src) => src !== FILE);
}

function run(context, page, src) {
  const file = path.join(ROOT, page, src);
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
}

// Everything a page can say
function phrasesOf(page) {
  const context = browser();
  const srcs = scripts(page);
  if (page === ".") {
    // The games page: only the ▶ samples next to the voices in Settings
    srcs.filter((src) => src.includes("settings.js")).forEach((src) => run(context, page, src));
    return [context.Settings.VOICE_SAMPLE];
  }
  const gameJs = srcs[srcs.length - 1];
  srcs.slice(0, -1).forEach((src) => run(context, page, src));
  // game.js hands its content to a template: catch it instead of starting the game
  let found = null;
  Object.entries(context.Templates || {}).forEach(([name, start]) => {
    const phrases = start.phrases;
    context.Templates[name] = Object.assign((game) => (found = { name, game }), start);
    if (!phrases) context.Templates[name].phrases = null;
  });
  run(context, page, gameJs);
  if (!found) throw new Error(`${page}: ${gameJs} didn't start a template`);
  const list = context.Templates[found.name].phrases;
  if (!list) throw new Error(`${page}: template ${found.name} has no phrases(game)`);
  return list(found.game);
}

// One entry per phrase (first spelling wins)
function unique(phrases) {
  const seen = new Map();
  phrases.forEach((p) => {
    const key = phraseKey(p);
    if (key && !seen.has(key)) seen.set(key, String(p).trim().replace(/\s+/g, " "));
  });
  return seen; // key -> text
}

// ---------- recordings.js ----------

function readRecordings(page) {
  const file = path.join(ROOT, page, FILE);
  if (!fs.existsSync(file)) return {};
  const text = fs.readFileSync(file, "utf8");
  const json = text.slice(text.indexOf("Kit.addRecordings(") + 18, text.lastIndexOf(");"));
  return JSON.parse(json);
}

function writeRecordings(page, voices) {
  const lines = [
    "// Recorded voices for this page, made by record.js with Amazon Polly: don't edit.",
    "// Each phrase (lowercase) and its mp3, as base64. Kit.speak() plays them (shared/kit.js).",
    "Kit.addRecordings({",
  ];
  const names = Object.keys(voices);
  names.forEach((voice, v) => {
    lines.push(`  ${JSON.stringify(voice)}: {`);
    const keys = Object.keys(voices[voice]).sort();
    keys.forEach((key, i) => {
      const comma = i < keys.length - 1 ? "," : "";
      lines.push(`    ${JSON.stringify(key)}: ${JSON.stringify(voices[voice][key])}${comma}`);
    });
    lines.push(v < names.length - 1 ? "  }," : "  }");
  });
  lines.push("});", "");
  const file = path.join(ROOT, page, FILE);
  const text = lines.join("\n");
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === text) return false;
  fs.writeFileSync(file, text);
  return true;
}

// ---------- Polly ----------

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "record-"));
process.on("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));

function synthesize(voice, text) {
  const out = path.join(tmp, "clip.mp3");
  // A capital first letter: Polly reads it as the start of a sentence
  const spoken = text.charAt(0).toUpperCase() + text.slice(1);
  execFileSync(
    "aws",
    [
      "polly", "synthesize-speech",
      "--profile", PROFILE,
      "--region", REGION,
      "--engine", voice.engine,
      "--voice-id", voice.voiceId,
      "--output-format", "mp3",
      "--sample-rate", "24000",
      "--text", spoken,
      out,
    ],
    { stdio: ["ignore", "ignore", "inherit"] }
  );
  return fs.readFileSync(out).toString("base64");
}

// ---------- Main ----------

function games() {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith(".") && !NOT_GAMES.has(d.name))
    .filter((d) => fs.existsSync(path.join(ROOT, d.name, "index.html")))
    .map((d) => d.name)
    .sort();
}

function main() {
  const args = process.argv.slice(2);
  const check = args.includes("--check");
  const wanted = args.filter((a) => !a.startsWith("--"));
  const all = games();
  const unknown = wanted.filter((name) => !all.includes(name));
  if (unknown.length) {
    console.error(`record: unknown game(s): ${unknown.join(", ")}\nGames: ${all.join(", ")}`);
    process.exit(2);
  }
  const pages = wanted.length ? wanted : [".", ...all];

  // Recordings already made, in any page, by voice: reused for the same phrase
  const pool = {};
  [".", ...all].forEach((page) => {
    const voices = readRecordings(page);
    Object.keys(voices).forEach((voice) => Object.assign((pool[voice] = pool[voice] || {}), voices[voice]));
  });

  let missingTotal = 0;
  let recorded = 0;
  pages.forEach((page) => {
    const phrases = unique(phrasesOf(page));
    const result = {};
    const missing = [];
    VOICES.forEach((voice) => {
      result[voice.name] = {};
      phrases.forEach((text, key) => {
        const clip = pool[voice.name] && pool[voice.name][key];
        if (clip) result[voice.name][key] = clip;
        else missing.push({ voice, key, text });
      });
    });
    const label = page === "." ? "games page" : page;
    if (check) {
      if (missing.length) {
        console.log(`${label}: ${missing.length} missing`);
        missing.forEach((m) => console.log(`  ${m.voice.name}: ${m.text}`));
      }
      missingTotal += missing.length;
      return;
    }
    missing.forEach((m) => {
      process.stdout.write(`  ${label}: ${m.voice.name}: ${m.text}\n`);
      const clip = synthesize(m.voice, m.text);
      result[m.voice.name][m.key] = clip;
      (pool[m.voice.name] = pool[m.voice.name] || {})[m.key] = clip;
      recorded++;
    });
    const changed = writeRecordings(page, result);
    const size = Math.round(fs.statSync(path.join(ROOT, page, FILE)).size / 1024);
    console.log(`${changed ? "wrote" : "same "} ${path.join(page, FILE)}  (${phrases.size} phrases, ${size} KB)`);
  });

  if (check) {
    console.log(missingTotal ? `${missingTotal} recordings missing: run node record.js` : "All phrases are recorded.");
    process.exit(missingTotal ? 1 : 0);
  }
  console.log(`Recorded ${recorded} new clip(s).`);
}

main();
