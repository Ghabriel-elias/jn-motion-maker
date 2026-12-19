import { SPARKLE_PATH } from "@/components/ui/Sparkles";
import { MARQUEE_WORDS } from "@/constants";
import { cn } from "@/utils/classNames";
import { styles } from "./style";

function MarqueeRow() {
  return (
    <div className={styles.row}>
      {MARQUEE_WORDS.map((word, index) => (
        <span key={word} className={styles.item}>
          <span className={cn(styles.word, index % 2 === 1 && styles.outlined)}>{word}</span>
          <svg viewBox="0 0 20 20" className={styles.star} aria-hidden="true">
            <path d={SPARKLE_PATH} />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      className={styles.wrapper}
      aria-label="Serviços: storymaker, videomaker mobile e editora de conteúdos"
    >
      <div className={styles.band}>
        <div className={styles.track} aria-hidden="true">
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>
    </div>
  );
}
