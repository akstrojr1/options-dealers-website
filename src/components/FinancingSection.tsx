'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

function PreQualifyForm() {
  const [nombre, setNombre] = useState('');
  const [tel, setTel] = useState('');
  const [vehiculo, setVehiculo] = useState('');
  const [ingreso, setIngreso] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      'Solicitud de Financiamiento - Options Dealers',
      'Nombre: ' + nombre,
      'Teléfono: ' + tel,
      'Vehículo de interés: ' + (vehiculo || 'No especificado'),
      'Ingreso mensual: ' + (ingreso || 'No especificado'),
    ];
    const msg = encodeURIComponent(lines.join('\n'));
    window.open('https://wa.me/17879130101?text=' + msg, '_blank');
    setSent(true);
  }

  if (sent) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <p className="text-green-700 font-bold text-lg">¡Solicitud enviada!</p>
        <p className="text-green-600 text-sm mt-1">
          Se abrió WhatsApp con tus datos. Un asesor te responde en horas.
        </p>
        <button onClick={() => setSent(false)} className="mt-4 text-gray-400 text-xs hover:text-gray-600 underline">
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const fieldClass = 'border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 w-full';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input required placeholder="Nombre completo *" value={nombre}
        onChange={(e) => setNombre(e.target.value)} className={fieldClass} />
      <input required type="tel" placeholder="Teléfono (787) xxx-xxxx *" value={tel}
        onChange={(e) => setTel(e.target.value)} className={fieldClass} />
      <input placeholder="Vehículo de interés" value={vehiculo}
        onChange={(e) => setVehiculo(e.target.value)} className={fieldClass} />
      <select value={ingreso} onChange={(e) => setIngreso(e.target.value)}
        className={fieldClass + ' bg-white text-gray-500'}>
        <option value="">Ingreso mensual aprox.</option>
        <option>Menos de $1,500</option>
        <option>$1,500 - $2,500</option>
        <option>$2,500 - $4,000</option>
        <option>Más de $4,000</option>
      </select>
      <button type="submit"
        className="w-full bg-[#C0392B] hover:bg-[#A93226] text-white py-4 rounded-xl font-bold text-base mt-2 transition-colors flex items-center justify-center gap-2">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Enviar por WhatsApp
      </button>
      <p className="text-gray-400 text-xs text-center">Al enviar aceptas ser contactado vía WhatsApp o teléfono.</p>
    </form>
  );
}

function PaymentCalculator() {
  const [precio, setPrecio] = useState('');
  const [pronto, setPronto] = useState('');
  const [plazo, setPlazo] = useState('60');
  const [tasa, setTasa] = useState('9.9');
  const [result, setResult] = useState<{ cuota: number; total: number; intereses: number } | null>(null);

  function calcular() {
    const P = parseFloat(precio) - parseFloat(pronto || '0');
    const r = parseFloat(tasa) / 100 / 12;
    const n = parseInt(plazo);
    if (!P || P <= 0 || !n) return;
    const cuota = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setResult({ cuota, total: cuota * n, intereses: cuota * n - P });
  }

  function fmt(v: number) {
    return v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  }

  const fieldClass = 'border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 w-full';

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Precio del auto</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
            <input type="number" placeholder="15000" value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              className={fieldClass + ' pl-7'} min="0" />
          </div>
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Pronto (inicial)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
            <input type="number" placeholder="2000" value={pronto}
              onChange={(e) => setPronto(e.target.value)}
              className={fieldClass + ' pl-7'} min="0" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Plazo (meses)</label>
          <select value={plazo} onChange={(e) => setPlazo(e.target.value)}
            className={fieldClass + ' bg-white text-gray-700'}>
            <option value="24">24 meses (2 años)</option>
            <option value="36">36 meses (3 años)</option>
            <option value="48">48 meses (4 años)</option>
            <option value="60">60 meses (5 años)</option>
            <option value="72">72 meses (6 años)</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Tasa de interés (%)</label>
          <div className="relative">
            <input type="number" placeholder="9.9" value={tasa}
              onChange={(e) => setTasa(e.target.value)}
              className={fieldClass + ' pr-7'} step="0.1" min="0" max="30" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
          </div>
        </div>
      </div>

      <button onClick={calcular} disabled={!precio}
        className="w-full bg-[#0D0D0D] hover:bg-[#C0392B] text-white py-4 rounded-xl font-bold text-base transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
        Calcular pago mensual
      </button>

      {result && (
        <div className="bg-[#F5F5F5] rounded-xl p-5">
          <div className="text-center mb-4">
            <p className="text-gray-500 text-xs uppercase tracking-widest">Pago mensual estimado</p>
            <p className="text-[#C0392B] font-black text-4xl mt-1">
              {fmt(result.cuota)}<span className="text-lg text-gray-400">/mes</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
            <div className="text-center">
              <p className="text-gray-400 text-xs">Total a pagar</p>
              <p className="font-bold text-[#0D0D0D] text-sm mt-0.5">{fmt(result.total)}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-xs">Costo de intereses</p>
              <p className="font-bold text-[#0D0D0D] text-sm mt-0.5">{fmt(result.intereses)}</p>
            </div>
          </div>
          <p className="text-gray-400 text-xs text-center mt-4 leading-relaxed">
            Estimado orientativo. La tasa final depende de tu perfil crediticio.
          </p>
        </div>
      )}

      <div className="text-center pt-1">
        <p className="text-gray-500 text-xs">¿Quieres confirmar con un asesor?</p>
        <a href="https://wa.me/17879130101?text=Hola%2C%20hice%20un%20calculo%20en%20su%20pagina%20y%20quisiera%20confirmar%20el%20financiamiento."
          target="_blank" rel="noopener noreferrer"
          className="inline-block mt-2 text-[#C0392B] font-semibold text-sm hover:underline">
          Habla con un asesor
        </a>
      </div>
    </div>
  );
}

