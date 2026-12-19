import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

export function WhatsIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.8.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  )
}

export function InstaIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Marca JN: monograma em itálico dentro de um anel aberto + nome. */
export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const big = size === 'lg'
  return (
    <span className={`inline-flex items-center leading-none ${big ? 'gap-3.5' : 'gap-3'}`}>
      <span className={`relative grid shrink-0 place-items-center rounded-full ${big ? 'size-14' : 'size-11'}`}>
        <svg viewBox="0 0 48 48" className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <linearGradient id="jn-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ddd0ff" />
              <stop offset="1" stopColor="#8c52ff" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="22" fill="none" stroke="url(#jn-ring)" strokeWidth="1.4" strokeDasharray="118 20" strokeLinecap="round" transform="rotate(-62 24 24)" />
        </svg>
        <span className={`script relative -mt-0.5 text-white ${big ? 'text-[1.9rem]' : 'text-[1.5rem]'}`}>JN</span>
      </span>
      <span className="flex flex-col">
        <span className={`font-display font-bold tracking-[0.2em] text-white ${big ? 'text-[1.15rem]' : 'text-[0.95rem]'}`}>MOTION MAKER</span>
        <span className={`mt-1 font-sans font-semibold tracking-[0.24em] text-violet-light ${big ? 'text-[0.62rem]' : 'text-[0.52rem]'}`}>STORYMAKER · VIDEOMAKER</span>
      </span>
    </span>
  )
}

/** Estrelinhas de brilho, como nos posts da JN. */
export function Sparkles3({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex gap-2 text-spark ${className}`} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-3.5 fill-current">
          <path d="M10 0c.7 5.4 4.6 9.3 10 10-5.4.7-9.3 4.6-10 10-.7-5.4-4.6-9.3-10-10C5.4 9.3 9.3 5.4 10 0z" />
        </svg>
      ))}
    </span>
  )
}

/** Revela o conteúdo com fade suave quando entra na tela. */
export function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
}: {
  as?: ElementType
  className?: string
  delay?: 0 | 1 | 2 | 3
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute('data-in', '')
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${delay ? `reveal-delay-${delay}` : ''} ${className}`}>
      {children}
    </Tag>
  )
}

export function SectionHeading({
  kicker,
  title,
  sub,
  light = false,
  align = 'left',
}: {
  kicker: string
  title: ReactNode
  sub?: ReactNode
  /** Seção clara (fundo papel). */
  light?: boolean
  align?: 'left' | 'center'
}) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`kicker flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${light ? 'text-violet-dark' : 'text-violet-light'}`}>
        <span className={`relative grid size-2 place-items-center`} aria-hidden="true">
          <span className="size-2 rounded-full bg-rec" />
        </span>
        {kicker}
      </p>
      <h2 className={`mt-3 text-[1.85rem] leading-[1.04] sm:mt-4 sm:text-[3.4rem] ${light ? 'text-night' : 'text-white'}`}>{title}</h2>
      {sub && <p className={`mt-3.5 text-[15px] leading-relaxed sm:mt-5 sm:text-lg ${light ? 'text-night/70' : 'text-paper/65'}`}>{sub}</p>}
    </Reveal>
  )
}
