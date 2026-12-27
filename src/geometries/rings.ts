import type { GeometryRenderer, Mark } from "./types";
import type { MorseLetter } from "../morse";
import type { GeometryParams } from "./types";

const MIN_RADIUS_FACTOR = 0.05;

function renderRingsBase(
  letters: MorseLetter[],
  params: GeometryParams,
  ellipseRatio: number,
  rotatePerLetter: boolean,
  spreadAround: boolean
): Mark[] {
  const { size, strokeWidth, rotation } = params;
  const maxR = size * 0.42;
  const minR = size * MIN_RADIUS_FACTOR;
  const ringGap = letters.length > 0 ? (maxR - minR) / (letters.length + 1) : 0;

  return letters.map((letter, i): Mark => {
    const r = Math.max(minR, maxR - i * ringGap);
    const circumference = 2 * Math.PI * r;
    const unit = circumference / 40;
    const dashArray: number[] = [];
    const lengths = letter.symbols.map((symbol) => (symbol === "." ? unit : unit * 2.5));
    // Spread the symbols evenly around the whole ring, or keep them close together.
    const used = lengths.reduce((a, b) => a + b, 0);
    const gap = spreadAround && lengths.length > 0 ? (circumference - used) / lengths.length : unit * 1.8;

    lengths.forEach((length) => {
      dashArray.push(length, gap);
    });
    // A trailing pair (zero-length dash, full circumference gap) keeps the
    // array length even so SVG's odd-length dasharray duplication rule
    // doesn't shift parity and turn this closing gap into a visible dash.
    dashArray.push(0, circumference);

    const taper = letters.length > 1 ? 1 - (i / (letters.length - 1)) * 0.4 : 1;

    return {
      kind: "ring",
      cx: size / 2,
      cy: size / 2,
      rx: r,
      ry: r * ellipseRatio,
      strokeWidth: strokeWidth * 2 * taper,
      dashArray,
      // Concentric rings each start at a different angle, so their symbols don't line up.
      rotation: rotatePerLetter
        ? (i * 180) / Math.max(1, letters.length)
        : rotation + (spreadAround ? (i * 137.5) % 360 : 0),
      linecap: "round",
    };
  });
}

export const renderCircles: GeometryRenderer = (letters, params) =>
  renderRingsBase(letters, params, 1, false, true);

export const renderOrbits: GeometryRenderer = (letters, params) =>
  renderRingsBase(letters, params, 0.45, true, false);
