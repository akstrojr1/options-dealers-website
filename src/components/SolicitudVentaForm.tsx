'use client';

import { useState } from 'react';

type FormData = {
  clienteNombre: string;
  clienteTelefono: string;
  clienteEmail: string;
  autoAño: string;
  autoMarca: string;
  autoModelo: string;
  autoMillaje: string;
  condicionEstimada: 'Excelente' | 'Buena' | 'Regular' | '';
  deudaPendiente: boolean;
  cantidadDeuda: string;
};

const empty: FormData = {
  clienteNombre: '',
  clienteTelefono: '',
  clienteEmail: '',
  autoAño: '',
  autoMarca: '',
  autoModelo: '',
  autoMillaje: '',
  condicionEstimada: '',
  deudaPendiente: false,
  cantidadDeuda: '',
};

export default function SolicitudVentaForm() {
  const [data, setData] = useState<FormData>(empty);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      '*Solicitud de Tasación — Options Dealer*',
      `Nombre: ${data.clienteNombre}`,
      `Teléfono: ${data.clienteTelefono}`,
      `Email: ${data.clienteEmail}`,
      `Vehículo: ${data.autoAño} ${data.autoMarca} ${data.autoModelo}`,
      `Millaje aprox.: ${Number(data.autoMillaje).toLocaleString('es-PR')} mi`,
      `Condición: ${data.condicionEstimada}`,
      data.deudaPendiente
        ? `Deuda pendiente: $${Number(data.cantidadDeuda).toLocaleString('es-PR')}`
        : 'Sin deuda pendiente',
    ];
    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/17879130101?text=${msg}`, '_blank');
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
        <div className="w-14 h-14 bg-[#25D366] rounded-full mx-auto flex items-center justify-center text-white font-black text-2xl">
          ✓
        </div>
        <h3 className="font-black text-2xl text-[#0D0D0D] mt-4">¡Solicitud enviada!</h3>
        <p className="text-gray-500 mt-2 text-sm leading-relaxed">
          Se abrió WhatsApp con los datos de tu vehículo. Un asesor te confirma la tasación en las próximas horas.
        </p>
        <button
          onClick={() => { setSubmitted(false); setData(empty); }}
          className="mt-6 text-gray-400 text-xs hover:text-gray-600 underline"
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col gap-5"
    >
      <div>
        <h3 className="font-black text-2xl text-[#0D0D0D]">Pide tu tasación gratis</h3>
        <p className="text-gray-500 text-sm mt-1">Respuesta en menos de 24 horas. Sin compromiso.</p>
      </div>

      {/* Customer info */}
      <div className="flex flex-col gap-3">
        <Field label="Nombre completo *">
          <input
            required
            type="text"
            value={data.clienteNombre}
            onChange={(e) => update('clienteNombre', e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Teléfono *">
            <input
              required
              type="tel"
              value={data.clienteTelefono}
              onChange={(e) => update('clienteTelefono', e.target.value)}
              placeholder="(787) 555-1234"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
            />
          </Field>
          <Field label="Email *">
            <input
              required
              type="email"
              value={data.clienteEmail}
              onChange={(e) => update('clienteEmail', e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
            />
          </Field>
        </div>
      </div>

      {/* Vehicle info */}
      <div className="border-t border-gray-100 pt-5">
        <p className="font-bold text-[#0D0D0D] text-sm mb-3">Tu vehículo</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Field label="Año *">
            <input
              required
              type="number"
              min={1990}
              max={new Date().getFullYear() + 1}
              value={data.autoAño}
              onChange={(e) => update('autoAño', e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
            />
          </Field>
          <Field label="Marca *">
            <input
              required
              type="text"
              value={data.autoMarca}
              onChange={(e) => update('autoMarca', e.target.value)}
              placeholder="Toyota"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
            />
          </Field>
          <Field label="Modelo *">
            <input
              required
              type="text"
              value={data.autoModelo}
              onChange={(e) => update('autoModelo', e.target.value)}
              placeholder="Corolla"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <Field label="Millaje aprox. *">
            <input
              required
              type="number"
              min={0}
              value={data.autoMillaje}
              onChange={(e) => update('autoMillaje', e.target.value)}
              placeholder="85000"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
            />
          </Field>
          <Field label="Condición *">
            <select
              required
              value={data.condicionEstimada}
              onChange={(e) => update('condicionEstimada', e.target.value as FormData['condicionEstimada'])}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 bg-white"
            >
              <option value="">Selecciona...</option>
              <option value="Excelente">Excelente</option>
              <option value="Buena">Buena</option>
              <option value="Regular">Regular</option>
            </select>
          </Field>
        </div>
      </div>

      {/* Debt info */}
      <div className="border-t border-gray-100 pt-5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={data.deudaPendiente}
            onChange={(e) => update('deudaPendiente', e.target.checked)}
            className="accent-[#C0392B] mt-1"
          />
          <span className="text-sm text-gray-600">
            Tengo una deuda pendiente de financiamiento en este vehículo.
          </span>
        </label>

        {data.deudaPendiente && (
          <div className="mt-3">
            <Field label="Monto aproximado de la deuda (USD)">
              <input
                type="number"
                min={0}
                value={data.cantidadDeuda}
                onChange={(e) => update('cantidadDeuda', e.target.value)}
                placeholder="8500"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20"
              />
            </Field>
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-[#C0392B] hover:bg-[#A93226] text-white py-4 rounded-xl font-bold text-base mt-2 transition-colors flex items-center justify-center gap-2"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Enviar por WhatsApp
      </button>

      <p className="text-gray-400 text-xs text-center">
        Al enviar aceptas ser contactado vía teléfono, WhatsApp o email.
      </p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-gray-500 text-xs font-medium mb-1.5">{label}</span>
      {children}
    </label>
  );
}
