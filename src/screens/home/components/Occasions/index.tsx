import {
  Briefcase,
  Cake,
  Camera,
  Dumbbell,
  GraduationCap,
  HandHeart,
  Heart,
  Music,
  Rocket,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OCCASIONS } from "@/constants";
import type { OccasionIcon } from "@/types";
import { styles } from "./style";

const OCCASION_ICONS: Record<OccasionIcon, LucideIcon> = {
  cake: Cake,
  graduation: GraduationCap,
  heart: Heart,
  camera: Camera,
  briefcase: Briefcase,
  rocket: Rocket,
  music: Music,
  hand: HandHeart,
  dumbbell: Dumbbell,
};

function revealDelay(index: number) {
  return ((index % 3) + 1) as 1 | 2 | 3;
}

export function Occasions() {
  return (
    <section id="eventos" className={styles.section}>
      <div aria-hidden="true" className={styles.glow} />
      <div className={styles.container}>
        <SectionHeading
          light
          kicker="Para quem"
          title={
            <>
              Do parabéns ao <span className="script pr-1 text-violet">lançamento</span>
            </>
          }
          sub="Eventos, ensaios, casamentos, ações, treinos e muito mais: se é um momento que merece ser lembrado, merece um bom vídeo."
        />
        <ul className={styles.list}>
          {OCCASIONS.map((occasion, index) => {
            const Icon = OCCASION_ICONS[occasion.icon];
            return (
              <Reveal
                as="li"
                key={occasion.title}
                delay={revealDelay(index)}
                className={styles.item}
              >
                <div className={styles.card}>
                  <span className={styles.iconBox}>
                    <Icon className={styles.icon} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.title}>{occasion.title}</span>
                    <span className={styles.text}>{occasion.text}</span>
                  </span>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
