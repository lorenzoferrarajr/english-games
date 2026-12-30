# AGENTS.md

Guidance for AI coding agents (and humans) working in this repository.

## Project overview

A collection of simple browser games that help **6-year-old children who are not native English speakers** learn English. Each game is a self-contained HTML + JavaScript application that runs directly in a web browser.

## Repository layout

Each game lives in its own folder at the repository root:

```
english-games/
├── AGENTS.md
├── index.html            # Launcher page linking to every game; ⚙️ button opens Settings
├── icon.svg              # Home-screen icon drawing; apple-touch-icon.png (180×180) is rendered from it
├── apple-touch-icon.png  # Icon when the launcher is added to a tablet's home screen (inlined by build.py)
├── serve.py              # Local server with caching off, for testing on tablets (--https for the microphone)
├── build.py              # Packs each game into one self-contained HTML file in dist/ (not committed)
├── stamp.py              # Prepares the site for GitHub Pages: file fingerprints, so every release loads fresh files
├── .github/workflows/pages.yml  # Publishes the site with stamp.py on every push to main
├── record.js             # Records every phrase with Amazon Polly into each page's recordings.js (node record.js)
├── recordings.js         # The games page's recorded voice samples (made by record.js)
├── shared/
│   ├── base.css          # Common look: colours, top bar, buttons, end screen, animations, touch CSS
│   ├── kit.js            # window.Kit: speech, sound effects, mute, screens, progress dots, celebrations
│   ├── settings.js       # window.Settings: options chosen on the index page (letters ABC/abc, voice, speech speed)
│   ├── listen.js         # window.Listen: speech recognition for the voice games, and the tap-to-speak 🎤 (an experiment, see below)
│   ├── audio-check.html  # Page to check speech and sounds on a device
│   ├── halloween/        # Shared by the Halloween games: characters.js (words + SVG drawings), theme.css (night sky)
│   └── shapes/           # Shared by the shape games: shapes.js (shapes, drawable in any colour), colours.js (colour words + paint splats)
├── templates/            # Game templates (see templates/README.md), one folder each:
│   └── <template-name>/  #   README.md (goal, rules, gameplay, content), template.js (the code), template.css
└── <game-name>/          # kebab-case, e.g. animal-sounds, color-match
    ├── index.html        # Entry point; must open and work on its own. Loads its template.
    ├── game.js           # The content passed to the template: words, pictures, texts, settings
    ├── recordings.js     # Every phrase the game says, recorded (made by record.js: don't edit)
    ├── style.css         # Optional: the game's own colours or decorations
    └── assets/           # Optional: images/, audio/
```

Rules:
- Folder names are lowercase `kebab-case` and describe the game (`fruit-memory`, `count-the-stars`).
- Every game folder has an `index.html` entry point.
- Games are independent: no game imports files from another game's folder. Common code lives in `shared/` and `templates/` and is loaded with relative paths: `../shared/base.css`, then a theme, then `../templates/<name>/template.css`, then the game's `style.css`; `../shared/kit.js`, then `../templates/<name>/template.js`, then the game's `game.js`, then its `recordings.js`.
- Every page loads `../shared/settings.js` in `<head>`, before the stylesheets, so settings chosen on the index page (letter case, voice, speed) apply to it. Settings are per device, in `localStorage`.
- All text is shown in UPPERCASE or lowercase depending on that setting (CSS `text-transform` in `shared/base.css`). Write words in lowercase in the code, never hard-code capitals for case, and make sure the longest word fits in capitals.
- Optional information panel: a game can add `<template id="game-info">…</template>` to its `index.html` (rules, what it teaches, who invented it, …). `Kit` then adds an ℹ️ button to the top bar that shows it; speech and sounds pause while it is open. No template, no button. Keep it short, written for grown-ups, and in sync with the game's `README.md`.
- Use `Kit` for speech, sound effects, mute, screens, progress and celebrations instead of re-implementing them, so all games look, sound and behave the same. Only add to `shared/` what at least two games need, and when changing it, re-test every game.
- When adding a game, add a link to it in the appropriate topic section of the root `index.html` launcher (create it if missing). Set the game icon's `data-game-type` to its template name so every game of that type shares the same icon. The order of the `game-group` sections sets the launcher order.

