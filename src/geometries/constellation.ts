import { flattenLetters } from "./sequence";
import type { GeometryRenderer, Mark } from "./types";

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export const renderConstellation: GeometryRenderer = (letters, params) => {
  const { size, strokeWidth } = params;
  const flat = flattenLetters(letters);
  const margin = size * 0.15;
  const usable = size - margin * 2;
  const dotR = strokeWidth * 0.7;
  const dashR = dotR * 1.5;

  const positions = flat.map((symbol, i) => {
    const t = flat.length <= 1 ? 0.5 : i / (flat.length - 1);
    const x = margin + t * usable;
    const jitter = (pseudoRandom(i + 1) - 0.5) * usable * 0.35;
    const y = size / 2 + jitter;
    return { x, y, r: symbol.type === "dot" ? dotR : dashR };
  });

  const marks: Mark[] = positions.map((p): Mark => ({ kind: "circle", cx: p.x, cy: p.y, r: p.r }));

  for (let i = 0; i < positions.length - 1; i++) {
    const a = positions[i];
    const b = positions[i + 1];
    marks.push({
      kind: "line",
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      strokeWidth: strokeWidth * 0.25,
      opacity: 0.4,
    });
  }

  return marks;
};
