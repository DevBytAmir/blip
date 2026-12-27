<div align="center">

# Blip

**A web app that turns a word into a profile picture made of Morse code.**

[![Release](https://img.shields.io/github/v/release/DevBytAmir/blip?style=flat-square)](https://github.com/DevBytAmir/blip/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/DevBytAmir/blip/ci.yml?style=flat-square&label=CI)](https://github.com/DevBytAmir/blip/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/DevBytAmir/blip/deploy.yml?branch=main&style=flat-square&label=deploy)](https://github.com/DevBytAmir/blip/actions/workflows/deploy.yml)
[![License](https://img.shields.io/github/license/DevBytAmir/blip?style=flat-square)](LICENSE)

**[Try it in the browser](https://devbytamir.github.io/blip/)**

<img src="media/demo.webp" alt="Typing blip, switching between layouts, style presets and color themes, then pressing Randomize" width="900">

</div>

Type a word and Blip spells it in Morse code, then arranges the dots and dashes into a pattern. That pattern is the whole picture, with no extra decoration. It runs entirely in the browser, so there is nothing to install and nothing is sent anywhere.

## Layouts

<p align="center">
  <img src="media/screens/layouts.webp" alt="The word blip in all 13 layouts: grid rows, concentric circles, radial spokes, single spiral, honeycomb capsules, barcode bars, wave line, orbiting ellipses, pixel matrix, braille grid, constellation, equalizer bars and DNA helix" width="900">
</p>

Grid rows, concentric circles, radial spokes, single spiral, honeycomb capsules, barcode bars, wave line, orbiting ellipses, pixel matrix, braille grid, constellation, equalizer bars and DNA helix. A layout is grayed out when the current word would look cramped in it.

## Features

- **The Morse code updates as you type.** The dot and dash sequence is shown under the input.
- **Four style presets and fine-tuning.** Stroke width, spacing, rotation and a square, circle or rounded frame. Controls that don't apply to the current layout gray themselves out.
- **Seven color themes, or your own colors.** Solid or gradient, for the background and the marks separately.
- **Randomize with one-step undo.**
- **Export as PNG or SVG.** PNG at 256, 512, 1024 or 2048 pixels, or a custom size.
- **Share or keep a design.** Share copies a link that holds the whole design, and the Stash saves designs in your browser.
- **Light and dark mode**, following your system setting by default.

| Dark | Light |
| --- | --- |
| ![Blip in dark mode with the word blip in the concentric circles layout](media/screens/app-dark.webp) | ![Blip in light mode with the same design](media/screens/app-light.webp) |

## Run it locally

You need Node.js and npm. CI runs on Node 24.

```bash
git clone https://github.com/DevBytAmir/blip.git
cd blip
npm install
npm run dev
```

Then open the address Vite prints, which is `http://localhost:5173/blip/` by default.

```bash
npm test          # the test suite
npm run build     # type-check and build the static site into dist/
```

## How it works

`src/morse.ts` turns the text into letters of dots and dashes. Each layout in `src/geometries/` takes those letters and returns a list of shapes (circles, rounded bars, polygons, rings and lines), and `AvatarPreview` draws them as one SVG. PNG export renders that SVG onto a canvas at the chosen size. A shared link keeps the design in the part of the URL after `#`, so it never reaches a server.

The site is static and is deployed to GitHub Pages on every push to `main`.

## Stack

React, TypeScript and Vite, tested with Vitest and Testing Library.

## License

Apache 2.0, see [LICENSE](LICENSE).
