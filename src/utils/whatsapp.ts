import { DATE_FORMAT, WA_GREETING, WA_NUMBER } from "@/constants";
import type { QuoteValues } from "@/types";

export function waLink(text: string = WA_GREETING) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildQuoteMessage(values: QuoteValues) {
  const location = values.location?.trim();
  const message = values.message?.trim();

  return [
    WA_GREETING,
    "",
    `*Nome:* ${values.name.trim()}`,
    `*Serviço:* ${values.service}`,
    `*Evento:* ${values.event}`,
    values.date ? `*Data:* ${values.date.format(DATE_FORMAT)}` : null,
    location ? `*Local:* ${location}` : null,
    message ? `\n${message}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export function openInNewTab(url: string) {
  const newWindow = window.open(url, "_blank");
  if (newWindow) {
    newWindow.opener = null;
    return;
  }
  window.location.href = url;
}
