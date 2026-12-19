import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useElapsedSeconds } from "./useElapsedSeconds";

describe("useElapsedSeconds", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at the given value and counts every second", () => {
    const { result } = renderHook(() => useElapsedSeconds(12));
    expect(result.current).toBe(12);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(result.current).toBe(15);
  });

  it("stops counting after unmount", () => {
    const { unmount } = renderHook(() => useElapsedSeconds());
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
