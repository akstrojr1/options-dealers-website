import Anthropic from '@anthropic-ai/sdk';
import type { LeadData } from '@/types/lead';
import { FINANCIAMIENTO_OPTIONS } from '@/types/lead';

const client = new Anthropic();

export async function enrichLead(lead: LeadData): Promise<string> {
  const finLabel =
    FINANCIAMIENTO_OPTIONS.find((o) => o.value === lead.financiamiento)?.label ?? 'No especificado';

  const prompt = `Eres un asistente de ventas para Options Dealers, un dealer de autos usados en Ponce, Puerto Rico.
Un cliente acaba de enviar una consulta. Resume en UNA sola oración concisa (máximo 20 palabras) cuál es el interés principal del cliente para que el asesor pueda responder rápido.

Datos del cliente:
- Nombre: ${lead.nombre}
- Teléfono: ${lead.telefono}
- Vehículo de interés: ${lead.vehiculo || 'No especificado'}
- Financiamiento: ${finLabel}
- Mensaje: ${lead.mensaje || 'Sin mensaje adicional'}

Responde SOLO con la oración resumen, sin saludo ni explicación adicional.`;

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 80,
    messages: [{ role: 'user', content: prompt }],
  });

  const block = message.content[0];
  return block.type === 'text' ? block.text.trim() : '';
}
