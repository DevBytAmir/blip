import { describe, expect, test } from "vitest";
import { renderEqualizer } from "./equalizer";
import type { MorseLetter } from "../morse";

const params = { size: 400, strokeWidth: 8, spacing: 1, rotation: 0 };

describe("renderEqualizer", () => {
  test("emits one bar per morse symbol", () => {
    const letters: MorseLetter[] = [
      { char: "E", symbols: ["."] },
      { char: "T", symbols: ["-"] },
    ];
    const marks = renderEqualizer(letters, params);
    expect(marks).toHaveLength(2);
    expect(marks.every((m) => m.kind === "rect")).toBe(true);
  });

  test("dash bars are taller than dot bars", () => {
    const letters: MorseLetter[] = [{ char: "A", symbols: [".", "-"] }];
    const marks = renderEqualizer(letters, params);
    if (marks[0].kind === "rect" && marks[1].kind === "rect") {
      expect(marks[1].height).toBeGreaterThan(marks[0].height);
    }
  });

  test("bars are ordered left to right", () => {
    const letters: MorseLetter[] = [{ char: "S", symbols: [".", ".", "."] }];
    const marks = renderEqualizer(letters, params);
    if (marks[0].kind === "rect" && marks[1].kind === "rect" && marks[2].kind === "rect") {
      expect(marks[1].cx).toBeGreaterThan(marks[0].cx);
      expect(marks[2].cx).toBeGreaterThan(marks[1].cx);
    }
  });
});
