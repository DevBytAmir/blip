import "@testing-library/jest-dom/vitest";

// Node 25 and later have their own localStorage, which hides jsdom's in the tests.
const jsdomWindow = (globalThis as { jsdom?: { window: Window } }).jsdom?.window;
if (jsdomWindow) {
  Object.defineProperty(globalThis, "localStorage", {
    value: jsdomWindow.localStorage,
    configurable: true,
    writable: true,
  });
}
