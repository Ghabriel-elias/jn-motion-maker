import { FloatButton } from "antd";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { WhatsIcon } from "@/components/ui/WhatsIcon";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/constants";
import { waLink } from "@/utils/whatsapp";
import { groupStyle, styles } from "./style";

export function FloatingActions() {
  return (
    <FloatButton.Group shape="circle" style={groupStyle}>
      <FloatButton
        href={INSTAGRAM_URL}
        target="_blank"
        type="primary"
        icon={<InstaIcon className={styles.icon} />}
        tooltip={{ title: `Instagram ${INSTAGRAM_HANDLE}`, placement: "left" }}
        aria-label="Instagram"
        className={styles.instagram}
      />
      <FloatButton
        href={waLink()}
        target="_blank"
        type="primary"
        icon={<WhatsIcon className={styles.icon} />}
        tooltip={{ title: "Falar no WhatsApp", placement: "left" }}
        aria-label="Falar no WhatsApp"
        className={styles.whatsApp}
      />
    </FloatButton.Group>
  );
}
