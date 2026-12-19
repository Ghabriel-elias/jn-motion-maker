import { Button, DatePicker, Form, Input, Select } from "antd";
import { CalendarDays, Clapperboard, Lock, MapPin, Smartphone, Sparkles, User } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { Sparkles as SparkleStars } from "@/components/ui/Sparkles";
import { WhatsIcon } from "@/components/ui/WhatsIcon";
import { DATE_FORMAT, EVENT_OPTIONS } from "@/constants";
import type { QuoteValues } from "@/types";
import { FieldLabel } from "./components/FieldLabel";
import { ServicePicker } from "./components/ServicePicker";
import { styles } from "./style";
import { useQuoteForm } from "./useQuoteForm";

const PERKS = [
  { icon: Smartphone, text: "Stories em tempo real" },
  { icon: Clapperboard, text: "Reels editados para as redes" },
  { icon: Sparkles, text: "Atendimento pelo WhatsApp" },
];

const EVENT_SELECT_OPTIONS = EVENT_OPTIONS.map((event) => ({ value: event, label: event }));

export function QuoteForm() {
  const { form, submit, isPastDate } = useQuoteForm();

  return (
    <section id="orcamento" className={styles.section}>
      <div className={styles.container}>
        <Reveal>
          <div className={styles.card}>
            <div className={styles.panel}>
              <span aria-hidden="true" className={styles.panelGlow} />
              <div className={styles.panelContent}>
                <h2 className={styles.title}>
                  Pedir <span className={styles.titleScript}>Orçamento</span>
                </h2>
                <ul className={styles.perks}>
                  {PERKS.map(({ icon: Icon, text }) => (
                    <li key={text} className={styles.perk}>
                      <span className={styles.perkIcon}>
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
                <div className={styles.panelFooter}>
                  <p className={styles.availability}>
                    <span className={styles.availabilityDot} aria-hidden="true" /> Agenda aberta
                  </p>
                  <SparkleStars />
                </div>
              </div>
            </div>

            <Form<QuoteValues>
              form={form}
              layout="vertical"
              size="large"
              requiredMark={false}
              onFinish={submit}
              scrollToFirstError={{ behavior: "smooth", block: "center" }}
              aria-label="Formulário de orçamento pelo WhatsApp"
              className={styles.form}
            >
              <Form.Item
                name="service"
                label={<FieldLabel number={1}>O que você precisa?</FieldLabel>}
                rules={[{ required: true, message: "Escolha um serviço." }]}
              >
                <ServicePicker />
              </Form.Item>
              <div className={styles.fields}>
                <Form.Item
                  name="event"
                  label={<FieldLabel number={2}>Tipo de evento</FieldLabel>}
                  rules={[{ required: true, message: "Escolha o tipo de evento." }]}
                >
                  <Select placeholder="Selecione" options={EVENT_SELECT_OPTIONS} />
                </Form.Item>
                <Form.Item
                  name="name"
                  label={<FieldLabel number={3}>Seu nome</FieldLabel>}
                  rules={[
                    { required: true, whitespace: true, message: "Conte como posso te chamar." },
                  ]}
                >
                  <Input
                    autoComplete="name"
                    prefix={<User className={styles.fieldIcon} aria-hidden="true" />}
                    placeholder="Ex.: Maria Silva"
                  />
                </Form.Item>
                <Form.Item
                  name="date"
                  label={
                    <FieldLabel number={4} optional>
                      Data do evento
                    </FieldLabel>
                  }
                >
                  <DatePicker
                    className={styles.fullWidth}
                    format={DATE_FORMAT}
                    placeholder="Escolha a data"
                    inputReadOnly
                    disabledDate={isPastDate}
                    prefix={<CalendarDays className={styles.fieldIcon} aria-hidden="true" />}
                    suffix={null}
                  />
                </Form.Item>
                <Form.Item
                  name="location"
                  label={
                    <FieldLabel number={5} optional>
                      Local ou bairro
                    </FieldLabel>
                  }
                >
                  <Input
                    prefix={<MapPin className={styles.fieldIcon} aria-hidden="true" />}
                    placeholder="Ex.: Caçari"
                  />
                </Form.Item>
              </div>
              <Form.Item
                name="message"
                label={
                  <FieldLabel number={6} optional>
                    Conte mais
                  </FieldLabel>
                }
              >
                <Input.TextArea
                  autoSize={{ minRows: 1, maxRows: 6 }}
                  placeholder="Ex.: aniversário de 30 anos, quero stories durante a festa e um reels no final."
                />
              </Form.Item>
              <div className={styles.footer}>
                <p className={styles.privacy}>
                  <Lock className={styles.privacyIcon} aria-hidden="true" />O WhatsApp abre com a
                  mensagem pronta. Nada fica salvo neste site.
                </p>
                <Button
                  htmlType="submit"
                  type="primary"
                  shape="round"
                  icon={<WhatsIcon className="size-[18px]" />}
                  className={styles.submit}
                >
                  Enviar pelo WhatsApp
                </Button>
              </div>
            </Form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
