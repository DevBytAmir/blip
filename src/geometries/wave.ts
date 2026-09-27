import { flattenLetters } from "./sequence";
import type { GeometryRenderer, Mark } from "./types";

export const renderWave: GeometryRenderer = (letters, params) => {
  const { size, strokeWidth } = params;
  const flat = flattenLetters(letters);
  const marginX = size * 0.15;
  const usableWidth = size - marginX * 2;
  const amplitude = size * 0.18;
  const dotSize = strokeWidth * 2;
  const dashSize = dotSize * 2.5;

  const points = flat.map((symbol, i) => {
    const t = flat.length <= 1 ? 0.5 : i / (flat.length - 1);
    const x = marginX + t * usableWidth;
    const angle = t * Math.PI * 2.4;
    const y = size / 2 + Math.sin(angle) * amplitude;
    const slopeDeg = Math.cos(angle) * 40;
    return { symbol, x, y, slopeDeg };
  });

  const marks: Mark[] = [];

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    marks.push({
      kind: "line",
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      strokeWidth: strokeWidth * 0.6,
      opacity: 0.5,
    });
  }

  points.forEach(({ symbol, x, y, slopeDeg }) => {
    marks.push(
      symbol.type === "dot"
        ? { kind: "circle", cx: x, cy: y, r: dotSize / 2 }
        : {
            kind: "rect",
            cx: x,
            cy: y,
            width: dashSize,
            height: dotSize,
            cornerRadius: dotSize / 2,
            rotation: slopeDeg,
          }
    );
  });

  return marks;
};
