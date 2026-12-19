import { useCallback, useEffect, useRef, useState } from "react";

const EDGE_TOLERANCE = 8;
const CARD_GAP = 16;
const FALLBACK_STEP = 280;

export function useReels() {
  const railRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    setProgress(maxScroll > 0 ? rail.scrollLeft / maxScroll : 0);
    setEdges({
      start: rail.scrollLeft < EDGE_TOLERANCE,
      end: rail.scrollLeft > maxScroll - EDGE_TOLERANCE,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCards = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + CARD_GAP : FALLBACK_STEP;
    rail.scrollBy({ left: direction * step * 2, behavior: "smooth" });
  };

  return {
    railRef,
    edges,
    progressWidth: `${12 + progress * 88}%`,
    updateScrollState,
    scrollByCards,
  };
}
