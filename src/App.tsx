import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Cake, Camera, Check, ChevronDown, Clapperboard, Dumbbell,
  Film, GraduationCap, HandHeart, Heart, MapPin, Menu, Music, Play, Rocket, Smartphone, Sparkles, User, Video, Volume2, X,
} from 'lucide-react'
import { Button, Collapse, ConfigProvider, Drawer, FloatButton, Modal } from 'antd'
import {
  BUSINESS, CITY, FAQ, INSTAGRAM_HANDLE, INSTAGRAM_URL, OCASIOES, OWNER, PHONE_DISPLAY, REELS, SERVICES, STEPS,
  foto, reelImg, waLink, type Reel,
} from './data'
import { InstaIcon, Logo, Reveal, SectionHeading, Sparkles3, WhatsIcon } from './ui'
import { useInView } from './useInView'
import Orcamento from './QuoteForm'
import { lightTheme } from './theme'

const YEAR = new Date().getFullYear()
const EXT = { target: '_blank', rel: 'noopener noreferrer' } as const
const HERO_LOOP = '/videos/formatura-loop.mp4'

const NAV = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Reels', href: '#reels' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

const IG_GRADIENT = 'bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]'

function useScrolledPast(px: number) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > px)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [px])
  return past
}

const pad = (n: number) => String(n).padStart(2, '0')
const timecode = (s: number) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`

/* ---------------- Header ---------------- */

function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolledPast(30)

  useEffect(() => {
    if (!open) return
    const onResize = () => window.innerWidth >= 1280 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? 'bg-night/85 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#inicio" className="shrink-0 rounded-sm" aria-label={`${BUSINESS} – início`}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/8 bg-white/[.03] p-1 backdrop-blur">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="block rounded-full px-4 py-2 text-sm font-medium text-paper/75 transition hover:bg-white/8 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="primary"
            shape="round"
            size="large"
            href="#orcamento"
            icon={<ArrowRight className="size-[18px]" />}
            iconPlacement="end"
            className="hidden px-6 text-sm font-semibold sm:inline-flex"
          >
            Pedir Orçamento
          </Button>
          <Button
            type="text"
            shape="circle"
            size="large"
            className="size-11 text-white hover:bg-white/10 hover:text-white xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Abrir menu"
            icon={<Menu className="size-6" />}
            onClick={() => setOpen(true)}
          />
        </div>
      </div>

      <Drawer
        id="menu-mobile"
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        size="min(88vw, 400px)"
        title={<Logo />}
        closeIcon={<X className="size-6 text-white" aria-label="Fechar menu" />}
        classNames={{ section: 'film-grain', header: 'border-white/10!', body: 'flex flex-col' }}
        styles={{ section: { background: 'radial-gradient(120% 60% at 100% 0%, rgba(140,82,255,.25), transparent 60%), #09080e' }, body: { padding: '8px 24px 28px' } }}
      >
        <nav aria-label="Menu móvel">
          <ul className="flex flex-col">
            {[...NAV, { label: 'Pedir Orçamento', href: '#orcamento' }].map((n, i) => (
              <li key={n.href} className="fade-up" style={{ animationDelay: `${i * 45}ms` }}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-white/8 py-4 font-display text-2xl font-semibold tracking-tight text-white transition hover:text-violet-light"
                >
                  {n.label}
                  <ArrowRight className="size-5 text-violet-light transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto space-y-3 pt-8">
          <Button block shape="round" size="large" href={waLink()} {...EXT} icon={<WhatsIcon className="size-5" />} className="h-13 border-0 bg-[#25D366] font-bold text-white shadow-lg shadow-black/20 hover:bg-[#1fbd59]! hover:text-white!">
            WhatsApp
          </Button>
          <Button block shape="round" size="large" href={INSTAGRAM_URL} {...EXT} icon={<InstaIcon className="size-5" />} className="h-13">
            {INSTAGRAM_HANDLE}
          </Button>
          <p className="flex items-center justify-center gap-2 pt-2 text-sm text-paper/55">
            <MapPin className="size-4" aria-hidden="true" /> {CITY}
          </p>
        </div>
      </Drawer>
    </header>
  )
}

/* ---------------- Hero ---------------- */

function HeroPhone({ onPlay }: { onPlay: () => void }) {
  const [sec, setSec] = useState(12)
  useEffect(() => {
    const id = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="fade-up relative mx-auto w-[12.5rem] [animation-delay:.25s] sm:w-[17.5rem]">
      {/* Cartões flutuando atrás do celular */}
      <img
        src={reelImg('sarah-21')}
        alt=""
        aria-hidden="true"
        className="float-a absolute top-12 -left-36 hidden w-40 rounded-2xl opacity-80 shadow-2xl ring-1 ring-white/15 sm:block xl:-left-44 xl:w-44"
      />
      <img
        src={reelImg('formanda')}
        alt=""
        aria-hidden="true"
        className="float-b absolute -right-32 bottom-16 hidden w-36 rounded-2xl opacity-80 shadow-2xl ring-1 ring-white/15 sm:block xl:-right-40 xl:w-40"
      />

      {/* Cantos de visor */}
      <div className="viewfinder pointer-events-none absolute -inset-4 sm:-inset-7" aria-hidden="true">
        <i /><i /><i /><i />
      </div>

      {/* Celular */}
      <div className="relative aspect-[9/18] rounded-[2.6rem] bg-[#121018] p-2 shadow-[0_40px_120px_-25px_rgba(140,82,255,.65)] ring-1 ring-white/15">
        <div className="relative h-full overflow-hidden rounded-[2.15rem] bg-black">
          <video
            src={HERO_LOOP}
            poster={foto('hero-poster')}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="size-full object-cover"
          />
          <span className="absolute top-2.5 left-1/2 h-[1.45rem] w-[5.5rem] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />

          {/* Interface de gravação */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent px-4 pt-11 pb-6 text-[11px] font-semibold tracking-wider text-white">
            <span className="flex items-center gap-1.5">
              <span className="rec-blink size-2 rounded-full bg-rec" aria-hidden="true" /> REC
            </span>
            <span className="font-mono tabular-nums">{timecode(sec)}</span>
            <span className="rounded border border-white/40 px-1 py-px text-[9px]">HD</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-16 pb-4">
            <p className="flex items-center gap-2 text-[12px] font-semibold text-white">
              <span className="script grid size-6 place-items-center rounded-full bg-violet text-[13px]">JN</span>
              jnmotionmaker
            </p>
            <p className="mt-1.5 text-[13px] text-white/90">Marina Farmacêutica 💛🎓</p>
            <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/25">
              <div className="h-full origin-left rounded-full bg-white [animation:progress_9s_linear_infinite]" />
            </div>
            <button
              type="button"
              onClick={onPlay}
              className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-white/15 py-2.5 text-[13px] font-bold text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <Volume2 className="size-4" aria-hidden="true" /> Assistir com som
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero({ onPlay }: { onPlay: () => void }) {
  return (
    <section id="inicio" className="film-grain relative flex items-center overflow-hidden bg-night pt-24 pb-14 sm:pt-32 lg:min-h-[100svh] lg:pt-24 lg:pb-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-52 left-[10%] h-[36rem] w-[52rem] rounded-full bg-violet/22 blur-[140px]" />
        <div className="absolute right-[-10%] bottom-[-20%] h-[30rem] w-[34rem] rounded-full bg-violet-dark/25 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)] bg-[size:80px_80px]" />
      </div>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-10">
        <div className="max-lg:text-center">
          <p className="fade-up inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-paper/85 backdrop-blur sm:px-4 sm:py-2 sm:text-[13px]">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="pulse-ring absolute inset-0 rounded-full bg-[#3ddc84]" />
              <span className="relative size-2.5 rounded-full bg-[#3ddc84]" />
            </span>
            Agenda aberta · {CITY}
          </p>

          <h1 className="fade-up mt-5 text-[2.3rem] leading-[.98] text-white [animation-delay:.08s] sm:mt-7 sm:text-[4.4rem] lg:text-[4.6rem] xl:text-[5.4rem]">
            Transformo momentos em <span className="script text-glow pr-1 text-[1.1em] leading-[.8]">conteúdos</span> que conectam
          </h1>

          <p className="fade-up mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-paper/70 sm:mt-7 [animation-delay:.16s] sm:text-lg lg:mx-0">
            Sou a {OWNER}: storymaker, videomaker mobile e editora de conteúdos em {CITY}. Cobertura em tempo real do seu evento e
            vídeos que encantam e entregam qualidade.
          </p>

          <div className="fade-up mt-7 flex gap-2.5 [animation-delay:.24s] sm:mt-9 sm:gap-3 max-lg:sm:justify-center">
            <Button type="primary" shape="round" size="large" href="#orcamento" icon={<ArrowRight className="size-[18px]" />} iconPlacement="end" className="h-12 flex-1 px-5 text-[15px] sm:h-14 sm:flex-none sm:px-8 sm:text-base">
              Pedir Orçamento
            </Button>
            <Button shape="round" size="large" href="#reels" icon={<Play className="size-4 fill-current" />} className="h-12 flex-1 px-5 text-[15px] font-semibold sm:h-14 sm:flex-none sm:px-7 sm:text-base">
              Ver reels
            </Button>
          </div>

          <ul className="fade-up mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-paper/60 sm:mt-10 sm:gap-x-7 sm:gap-y-3 sm:text-sm [animation-delay:.32s] max-lg:justify-center">
            {[
              { icon: Smartphone, t: 'Stories em tempo real' },
              { icon: Clapperboard, t: 'Reels editados' },
              { icon: Sparkles, t: 'Conteúdo para marcas' },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2">
                <Icon className="size-4 text-violet-light" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroPhone onPlay={onPlay} />
      </div>
    </section>
  )
}

/* ---------------- Faixa rolando ---------------- */

const MARQUEE = ['Storymaker', 'Videomaker mobile', 'Editora de conteúdos', 'Formaturas', 'Casamentos', 'Aniversários', 'Eventos corporativos', 'Ensaios']

function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {MARQUEE.map((w, i) => (
        <span key={w} className="flex items-center gap-8">
          <span className={`font-display text-[1.35rem] font-bold tracking-tight whitespace-nowrap sm:text-[2.4rem] ${i % 2 ? 'text-outline' : ''}`}>{w}</span>
          <svg viewBox="0 0 20 20" className="size-5 shrink-0 fill-current opacity-80" aria-hidden="true">
            <path d="M10 0c.7 5.4 4.6 9.3 10 10-5.4.7-9.3 4.6-10 10-.7-5.4-4.6-9.3-10-10C5.4 9.3 9.3 5.4 10 0z" />
          </svg>
        </span>
      ))}
    </div>
  )
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-6" aria-label="Serviços: storymaker, videomaker mobile e editora de conteúdos">
      <div className="-rotate-[2deg] bg-violet py-2.5 text-white shadow-[0_20px_60px_-20px_rgba(140,82,255,.8)] sm:py-5">
        <div className="marquee flex w-max" aria-hidden="true">
          {row}
          {row}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Serviços ---------------- */

function Servicos() {
  return (
    <section id="servicos" className="relative bg-night py-16 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Serviços"
            title={<>Três jeitos de <span className="script text-glow pr-1">contar</span> a sua história</>}
            sub="Do evento ao feed: eu gravo, edito e posto, para você só aproveitar o momento."
          />
          <Reveal delay={1} className="lg:pb-2">
            <Sparkles3 />
          </Reveal>
        </div>

        <div className="no-scrollbar mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto [margin-inline:calc(50%-50vw)] [scroll-padding-inline:1.25rem] px-5 pb-2 sm:mx-0 sm:mt-14 sm:px-0 md:grid md:snap-none md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i + 1) as 1 | 2 | 3} className="h-full w-[82%] shrink-0 snap-start sm:w-[60%] md:w-auto">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-night-2 ring-1 ring-white/8 transition duration-500 sm:rounded-[2rem] hover:-translate-y-1.5 hover:ring-violet/60 hover:shadow-[0_30px_80px_-30px_rgba(140,82,255,.6)]">
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-[4/4.2]">
                  <img src={foto(s.img)} alt="" loading="lazy" className="size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-night-2" aria-hidden="true" />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 text-[10px] sm:top-5 sm:left-5 sm:px-3.5 sm:py-1.5 sm:text-[10.5px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-rec" aria-hidden="true" /> {s.format}
                  </span>
                  <span className="script absolute top-2 right-4 text-[2.4rem] leading-none text-white/85 sm:top-3 sm:right-5 sm:text-[3.2rem]" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <div className="relative -mt-10 flex flex-1 flex-col px-5 pb-6 sm:-mt-16 sm:px-7 sm:pb-8">
                  <h3 className="text-[1.65rem] leading-none text-white sm:text-[2.35rem]">
                    {s.title}
                    {s.id === 'storymaker' ? '' : ' '}
                    <span className="script text-violet-light">{s.script}</span>
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-paper/68 sm:mt-4 sm:text-base">{s.text}</p>
                  <ul className="mt-auto space-y-2 pt-4 sm:space-y-2.5 sm:pt-6">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[13.5px] font-medium text-paper/85 sm:text-[14.5px]">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-violet/20 text-violet-light">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Reels ---------------- */

function ReelCard({ reel, onPlay }: { reel: Reel; onPlay: (r: Reel) => void }) {
  const preview = useRef<HTMLVideoElement>(null)
  const hasVideo = !!reel.video
  const inner = (
    <>
      <img src={reelImg(reel.id)} alt={reel.alt} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-[1.05]" />
      {hasVideo && (
        <video
          ref={preview}
          src={HERO_LOOP}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" aria-hidden="true" />
      <span className="absolute top-3 left-3 rounded-full bg-black/45 px-2.5 py-0.5 text-[9px] sm:top-4 sm:left-4 sm:px-3 sm:py-1 sm:text-[10.5px] font-bold tracking-[0.16em] text-white uppercase backdrop-blur-md">{reel.tag}</span>
      {hasVideo && <span className="absolute top-3 right-3 rounded-md bg-black/55 px-1.5 py-0.5 font-mono text-[10px] sm:top-4 sm:right-4 sm:px-2 sm:text-[11px] text-white">1:36</span>}
      <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
        <span className="grid size-11 place-items-center rounded-full bg-white/15 sm:size-16 text-white ring-1 ring-white/40 backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-violet group-hover:ring-violet">
          <Play className="ml-0.5 size-4 fill-current sm:ml-1 sm:size-6" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 p-3.5 text-left sm:p-5">
        <span className="block font-display text-[0.98rem] leading-tight font-semibold tracking-tight text-white sm:text-[1.2rem]">{reel.title}</span>
        <span className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-white/70 sm:mt-2 sm:text-[12.5px]">
          {hasVideo ? (
            <>
              <Volume2 className="size-3.5" aria-hidden="true" /> Assistir aqui
            </>
          ) : (
            <>
              <InstaIcon className="size-3.5" /> Ver no Instagram <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </>
          )}
        </span>
      </span>
    </>
  )
  const cls =
    'group relative block aspect-[9/16] w-full overflow-hidden rounded-[1.1rem] sm:rounded-[1.6rem] bg-night-3 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-violet/70 hover:shadow-[0_25px_60px_-25px_rgba(140,82,255,.7)]'
  return hasVideo ? (
    <button
      type="button"
      className={cls}
      onClick={() => onPlay(reel)}
      onMouseEnter={() => preview.current?.play().catch(() => {})}
      onMouseLeave={() => preview.current?.pause()}
      aria-label={`Assistir: ${reel.title}`}
    >
      {inner}
    </button>
  ) : (
    <a href={reel.url} {...EXT} className={cls} aria-label={`${reel.title} – ver no Instagram`}>
      {inner}
    </a>
  )
}

function Reels({ onPlay }: { onPlay: (r: Reel) => void }) {
  const rail = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = rail.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 16 : 280
    el.scrollBy({ left: dir * step * 2, behavior: 'smooth' })
  }

  return (
    <section id="reels" className="film-grain relative overflow-hidden bg-night-2 py-16 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-violet/12 blur-[120px]" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Portfólio"
            title={<>Momentos que viraram <span className="script text-glow pr-1">reels</span></>}
            sub={<>Toque em um vídeo para assistir. Tem muito mais no Instagram {INSTAGRAM_HANDLE}.</>}
          />
          <div className="hidden gap-2 lg:flex">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                disabled={d < 0 ? edges.start : edges.end}
                aria-label={d < 0 ? 'Reels anteriores' : 'Próximos reels'}
                className="grid size-12 place-items-center rounded-full border border-white/15 text-white transition hover:border-violet hover:bg-violet disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent"
              >
                {d < 0 ? <ArrowLeft className="size-5" aria-hidden="true" /> : <ArrowRight className="size-5" aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={rail}
          onScroll={update}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 sm:mt-12 sm:gap-4 overflow-x-auto [margin-inline:calc(50%-50vw)] [scroll-padding-inline:max(1.25rem,calc(50vw-40rem+2rem))] px-[max(1.25rem,calc(50vw-40rem+2rem))] pt-2 pb-6 sm:[scroll-padding-inline:max(2rem,calc(50vw-40rem+2rem))] sm:px-[max(2rem,calc(50vw-40rem+2rem))]"
        >
          {REELS.map((r) => (
            <li key={r.id} className="w-[10.5rem] shrink-0 snap-start sm:w-[16rem]">
              <ReelCard reel={r} onPlay={onPlay} />
            </li>
          ))}
          <li className="w-[10.5rem] shrink-0 snap-start sm:w-[16rem]">
            <a
              href={INSTAGRAM_URL}
              {...EXT}
              className="group relative flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-[1.1rem] bg-[radial-gradient(120%_80%_at_0%_0%,#b994ff_0%,#8c52ff_40%,#3a1a8a_100%)] p-4 text-white ring-1 ring-white/15 transition duration-500 hover:-translate-y-1 sm:rounded-[1.6rem] sm:p-6"
            >
              <InstaIcon className="size-7 sm:size-9" />
              <span>
                <span className="block font-display text-[1.45rem] leading-[1.02] font-bold tracking-tight sm:text-[2rem]">
                  Ver todos os <span className="script font-normal">reels</span>
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/85 sm:mt-4 sm:text-sm">
                  {INSTAGRAM_HANDLE} <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </span>
            </a>
          </li>
        </ul>

        <div className="mt-2 flex items-center gap-4">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <div className="h-full rounded-full bg-gradient-to-r from-violet to-violet-light transition-[width] duration-150" style={{ width: `${12 + progress * 88}%` }} />
          </div>
          <p className="text-xs font-medium text-paper/45 lg:hidden">Deslize para ver mais</p>
        </div>
      </div>
    </section>
  )
}

function VideoModal({ reel, onClose }: { reel: Reel | null; onClose: () => void }) {
  return (
    <Modal
      open={!!reel}
      onCancel={onClose}
      footer={null}
      centered
      destroyOnHidden
      width="auto"
      title={null}
      closeIcon={<X className="size-6 text-white" aria-label="Fechar vídeo" />}
      classNames={{ container: 'p-0! bg-transparent! shadow-none!', close: 'top-[-44px]! end-0! hover:bg-white/10!' }}
      styles={{ mask: { backdropFilter: 'blur(10px)' } }}
    >
      {reel?.video && (
        <div className="mx-auto">
          <video
            src={reel.video}
            poster={reelImg(reel.id)}
            controls
            autoPlay
            playsInline
            className="mx-auto block h-[min(80svh,760px)] w-auto max-w-[92vw] rounded-[1.4rem] bg-black object-contain shadow-[0_40px_120px_-20px_rgba(140,82,255,.6)]"
          />
          <div className="mt-4 flex items-center justify-between gap-4 text-white">
            <p className="font-display text-lg font-semibold">{reel.title}</p>
            <a href={reel.url} {...EXT} className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-light hover:text-white">
              <InstaIcon className="size-4" /> Ver no Instagram
            </a>
          </div>
        </div>
      )}
    </Modal>
  )
}

/* ---------------- Ocasiões ---------------- */

const OCASIAO_ICONS = { cake: Cake, grad: GraduationCap, heart: Heart, camera: Camera, briefcase: Briefcase, rocket: Rocket, music: Music, hand: HandHeart, dumbbell: Dumbbell }

function Ocasioes() {
  return (
    <section id="eventos" className="relative overflow-hidden bg-paper py-24 text-night sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[34rem] rounded-full bg-violet/15 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          light
          kicker="Para quem"
          title={<>Do parabéns ao <span className="script pr-1 text-violet">lançamento</span></>}
          sub="Eventos, ensaios, casamentos, ações, treinos e muito mais: se é um momento que merece ser lembrado, merece um bom vídeo."
        />
        <ul className="mt-9 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-4 lg:grid-cols-3">
          {OCASIOES.map((o, i) => {
            const Icon = OCASIAO_ICONS[o.icon]
            return (
              <Reveal as="li" key={o.title} delay={((i % 3) + 1) as 1 | 2 | 3} className="[&:nth-child(9)]:col-span-2 lg:[&:nth-child(9)]:col-span-1">
                <div className="group flex h-full flex-col items-start gap-3 rounded-[1.1rem] bg-white p-4 ring-1 sm:flex-row sm:gap-4 sm:rounded-[1.4rem] sm:p-6 ring-night/6 transition duration-300 hover:-translate-y-1 hover:bg-night hover:shadow-[0_24px_60px_-24px_rgba(60,20,140,.55)] hover:ring-night">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-violet/12 sm:size-12 sm:rounded-2xl text-violet-dark transition group-hover:bg-violet group-hover:text-white">
                    <Icon className="size-[18px] sm:size-[22px]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[0.98rem] leading-tight font-bold tracking-tight transition group-hover:text-white sm:text-[1.2rem]">{o.title}</span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-night/60 sm:text-[14.5px] sm:leading-relaxed transition group-hover:text-paper/70">{o.text}</span>
                  </span>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Como funciona (linha do tempo de edição) ---------------- */

const WAVE = Array.from({ length: 110 }, (_, i) => 0.22 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 0.78)
const CLIP_BG = [
  'from-[#2c1d52] to-[#3b2670]',
  'from-[#35206a] to-[#462c8c]',
  'from-[#3f2385] to-[#5532ad]',
  'from-[#4a28a0] to-[#6339cc]',
]

function TrackLabel({ icon: Icon, children }: { icon: typeof Film; children: string }) {
  return (
    <span className="hidden w-16 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[.04] text-[11px] font-semibold text-paper/50 ring-1 ring-white/6 lg:flex" aria-hidden="true">
      <Icon className="size-4" /> {children}
    </span>
  )
}

function Processo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25)
  return (
    <section id="processo" className="relative bg-night py-16 sm:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Como funciona"
          title={<>Da conversa ao <span className="script text-glow pr-1">vídeo pronto</span></>}
          sub="Tudo combinado pelo WhatsApp, para o seu conteúdo sair do jeito que você imaginou."
        />

        <div
          ref={ref}
          data-in={inView ? '' : undefined}
          className="timeline relative mt-9 overflow-hidden rounded-[1.4rem] sm:mt-14 sm:rounded-[1.8rem] bg-night-2 ring-1 ring-white/8"
        >
          {/* Barra do editor */}
          <div className="flex items-center justify-between gap-4 border-b border-white/6 px-5 py-3.5 sm:px-6" aria-hidden="true">
            <span className="flex items-center gap-3">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-rec/80" />
                <span className="size-2.5 rounded-full bg-[#f5c451]/80" />
                <span className="size-2.5 rounded-full bg-[#3ddc84]/80" />
              </span>
              <span className="text-[13px] font-semibold text-paper/60">Projeto · o seu evento</span>
            </span>
            <span className="flex items-center gap-3 text-[12px] text-paper/45">
              <span className="hidden rounded-md bg-white/6 px-2 py-0.5 sm:inline">Vertical 9:16</span>
              <span className="font-mono text-paper/70 tabular-nums">00:01:00</span>
            </span>
          </div>

          <div className="relative p-3 sm:p-6">
            {/* Régua de tempo */}
            <div className="mb-3 hidden pl-[4.75rem] lg:block" aria-hidden="true">
              <div className="flex justify-between font-mono text-[11px] text-paper/35">
                {['0:00', '0:15', '0:30', '0:45', '1:00'].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="mt-1.5 h-2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.2)_0_1px,transparent_1px_12px)]" />
            </div>

            {/* Trilha de vídeo */}
            <div className="flex gap-3">
              <TrackLabel icon={Film}>Vídeo</TrackLabel>
              <ol className="grid flex-1 gap-2.5 lg:grid-cols-4 lg:gap-1.5">
                {STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    className={`clip relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-b ${CLIP_BG[i]} ring-1 ring-violet-light/25`}
                    style={{ '--i': i } as CSSProperties}
                  >
                    {/* Quadros do vídeo, como no editor */}
                    <img src={foto(`etapa-${i + 1}`)} alt="" loading="lazy" className="h-11 w-full object-cover object-left opacity-85 sm:h-[4.5rem]" />
                    <span className="absolute inset-y-0 left-0 w-1 bg-violet-light/70" aria-hidden="true" />
                    <span className="absolute inset-y-0 right-0 w-1 bg-violet-light/70" aria-hidden="true" />
                    <div className="flex flex-1 flex-col px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
                      <span className="flex items-baseline gap-3">
                        <span className="script text-[1.6rem] leading-none text-violet-light sm:text-[2.1rem]">0{i + 1}</span>
                        <h3 className="text-[1.1rem] leading-tight tracking-tight text-white sm:text-[1.35rem]">{s.title}</h3>
                      </span>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-paper/75 sm:mt-2.5 sm:text-[14.5px]">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Trilha de áudio */}
            <div className="mt-3 flex gap-3" aria-hidden="true">
              <TrackLabel icon={Music}>Áudio</TrackLabel>
              <div className="flex h-10 flex-1 items-center gap-[3px] overflow-hidden rounded-xl sm:h-14 bg-[#1f6b52]/20 px-3 ring-1 ring-[#3ddc84]/15">
                {WAVE.map((h, i) => (
                  <span key={i} className="wave w-full min-w-[2px] rounded-full bg-[#3ddc84]/65" style={{ height: `${h * 100}%`, '--w': i } as CSSProperties} />
                ))}
              </div>
            </div>

            {/* Agulha */}
            <div className="pointer-events-none absolute top-4 right-6 bottom-6 left-[6.25rem] hidden lg:block" aria-hidden="true">
              <div className="playhead absolute inset-y-0 w-0.5 -translate-x-1/2 bg-rec shadow-[0_0_12px_rgba(255,61,87,.7)]">
                <span className="absolute -top-1 left-1/2 h-4 w-3.5 -translate-x-1/2 rounded-b-[4px] bg-rec" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Sobre ---------------- */

const FACTS = [
  { icon: User, label: 'Me chamo', value: OWNER },
  { icon: Cake, label: 'Tenho', value: '20 anos' },
  { icon: Video, label: 'Faço', value: 'Storymaker & videomaker' },
  { icon: MapPin, label: 'Roraimense', value: 'Boa Vista · Roraima' },
]

function Sobre() {
  return (
    <section id="sobre" className="film-grain relative overflow-hidden bg-night-2 py-16 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-40 size-[34rem] rounded-full bg-violet/15 blur-[130px]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[14.5rem] sm:max-w-[22rem] lg:max-w-[25rem]">
          {/* Foto num pedaço de filme */}
          <div className="relative -rotate-3 rounded-[1.1rem] bg-[#16131f] px-5 py-3.5 sm:rounded-[1.4rem] sm:px-7 sm:py-5 shadow-[0_40px_100px_-30px_rgba(140,82,255,.55)] ring-1 ring-white/10">
            <span className="film-holes absolute inset-y-3 left-1.5 w-2.5 sm:left-2 sm:w-3.5 rounded-sm bg-white/12" aria-hidden="true" />
            <span className="film-holes absolute inset-y-3 right-1.5 w-2.5 sm:right-2 sm:w-3.5 rounded-sm bg-white/12" aria-hidden="true" />
            <img src={foto('jhenni')} alt={`${OWNER}, storymaker e videomaker`} width={540} height={920} loading="lazy" className="aspect-[540/800] w-full rounded-lg object-cover object-[50%_35%]" />
          </div>
          <p className="absolute -top-6 -right-8 rotate-[5deg] font-display text-[1.75rem] leading-none font-extrabold tracking-tight text-violet drop-shadow-[0_6px_0_rgba(0,0,0,.6)] sm:-right-10 sm:text-[3.2rem]">
            QUEM
            <br />
            SOU EU?
          </p>
          <Sparkles3 className="absolute -bottom-8 left-1/2 -translate-x-1/2" />
        </Reveal>

        <div>
          <SectionHeading kicker="Sobre mim" title={<>Prazer, eu sou a <span className="script text-glow pr-1">Jhennifer</span></>} />
          <Reveal delay={1}>
            <ul className="mt-7 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-3">
              {FACTS.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-2.5 rounded-xl bg-white/[.04] p-3 ring-1 ring-white/8 sm:gap-3.5 sm:rounded-2xl sm:p-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet/18 text-violet-light sm:size-11 sm:rounded-xl">
                    <Icon className="size-4 sm:size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-bold tracking-[0.18em] text-paper/45 uppercase sm:text-[11px]">{label}</span>
                    <span className="block text-[13px] leading-tight font-semibold text-white sm:text-base">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={2}>
            <blockquote className="mt-6 rounded-[1.3rem] border-2 border-violet/70 bg-violet/[.07] px-5 py-5 sm:mt-8 sm:rounded-[1.6rem] sm:px-7 sm:py-7">
              <p className="font-display text-[1.12rem] leading-snug font-semibold tracking-tight text-white sm:text-[1.7rem]">
                <span className="script mr-0.5 text-[1.3em] leading-none font-normal text-violet" aria-hidden="true">“</span>Transformo momentos em conteúdos que conectam,{' '}
                <span className="script font-normal text-violet-light">encantam e entregam qualidade.</span>
                <span className="script ml-0.5 text-[1.3em] leading-none font-normal text-violet" aria-hidden="true">”</span>
              </p>
            </blockquote>
            <p className="mt-5 text-[14.5px] leading-relaxed text-paper/65 sm:mt-6 sm:text-base">
              Porque existem momentos que merecem ser vividos, compartilhados e lembrados para sempre. Meu trabalho é dar vida a essas
              histórias através do audiovisual.
            </p>
            <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
              <Button type="primary" shape="round" size="large" href="#orcamento" icon={<ArrowRight className="size-[18px]" />} iconPlacement="end">
                Pedir Orçamento
              </Button>
              <Button shape="round" size="large" href={INSTAGRAM_URL} {...EXT} icon={<InstaIcon className="size-[18px]" />}>
                {INSTAGRAM_HANDLE}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Perguntas frequentes ---------------- */

function Faq() {
  return (
    <section id="duvidas" className="bg-night py-16 sm:py-32">
      <div className="container-x grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
        <div>
          <SectionHeading kicker="Dúvidas" title={<>Antes de <span className="script text-glow pr-1">gravar</span></>} sub="O básico sobre como funciona. Ficou alguma dúvida? Chama no WhatsApp." />
          <Reveal delay={1} className="mt-8">
            <Button shape="round" size="large" href={waLink()} {...EXT} icon={<WhatsIcon className="size-[18px]" />} className="border-0 bg-[#25D366] font-bold text-white hover:bg-[#1fbd59]! hover:text-white!">
              Chamar no WhatsApp
            </Button>
          </Reveal>
        </div>
        <Reveal delay={1}>
          <Collapse
            accordion
            ghost
            size="large"
            defaultActiveKey={['0']}
            expandIconPlacement="end"
            expandIcon={({ isActive }) => (
              <span className={`grid size-8 place-items-center rounded-full transition ${isActive ? 'rotate-180 bg-violet text-white' : 'bg-white/8 text-paper'}`}>
                <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            )}
            className="border-t border-white/10 [&_.ant-collapse-item]:border-b! [&_.ant-collapse-item]:border-white/10!"
            items={FAQ.map((f, i) => ({
              key: String(i),
              label: <span className="font-display text-[1rem] font-semibold tracking-tight text-white sm:text-[1.25rem]">{f.q}</span>,
              children: <p className="max-w-2xl text-[14.5px] leading-relaxed text-paper/65 sm:text-base">{f.a}</p>,
            }))}
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Contato ---------------- */

const STRIP = ['formanda', 'sarah-21', 'formatura-marina', 'arraial', 'acao-fono', 'bastidores']

function Contato() {
  return (
    <section id="contato" className="film-grain relative overflow-hidden bg-night-2 py-16 sm:py-32">
      {/* Tira de reels ao fundo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 -rotate-6 justify-center gap-4 opacity-[.13]">
        {[...STRIP, ...STRIP].map((id, i) => (
          <img key={i} src={reelImg(id)} alt="" className="w-44 shrink-0 rounded-2xl" />
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(140,82,255,.22),transparent_70%)]" />

      <div className="container-x relative text-center">
        <Reveal>
          <p className="kicker flex items-center justify-center gap-3 text-violet-light">
            <span className="size-2 rounded-full bg-rec" aria-hidden="true" /> Contato
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl text-[2.4rem] leading-[.95] text-white sm:mt-5 sm:text-[5rem] lg:text-[6.2rem]">
            Vamos criar <span className="script text-glow pr-2">juntos?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-paper/70 sm:mt-6 sm:text-lg">
            Seu próximo evento, projeto e conteúdo merece criatividade, estratégia e um olhar especial.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-2.5 sm:mt-10 sm:flex-row sm:gap-3">
            <Button shape="round" size="large" href={waLink()} {...EXT} icon={<WhatsIcon className="size-5" />} className="h-12 border-0 bg-[#25D366] px-8 text-[15px] font-bold text-white shadow-lg sm:h-14 sm:text-base shadow-[#25D366]/25 hover:bg-[#1fbd59]! hover:text-white!">
              Chamar no WhatsApp
            </Button>
            <Button shape="round" size="large" href={INSTAGRAM_URL} {...EXT} icon={<InstaIcon className="size-5" />} className="h-12 px-8 text-[15px] font-semibold sm:h-14 sm:text-base">
              Seguir no Instagram
            </Button>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-2 text-left sm:mt-16 sm:grid-cols-3 sm:gap-3">
            {[
              { icon: <WhatsIcon className="size-5" />, bg: 'bg-[#25D366]', label: 'WhatsApp', value: PHONE_DISPLAY, href: waLink() },
              { icon: <InstaIcon className="size-5" />, bg: IG_GRADIENT, label: 'Instagram', value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL },
              { icon: <MapPin className="size-5" aria-hidden="true" />, bg: 'bg-violet', label: 'Atendimento', value: `${CITY} · vou até o seu evento` },
            ].map((c) => {
              const body = (
                <>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-white sm:size-11 ${c.bg}`}>{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold tracking-[0.2em] text-paper/45 uppercase">{c.label}</span>
                    <span className="block font-semibold text-white">{c.value}</span>
                  </span>
                  {c.href && <ArrowUpRight className="ml-auto size-4 shrink-0 text-paper/40 transition group-hover:text-white" aria-hidden="true" />}
                </>
              )
              const cls = 'group flex h-full items-center gap-3 rounded-2xl bg-night/70 p-3 sm:gap-3.5 sm:p-4 ring-1 ring-white/10 backdrop-blur-md transition'
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} {...EXT} className={`${cls} hover:-translate-y-0.5 hover:ring-violet/60`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="border-t border-white/8 bg-night pt-12 pb-24 text-paper/65 sm:pt-16 lg:pb-12">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-b border-white/8 pb-10 sm:gap-10 sm:pb-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo size="lg" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed">
              {OWNER}: storymaker, videomaker mobile e editora de conteúdos em {CITY}.
            </p>
            <div className="mt-6 flex gap-2">
              <a href={waLink()} {...EXT} aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#25D366] hover:bg-[#25D366]">
                <WhatsIcon className="size-[18px]" />
              </a>
              <a href={INSTAGRAM_URL} {...EXT} aria-label={`Instagram ${INSTAGRAM_HANDLE}`} className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-violet hover:bg-violet">
                <InstaIcon className="size-[18px]" />
              </a>
            </div>
          </div>
          <div>
            <h2 className="kicker font-sans text-[0.68rem] text-violet-light">Serviços</h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              {['Storymaker', 'Videomaker mobile', 'Editora de conteúdos', 'Cobertura de eventos', 'Conteúdo para marcas'].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="kicker font-sans text-[0.68rem] text-violet-light">Contato</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={waLink()} {...EXT} className="inline-flex items-center gap-2 hover:text-white">
                  <WhatsIcon className="size-4" /> WhatsApp {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} {...EXT} className="inline-flex items-center gap-2 hover:text-white">
                  <InstaIcon className="size-4" /> Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" /> {CITY}
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-8 text-xs text-paper/45 sm:flex-row sm:justify-between">
          <p>© {YEAR} {BUSINESS} · {CITY}</p>
          <p>
            Site desenvolvido por{' '}
            <a href="https://www.linkedin.com/in/ghabriel-elias/" target="_blank" rel="noopener noreferrer" className="font-semibold text-paper/70 underline-offset-4 hover:text-violet-light hover:underline">
              Ghabriel Elias
            </a>{' '}
            · Projeto de extensão UniSantacruz
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- Botões flutuantes ---------------- */

function FloatingActions() {
  return (
    <FloatButton.Group shape="circle" style={{ insetInlineEnd: 16, bottom: 'max(16px, env(safe-area-inset-bottom))' }}>
      <FloatButton
        href={INSTAGRAM_URL}
        target="_blank"
        type="primary"
        icon={<InstaIcon className="size-5 text-white" />}
        tooltip={{ title: `Instagram ${INSTAGRAM_HANDLE}`, placement: 'left' }}
        aria-label="Instagram"
        className={`border-0 bg-transparent bg-origin-border ${IG_GRADIENT} shadow-lg shadow-black/40 hover:brightness-110 max-sm:hidden`}
      />
      <FloatButton
        href={waLink()}
        target="_blank"
        type="primary"
        icon={<WhatsIcon className="size-5 text-white" />}
        tooltip={{ title: 'Falar no WhatsApp', placement: 'left' }}
        aria-label="Falar no WhatsApp"
        className="bg-[#25D366] shadow-lg shadow-black/40 hover:bg-[#1fbd59]"
      />
    </FloatButton.Group>
  )
}

/* ---------------- App ---------------- */

export default function App() {
  const [playing, setPlaying] = useState<Reel | null>(null)
  const openMain = () => setPlaying(REELS[0])
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-night">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero onPlay={openMain} />
        <Marquee />
        <Servicos />
        <Reels onPlay={setPlaying} />
        <Ocasioes />
        <Processo />
        <Sobre />
        <Faq />
        <ConfigProvider theme={lightTheme}>
          <Orcamento />
        </ConfigProvider>
        <Contato />
      </main>
      <Footer />
      <FloatingActions />
      <VideoModal reel={playing} onClose={() => setPlaying(null)} />
    </>
  )
}
