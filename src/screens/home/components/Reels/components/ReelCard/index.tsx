import { ArrowUpRight, Play, Volume2 } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { EXTERNAL_LINK, HERO_LOOP_VIDEO } from "@/constants";
import type { Reel } from "@/types";
import { reelImage } from "@/utils/assets";
import { styles } from "./style";
import { useReelCard } from "./useReelCard";

type ReelCardProps = {
  reel: Reel;
  onPlay: (reel: Reel) => void;
};

export function ReelCard({ reel, onPlay }: ReelCardProps) {
  const { previewRef, playPreview, pausePreview } = useReelCard();
  const playable = Boolean(reel.video);

  const content = (
    <>
      <img src={reelImage(reel.id)} alt={reel.alt} loading="lazy" className={styles.image} />
      {playable && (
        <video
          ref={previewRef}
          src={HERO_LOOP_VIDEO}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={styles.preview}
        />
      )}
      <div className={styles.shade} aria-hidden="true" />
      <span className={styles.tag}>{reel.tag}</span>
      {playable && <span className={styles.duration}>1:36</span>}
      <span className={styles.playLayer} aria-hidden="true">
        <span className={styles.playButton}>
          <Play className={styles.playIcon} />
        </span>
      </span>
      <span className={styles.info}>
        <span className={styles.title}>{reel.title}</span>
        <span className={styles.action}>
          {playable ? (
            <>
              <Volume2 className="size-3.5" aria-hidden="true" /> Assistir aqui
            </>
          ) : (
            <>
              <InstaIcon className="size-3.5" /> Ver no Instagram{" "}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </>
          )}
        </span>
      </span>
    </>
  );

  if (playable) {
    return (
      <button
        type="button"
        className={styles.card}
        onClick={() => onPlay(reel)}
        onMouseEnter={playPreview}
        onMouseLeave={pausePreview}
        aria-label={`Assistir: ${reel.title}`}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={reel.url}
      {...EXTERNAL_LINK}
      className={styles.card}
      aria-label={`${reel.title} – ver no Instagram`}
    >
      {content}
    </a>
  );
}
