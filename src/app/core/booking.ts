import type { Service } from '../models/studio';
export const formatPrice = (value: number): string => new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'}).format(value).replace(/\u00a0/g,' ');
export function serviceMessage(service: Service): string {
  return 'Oi, vi seu catálogo e tenho interesse em "' + service.name + '", no valor de ' + formatPrice(service.price) + '.';
}
export function whatsappLink(phone: string, message: string): string {
  const digits = phone.replace(/\D/g,'');
  if (!/^[1-9]\d{7,14}$/.test(digits)) throw new Error('Configure um telefone internacional válido.');
  return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message);
}
