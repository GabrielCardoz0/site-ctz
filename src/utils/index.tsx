import { infos } from "./infos";

export function classNames(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const DEFAULT_WHATSAPP_MESSAGE = "Olá, eu gostaria de saber mais sobre os serviços!";

export function whatsappLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${infos.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const instagramLink = `https://www.instagram.com/${infos.instagram}/`;
export const facebookLink = `https://www.facebook.com/${infos.facebook}`;
