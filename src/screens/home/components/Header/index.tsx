import { Button, Drawer } from "antd";
import { ArrowRight, MapPin, Menu, X } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { Logo } from "@/components/ui/Logo";
import { WhatsIcon } from "@/components/ui/WhatsIcon";
import {
  BUSINESS,
  CITY,
  EXTERNAL_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MOBILE_NAV_ITEMS,
  NAV_ITEMS,
  QUOTE_NAV_ITEM,
} from "@/constants";
import { cn } from "@/utils/classNames";
import { waLink } from "@/utils/whatsapp";
import { drawerClassNames, drawerStyles, styles } from "./style";
import { useHeader } from "./useHeader";

export function Header() {
  const { menuOpen, scrolled, openMenu, closeMenu } = useHeader();

  return (
    <header className={cn(styles.header, scrolled ? styles.headerScrolled : styles.headerTop)}>
      <div className={styles.bar}>
        <a href="#inicio" className={styles.logoLink} aria-label={`${BUSINESS} – início`}>
          <Logo />
        </a>

        <nav aria-label="Principal" className={styles.desktopNav}>
          <ul className={styles.desktopList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.desktopLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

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
            type="text"
            shape="circle"
            size="large"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label="Abrir menu"
            icon={<Menu className="size-6" />}
            onClick={openMenu}
          />
        </div>
      </div>

      <Drawer
        id="menu-mobile"
        open={menuOpen}
        onClose={closeMenu}
        placement="right"
        size="min(88vw, 400px)"
        title={<Logo />}
        closeIcon={<X className="size-6 text-white" aria-label="Fechar menu" />}
        classNames={drawerClassNames}
        styles={drawerStyles}
      >
        <nav aria-label="Menu móvel">
          <ul className={styles.mobileList}>
            {MOBILE_NAV_ITEMS.map((item, index) => (
              <li
                key={item.href}
                className={styles.mobileItem}
                style={{ animationDelay: `${index * 45}ms` }}
              >
                <a href={item.href} onClick={closeMenu} className={styles.mobileLink}>
                  {item.label}
                  <ArrowRight className={styles.mobileLinkIcon} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.drawerFooter}>
          <Button
            block
            shape="round"
            size="large"
            href={waLink()}
            {...EXTERNAL_LINK}
            icon={<WhatsIcon className="size-5" />}
            className={styles.whatsButton}
          >
            WhatsApp
          </Button>
          <Button
            block
            shape="round"
            size="large"
            href={INSTAGRAM_URL}
            {...EXTERNAL_LINK}
            icon={<InstaIcon className="size-5" />}
            className={styles.instagramButton}
          >
            {INSTAGRAM_HANDLE}
          </Button>
          <p className={styles.city}>
            <MapPin className="size-4" aria-hidden="true" /> {CITY}
          </p>
        </div>
      </Drawer>
    </header>
  );
}
