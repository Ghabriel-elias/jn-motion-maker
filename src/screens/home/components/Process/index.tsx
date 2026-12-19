import type { CSSProperties } from "react";
import { CalendarCheck, MessageCircle, Scissors, Video } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/constants";
import { useInView } from "@/hooks/useInView";
import { styles } from "./style";

const STEP_ICONS = [MessageCircle, CalendarCheck, Video, Scissors];

export function Process() {
  const [listRef, inView] = useInView<HTMLOListElement>();

  return (
    <section id="processo" className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          kicker="Como funciona"
          title={
            <>
              Da conversa ao <span className="script text-glow pr-1">vídeo pronto</span>
            </>
          }
          sub="Tudo combinado pelo WhatsApp, para o seu conteúdo sair do jeito que você imaginou."
        />

        <ol ref={listRef} data-in={inView ? "" : undefined} className={styles.list}>
          {STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? MessageCircle;
            const last = index === STEPS.length - 1;
            return (
              <li
                key={step.title}
                className={styles.step}
                style={{ "--i": index } as CSSProperties}
              >
                {!last && <span aria-hidden="true" className={styles.line} />}
                <span className={styles.iconBox}>
                  <Icon className={styles.icon} aria-hidden="true" />
                  <span className={styles.number}>{index + 1}</span>
                </span>
                <div className={styles.body}>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.text}>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
