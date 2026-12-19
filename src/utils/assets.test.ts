import { describe, expect, it } from "vitest";

import { REELS, SERVICES } from "@/constants";
import { photo, reelImage } from "./assets";

describe("assets", () => {
  it("resolves an image for every reel", () => {
    for (const reel of REELS) {
      expect(reelImage(reel.id)).toEqual(expect.any(String));
    }
  });

  it("resolves an image for every service and the hero poster", () => {
    for (const service of SERVICES) {
      expect(photo(service.image)).toEqual(expect.any(String));
    }
    expect(photo("hero-poster")).toEqual(expect.any(String));
  });

  it("returns undefined for unknown ids", () => {
    expect(reelImage("missing")).toBeUndefined();
    expect(photo("missing")).toBeUndefined();
  });
});