export default function FinancingSection() {
  const [activeTab, setActiveTab] = useState<'precualifica' | 'calculadora'>('precualifica');

  return (
    <section className="bg-white py-20 px-6 md:px-12" id="financiamiento">
      <div className="md:grid md:grid-cols-2 gap-16 items-start">

        <div>
          <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
            FINANCIAMIENTO
          </span>
          <h2 className="font-black text-4xl text-[#0D0D0D] mt-4">Rápido y sin complicaciones.</h2>
          <p className="text-gray-500 leading-relaxed mt-4">
            Trabajamos con múltiples instituciones financieras para conseguirte la mejor tasa disponible en Puerto Rico, sin importar tu historial crediticio.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {[
              'Aprobación en menos de 24 horas',
              'Aceptamos crédito desafiado o sin historial',
              'Pronto pago desde $0 en unidades seleccionadas',
              'Aceptamos trade-in aunque tenga deuda',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#C0392B] rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </div>
                <span className="text-gray-600 text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { num: '24h', label: 'Aprobación' },
              { num: '$0', label: 'Pronto min.' },
              { num: '100%', label: 'Financiado' },
            ].map((s) => (
              <div key={s.label} className="bg-[#F5F5F5] rounded-xl p-4 text-center">
                <p className="font-black text-2xl text-[#C0392B]">{s.num}</p>
                <p className="text-gray-500 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-0 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('precualifica')}
              className={`py-4 text-sm font-bold transition-colors ${
                activeTab === 'precualifica'
                  ? 'bg-white text-[#C0392B] border-b-2 border-[#C0392B]'
                  : 'bg-[#F5F5F5] text-gray-500 hover:text-[#0D0D0D]'
              }`}
            >
              Pre-Califícate
            </button>
            <button
              onClick={() => setActiveTab('calculadora')}
              className={`py-4 text-sm font-bold transition-colors ${
                activeTab === 'calculadora'
                  ? 'bg-white text-[#C0392B] border-b-2 border-[#C0392B]'
                  : 'bg-[#F5F5F5] text-gray-500 hover:text-[#0D0D0D]'
              }`}
            >
              Calculadora
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'precualifica' ? (
              <>
                <h3 className="font-bold text-xl text-[#0D0D0D]">Pre-Califícate Hoy</h3>
                <p className="text-gray-400 text-sm mt-1 mb-6">Sin afectar tu crédito. Respuesta vía WhatsApp.</p>
                <PreQualifyForm />
              </>
            ) : (
              <>
                <h3 className="font-bold text-xl text-[#0D0D0D]">Calculadora de Pagos</h3>
                <p className="text-gray-400 text-sm mt-1 mb-6">Estima tu cuota mensual antes de visitar el dealer.</p>
                <PaymentCalculator />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
