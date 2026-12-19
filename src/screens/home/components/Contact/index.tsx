import type { ReactNode } from "react";
import { Button } from "antd";
import { ArrowUpRight, MapPin } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsIcon } from "@/components/ui/WhatsIcon";
import {
  CITY,
  CONTACT_STRIP_REELS,
  EXTERNAL_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
} from "@/constants";
import { INSTAGRAM_GRADIENT } from "@/style/classes";
import { reelImage } from "@/utils/assets";
import { cn } from "@/utils/classNames";
import { waLink } from "@/utils/whatsapp";
import { styles } from "./style";

type ContactChannel = {
  icon: ReactNode;
  background: string;
  label: string;
  value: string;
  href?: string;
};

const CHANNELS: ContactChannel[] = [
  {
    icon: <WhatsIcon className="size-5" />,
    background: "bg-whats",
    label: "WhatsApp",
    value: PHONE_DISPLAY,
    href: waLink(),
  },
  {
    icon: <InstaIcon className="size-5" />,
    background: INSTAGRAM_GRADIENT,
    label: "Instagram",
    value: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
  },
  {
    icon: <MapPin className="size-5" aria-hidden="true" />,
    background: "bg-violet",
    label: "Atendimento",
    value: `${CITY} · vou até o seu evento`,
  },
];

const STRIP_IMAGES = [...CONTACT_STRIP_REELS, ...CONTACT_STRIP_REELS];

function ChannelContent({ channel }: { channel: ContactChannel }) {
  return (
    <>
      <span className={cn(styles.channelIcon, channel.background)}>{channel.icon}</span>
      <span className={styles.channelText}>
        <span className={styles.channelLabel}>{channel.label}</span>
        <span className={styles.channelValue}>{channel.value}</span>
      </span>
      {channel.href && <ArrowUpRight className={styles.channelArrow} aria-hidden="true" />}
    </>
  );
}

export function Contact() {
  return (
    <section id="contato" className={styles.section}>
      <div aria-hidden="true" className={styles.strip}>
        {STRIP_IMAGES.map((id, index) => (
          <img key={`${id}-${index}`} src={reelImage(id)} alt="" className={styles.stripImage} />
        ))}
      </div>
      <div aria-hidden="true" className={styles.glow} />

      <div className={styles.container}>
        <Reveal>
          <p className={styles.kicker}>
            <span className={styles.kickerDot} aria-hidden="true" /> Contato
          </p>
          <h2 className={styles.title}>
            Vamos criar <span className={styles.titleScript}>juntos?</span>
          </h2>
          <p className={styles.description}>
            Seu próximo evento, projeto e conteúdo merece criatividade, estratégia e um olhar
            especial.
          </p>
          <div className={styles.actions}>
            <Button
              shape="round"
              size="large"
              href={waLink()}
              {...EXTERNAL_LINK}
              icon={<WhatsIcon className="size-5" />}
              className={styles.whatsButton}
            >
              Chamar no WhatsApp
            </Button>
            <Button
              shape="round"
              size="large"
              href={INSTAGRAM_URL}
              {...EXTERNAL_LINK}
              icon={<InstaIcon className="size-5" />}
              className={styles.instagramButton}
            >
              Seguir no Instagram
            </Button>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <ul className={styles.channels}>
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    {...EXTERNAL_LINK}
                    className={cn(styles.channel, styles.channelLink)}
                  >
                    <ChannelContent channel={channel} />
                  </a>
                ) : (
                  <div className={styles.channel}>
                    <ChannelContent channel={channel} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
