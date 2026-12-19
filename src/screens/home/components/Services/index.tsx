import { Check } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparkles } from "@/components/ui/Sparkles";
import { SERVICES } from "@/constants";
import { photo } from "@/utils/assets";
import { padTwo } from "@/utils/format";
import { styles } from "./style";

export function Services() {
  return (
    <section id="servicos" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <SectionHeading
            kicker="Serviços"
            title={
              <>
                Três jeitos de <span className="script text-glow pr-1">contar</span> a sua história
              </>
            }
            sub="Do evento ao feed: eu gravo, edito e posto, para você só aproveitar o momento."
          />
          <Reveal delay={1} className={styles.sparkles}>
            <Sparkles />
          </Reveal>
        </div>

        <Reveal className={styles.rail}>
          {SERVICES.map((service, index) => (
            <div key={service.id} className={styles.slide}>
              <article className={styles.card}>
                <div className={styles.media}>
                  <img src={photo(service.image)} alt="" loading="lazy" className={styles.image} />
                  <div className={styles.imageShade} aria-hidden="true" />
                  <span className={styles.format}>
                    <span className={styles.formatDot} aria-hidden="true" /> {service.format}
                  </span>
                  <span className={styles.number} aria-hidden="true">
                    {padTwo(index + 1)}
                  </span>
                </div>
                <div className={styles.body}>
                  <h3 className={styles.title}>
                    {service.title}
                    {service.id === "storymaker" ? "" : " "}
                    <span className={styles.titleScript}>{service.script}</span>
                  </h3>
                  <p className={styles.text}>{service.text}</p>
                  <ul className={styles.points}>
                    {service.points.map((point) => (
                      <li key={point} className={styles.point}>
                        <span className={styles.check}>
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
