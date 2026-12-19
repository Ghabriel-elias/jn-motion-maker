import { MapPin } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { Logo } from "@/components/ui/Logo";
import { WhatsIcon } from "@/components/ui/WhatsIcon";
import {
  BUSINESS,
  CITY,
  DEVELOPER_NAME,
  DEVELOPER_URL,
  EXTERNAL_LINK,
  FOOTER_SERVICES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OWNER,
  PHONE_DISPLAY,
} from "@/constants";
import { waLink } from "@/utils/whatsapp";
import { styles } from "./style";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Logo size="lg" />
            <p className={styles.tagline}>
              {OWNER}: storymaker, videomaker mobile e editora de conteúdos em {CITY}.
            </p>
            <div className={styles.socials}>
              <a
                href={waLink()}
                {...EXTERNAL_LINK}
                aria-label="WhatsApp"
                className={styles.whatsLink}
              >
                <WhatsIcon className="size-[18px]" />
              </a>
              <a
                href={INSTAGRAM_URL}
                {...EXTERNAL_LINK}
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                className={styles.instagramLink}
              >
                <InstaIcon className="size-[18px]" />
              </a>
            </div>
          </div>
          <div>
            <h2 className={styles.columnTitle}>Serviços</h2>
            <ul className={styles.serviceList}>
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={styles.columnTitle}>Contato</h2>
            <ul className={styles.contactList}>
              <li>
                <a href={waLink()} {...EXTERNAL_LINK} className={styles.contactLink}>
                  <WhatsIcon className="size-4" /> WhatsApp {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} {...EXTERNAL_LINK} className={styles.contactLink}>
                  <InstaIcon className="size-4" /> Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className={styles.contactItem}>
                <MapPin className="size-4" aria-hidden="true" /> {CITY}
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>
            © {CURRENT_YEAR} {BUSINESS} · {CITY}
          </p>
          <p>
            Site desenvolvido por{" "}
            <a href={DEVELOPER_URL} {...EXTERNAL_LINK} className={styles.developerLink}>
              {DEVELOPER_NAME}
            </a>{" "}
            · Projeto de extensão UniSantacruz
          </p>
        </div>
      </div>
    </footer>
  );
}
