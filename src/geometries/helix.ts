import { flattenLetters } from "./sequence";
import type { GeometryRenderer, Mark } from "./types";

export const renderHelix: GeometryRenderer = (letters, params) => {
  const { size, strokeWidth } = params;
  const flat = flattenLetters(letters);
  const marginX = size * 0.12;
  const usableWidth = size - marginX * 2;
  const amplitude = size * 0.16;
  const centerY = size / 2;
  const dotR = strokeWidth * 0.7;
  const dashWidth = strokeWidth * 2.6;
  const dashHeight = strokeWidth * 0.9;

  const marks: Mark[] = [];

  flat.forEach((symbol, i) => {
    const t = flat.length <= 1 ? 0.5 : i / (flat.length - 1);
    const x = marginX + t * usableWidth;
    const angle = t * Math.PI * 3;
    const strandAY = centerY + Math.sin(angle) * amplitude;
    const strandBY = centerY + Math.sin(angle + Math.PI) * amplitude;
    const onStrandA = i % 2 === 0;
    const cy = onStrandA ? strandAY : strandBY;

    marks.push(
      symbol.type === "dot"
        ? { kind: "circle", cx: x, cy, r: dotR }
        : {
            kind: "rect",
            cx: x,
            cy,
            width: dashWidth,
            height: dashHeight,
            cornerRadius: dashHeight / 2,
            rotation: 0,
          }
    );

    marks.push({
      kind: "line",
      x1: x,
      y1: strandAY,
      x2: x,
      y2: strandBY,
      strokeWidth: strokeWidth * 0.2,
      opacity: 0.3,
    });
  });

  return marks;
};
