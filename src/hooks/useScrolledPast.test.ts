import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useScrolledPast } from "./useScrolledPast";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { configurable: true, value: y });
  window.dispatchEvent(new Event("scroll"));
}

describe("useScrolledPast", () => {
  afterEach(() => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  });

  it("reports whether the page scrolled past the offset", () => {
    const { result } = renderHook(() => useScrolledPast(30));
    expect(result.current).toBe(false);

    act(() => scrollTo(31));
    expect(result.current).toBe(true);

    act(() => scrollTo(10));
    expect(result.current).toBe(false);
  });
});
