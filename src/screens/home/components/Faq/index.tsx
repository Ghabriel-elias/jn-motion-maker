import { Button, Collapse } from "antd";
import { ChevronDown } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsIcon } from "@/components/ui/WhatsIcon";
import { EXTERNAL_LINK, FAQ } from "@/constants";
import { cn } from "@/utils/classNames";
import { waLink } from "@/utils/whatsapp";
import { styles } from "./style";

const FAQ_ITEMS = FAQ.map((item, index) => ({
  key: String(index),
  label: <span className={styles.question}>{item.question}</span>,
  children: <p className={styles.answer}>{item.answer}</p>,
}));

function ExpandIcon({ isActive }: { isActive?: boolean }) {
  return (
    <span
      className={cn(styles.expandIcon, isActive ? styles.expandIconActive : styles.expandIconIdle)}
    >
      <ChevronDown className="size-4" aria-hidden="true" />
    </span>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className={styles.section}>
      <div className={styles.container}>
        <div>
          <SectionHeading
            kicker="Dúvidas"
            title={
              <>
                Antes de <span className="script text-glow pr-1">gravar</span>
              </>
            }
            sub="O básico sobre como funciona. Ficou alguma dúvida? Chama no WhatsApp."
          />
          <Reveal delay={1} className={styles.cta}>
            <Button
              shape="round"
              size="large"
              href={waLink()}
              {...EXTERNAL_LINK}
              icon={<WhatsIcon className="size-[18px]" />}
              className={styles.whatsButton}
            >
              Chamar no WhatsApp
            </Button>
          </Reveal>
        </div>
        <Reveal delay={1}>
          <Collapse
            accordion
            ghost
            size="large"
            defaultActiveKey={["0"]}
            expandIconPlacement="end"
            expandIcon={ExpandIcon}
            className={styles.collapse}
            items={FAQ_ITEMS}
          />
        </Reveal>
      </div>
    </section>
  );
}
