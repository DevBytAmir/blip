import { describe, expect, test } from "vitest";
import { renderBraille } from "./braille";
import { encodeMorse, type MorseLetter } from "../morse";

const params = { size: 400, strokeWidth: 8, spacing: 1, rotation: 0 };

describe("renderBraille", () => {
  test("emits one mark per morse symbol", () => {
    const letters: MorseLetter[] = [
      { char: "E", symbols: ["."] },
      { char: "T", symbols: ["-"] },
    ];
    const marks = renderBraille(letters, params);
    expect(marks).toHaveLength(2);
  });

  test("dash symbols render larger than dot symbols", () => {
    const letters: MorseLetter[] = [{ char: "A", symbols: [".", "-"] }];
    const marks = renderBraille(letters, params);
    expect(marks[0].kind).toBe("circle");
    expect(marks[1].kind).toBe("circle");
    if (marks[0].kind === "circle" && marks[1].kind === "circle") {
      expect(marks[1].r).toBeGreaterThan(marks[0].r);
    }
  });

  test("second column symbols sit to the right of the first column", () => {
    const letters: MorseLetter[] = [{ char: "S", symbols: [".", ".", "."] }];
    const marks = renderBraille(letters, params);
    if (marks[0].kind === "circle" && marks[1].kind === "circle") {
      expect(marks[1].cx).toBeGreaterThan(marks[0].cx);
    }
  });

  test("every mark stays inside the frame for a long word", () => {
    const { letters } = encodeMorse("THEQUICKBROWNFOXJUMPS");
    const marks = renderBraille(letters, params);
    const margin = (params.size * (1 - 0.62)) / 2;
    for (const mark of marks) {
      if (mark.kind !== "circle") continue;
      expect(mark.cx - mark.r).toBeGreaterThanOrEqual(margin - 0.001);
      expect(mark.cx + mark.r).toBeLessThanOrEqual(params.size - margin + 0.001);
      expect(mark.cy - mark.r).toBeGreaterThanOrEqual(margin - 0.001);
      expect(mark.cy + mark.r).toBeLessThanOrEqual(params.size - margin + 0.001);
    }
  });

  test("a word too wide for one line wraps onto the next", () => {
    const { letters } = encodeMorse("HELLO");
    const marks = renderBraille(letters, params);
    const first = marks[0];
    const last = marks[marks.length - 1];
    if (first.kind === "circle" && last.kind === "circle") {
      expect(last.cy).toBeGreaterThan(first.cy);
    }
  });

  test("an empty word draws nothing", () => {
    expect(renderBraille([], params)).toEqual([]);
  });
});
