export default function AboutSection() {
  return (
    <section className="bg-white py-20 px-6 md:px-12" id="nosotros">
      <div className="md:grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
            SOBRE NOSOTROS
          </span>
          <h2 className="font-black text-4xl text-[#0D0D0D] mt-4">
            Un dealer hecho en Ponce, para Puerto Rico.
          </h2>
          <p className="text-gray-500 leading-relaxed mt-4">
            En Options Dealers creemos que comprar un auto debe ser una experiencia transparente, rápida y honesta.
          </p>
          <p className="text-gray-500 leading-relaxed mt-4">
            Nuestro equipo te acompaña desde la primera visita hasta la entrega de tus llaves, incluyendo la gestión de financiamiento con las mejores tasas de la isla.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-10">
            {[
              { num: '50+', label: 'Autos disponibles' },
              { num: '10+', label: 'Años en Ponce' },
              { num: '4.8★', label: 'Rating en Google' },
              { num: '24h', label: 'Aprobación de crédito' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#F5F5F5] rounded-2xl p-6">
                <div className="text-[#C0392B] font-black text-4xl">{stat.num}</div>
                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <img
            src="/images/lot-hero.jpg"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
            alt="Options Dealer Ponce"
          />
        </div>
      </div>
    </section>
  );
}
