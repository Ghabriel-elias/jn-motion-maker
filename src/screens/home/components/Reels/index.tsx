import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXTERNAL_LINK, INSTAGRAM_HANDLE, INSTAGRAM_URL, REELS } from "@/constants";
import type { Reel } from "@/types";
import { ReelCard } from "./components/ReelCard";
import { styles } from "./style";
import { useReels } from "./useReels";

const DIRECTIONS = [-1, 1] as const;

type ReelsProps = {
  onPlay: (reel: Reel) => void;
};

export function Reels({ onPlay }: ReelsProps) {
  const { railRef, edges, progressWidth, updateScrollState, scrollByCards } = useReels();

  return (
    <section id="reels" className={styles.section}>
      <div aria-hidden="true" className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.heading}>
          <SectionHeading
            kicker="Portfólio"
            title={
              <>
                Momentos que viraram <span className="script text-glow pr-1">reels</span>
              </>
            }
            sub={
              <>Toque em um vídeo para assistir. Tem muito mais no Instagram {INSTAGRAM_HANDLE}.</>
            }
          />
          <div className={styles.arrows}>
            {DIRECTIONS.map((direction) => {
              const previous = direction < 0;
              const Icon = previous ? ArrowLeft : ArrowRight;
              return (
                <button
                  key={direction}
                  type="button"
                  onClick={() => scrollByCards(direction)}
                  disabled={previous ? edges.start : edges.end}
                  aria-label={previous ? "Reels anteriores" : "Próximos reels"}
                  className={styles.arrow}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <ul ref={railRef} onScroll={updateScrollState} className={styles.rail}>
          {REELS.map((reel) => (
            <li key={reel.id} className={styles.slide}>
              <ReelCard reel={reel} onPlay={onPlay} />
            </li>
          ))}
          <li className={styles.slide}>
            <a href={INSTAGRAM_URL} {...EXTERNAL_LINK} className={styles.allReels}>
              <InstaIcon className={styles.allReelsIcon} />
              <span>
                <span className={styles.allReelsTitle}>
                  Ver todos os <span className="script font-normal">reels</span>
                </span>
                <span className={styles.allReelsHandle}>
                  {INSTAGRAM_HANDLE}{" "}
                  <ArrowUpRight className={styles.allReelsArrow} aria-hidden="true" />
                </span>
              </span>
            </a>
          </li>
        </ul>

        <div className={styles.footer}>
          <div className={styles.progressTrack} aria-hidden="true">
            <div className={styles.progressBar} style={{ width: progressWidth }} />
          </div>
          <p className={styles.swipeHint}>Deslize para ver mais</p>
        </div>
      </div>
    </section>
  );
}
