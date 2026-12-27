import { renderCircles, renderOrbits } from "./rings";
import { encodeMorse } from "../morse";

const params = { size: 400, strokeWidth: 8, spacing: 2, rotation: 0 };

test("renderCircles produces one round ring per letter, each starting at a different angle", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderCircles(letters, params);
  expect(marks).toHaveLength(3);
  for (const mark of marks) {
    expect(mark.kind).toBe("ring");
    if (mark.kind === "ring") expect(mark.rx).toBe(mark.ry);
  }
  const rotations = marks.map((m) => (m.kind === "ring" ? m.rotation : 0));
  expect(rotations[0]).toBe(0);
  expect(new Set(rotations).size).toBe(3);
});

test("renderOrbits produces one tilted ellipse per letter", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderOrbits(letters, params);
  expect(marks).toHaveLength(3);
  for (const mark of marks) {
    if (mark.kind === "ring") expect(mark.rx).toBeGreaterThan(mark.ry);
  }
  const rotations = marks.map((m) => (m.kind === "ring" ? m.rotation : 0));
  expect(new Set(rotations).size).toBeGreaterThan(1);
});

test("dashArray has an even length so the trailing gap doesn't get reinterpreted as a dash", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderCircles(letters, params);
  for (const mark of marks) {
    if (mark.kind === "ring") {
      expect(mark.dashArray.length % 2).toBe(0);
    }
  }
});

test("outer rings are stroked thicker than inner rings for visual depth", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderCircles(letters, params);
  const widths = marks.map((m) => (m.kind === "ring" ? m.strokeWidth : 0));
  expect(widths[0]).toBeGreaterThan(widths[widths.length - 1]);
});

test("ring marks render with rounded line caps so dot/dash segments read clearly", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderCircles(letters, params);
  for (const mark of marks) {
    if (mark.kind === "ring") expect(mark.linecap).toBe("round");
  }
});

test("ring radius never goes to zero or negative for very long input", () => {
  const { letters } = encodeMorse("THEQUICKBROWNFOXJUMPSOVERALAZYDOG");
  const marks = renderCircles(letters, params);
  for (const mark of marks) {
    if (mark.kind === "ring") {
      expect(mark.rx).toBeGreaterThan(0);
      expect(mark.ry).toBeGreaterThan(0);
    }
  }
});

test("concentric circles spread each letter's symbols around the whole ring", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderCircles(letters, params);
  for (const mark of marks) {
    if (mark.kind !== "ring") continue;
    const pattern = mark.dashArray.slice(0, -2).reduce((a, b) => a + b, 0);
    expect(pattern).toBeCloseTo(2 * Math.PI * mark.rx, 6);
  }
});

test("orbiting ellipses keep each letter's symbols close together", () => {
  const { letters } = encodeMorse("SOS");
  const marks = renderOrbits(letters, params);
  for (const mark of marks) {
    if (mark.kind !== "ring") continue;
    const pattern = mark.dashArray.slice(0, -2).reduce((a, b) => a + b, 0);
    expect(pattern).toBeLessThan(2 * Math.PI * mark.rx);
  }
});
