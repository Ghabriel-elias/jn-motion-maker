import { useRef } from "react";

export function useReelCard() {
  const previewRef = useRef<HTMLVideoElement>(null);

  const playPreview = () => {
    previewRef.current?.play().catch(() => undefined);
  };

  const pausePreview = () => {
    previewRef.current?.pause();
  };

  return { previewRef, playPreview, pausePreview };
}
