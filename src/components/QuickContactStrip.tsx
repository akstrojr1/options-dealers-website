export default function QuickContactStrip() {
  return (
    <section className="bg-white py-16 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-start mb-10">

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#0D0D0D] text-sm">Visítanos</p>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                  Bo. Cañas Marginal<br />Ponce Bypass Km #227<br />Ponce, PR 00716
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#0D0D0D] text-sm">Horario</p>
                <p className="text-gray-500 text-sm mt-1">Lun – Sáb: 9:00 AM – 6:00 PM</p>
                <p className="text-gray-400 text-sm">Domingo: Cerrado</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.06 6.06l1.27-.96a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#0D0D0D] text-sm">Llámanos</p>
                <a href="tel:+17879130101" className="block text-[#C0392B] font-semibold text-sm mt-1 hover:underline">(787) 913-0101</a>
                <a href="tel:+17873356774" className="block text-[#C0392B] font-semibold text-sm hover:underline">(787) 335-6774</a>
              </div>
            </div>

            <div className="flex gap-3 flex-wrap pt-2">
              <a href="https://wa.me/17879130101?text=Hola%2C%20me%20interesa%20m%C3%A1s%20informaci%C3%B3n."
                target="_blank" rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
                WhatsApp
              </a>
              <a href="tel:+17879130101"
                className="border-2 border-gray-200 hover:border-[#C0392B] text-[#0D0D0D] hover:text-[#C0392B] px-6 py-3 rounded-xl font-bold text-sm transition-colors">
                Llamar Ahora
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-72 md:h-80">
            <iframe
              title="Ubicación Options Dealers Ponce"
              src="https://maps.google.com/maps?q=Options+Dealers,+Ponce+Bypass+Km+227,+Ponce,+Puerto+Rico&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="text-center">
          <a href="https://www.google.com/maps/place/?q=place_id:ChIJ03YGUODVHIwRjGalA_CEnFA"
            target="_blank" rel="noopener noreferrer"
            className="inline-block border-2 border-gray-200 hover:border-[#C0392B] text-[#0D0D0D] hover:text-[#C0392B] px-8 py-3 rounded-xl font-bold text-sm transition-colors">
            Abrir en Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
