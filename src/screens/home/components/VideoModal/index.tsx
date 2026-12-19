import { Modal } from "antd";
import { X } from "lucide-react";

import { InstaIcon } from "@/components/ui/InstaIcon";
import { EXTERNAL_LINK } from "@/constants";
import type { Reel } from "@/types";
import { reelImage } from "@/utils/assets";
import { modalClassNames, modalStyles, styles } from "./style";

type VideoModalProps = {
  reel: Reel | null;
  onClose: () => void;
};

export function VideoModal({ reel, onClose }: VideoModalProps) {
  return (
    <Modal
      open={Boolean(reel)}
      onCancel={onClose}
      footer={null}
      centered
      destroyOnHidden
      width="auto"
      title={null}
      closeIcon={<X className="size-6 text-white" aria-label="Fechar vídeo" />}
      classNames={modalClassNames}
      styles={modalStyles}
    >
      {reel?.video && (
        <div className={styles.content}>
          <video
            src={reel.video}
            poster={reelImage(reel.id)}
            controls
            autoPlay
            playsInline
            className={styles.video}
          />
          <div className={styles.footer}>
            <p className={styles.title}>{reel.title}</p>
            <a href={reel.url} {...EXTERNAL_LINK} className={styles.instagramLink}>
              <InstaIcon className="size-4" /> Ver no Instagram
            </a>
          </div>
        </div>
      )}
    </Modal>
  );
}
