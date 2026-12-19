import type { ReactNode } from 'react'
import { CalendarDays, Check, Clapperboard, Ellipsis, Lock, MapPin, Scissors, Smartphone, Sparkles, User } from 'lucide-react'
import { Button, DatePicker, Form, Input, Select } from 'antd'
import dayjs from 'dayjs'
import { EVENT_OPTIONS, SERVICE_OPTIONS, buildQuoteMessage, waLink, type QuoteValues } from './data'
import { Reveal, Sparkles3, WhatsIcon } from './ui'

const SERVICE_ICONS = [Smartphone, Clapperboard, Scissors, Ellipsis]
const SERVICE_LABELS = ['Storymaker', 'Videomaker', 'Edição', 'Não sei']

const PERKS = [
  { icon: Smartphone, text: 'Stories em tempo real' },
  { icon: Clapperboard, text: 'Reels editados para as redes' },
  { icon: Sparkles, text: 'Atendimento pelo WhatsApp' },
]

function ServicePicker({ value, onChange }: { value?: string; onChange?: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Serviço" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {SERVICE_OPTIONS.map((o, i) => {
        const Icon = SERVICE_ICONS[i] ?? Ellipsis
        const active = value === o
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            title={o}
            onClick={() => onChange?.(o)}
            className={`group relative flex min-h-[44px] items-center gap-2 rounded-xl border py-1.5 pr-3 pl-1.5 sm:min-h-[50px] sm:gap-2.5 sm:py-2 sm:pr-4 sm:pl-2 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
              active
                ? 'border-violet bg-violet/10 shadow-[0_0_0_3px_rgba(140,82,255,.16)]'
                : 'border-[#ddd5ee] bg-white hover:-translate-y-0.5 hover:border-violet hover:bg-violet/[.04] hover:shadow-[0_10px_24px_-12px_rgba(106,53,224,.45)]'
            }`}
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-lg transition sm:size-8 ${
                active ? 'bg-violet text-white' : 'bg-paper-2 text-violet-dark group-hover:bg-violet group-hover:text-white'
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className={`text-[13.5px] leading-tight font-semibold sm:text-[15px] ${active ? 'text-night' : 'text-night/75 group-hover:text-night'}`}>
              {SERVICE_LABELS[i] ?? o}
            </span>
            {active && (
              <span className="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-violet text-white">
                <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

function FieldLabel({ n, children, optional }: { n: number; children: ReactNode; optional?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-[15px] whitespace-nowrap">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-night text-[12px] font-bold text-white">{n}</span>
      <span className="font-semibold text-night">{children}</span>
      {optional && <span className="text-[13px] font-normal text-night/45">opcional</span>}
    </span>
  )
}

export default function Orcamento() {
  const [form] = Form.useForm<QuoteValues>()

  const submit = (values: QuoteValues) => {
    const url = waLink(buildQuoteMessage(values))
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
  }

  return (
    <section id="orcamento" className="relative bg-night py-10 sm:py-20 lg:scroll-mt-[-80px]">
      <div className="container-x relative">
        <Reveal>
          <div className="grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_100px_-30px_rgba(140,82,255,.45)] ring-1 ring-white/10 lg:grid-cols-[.72fr_1.28fr]">
            {/* Painel roxo */}
            <div className="film-grain relative overflow-hidden bg-[radial-gradient(130%_150%_at_0%_0%,#8c52ff_0%,#4b2a99_50%,#1a0f3a_100%)] px-5 py-4 text-white sm:px-9 lg:py-8">
              <span aria-hidden="true" className="pointer-events-none absolute -right-12 -bottom-16 size-60 rounded-full bg-[#b994ff]/30 blur-3xl" />
              <div className="relative flex h-full flex-col">
                <h2 className="text-[1.75rem] leading-[1] sm:text-[2.9rem]">
                  Pedir <span className="script font-normal text-lilac">Orçamento</span>
                </h2>
                <ul className="mt-7 space-y-3 max-lg:hidden">
                  {PERKS.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 text-[15px] font-medium text-white/90">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/12 text-lilac ring-1 ring-white/25">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-4 pt-8 max-lg:hidden">
                  <p className="inline-flex items-center gap-2.5 rounded-full bg-black/25 px-4 py-2 text-[13px] font-semibold">
                    <span className="size-2 rounded-full bg-[#3ddc84]" aria-hidden="true" /> Agenda aberta
                  </p>
                  <Sparkles3 />
                </div>
              </div>
            </div>

            {/* Formulário */}
            <Form<QuoteValues>
              form={form}
              layout="vertical"
              size="large"
              requiredMark={false}
              onFinish={submit}
              scrollToFirstError={{ behavior: 'smooth', block: 'center' }}
              aria-label="Formulário de orçamento pelo WhatsApp"
              className="px-4 pt-5 pb-4 sm:px-8 sm:pt-6 sm:pb-5 [&_.ant-form-item-label>label]:h-auto!"
            >
              <Form.Item name="servico" label={<FieldLabel n={1}>O que você precisa?</FieldLabel>} rules={[{ required: true, message: 'Escolha um serviço.' }]}>
                <ServicePicker />
              </Form.Item>
              <div className="grid gap-x-4 sm:grid-cols-2">
                <Form.Item name="evento" label={<FieldLabel n={2}>Tipo de evento</FieldLabel>} rules={[{ required: true, message: 'Escolha o tipo de evento.' }]}>
                  <Select placeholder="Selecione" options={EVENT_OPTIONS.map((v) => ({ value: v, label: v }))} />
                </Form.Item>
                <Form.Item name="nome" label={<FieldLabel n={3}>Seu nome</FieldLabel>} rules={[{ required: true, whitespace: true, message: 'Conte como posso te chamar.' }]}>
                  <Input autoComplete="name" prefix={<User className="mr-1 size-[18px] text-violet-dark" aria-hidden="true" />} placeholder="Ex.: Maria Silva" />
                </Form.Item>
                <Form.Item name="data" label={<FieldLabel n={4} optional>Data do evento</FieldLabel>}>
                  <DatePicker
                    className="w-full"
                    format="DD/MM/YYYY"
                    placeholder="Escolha a data"
                    inputReadOnly
                    disabledDate={(d) => d.isBefore(dayjs(), 'day')}
                    prefix={<CalendarDays className="mr-1 size-[18px] text-violet-dark" aria-hidden="true" />}
                    suffixIcon={null}
                  />
                </Form.Item>
                <Form.Item name="local" label={<FieldLabel n={5} optional>Local ou bairro</FieldLabel>}>
                  <Input prefix={<MapPin className="mr-1 size-[18px] text-violet-dark" aria-hidden="true" />} placeholder="Ex.: Caçari" />
                </Form.Item>
              </div>
              <Form.Item name="mensagem" label={<FieldLabel n={6} optional>Conte mais</FieldLabel>}>
                <Input.TextArea autoSize={{ minRows: 1, maxRows: 6 }} placeholder="Ex.: aniversário de 30 anos, quero stories durante a festa e um reels no final." />
              </Form.Item>
              <div className="mt-1 flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between">
                <p className="text-center text-[13px] leading-relaxed text-night/50 sm:text-left">
                  <Lock className="mr-1 -mt-0.5 inline size-3.5" aria-hidden="true" />O WhatsApp abre com a mensagem pronta. Nada fica salvo neste site.
                </p>
                <Button
                  htmlType="submit"
                  type="primary"
                  shape="round"
                  icon={<WhatsIcon className="size-[18px]" />}
                  className="h-11 shrink-0 border-0 bg-[#25D366] px-6 text-[15px] font-bold text-white shadow-md shadow-[#25D366]/30 hover:bg-[#1fbd59]! hover:text-white! max-sm:w-full"
                >
                  Enviar pelo WhatsApp
                </Button>
              </div>
            </Form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
