import { flattenLetters } from "./sequence";
import type { GeometryRenderer, Mark } from "./types";

export const renderEqualizer: GeometryRenderer = (letters, params) => {
  const { size, strokeWidth } = params;
  const flat = flattenLetters(letters);
  const marginX = size * 0.12;
  const usableWidth = size - marginX * 2;
  const barWidth = strokeWidth * 1.2;
  const dotHeight = size * 0.12;
  const dashHeight = size * 0.32;
  const centerY = size / 2;

  return flat.map((symbol, i): Mark => {
    const t = flat.length <= 1 ? 0.5 : i / (flat.length - 1);
    const cx = marginX + t * usableWidth;
    const height = symbol.type === "dot" ? dotHeight : dashHeight;
    return {
      kind: "rect",
      cx,
      cy: centerY,
      width: barWidth,
      height,
      cornerRadius: barWidth / 2,
      rotation: 0,
    };
  });
};
