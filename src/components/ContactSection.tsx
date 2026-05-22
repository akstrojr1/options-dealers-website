'use client';

import { useState } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function ContactSection() {
  const [nombre, setNombre] = useState('');
  const [tel, setTel] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      '*Mensaje desde la web — Options Dealers*',
      `Nombre: ${nombre}`,
      `Teléfono: ${tel}`,
      `Mensaje: ${mensaje}`,
    ];
    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/17879130101?text=${msg}`, '_blank');
    setSent(true);
  }

  return (
    <section className="bg-white py-20 px-6 md:px-12" id="contacto">
      <div className="mb-12">
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          CONTACTO
        </span>
        <h2 className="font-black text-4xl text-[#0D0D0D] mt-4">
          Visítanos o escríbenos hoy.
        </h2>
      </div>

      <div className="md:grid md:grid-cols-2 gap-16">
        {/* Left — info */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C0392B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-[#0D0D0D]">Visítanos</p>
                <p className="text-gray-500 text-sm mt-1">
                  Bo. Cañas Marginal, Ponce Bypass Km #227, Ponce, PR 00716
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#C0392B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-[#0D0D0D]">Llámanos</p>
                <a href="tel:+17879130101" className="block text-[#C0392B] font-semibold text-sm mt-1 hover:underline">
                  (787) 913-0101
                </a>
                <a href="tel:+17873356774" className="block text-[#C0392B] font-semibold text-sm hover:underline">
                  (787) 335-6774
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#C0392B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-[#0D0D0D]">Horario</p>
                <p className="text-gray-500 text-sm mt-1">Lunes – Sábado: 9:00 AM – 6:00 PM</p>
                <p className="text-gray-500 text-sm">Domingo: Cerrado</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-2">
            <a
              href="https://wa.me/17879130101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#25D366] text-white py-3 rounded-xl font-semibold text-sm text-center hover:opacity-90 transition-opacity"
            >
              WhatsApp
            </a>
            <a
              href="mailto:options.ponce.pr@gmail.com"
              className="flex-1 border border-gray-200 text-[#0D0D0D] py-3 rounded-xl font-semibold text-sm text-center hover:border-[#C0392B] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Right — map + form */}
        <div className="mt-10 md:mt-0">
          <iframe
            src="https://maps.google.com/maps?q=Options+Dealers,+Ponce+Bypass+Km+227,+Ponce,+Puerto+Rico&output=embed"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: '16px' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Options Dealers — Ponce Bypass Km 227, Ponce, PR"
          />

          {sent ? (
            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <p className="text-green-700 font-bold text-lg">¡Mensaje enviado! ✓</p>
              <p className="text-green-600 text-sm mt-1">
                Se abrió WhatsApp. Un asesor te responde pronto.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-4 text-gray-400 text-xs hover:text-gray-600 underline"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <input
                required
                placeholder="Nombre *"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 w-full"
              />
              <input
                required
                type="tel"
                placeholder="Teléfono *"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 w-full"
              />
              <textarea
                required
                rows={4}
                placeholder="¿En qué podemos ayudarte? *"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 w-full resize-none"
              />
              <button
                type="submit"
                className="w-full bg-[#C0392B] hover:bg-[#A93226] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Enviar por WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
