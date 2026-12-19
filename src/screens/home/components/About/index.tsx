import { Button } from "antd";
import { ArrowRight, Cake, MapPin, User, Video } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparkles } from "@/components/ui/Sparkles";
import {
  EXTERNAL_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OWNER,
  OWNER_AGE,
  OWNER_FIRST_NAME,
  QUOTE_NAV_ITEM,
  STATE_LABEL,
} from "@/constants";
import { photo } from "@/utils/assets";
import { styles } from "./style";

const FACTS = [
  { icon: User, label: "Me chamo", value: OWNER },
  { icon: Cake, label: "Tenho", value: OWNER_AGE },
  { icon: Video, label: "Faço", value: "Storymaker & videomaker" },
  { icon: MapPin, label: "Roraimense", value: STATE_LABEL },
];

export function About() {
  return (
    <section id="sobre" className={styles.section}>
      <div aria-hidden="true" className={styles.glow} />
      <div className={styles.container}>
        <Reveal className={styles.portrait}>
          <div className={styles.film}>
            <span className={styles.holesLeft} aria-hidden="true" />
            <span className={styles.holesRight} aria-hidden="true" />
            <img
              src={photo("jhenni")}
              alt={`${OWNER}, storymaker e videomaker`}
              width={540}
              height={920}
              loading="lazy"
              className={styles.photo}
            />
          </div>
          <p className={styles.stamp}>
            QUEM
            <br />
            SOU EU?
          </p>
          <Sparkles className={styles.sparkles} />
        </Reveal>

        <div>
          <SectionHeading
            kicker="Sobre mim"
            title={
              <>
                Prazer, eu sou a <span className="script text-glow pr-1">{OWNER_FIRST_NAME}</span>
              </>
            }
          />
          <Reveal delay={1}>
            <ul className={styles.facts}>
              {FACTS.map(({ icon: Icon, label, value }) => (
                <li key={label} className={styles.fact}>
                  <span className={styles.factIcon}>
                    <Icon className="size-4 sm:size-5" aria-hidden="true" />
                  </span>
                  <span className={styles.factText}>
                    <span className={styles.factLabel}>{label}</span>
                    <span className={styles.factValue}>{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={2}>
            <blockquote className={styles.quote}>
              <p className={styles.quoteText}>
                <span className={styles.quoteMarkOpen} aria-hidden="true">
                  “
                </span>
                Transformo momentos em conteúdos que conectam,{" "}
                <span className={styles.quoteScript}>encantam e entregam qualidade.</span>
                <span className={styles.quoteMarkClose} aria-hidden="true">
                  ”
                </span>
              </p>
            </blockquote>
            <p className={styles.bio}>
              Porque existem momentos que merecem ser vividos, compartilhados e lembrados para
              sempre. Meu trabalho é dar vida a essas histórias através do audiovisual.
            </p>
            <div className={styles.actions}>
              <Button
                type="primary"
                shape="round"
                size="large"
                href={QUOTE_NAV_ITEM.href}
                icon={<ArrowRight className="size-[18px]" />}
                iconPlacement="end"
              >
                {QUOTE_NAV_ITEM.label}
              </Button>
              <Button
                shape="round"
                size="large"
                href={INSTAGRAM_URL}
                {...EXTERNAL_LINK}
                icon={<InstaIcon className="size-[18px]" />}
              >
                {INSTAGRAM_HANDLE}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
