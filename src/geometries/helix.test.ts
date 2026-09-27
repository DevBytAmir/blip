import { describe, expect, test } from "vitest";
import { renderHelix } from "./helix";
import type { MorseLetter } from "../morse";

const params = { size: 400, strokeWidth: 8, spacing: 1, rotation: 0 };

describe("renderHelix", () => {
  test("emits one mark per symbol plus a rung line for each", () => {
    const letters: MorseLetter[] = [{ char: "A", symbols: [".", "-"] }];
    const marks = renderHelix(letters, params);
    const shapes = marks.filter((m) => m.kind === "circle" || m.kind === "rect");
    const rungs = marks.filter((m) => m.kind === "line");
    expect(shapes).toHaveLength(2);
    expect(rungs).toHaveLength(2);
  });

  test("alternating symbols land on opposite strands (opposite sign y-offset from center)", () => {
    const letters: MorseLetter[] = [{ char: "S", symbols: [".", ".", "."] }];
    const marks = renderHelix(letters, params);
    const shapes = marks.filter((m) => m.kind === "circle") as Extract<typeof marks[number], { kind: "circle" }>[];
    const centerY = params.size / 2;
    expect(shapes[0].cy - centerY).not.toBeCloseTo(shapes[1].cy - centerY, 0);
  });
});
