# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.0] - 2026-12-27

### Added

- Braille Grid layout, which puts each letter in a two-column braille-style cell, with dots as small circles and dashes as large ones
- Equalizer Bars layout, which draws every dot as a short bar and every dash as a tall one
- Constellation layout, which places the symbols at scattered heights and joins them with thin lines
- DNA Helix layout, which places the symbols on two twisting strands joined by rungs
- A demo recording, a picture of all 13 layouts, and light and dark screenshots in the README

### Changed

- Concentric Circles rings get thinner toward the center, and their dots and dashes have rounded ends
- Wave Line joins its dots and dashes with a faint line, so the wave reads as one curve
- CI and the GitHub Pages deploy run on Node 24 instead of Node 20, which reached end of life
- Concentric Circles spreads each letter's dots and dashes around its whole ring, and each ring starts at a different angle, instead of bunching every letter into the same corner

### Fixed

- The tests pass on Node 25 and later, where Node's own localStorage hid the one the tests use
- Braille Grid keeps every cell inside the frame, wrapping long words onto more lines and shrinking them only if they still don't fit, instead of cutting off the outer cells

## [1.0.0] - 2026-09-26

### Added

- Readme, Apache 2.0 license, changelog and Git ignore rules
- A Vite, React and TypeScript app with Vitest and Testing Library
- Morse encoding for letters and digits that drops any character Morse has no code for
- Four style presets (Bold & Blocky, Delicate & Thin, Retro Terminal, Playful) and seven color themes
- Shared drawing helpers for centered rows, symbol sequences and hexagon capsules
- Grid rows and pixel matrix layouts
- Honeycomb capsules layout
- Barcode bars layout, with dashes wider than dots
- Concentric circles and orbiting ellipses layouts, with one ring per letter
- Radial spokes layout around a center hub
- Single spiral layout that grows outward
- Wave line layout
- One renderer for each of the nine layouts, looked up by its id
- Avatar preview with a square, circle or rounded square frame
- Word input that notes dropped characters and warns when a word looks cramped in the chosen layout
- Style, color and layout pickers on tabs that open in any order
- Fine-tune controls for stroke width, spacing, rotation and frame shape
- Randomize button that picks a style, color theme, layout and settings
- Shareable links that keep the whole design in the URL
- Saved designs kept in the browser's local storage
- Export as SVG or as PNG at a chosen resolution, or copy the PNG to the clipboard
- The full app on one page: word, preview, customize tabs, fine-tune, randomize, export and saved designs
- Tests, build and a GitHub Pages deploy on every push to main
- Custom solid or gradient colors for the background and the mark
- Fine-tune controls gray out when the current layout does not use them
- Light and dark theme that follows the system setting and remembers a manual choice
- Share button that copies a link to the current design
- The word's dots and dashes show under the input
- Layouts that would look cramped for the current word are dimmed in the picker
- Undo button that brings back the design from before the last randomize
- The Blip logo shows each letter with its own Morse code
- Tests and a build on pull requests and on pushes to other branches

### Changed

- Git ignores the TypeScript build output
- A dark visual style, with the page grouped into labeled sections
- Every panel shows at once in a two-column layout instead of tabs, with a new monospace look
- PNG export takes a custom size from 64 to 4096 pixels, in place of the image copy button
- Keep this one saves the design to the stash, which shows it straight away
- The style, color, layout and frame ids are defined once and shared

### Fixed

- Concentric circles and orbits no longer draw their closing gap as an extra dash
- A shared link or saved design with a one-stop gradient falls back instead of drawing wrong
- Shared links work for words with non-Latin letters and emoji
- Saving and listing designs no longer crash when the browser blocks local storage
- The stash reads local storage once when it opens instead of on every render
- PNG export shows a preparing message and says when it fails instead of failing silently
- The theme still works when the browser blocks local storage
- A page link with an unrelated fragment no longer shows the restore error
- The preview no longer attaches its export reference again on every render
- Randomize keeps its stroke width and spacing instead of the new style's defaults

[Unreleased]: https://github.com/DevBytAmir/blip/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/DevBytAmir/blip/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/DevBytAmir/blip/releases/tag/v1.0.0
