'use client';

import { useState, FormEvent } from 'react';
import { sendToWhatsApp } from '@/lib/whatsapp';
import { FINANCIAMIENTO_OPTIONS } from '@/types/lead';
import type { LeadData } from '@/types/lead';

interface LeadFormProps {
  vehicles: string[];
  onSuccess?: () => void;
  compact?: boolean;
}

const EMPTY: LeadData = {
  nombre: '',
  telefono: '',
  email: '',
  vehiculo: '',
  financiamiento: '',
  mensaje: '',
};

export default function LeadForm({ vehicles, onSuccess, compact = false }: LeadFormProps) {
  const [form, setForm]       = useState<LeadData>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  function set(field: keyof LeadData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.nombre.trim() || !form.telefono.trim()) {
      setError('Nombre y teléfono son requeridos.');
      return;
    }
    setError('');
    setLoading(true);

    let aiSummary = '';
    try {
      const res = await fetch('/api/lead-enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const data = await res.json();
        aiSummary = data.summary ?? '';
      }
    } catch {
      // Non-critical — proceed without AI enrichment
    }

    sendToWhatsApp(form, aiSummary);
    setLoading(false);
    setForm(EMPTY);
    onSuccess?.();
  }

  const inputCls =
    'w-full border border-[var(--od-silver)] rounded-xl px-4 py-3 text-sm focus:border-[var(--od-red)] focus:outline-none focus:ring-2 focus:ring-[var(--od-red)]/20 bg-white transition';

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className={compact ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
        {/* Nombre */}
        <div>
          <label htmlFor="lf-nombre" className="block text-xs font-semibold text-[var(--od-black)] mb-1.5">
            Nombre *
          </label>
          <input
            id="lf-nombre"
            type="text"
            required
            autoComplete="name"
            placeholder="Tu nombre completo"
            value={form.nombre}
            onChange={(e) => set('nombre', e.target.value)}
            className={inputCls}
          />
        </div>

        {/* Teléfono */}
        <div>
          <label htmlFor="lf-telefono" className="block text-xs font-semibold text-[var(--od-black)] mb-1.5">
            Teléfono *
          </label>
          <input
            id="lf-telefono"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(787) 000-0000"
            value={form.telefono}
            onChange={(e) => set('telefono', e.target.value)}
            className={inputCls}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="lf-email" className="block text-xs font-semibold text-[var(--od-black)] mb-1.5">
            Email
          </label>
          <input
            id="lf-email"
            type="email"
            autoComplete="email"
            placeholder="tu@email.com"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            className={inputCls}
          />
        </div>

        {/* Financiamiento */}
        <div>
          <label htmlFor="lf-fin" className="block text-xs font-semibold text-[var(--od-black)] mb-1.5">
            Financiamiento
          </label>
          <select
            id="lf-fin"
            value={form.financiamiento}
            onChange={(e) => set('financiamiento', e.target.value)}
            className={`${inputCls} appearance-none cursor-pointer`}
          >
            <option value="">Selecciona una opción</option>
            {FINANCIAMIENTO_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Vehículo */}
      <div>
        <label htmlFor="lf-vehiculo" className="block text-xs font-semibold text-[var(--od-black)] mb-1.5">
          Vehículo de interés
        </label>
        <select
          id="lf-vehiculo"
          value={form.vehiculo}
          onChange={(e) => set('vehiculo', e.target.value)}
          className={`${inputCls} appearance-none cursor-pointer`}
        >
          <option value="">Selecciona un vehículo (opcional)</option>
          {vehicles.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
          <option value="Otro / Aún no sé">Otro / Aún no sé</option>
        </select>
      </div>

      {/* Mensaje */}
      {!compact && (
        <div>
          <label htmlFor="lf-mensaje" className="block text-xs font-semibold text-[var(--od-black)] mb-1.5">
            Mensaje adicional
          </label>
          <textarea
            id="lf-mensaje"
            rows={3}
            placeholder="Cuéntanos qué buscas, tu presupuesto, o cualquier pregunta..."
            value={form.mensaje}
            onChange={(e) => set('mensaje', e.target.value)}
            className={`${inputCls} resize-none`}
          />
        </div>
      )}

      {error && <p className="text-[var(--od-red)] text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[var(--od-red)] hover:bg-[#A93226] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Preparando mensaje…
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Enviar por WhatsApp
          </>
        )}
      </button>

      <p className="text-[var(--od-gray)] text-xs text-center">
        Al enviar, abriremos WhatsApp con tu consulta lista. Sin spam, sin compromisos.
      </p>
    </form>
  );
}
