# Code index

This file is the navigation guide for the OPENLEARN LAB source.

## Main folders

| Path | Contains |
| --- | --- |
| `js/core/` | App startup, data API, feedback, and device state |
| `js/features/ai/` | Private Vilox voice, AI studio, tutors, and voice preferences |
| `js/features/accessibility/` | Speech, narration, accessibility, and display settings |
| `js/features/builders/` | Web and app builder interfaces |
| `js/features/learning/` | Curriculum, lessons, study tools, and navigation |
| `js/features/games/` | Game discovery and game creation tools |
| `js/features/search/` | Search and knowledge lookup |
| `js/features/localization/` | Language selection and translation |
| `js/content/` | Lesson banks, books, games, videos, examples, and quizzes |
| `js/parts/` | Older lesson fragments retained for reference; not loaded by the pages |
| `js/vendor/` | Third-party code; retain its original name and license |
| `server/` | Local web server, APIs, and server-side configuration |

## Page entry points and scripts

`js/module-registry.json` is the machine-readable inventory. Its `entrypoints` lists the local JavaScript files each HTML page loads, in execution order. Its `modules` section gives stable IDs and prior filenames for the reorganized files. `indexLoadOrder: 0` means the file is used only by a separate page or loaded dynamically.

The numbered files in `js/parts/` are source fragments, not standalone scripts. Their names are retained because changing them without updating the lesson assembly process could break future maintenance. `js/vendor/three.min.js` is third-party minified code and intentionally keeps its vendor filename.

## Inclusive Code Academy

- `academy.html` and `css/academy.css` define the course page and responsive layout.
- `js/content/courses/inclusive-code.js` defines the lesson guide, practice tasks and starter code.
- `js/features/learning/code-academy.js` manages progress, drafts and sandboxed previews.
- `js/vendor/p5-1.9.0.min.js` is the p5.js runtime used by the creative-coding lessons. Its license is in `js/vendor/p5-LICENSE.txt`. [p5.js package](https://www.npmjs.com/package/p5/v/1.9.0)

## Private Vilox call

- `js/features/ai/local-speech.js` captures microphone audio, detects pauses, encodes WAV, and plays replies.
- `js/features/ai/voice-call.js` manages English and Bangla calls, conversation history, typing, retries and End call.
- `server/server.ps1` verifies the signed-in device and processes speech and conversation through the local engines.
- `server/start-local-ai.ps1` starts the local model on the loopback interface.
- `server/restore-backup.ps1` restores an admin export into a new directory for an isolated verification run.

## Chess

- `chess.html`, `css/chess.css`, and `js/features/games/chess-play.js` display the board, game modes, results, and leaderboard.
- `js/features/games/chess-engine.js` sets the Standard Chess strength targets and runs Stockfish in a browser worker.
- `js/features/games/chess-bot.js` searches the back-rank race and serves as the backup bot. The browser and online rooms share the game rules in `js/features/games/chess-game-rules.mjs`.
- `chess-offline.js` caches the chess page and engine files. `js/vendor/stockfish-19.0.1` contains the published single-threaded build and its GPL license. [Exact Stockfish source](https://github.com/nmrugg/stockfish.js/tree/v19.0.1)

## Formatting

Use the workspace `.vscode/settings.json` formatting rules in VS Code. Keep page script order aligned with `js/module-registry.json` when adding, removing, or moving a script.

## My Learning and private saving

| Path | Responsibility |
| --- | --- |
| js/features/learning/learning-model.js | Stable lesson paths, local-day goals, review scheduling, badges, safe offline imports |
| js/content/courses/guided-projects.js | Three original six-step projects and the bilingual audio guide |
| js/features/learning/learning-journey.js | Dashboard, paths, guided projects, portfolio, assignments, review, badges, and read-along UI |
| js/features/learning/cloud-progress.js | Opt-in account-bound Neon sync, revision conflicts, offline retry, backup and restore |
| js/features/learning/offline-packs.js | Standalone lesson packs with no external resources |
| js/features/learning/portfolio-bridge.js | Explicit snapshots from builders and Coding Academy |
| js/features/accessibility/device-check.js | Private eight-second microphone level test |
| api/progress.mjs | Session-authenticated private database save/load, payload limits, revision checks |
| api/session.mjs | Google sign-in and shared signed-cookie validation |
| css/learning-journey.css | Responsive My Learning interface and print report styling |

Neon is attached to the existing Vercel project through its Free Marketplace integration. DATABASE_URL stays in private server configuration. Never copy environment files, database passwords, or session keys into public-site or browser scripts.

## Animated landing photograph

- js/features/learning/photo-scene.js controls in-photo effects, Pause, visibility and reduced-motion preferences.
- css/photo-scene.css animates the plant leaves, mug steam, photographed LEDs, and notebook handwriting.
- index.html contains a coordinate-aligned SVG over the unchanged assets/learning-workspace.webp photograph. The SVG uses the same cover crop at each screen size.
