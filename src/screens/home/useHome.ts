import { useState } from "react";

import { REELS } from "@/constants";
import type { Reel } from "@/types";

export function useHome() {
  const [playingReel, setPlayingReel] = useState<Reel | null>(null);

  return {
    playingReel,
    playFeaturedReel: () => setPlayingReel(REELS[0] ?? null),
    playReel: (reel: Reel) => setPlayingReel(reel),
    closeReel: () => setPlayingReel(null),
  };
}
