import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { appConfig } from "./config";

export function currency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function percent(value: number) {
  return `${Math.round(value)}%`;
}

export function shortDate(value?: string) {
  if (!value) return "-";
  return format(parseISO(value), "dd/MM/yyyy", { locale: ptBR });
}

export function whatsappUrl(whatsapp: string, name: string) {
  const phone = whatsapp.replace(/\D/g, "");
  const normalized = phone.startsWith(appConfig.defaultCountryCode) ? phone : `${appConfig.defaultCountryCode}${phone}`;
  const message = appConfig.whatsappAbsenceMessage.replace("[nome]", name);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