## Game templates

A **game template** (in `templates/<name>/`, see `templates/README.md`) is a kind of game independent of its words: its **goal** (what the child learns), its **rules** and its **gameplay** (how the child plays), described in its `README.md` and implemented in its `template.js` and `template.css`. Everything else is content: the word set, pictures, titles, phrases, theme and a few tunable settings. Every game uses exactly one template, named in its `README.md` (`**Template:** [Listen and Find](../templates/listen-and-find/)`).

- A game's `game.js` only passes its content to the template: `Templates.listenAndFind({ title, words, … })`. The template draws the screens into the page's empty `<main>` and runs the game. The page keeps the top bar, the `game-info` panel, the `#celebrate` layer and any theme decoration.
- To make a new game, pick a template, check that the word set fits its **Content** limits, copy its reference game and change only the content, the texts and the theme.
- A game that needs different rules or gameplay needs a new template (or a change to an existing one), never game-specific code: write `templates/<name>/` (README with the same sections, `template.js`, `template.css`) together with its first game, and add it to the table in `templates/README.md`.
- Anything a game might want to change goes in the content, with a sensible default in the template. Templates use the theme's CSS variables (`--card`, `--card-light`, `--accent`, `--hint`, …), not fixed colours, so they work on any theme.
- Changing a template changes every game that uses it: re-test them all, and keep the template's README, the games' `README.md` and their `game-info` panels in sync.

## Licensing

- Code is under the PolyForm Noncommercial License 1.0.0 (`LICENSE.md`); drawings and texts are under CC BY-NC 4.0 (`LICENSE-CONTENT.txt`). See the License section of `README.md`. The author may also release the games commercially.
- Only add material made for this project. Don't copy in third-party code, drawings, sounds or fonts unless their license clearly allows commercial redistribution, and note the source and license next to it.

## Technical constraints

- **Plain HTML, CSS and JavaScript only.** No frameworks, no bundlers, no `npm install`. A game must work by opening its `index.html` in a browser, with no build step.
- `python3 build.py` (standard Python only) packs each game into one self-contained HTML file in `dist/`, for sharing a game on its own: it inlines every `<link rel="stylesheet">` and `<script src>` and fails if the page still needs any other file. So load files only with those two tags, and keep pictures inline (SVG or emoji). Never edit or commit `dist/`.
- **Publishing:** every push to `main` publishes the site on GitHub Pages through `.github/workflows/pages.yml`, which runs `python3 stamp.py _site`. It adds each script's and stylesheet's fingerprint to its address (`kit.js?v=…`) and the release to page links and to `<meta name="release">`, and writes `release.txt`; `shared/settings.js` reloads the games page or a game's start screen when a newer release is out (never mid-game). So tablets never mix old and new files. Don't add version numbers to the source: load files with plain relative paths.
- Prefer working from `file://`. Avoid ES module imports and `fetch()` of local files, which are blocked from `file://` in most browsers; use classic `<script src="...">` tags and keep word lists as JS arrays/objects instead of JSON files.
- No external network dependencies at runtime (no CDNs, remote fonts, analytics or trackers). Everything needed ships in the repository.
- No accounts, logins, ads, in-app purchases, or collection of personal data. `localStorage` is fine for things like stars earned or a mute setting.
- Use relative paths for all assets.

## Target devices

- **Primary target: touch tablets** — iPad (Safari on iPadOS) and Android tablets (Chrome). Games must be fully playable by touch alone.
- Secondary: desktop browsers (Chrome, Firefox, Safari, Edge) with a mouse, mainly for development and testing.
- **Smartphones are not a target.** Don't spend effort on phone-sized layouts; just make sure nothing breaks badly.
- Design for tablet screens of roughly 768×1024 up to 1366×1024 CSS px, in landscape first, and make portrait still usable.
- Note that all iOS/iPadOS browsers use Safari's engine (WebKit), so Safari quirks apply even in "Chrome" on an iPad.

