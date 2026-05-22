import type { LeadData } from '@/types/lead';
import { FINANCIAMIENTO_OPTIONS } from '@/types/lead';

// Falls back to the known business number if the env var isn't set
const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '17879130101';

export function buildWhatsAppMessage(lead: LeadData, aiSummary?: string): string {
  const finLabel =
    FINANCIAMIENTO_OPTIONS.find((o) => o.value === lead.financiamiento)?.label ?? lead.financiamiento;

  const lines = [
    `Hola, soy *${lead.nombre}*.`,
    `📞 ${lead.telefono}${lead.email ? ` · ${lead.email}` : ''}`,
    lead.vehiculo ? `🚗 Me interesa: *${lead.vehiculo}*` : null,
    lead.financiamiento ? `💳 Financiamiento: ${finLabel}` : null,
    lead.mensaje ? `💬 ${lead.mensaje}` : null,
    aiSummary ? `\n_${aiSummary}_` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return lines;
}

export function sendToWhatsApp(lead: LeadData, aiSummary?: string): void {
  const text = buildWhatsAppMessage(lead, aiSummary);
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
