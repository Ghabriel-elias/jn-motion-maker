import { Volume2 } from "lucide-react";

import { HERO_FLOATING_REELS, HERO_LOOP_VIDEO } from "@/constants";
import { useElapsedSeconds } from "@/hooks/useElapsedSeconds";
import { photo, reelImage } from "@/utils/assets";
import { formatTimecode } from "@/utils/format";
import { styles } from "./style";

type HeroPhoneProps = {
  onPlay: () => void;
};

export function HeroPhone({ onPlay }: HeroPhoneProps) {
  const seconds = useElapsedSeconds(12);

  return (
    <div className={styles.wrapper}>
      <img
        src={reelImage(HERO_FLOATING_REELS.left)}
        alt=""
        aria-hidden="true"
        className={styles.floatingLeft}
      />
      <img
        src={reelImage(HERO_FLOATING_REELS.right)}
        alt=""
        aria-hidden="true"
        className={styles.floatingRight}
      />

      <div className={styles.viewfinder} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className={styles.phone}>
        <div className={styles.screen}>
          <video
            src={HERO_LOOP_VIDEO}
            poster={photo("hero-poster")}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className={styles.video}
          />
          <span className={styles.notch} aria-hidden="true" />

          <div className={styles.recordingBar}>
            <span className={styles.recordingLabel}>
              <span className={styles.recordingDot} aria-hidden="true" /> REC
            </span>
            <span className={styles.timecode}>{formatTimecode(seconds)}</span>
            <span className={styles.quality}>HD</span>
          </div>

          <div className={styles.caption}>
            <p className={styles.account}>
              <span className={styles.avatar}>JN</span>
              jnmotionmaker
            </p>
            <p className={styles.reelTitle}>Marina Farmacêutica 💛🎓</p>
            <div className={styles.progressTrack}>
              <div className={styles.progressBar} />
            </div>
            <button type="button" onClick={onPlay} className={styles.playButton}>
              <Volume2 className="size-4" aria-hidden="true" /> Assistir com som
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