## Touch requirements

- Use **pointer events** (`pointerdown`, `pointerup`, …) so the same code handles touch and mouse. Don't rely on `click` alone for anything that needs to feel instant, and don't add separate `touchstart` and `mousedown` handlers that both fire.
- **Never rely on hover.** No hover-only menus, hints or states; everything must be reachable with a tap.
- Use single taps and simple drags. In the two speaking games, one tap starts the microphone. Avoid required holds, multi-finger gestures, and double-taps.
- For drag-and-drop, implement it with pointer events (and `setPointerCapture`), not the HTML5 drag-and-drop API, which doesn't work on touch devices.
- Include `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Stop accidental zooming, scrolling and selection on the play area with CSS:
  - `touch-action: none;` on the game board and top bar to block browser zoom and panning. Scrollable information panels use `touch-action: pan-y;`.
  - `user-select: none; -webkit-user-select: none;` and `-webkit-touch-callout: none;` on game elements
  - `-webkit-tap-highlight-color: transparent;` (and provide your own pressed state instead)
  - `overscroll-behavior: none;` so swipes don't trigger pull-to-refresh
- `Kit` also blocks browser gestures delivered as wheel or Safari gesture events on game pages. The information panel keeps native scrolling.
- Use `100dvh` (with a `100vh` fallback) for full-screen layouts so browser toolbars don't cut off the bottom, and respect `env(safe-area-inset-*)` paddings.
- Give every button a visible pressed state (e.g. `:active` scale/colour change) so children see that their tap registered.

### Audio on iOS and Android
- Audio and speech only work after a user gesture: call `speechSynthesis.speak()` / `audio.play()` for the first time **inside the tap handler** of the start button.
- On touch screens `pointerdown` does **not** count as a user gesture for unlocking audio; unlock (create/resume the `AudioContext`, speak a first utterance) from `click` or `touchend`. After that, sounds can play from any handler.
- So anything a child can tap **before** the start button that speaks (e.g. the face-up cards in Halloween Memory) must speak from `click`, not `pointerdown`; otherwise its first word is lost. (`Kit` still unlocks speech on that tap's `click`, so later words work.) `pointerdown` is fine once the game has started.
- All of this is handled by `Kit.speak()` / `Kit.sfx` in `shared/kit.js`; use them rather than calling the APIs directly. Known Safari pitfalls it works around:
  - Don't call `speechSynthesis.cancel()` and then `speak()` straight away: Safari drops the new utterance. Only cancel when something is actually speaking, and speak again after a short delay.
  - Don't pick "the first en-GB voice": iOS lists novelty voices that can sound odd or stay silent. Choose a known voice by name, or only set `utterance.lang` and let the device pick.
  - Tablet audio output can take time to wake up. With Web Audio available, `Kit.speak()` starts a very quiet, briefly faded-in signal 300 ms before each spoken prompt. The first tap unlocks the iOS synthesizer with a silent utterance while the output warms up.
  - Silent mode mutes web audio on iPad; `navigator.audioSession.type = "playback"` (Safari 17+) lets it play.
  - While the microphone is open, iPads play sound very quietly, and the volume can stay low if playback is asked for before the microphone has closed. `shared/listen.js` goes back to `"playback"` only after recognition has really ended, restarts Web Audio (`Kit.restartSounds()`), waits a moment, and only then gives the result; `Kit.holdSpeech()` keeps anything spoken meanwhile until then.
- Voice and speed: chosen in Settings (the ⚙️ button on the games list). `Kit.speak()` reads them every time it speaks, so changes apply at once (also after the Back button). Speeds: slow 0.6×, normal 0.8× (default), fast 1.0×, for recordings too. The list starts with the recorded voices, then "Device voice" (the device's default, saved as `device`), then the device's voices. The voice list shows the device's British English voices (`en-GB`, also `en_GB`), **one per name**: Apple devices list the same voice several times (premium, enhanced, compact, super-compact, sometimes exact duplicates), so `Settings.britishVoices()` keeps the best version of each. Voices are saved **by name** and resolved with `Settings.voiceFor()`, so "Daniel" means the best Daniel on each device. The device's default voice = a known good British voice by name, otherwise the device's own voice with `lang = "en-GB"`; a saved voice that isn't on the device falls back to Default (the first recorded voice). Games never pass their own voice or rate; `Kit.speakWith({ voice, speed }, ...)` is only for the ▶ samples in Settings.
- Start the next question with `Kit.afterSpeech(fn)`, not a fixed timer: it waits until the voice has finished (praise included), so slow speech is never cut off.
- To check audio on a new device, open `shared/audio-check.html` on it.
- **Recorded voices.** Every phrase is pre-recorded with Amazon Polly (generative Brian and Amy, chosen in Settings; Brian is Default) into the page's `recordings.js`, which calls `Kit.addRecordings()`. `Kit.speak()` plays the recording when every phrase of the call has one, through a single `<audio>` element (unlocked in the first tap, and keeping the pitch at slower speeds); otherwise the device's voice says them, and the console warns about the missing phrase. Phrases are matched ignoring capitals and extra spaces. Each template's `phrases(game)` lists everything it can say for a game's content (with `Kit.commonPhrases(game)` for praise and the end of a round): when a template starts saying something new, add it there. After changing words or phrases, run `node record.js` (Node without packages, plus the `aws` command line tool with the `polly-voice-generation` profile; only new phrases are recorded) and commit the `recordings.js` files. `node record.js --check` lists what is missing. Network access is only needed while recording, never in the games.
- **Speech recognition is an experiment**, only in the Ask and Answer template with `answerBy: "voice"` (What Shape Is It? (speak)) and the Repeat After Me template (Say the Shapes, Say the Christmas Words, Say the Toy Words), through `shared/listen.js`. It breaks the no-network and no-personal-data rules (the browser may send the child's voice to Apple or Google), so it is only used where the game's information panel says so, and the game has a fallback when speech recognition is missing or fails (tiles in Ask and Answer, a grown-up's 👍 in Repeat After Me; never because the child's answer is wrong). Use `Listen.mic()`: the child taps 🎤 after the voice has finished and speaks when it turns green. The browser checks the answer when the child finishes speaking. It needs https or localhost: test on tablets with `python3 serve.py --https`. Don't add it to other templates without asking.
- `speechSynthesis.getVoices()` may be empty at first; listen for `voiceschanged`. Always set `utterance.lang` (e.g. `"en-GB"`).
- Don't assume a device has a particular voice installed; recorded audio files are the most reliable option when quality matters.
- Remember the iPad silent switch / volume may be off: a visual cue should accompany every sound.

## Audience and design guidelines

The players are 6 years old, are still learning to read (in any language), and do not speak English natively. Design for them first.

### Language
- Teach **one small vocabulary set per game** (about 5–12 words): colors, numbers 1–10, animals, fruits, body parts, family, clothes, weather, etc.
- Use simple, high-frequency, concrete words. Prefer nouns and simple verbs/adjectives that can be shown in a picture.
- Keep on-screen text minimal and in large type. Never rely on reading alone to understand what to do.
- Use correct, natural English. Pick one variant (default: British English spelling, e.g. "colour") and stay consistent within a game.

### Audio
- **Every word that is taught must be heard.** Use the Web Speech API (`speechSynthesis`) with an `en-GB` or `en-US` voice, or recorded audio files in `assets/audio/`.
- Speak words slowly (the default speed is 0.8×; grown-ups can change it in Settings) and let the child replay them by tapping.
- Browsers block audio until the user interacts, so start with a big "Play" / ▶ button.
- Provide a clearly visible mute button.

### Instructions
- Explain how to play with visuals, animation, and spoken instructions, not paragraphs of text.
- One simple task at a time. Show an example or demo round if the mechanic is new.

### Interaction and layout
- Large tap targets (at least ~64×64 px), generous spacing, no precision dragging or fast reflexes.
- No timers or countdowns that cause stress. If time is used, it should be generous and optional.
- Avoid scrolling during play; fit the game to the tablet screen (landscape first).
- Bright, friendly colours with good contrast. Don't use colour as the only cue except in colour-learning games, and even then pair it with the spoken word.
- Use emoji or simple SVG/CSS drawings for pictures when possible; they need no asset files and scale well.

### Feedback and motivation
- Positive, encouraging feedback for correct answers (sound, animation, stars, "Well done!").
- Wrong answers get gentle feedback ("Try again!"), never a harsh buzzer, punishment, or lost lives. Let the child retry until correct.
- **No hints.** A game never gives the answer away: no glowing or highlighted right answer, no saying the answer for the child. After the prompt is spoken, repeat it only when the child uses the replay control.
- Short sessions: a round should take roughly 1–3 minutes, ending with a celebration screen and a "Play again" button.
- Randomise order of questions/answers so replaying stays fresh.

### Content safety
- All content must be age-appropriate: no violence, scary imagery, or mature themes.
- No external links inside games (a child should not be able to leave the game by accident), except a "back to all games" link to the launcher.

## Code style

- Keep code simple and readable; prefer clarity over cleverness. Comments in English.
- Use `const`/`let`, no global variable soup: wrap a game in a function or object, or keep top-level state in one `state` object.
- Keep vocabulary data separate from logic: content in the game's `game.js`, logic in its template.
- Use semantic HTML and `aria-label`s on icon-only buttons.
- 2-space indentation, double quotes in HTML, semicolons in JS.

## Testing a game

There is no automated test suite. Before considering a game done:
1. Serve the repo with `python3 serve.py` (like `python3 -m http.server`, but with browser caching turned off) and open `http://localhost:8000/<game-name>/`. Opening `<game-name>/index.html` directly also works for a quick look.
2. Play through a full round with the mouse, then with touch emulation in the browser dev tools at tablet sizes (e.g. iPad 1024×768 / 820×1180 and a typical Android tablet 1280×800), in landscape and portrait.
3. Whenever possible, test on a **real iPad and a real Android tablet** (run `python3 serve.py` and open the tablet address it prints, on the same Wi-Fi). Always use `serve.py` for this: with a plain server, Safari on iPad keeps old copies of the files and shows stale versions. Emulation doesn't catch audio, speech and touch quirks.
4. Check that every word is spoken, the mute button works, wrong answers can be retried, and the end screen and "Play again" work.
5. Check there is no accidental zoom, scroll, text selection or pull-to-refresh while playing.
6. Check the browser console has no errors.

## Adding a new game: checklist

- [ ] Follows a template in `templates/` (or adds a new one), named in its `README.md` and listed in the template's **Games**
- [ ] New `kebab-case` folder with `index.html`
- [ ] Clear learning goal and small word set
- [ ] Spoken audio for every taught word, plus a start button and mute button
- [ ] Recorded: `node record.js <game-name>` made its `recordings.js`, loaded after `game.js`, and `node record.js --check` finds nothing missing
- [ ] Fully playable by touch on iPad and Android tablets (no hover, no accidental zoom/scroll); also works with a mouse
- [ ] No network; `python3 build.py <game-name>` builds it and the single file works on its own
- [ ] Gentle feedback, end-of-round celebration, "Play again"
- [ ] Linked from the root `index.html`
- [ ] Short `README.md` in the game folder: what it teaches, the word list, how to play
- [ ] Optional: `<template id="game-info">` with the rules, shown by the ℹ️ button
