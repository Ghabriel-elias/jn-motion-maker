import { describe, expect, it } from "vitest";

import { formatTimecode, padTwo } from "./format";

describe("padTwo", () => {
  it("pads single digit numbers with a leading zero", () => {
    expect(padTwo(3)).toBe("03");
  });

  it("keeps numbers with two or more digits untouched", () => {
    expect(padTwo(42)).toBe("42");
    expect(padTwo(120)).toBe("120");
  });
});

describe("formatTimecode", () => {
  it("formats seconds as HH:MM:SS", () => {
    expect(formatTimecode(0)).toBe("00:00:00");
    expect(formatTimecode(12)).toBe("00:00:12");
    expect(formatTimecode(75)).toBe("00:01:15");
    expect(formatTimecode(3725)).toBe("01:02:05");
  });
});
