import type { FaqItem, Occasion, Reel, Service, Step } from "@/types";

import { PHONE_DISPLAY } from "./business";

function instagramReel(code: string) {
  return `https://www.instagram.com/reel/${code}/`;
}

export const REELS: Reel[] = [
  {
    id: "formatura-marina",
    title: "Marina Farmacêutica",
    tag: "Formatura",
    alt: "Formanda de beca e capelo comemorando a colação de grau",
    url: instagramReel("DhERiQVy29P"),
    video: "/videos/formatura.mp4",
  },
  {
    id: "sarah-21",
    title: "Sarah Hadassa 21",
    tag: "Aniversário",
    alt: "Aniversariante tirando selfie em frente ao letreiro neon",
    url: instagramReel("DgTfsQ9AMP7"),
  },
  {
    id: "formanda",
    title: "Formanda Farmacêutica 2026",
    tag: "Formatura",
    alt: "Formanda sorrindo de beca em foto preto e branco",
    url: instagramReel("Dg3WGq-SNIC"),
  },
  {
    id: "bastidores",
    title: "A cada vídeo, uma satisfação",
    tag: "Bastidores",
    alt: "Ring light com celular montado para gravação",
    url: instagramReel("Dfz09pJgJ73"),
  },
  {
    id: "arraial",
    title: "1º Arraial Beneficente",
    tag: "Ação social",
    alt: "Logo neon da Associação Casa Lázaro",
    url: instagramReel("DZTluGqxiz1"),
  },
  {
    id: "acao-fono",
    title: "Ação de Fonoaudiologia",
    tag: "Ação social",
    alt: "Casal de idosos sorrindo com folhetos de uma ação de saúde",
    url: instagramReel("DZaSOMgRBRm"),
  },
  {
    id: "aniversario",
    title: "Gael & Ravi, 5 anos",
    tag: "Festa infantil",
    alt: "Mesa de bolo com tema de super-heróis",
    url: instagramReel("DckWmvmxabW"),
  },
  {
    id: "familia",
    title: "Domingo em família",
    tag: "Família",
    alt: "Família reunida em volta da piscina",
    url: instagramReel("Deptwd2gYVD"),
  },
];

export const HERO_FLOATING_REELS = { left: "sarah-21", right: "formanda" } as const;

export const CONTACT_STRIP_REELS = [
  "formanda",
  "sarah-21",
  "formatura-marina",
  "arraial",
  "acao-fono",
  "bastidores",
];

export const SERVICES: Service[] = [
  {
    id: "storymaker",
    title: "Story",
    script: "maker",
    format: "Stories · tempo real",
    text: "Enquanto tudo acontece, produzo conteúdos para stories e redes sociais, mostrando a experiência do seu evento de forma autêntica e envolvente.",
    points: ["Cobertura em tempo real", "Você curte o evento sem se preocupar com o celular"],
    image: "collage",
  },
  {
    id: "videomaker",
    title: "Videomaker",
    script: "mobile",
    format: "Reels · 9:16",
    text: "Vídeos estratégicos e emocionantes para marcas, pessoas e momentos especiais. Da gravação à edição, cada conteúdo é pensado para transmitir sensações e contar histórias.",
    points: ["Gravação e edição", "Feito para as redes sociais"],
    image: "videomaker",
  },
  {
    id: "editora",
    title: "Editora de",
    script: "conteúdos",
    format: "Edição · conteúdo",
    text: "Transformo ideias em conteúdos criativos, estratégicos e envolventes, que comunicam, conectam e valorizam a identidade da sua marca ou do seu perfil.",
    points: ["Da organização à edição", "Presença digital mais interessante"],
    image: "editora",
  },
];

export const OCCASIONS: Occasion[] = [
  {
    icon: "cake",
    title: "Aniversários e 15 anos",
    text: "Do parabéns à valsa, com os detalhes da decoração.",
  },
  {
    icon: "graduation",
    title: "Formaturas",
    text: "Colação, baile e a emoção de cada formando.",
  },
  {
    icon: "heart",
    title: "Casamentos",
    text: "Making of, cerimônia e festa em stories e reels.",
  },
  { icon: "camera", title: "Ensaios", text: "Vídeos para acompanhar o seu ensaio de fotos." },
  {
    icon: "briefcase",
    title: "Eventos corporativos",
    text: "Cobertura para empresas, equipes e convenções.",
  },
  {
    icon: "rocket",
    title: "Lançamentos e inaugurações",
    text: "Conteúdo para marcas, produtos e novos espaços.",
  },
  {
    icon: "music",
    title: "Shows e festivais",
    text: "A energia do palco e do público em tempo real.",
  },
  { icon: "hand", title: "Ações sociais", text: "Registro de ações beneficentes e de saúde." },
  { icon: "dumbbell", title: "Treinos", text: "Conteúdo para personal, academias e atletas." },
];

export const STEPS: Step[] = [
  {
    title: "Conversa",
    text: "Você me chama no WhatsApp e conta a data, o local e o tipo de evento ou de conteúdo.",
  },
  {
    title: "Planejamento",
    text: "Combinamos os momentos que não podem faltar e o formato: cobertura ao vivo, vídeos curtos ou os dois.",
  },
  {
    title: "Gravação",
    text: "No dia, eu registro tudo pelo celular e publico a cobertura nas redes em tempo real.",
  },
  {
    title: "Edição e entrega",
    text: "Cortes, trilha sonora e cor para entregar vídeos prontos para publicar.",
  },
];

export const FAQ: FaqItem[] = [
  {
    question: "Como faço para pedir um orçamento?",
    answer: `Preencha o formulário desta página ou chame direto no WhatsApp ${PHONE_DISPLAY}. Conte a data, o local e o tipo de evento ou conteúdo que você quer.`,
  },
  {
    question: "O que faz uma storymaker?",
    answer:
      "Registra o seu evento em tempo real e produz os stories e conteúdos para as redes enquanto tudo acontece. Assim você aproveita o momento sem se preocupar com o celular.",
  },
  {
    question: "Os vídeos são gravados com celular?",
    answer:
      "Sim. O trabalho de videomaker mobile é pensado para as redes sociais: vídeos verticais, dinâmicos e prontos para postar no Instagram, TikTok e WhatsApp.",
  },
  {
    question: "Você atende empresas e marcas?",
    answer:
      "Sim: eventos corporativos, lançamentos de marcas e produtos, inaugurações e criação de conteúdo para perfis comerciais.",
  },
  {
    question: "Preciso reservar a data com antecedência?",
    answer:
      "Quanto antes, melhor: a agenda é organizada por data. Chame no WhatsApp para confirmar se o seu dia está livre.",
  },
];

export const MARQUEE_WORDS = [
  "Storymaker",
  "Videomaker mobile",
  "Editora de conteúdos",
  "Formaturas",
  "Casamentos",
  "Aniversários",
  "Eventos corporativos",
  "Ensaios",
];

export const FOOTER_SERVICES = [
  "Storymaker",
  "Videomaker mobile",
  "Editora de conteúdos",
  "Cobertura de eventos",
  "Conteúdo para marcas",
];
