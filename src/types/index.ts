import type { Dayjs } from "dayjs";

export type Reel = {
  id: string;
  title: string;
  tag: string;
  alt: string;
  url: string;
  video?: string;
};

export type Service = {
  id: string;
  title: string;
  script: string;
  format: string;
  text: string;
  points: string[];
  image: string;
};

export type OccasionIcon =
  | "cake"
  | "graduation"
  | "heart"
  | "camera"
  | "briefcase"
  | "rocket"
  | "music"
  | "hand"
  | "dumbbell";

export type Occasion = {
  icon: OccasionIcon;
  title: string;
  text: string;
};

export type Step = {
  title: string;
  text: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type QuoteValues = {
  service: string;
  event: string;
  name: string;
  date?: Dayjs | null;
  location?: string;
  message?: string;
};
