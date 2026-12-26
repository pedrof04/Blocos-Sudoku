<div align="center">

<img src="public/favicon.svg" width="64" height="64" alt="Blocos Sudoku logo" />

# Blocos Sudoku

**A block puzzle with Sudoku rules. No ads.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com)
[![Android APK](https://img.shields.io/github/actions/workflow/status/pedrof04/Blocos-Sudoku/android.yml?style=flat-square&logo=githubactions&logoColor=white&label=APK)](https://github.com/pedrof04/Blocos-Sudoku/actions/workflows/android.yml)
[![Release](https://img.shields.io/github/v/release/pedrof04/Blocos-Sudoku?style=flat-square&logo=android&logoColor=white&label=Android&color=3DDC84)](https://github.com/pedrof04/Blocos-Sudoku/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

</div>

---

![Blocos Sudoku screenshot](public/preview.png)

## About

Blocos Sudoku is a puzzle game where you drag pieces onto a 9x9 grid and clear completed rows, columns and 3x3 squares, just like in Sudoku. It was made as an **ad-free**, open source alternative to similar games, and runs in the browser or as an Android app.

## Install on Android

1. On your phone, open the [latest release](https://github.com/pedrof04/Blocos-Sudoku/releases/latest) and download the `.apk` file.
2. Open it and, if Android asks, allow installing apps from this source.

Requires Android 6.0 or later. New versions install over the previous one and keep your high score.

## Features

- 🧩 9x9 grid with 3 pieces at a time (34 different shapes)
- 👆 Touch drag and drop, with a preview of where the piece will land
- 💥 Clears rows, columns and 3x3 squares, with a visual flash
- 🔥 Bonus points for combos and for clearing several units at once
- 🏆 High score saved locally (`localStorage`)
- 📳 Vibration when picking up, placing and clearing
- 🌍 Portuguese or English, based on the device language
- 📴 Works offline
- 🚫 Zero ads, zero tracking

## How to play

1. Drag one of the 3 pieces onto the grid. Pieces can't be rotated.
2. Complete a row, column or 3x3 square to clear it.
3. Clearing several at once or on consecutive moves earns more points.
4. The game ends when none of the remaining pieces fit on the board.

## Tech stack

| Layer            | Technology                        |
| ---------------- | --------------------------------- |
| Language         | TypeScript 5                      |
| Build            | Vite 7                            |
| Graphics         | HTML5 Canvas (no UI framework)    |
| Mobile           | Capacitor 7 (Android)             |
| APK build        | GitHub Actions + Gradle (Java 21) |
| APK distribution | GitHub Releases (signed)          |
| Storage          | localStorage                      |
| Web deployment   | Vercel                            |

## Run locally

```bash
# 1. Clone the repository
git clone https://github.com/pedrof04/Blocos-Sudoku.git
cd Blocos-Sudoku

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. To test touch input, use the device mode in DevTools (F12).

## Production build

```bash
npm run build
```

The `/dist` folder is then ready to deploy to any static host (Vercel, Netlify, GitHub Pages).

## Build the Android app

The APK is built with GitHub Actions ([`android.yml`](.github/workflows/android.yml)), so Android Studio isn't needed:

| Trigger                                  | Result                                          |
| ---------------------------------------- | ----------------------------------------------- |
| Push to `main`                           | Only checks that the app compiles               |
| **Actions > Android APK > Run workflow** | Builds, signs and publishes the APK to Releases |

The version number (`1.0.N`) increases automatically with each build.

You can also release a version from the terminal with the [GitHub CLI](https://cli.github.com):

```bash
gh workflow run android.yml
```

### Signing

To publish, the workflow needs two repository secrets:

| Secret              | Content                                       |
| ------------------- | --------------------------------------------- |
| `KEYSTORE_BASE64`   | Base64-encoded keystore, with alias `blocos`  |
| `KEYSTORE_PASSWORD` | Keystore password                             |

Always use the same key, otherwise Android will reject the update. Never commit it to the repository.

### Build locally

With [Android Studio](https://developer.android.com/studio) installed:

```bash
npm run android       # build + sync + open Android Studio
```

> If you fork this project, change the `appId` in `capacitor.config.ts` and in `android/`, and use your own key.

## Project structure

```
├── index.html
├── capacitor.config.ts     # Android app configuration
├── vite.config.ts
├── android/                # Android project (Capacitor)
├── .github/workflows/      # APK build
├── public/
│   └── favicon.svg         # site icon
└── src/
    ├── pieces.ts           # piece shapes and random generation
    ├── game.ts             # logic: placing, clearing, scoring, game over
    ├── i18n.ts             # Portuguese and English text
    ├── main.ts             # canvas rendering and drag and drop
    └── style.css
```

## License

MIT. Free to use, modify and distribute.

---

<div align="center">
  <sub>Made with ☕ and TypeScript · Inspired by the block + sudoku puzzle genre</sub>
  <br />
  <sub>Made by <a href="https://pedroferreira.fun">Pedro Ferreira</a></sub>
</div>
