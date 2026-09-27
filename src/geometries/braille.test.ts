import { describe, expect, test } from "vitest";
import { renderBraille } from "./braille";
import type { MorseLetter } from "../morse";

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
});
