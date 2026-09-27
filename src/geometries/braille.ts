import type { GeometryRenderer, Mark } from "./types";

const COLUMN_WIDTH_FACTOR = 3.2;
const ROW_HEIGHT_FACTOR = 2.6;
const CELL_GAP_FACTOR = 4.5;

export const renderBraille: GeometryRenderer = (letters, params) => {
  const { size, strokeWidth } = params;
  const dotR = strokeWidth * 0.9;
  const dashR = dotR * 1.6;
  const colWidth = dotR * COLUMN_WIDTH_FACTOR;
  const rowHeight = dotR * ROW_HEIGHT_FACTOR;
  const cellGap = dotR * CELL_GAP_FACTOR;

  const cellWidths = letters.map((letter) => Math.ceil(letter.symbols.length / 3) * colWidth * 2);
  const totalWidth = cellWidths.reduce((a, b) => a + b, 0) + cellGap * Math.max(0, letters.length - 1);
  let cursorX = size / 2 - totalWidth / 2;
  const centerY = size / 2;

  const marks: Mark[] = [];
  letters.forEach((letter, li) => {
    const cellWidth = cellWidths[li];
    const rows = Math.ceil(letter.symbols.length / 2);
    const cellHeight = rows * rowHeight;
    letter.symbols.forEach((symbol, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = cursorX + cellWidth / 2 - colWidth / 2 + col * colWidth;
      const cy = centerY - cellHeight / 2 + row * rowHeight + rowHeight / 2;
      marks.push({ kind: "circle", cx, cy, r: symbol === "." ? dotR : dashR });
    });
    cursorX += cellWidth + cellGap;
  });

  return marks;
};
