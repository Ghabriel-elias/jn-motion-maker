/* Conteúdo do site: textos tirados do Instagram @jnmotionmaker. */

export const BUSINESS = 'JN Motion Maker'
export const OWNER = 'Jhennifer Brasil'
export const PHONE_DISPLAY = '(95) 99141-7927'
export const PHONE_TEL = '+5595991417927'
export const WA_NUMBER = '5595991417927'
export const INSTAGRAM_HANDLE = '@jnmotionmaker'
export const INSTAGRAM_URL = 'https://www.instagram.com/jnmotionmaker/'
export const CITY = 'Boa Vista-RR'

export const WA_GREETING = 'Olá, Jhennifer! Vim pelo site e gostaria de um orçamento.'

export const waLink = (text: string = WA_GREETING) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

/* ---------- imagens ---------- */

const reelImgs = import.meta.glob<string>('./assets/reels/*.jpg', { eager: true, import: 'default' })
const fotoImgs = import.meta.glob<string>('./assets/fotos/*.jpg', { eager: true, import: 'default' })
export const reelImg = (id: string) => reelImgs[`./assets/reels/${id}.jpg`]
export const foto = (id: string) => fotoImgs[`./assets/fotos/${id}.jpg`]

/* ---------- reels ---------- */

export type Reel = {
  id: string
  title: string
  tag: string
  alt: string
  /** Link do reel no Instagram. */
  url: string
  /** Vídeo hospedado no site (toca aqui mesmo). */
  video?: string
}

const ig = (code: string) => `https://www.instagram.com/reel/${code}/`

export const REELS: Reel[] = [
  { id: 'formatura-marina', title: 'Marina Farmacêutica', tag: 'Formatura', alt: 'Formanda de beca e capelo comemorando a colação de grau', url: ig('DhERiQVy29P'), video: '/videos/formatura.mp4' },
  { id: 'sarah-21', title: 'Sarah Hadassa 21', tag: 'Aniversário', alt: 'Aniversariante tirando selfie em frente ao letreiro neon', url: ig('DgTfsQ9AMP7') },
  { id: 'formanda', title: 'Formanda Farmacêutica 2026', tag: 'Formatura', alt: 'Formanda sorrindo de beca em foto preto e branco', url: ig('Dg3WGq-SNIC') },
  { id: 'bastidores', title: 'A cada vídeo, uma satisfação', tag: 'Bastidores', alt: 'Ring light com celular montado para gravação', url: ig('Dfz09pJgJ73') },
  { id: 'arraial', title: '1º Arraial Beneficente', tag: 'Ação social', alt: 'Logo neon da Associação Casa Lázaro', url: ig('DZTluGqxiz1') },
  { id: 'acao-fono', title: 'Ação de Fonoaudiologia', tag: 'Ação social', alt: 'Casal de idosos sorrindo com folhetos de uma ação de saúde', url: ig('DZaSOMgRBRm') },
  { id: 'aniversario', title: 'Gael & Ravi, 5 anos', tag: 'Festa infantil', alt: 'Mesa de bolo com tema de super-heróis', url: ig('DckWmvmxabW') },
  { id: 'familia', title: 'Domingo em família', tag: 'Família', alt: 'Família reunida em volta da piscina', url: ig('Deptwd2gYVD') },
]

/* ---------- serviços (post "Conheça meus serviços") ---------- */

export type Service = { id: string; title: string; script: string; format: string; text: string; points: string[]; img: string }

export const SERVICES: Service[] = [
  {
    id: 'storymaker',
    title: 'Story',
    script: 'maker',
    format: 'Stories · tempo real',
    text: 'Enquanto tudo acontece, produzo conteúdos para stories e redes sociais, mostrando a experiência do seu evento de forma autêntica e envolvente.',
    points: ['Cobertura em tempo real', 'Você curte o evento sem se preocupar com o celular'],
    img: 'collage',
  },
  {
    id: 'videomaker',
    title: 'Videomaker',
    script: 'mobile',
    format: 'Reels · 9:16',
    text: 'Vídeos estratégicos e emocionantes para marcas, pessoas e momentos especiais. Da gravação à edição, cada conteúdo é pensado para transmitir sensações e contar histórias.',
    points: ['Gravação e edição', 'Feito para as redes sociais'],
    img: 'videomaker',
  },
  {
    id: 'editora',
    title: 'Editora de',
    script: 'conteúdos',
    format: 'Edição · conteúdo',
    text: 'Transformo ideias em conteúdos criativos, estratégicos e envolventes, que comunicam, conectam e valorizam a identidade da sua marca ou do seu perfil.',
    points: ['Da organização à edição', 'Presença digital mais interessante'],
    img: 'editora',
  },
]

