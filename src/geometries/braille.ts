import type { MorseLetter } from "../morse";
import type { GeometryRenderer, Mark } from "./types";

const COLUMN_WIDTH_FACTOR = 3.2;
const ROW_HEIGHT_FACTOR = 2.6;
const CELL_GAP_FACTOR = 4.5;
const LINE_GAP_FACTOR = 3;
// Share of the frame the cells may fill, small enough to stay inside a circle frame.
const USABLE_SHARE = 0.62;

interface Cell {
  letter: MorseLetter;
  width: number;
  height: number;
}

export const renderBraille: GeometryRenderer = (letters, params) => {
  const { size, strokeWidth } = params;
  const dotR = strokeWidth * 0.9;
  const dashR = dotR * 1.6;
  const colWidth = dotR * COLUMN_WIDTH_FACTOR;
  const rowHeight = dotR * ROW_HEIGHT_FACTOR;
  const cellGap = dotR * CELL_GAP_FACTOR;
  const lineGap = dotR * LINE_GAP_FACTOR;
  const usable = size * USABLE_SHARE;

  const cells: Cell[] = letters
    .filter((letter) => letter.symbols.length > 0)
    .map((letter) => ({
      letter,
      width: Math.min(2, letter.symbols.length) * colWidth,
      height: Math.ceil(letter.symbols.length / 2) * rowHeight,
    }));
  if (cells.length === 0) return [];

  // Wrap the cells onto new lines once a line would be wider than the frame allows.
  const lines: Cell[][] = [];
  let lineWidth = 0;
  for (const cell of cells) {
    const current = lines[lines.length - 1];
    if (current && lineWidth + cellGap + cell.width <= usable) {
      current.push(cell);
      lineWidth += cellGap + cell.width;
    } else {
      lines.push([cell]);
      lineWidth = cell.width;
    }
  }

  const lineWidths = lines.map(
    (line) => line.reduce((sum, cell) => sum + cell.width, 0) + cellGap * (line.length - 1)
  );
  const lineHeights = lines.map((line) => Math.max(...line.map((cell) => cell.height)));
  const totalHeight = lineHeights.reduce((a, b) => a + b, 0) + lineGap * (lines.length - 1);
  const totalWidth = Math.max(...lineWidths);
  // A dash's circle is taller than its row, so the top and bottom rows stick out a little.
  const overhang = Math.max(0, dashR - rowHeight / 2);
  // Shrink everything only when the wrapped lines still don't fit.
  const scale = Math.min(1, usable / Math.max(totalWidth, totalHeight + overhang * 2));

  const marks: Mark[] = [];
  let lineTop = -totalHeight / 2;
  lines.forEach((line, li) => {
    const lineCenterY = lineTop + lineHeights[li] / 2;
    let cellLeft = -lineWidths[li] / 2;
    for (const cell of line) {
      cell.letter.symbols.forEach((symbol, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = cellLeft + colWidth / 2 + col * colWidth;
        const y = lineCenterY - cell.height / 2 + row * rowHeight + rowHeight / 2;
        marks.push({
          kind: "circle",
          cx: size / 2 + x * scale,
          cy: size / 2 + y * scale,
          r: (symbol === "." ? dotR : dashR) * scale,
        });
      });
      cellLeft += cell.width + cellGap;
    }
    lineTop += lineHeights[li] + lineGap;
  });

  return marks;
};
