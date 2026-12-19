import { Button } from "antd";
import { ArrowRight, Clapperboard, Play, Smartphone, Sparkles } from "lucide-react";

import { CITY, OWNER, QUOTE_NAV_ITEM } from "@/constants";
import { HeroPhone } from "./components/HeroPhone";
import { styles } from "./style";

const HIGHLIGHTS = [
  { icon: Smartphone, text: "Stories em tempo real" },
  { icon: Clapperboard, text: "Reels editados" },
  { icon: Sparkles, text: "Conteúdo para marcas" },
];

type HeroProps = {
  onPlay: () => void;
};

export function Hero({ onPlay }: HeroProps) {
  return (
    <section id="inicio" className={styles.section}>
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.glowTop} />
        <div className={styles.glowBottom} />
        <div className={styles.grid} />
      </div>

      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true">
              <span className={styles.badgePulse} />
              <span className={styles.badgeCore} />
            </span>
            Agenda aberta · {CITY}
          </p>

          <h1 className={styles.title}>
            Transformo momentos em <span className={styles.titleScript}>conteúdos</span> que
            conectam
          </h1>

          <p className={styles.description}>
            Sou a {OWNER}: storymaker, videomaker mobile e editora de conteúdos em {CITY}. Cobertura
            em tempo real do seu evento e vídeos que encantam e entregam qualidade.
          </p>

          <div className={styles.actions}>
            <Button
              type="primary"
              shape="round"
              size="large"
              href={QUOTE_NAV_ITEM.href}
              icon={<ArrowRight className="size-[18px]" />}
              iconPlacement="end"
              className={styles.quoteButton}
            >
              {QUOTE_NAV_ITEM.label}
            </Button>
            <Button
              shape="round"
              size="large"
              href="#reels"
              icon={<Play className="size-4 fill-current" />}
              className={styles.reelsButton}
            >
              Ver reels
            </Button>
          </div>

          <ul className={styles.highlights}>
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className={styles.highlight}>
                <Icon className={styles.highlightIcon} aria-hidden="true" /> {text}
              </li>
            ))}
          </ul>
        </div>

        <HeroPhone onPlay={onPlay} />
      </div>
    </section>
  );
}