/* ---------- para quem (bio + "Ideal para") ---------- */

export const OCASIOES = [
  { icon: 'cake', title: 'Aniversários e 15 anos', text: 'Do parabéns à valsa, com os detalhes da decoração.' },
  { icon: 'grad', title: 'Formaturas', text: 'Colação, baile e a emoção de cada formando.' },
  { icon: 'heart', title: 'Casamentos', text: 'Making of, cerimônia e festa em stories e reels.' },
  { icon: 'camera', title: 'Ensaios', text: 'Vídeos para acompanhar o seu ensaio de fotos.' },
  { icon: 'briefcase', title: 'Eventos corporativos', text: 'Cobertura para empresas, equipes e convenções.' },
  { icon: 'rocket', title: 'Lançamentos e inaugurações', text: 'Conteúdo para marcas, produtos e novos espaços.' },
  { icon: 'music', title: 'Shows e festivais', text: 'A energia do palco e do público em tempo real.' },
  { icon: 'hand', title: 'Ações sociais', text: 'Registro de ações beneficentes e de saúde.' },
  { icon: 'dumbbell', title: 'Treinos', text: 'Conteúdo para personal, academias e atletas.' },
] as const

/* ---------- como funciona ---------- */

export const STEPS = [
  { title: 'Conversa', text: 'Você me chama no WhatsApp e conta a data, o local e o tipo de evento ou de conteúdo.' },
  { title: 'Planejamento', text: 'Combinamos os momentos que não podem faltar e o formato: cobertura ao vivo, vídeos curtos ou os dois.' },
  { title: 'Gravação', text: 'No dia, eu registro tudo pelo celular e publico a cobertura nas redes em tempo real.' },
  { title: 'Edição e entrega', text: 'Cortes, trilha sonora e cor para entregar vídeos prontos para publicar.' },
]

/* ---------- formulário ---------- */

export const SERVICE_OPTIONS = ['Storymaker', 'Videomaker mobile', 'Edição de conteúdo', 'Ainda não sei']

export const EVENT_OPTIONS = [
  'Aniversário',
  '15 anos',
  'Formatura',
  'Casamento',
  'Ensaio',
  'Evento corporativo',
  'Lançamento / inauguração',
  'Show / festival',
  'Ação social',
  'Conteúdo para marca / perfil',
  'Outro',
]

export type QuoteValues = { servico: string; evento: string; nome: string; data?: { format: (f: string) => string } | null; local?: string; mensagem?: string }

export function buildQuoteMessage(v: QuoteValues) {
  return [
    WA_GREETING,
    '',
    `*Nome:* ${v.nome.trim()}`,
    `*Serviço:* ${v.servico}`,
    `*Evento:* ${v.evento}`,
    v.data ? `*Data:* ${v.data.format('DD/MM/YYYY')}` : null,
    v.local?.trim() ? `*Local:* ${v.local.trim()}` : null,
    v.mensagem?.trim() ? `\n${v.mensagem.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

/* ---------- perguntas frequentes ---------- */

export const FAQ = [
  {
    q: 'Como faço para pedir um orçamento?',
    a: `Preencha o formulário desta página ou chame direto no WhatsApp ${PHONE_DISPLAY}. Conte a data, o local e o tipo de evento ou conteúdo que você quer.`,
  },
  {
    q: 'O que faz uma storymaker?',
    a: 'Registra o seu evento em tempo real e produz os stories e conteúdos para as redes enquanto tudo acontece. Assim você aproveita o momento sem se preocupar com o celular.',
  },
  {
    q: 'Os vídeos são gravados com celular?',
    a: 'Sim. O trabalho de videomaker mobile é pensado para as redes sociais: vídeos verticais, dinâmicos e prontos para postar no Instagram, TikTok e WhatsApp.',
  },
  {
    q: 'Você atende empresas e marcas?',
    a: 'Sim: eventos corporativos, lançamentos de marcas e produtos, inaugurações e criação de conteúdo para perfis comerciais.',
  },
  {
    q: 'Preciso reservar a data com antecedência?',
    a: 'Quanto antes, melhor: a agenda é organizada por data. Chame no WhatsApp para confirmar se o seu dia está livre.',
  },
]
