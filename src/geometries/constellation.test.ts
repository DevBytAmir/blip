import { describe, expect, test } from "vitest";
import { renderConstellation } from "./constellation";
import type { MorseLetter } from "../morse";

const params = { size: 400, strokeWidth: 8, spacing: 1, rotation: 0 };

describe("renderConstellation", () => {
  test("emits one star mark plus connecting lines between them", () => {
    const letters: MorseLetter[] = [{ char: "A", symbols: [".", "-"] }];
    const marks = renderConstellation(letters, params);
    const stars = marks.filter((m) => m.kind === "circle");
    const lines = marks.filter((m) => m.kind === "line");
    expect(stars).toHaveLength(2);
    expect(lines).toHaveLength(1);
  });

  test("a single symbol produces no connecting lines", () => {
    const letters: MorseLetter[] = [{ char: "E", symbols: ["."] }];
    const marks = renderConstellation(letters, params);
    expect(marks.filter((m) => m.kind === "line")).toHaveLength(0);
    expect(marks.filter((m) => m.kind === "circle")).toHaveLength(1);
  });

  test("positions are deterministic across calls", () => {
    const letters: MorseLetter[] = [{ char: "S", symbols: [".", ".", "."] }];
    const a = renderConstellation(letters, params);
    const b = renderConstellation(letters, params);
    expect(a).toEqual(b);
  });
});
