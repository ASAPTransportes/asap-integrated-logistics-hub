import "@testing-library/jest-dom";

class StubObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

for (const name of ["IntersectionObserver", "ResizeObserver"]) {
  if (!(name in window)) {
    Object.defineProperty(window, name, { writable: true, value: StubObserver });
  }
}

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
