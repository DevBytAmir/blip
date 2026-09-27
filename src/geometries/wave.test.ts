import { renderWave } from "./wave";
import { encodeMorse, totalSymbolCount } from "../morse";

test("renderWave produces one symbol mark per symbol, left to right", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderWave(letters, { size: 400, strokeWidth: 8, spacing: 2, rotation: 0 });
  const symbolMarks = marks.filter((m) => m.kind === "circle" || m.kind === "rect");
  expect(symbolMarks).toHaveLength(totalSymbolCount(letters));

  const xs = symbolMarks.map((m) => ("cx" in m ? m.cx : 0));
  expect(xs).toEqual([...xs].sort((a, b) => a - b));
});

test("renderWave connects consecutive symbols with a visible wave path", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderWave(letters, { size: 400, strokeWidth: 8, spacing: 2, rotation: 0 });
  const lines = marks.filter((m) => m.kind === "line");
  expect(lines).toHaveLength(totalSymbolCount(letters) - 1);
});
