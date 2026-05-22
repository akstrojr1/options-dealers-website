export default function TradeInSection() {
  return (
    <section className="bg-[#0D0D0D] text-white pb-20 pt-0 px-6 md:px-12" id="trade-in">
      <div className="text-center">
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          TRADE-IN
        </span>
        <h2 className="text-white font-black text-4xl mt-4">
          Tu auto vale más de lo que crees.
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Cambia tu vehículo actual y reduce el pronto o el balance mensual de tu próximo auto.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-14">
        {[
          {
            num: '01',
            title: 'Trae tu auto',
            desc: 'Visítanos en Ponce. Lo evaluamos en menos de 20 minutos.',
          },
          {
            num: '02',
            title: 'Recibe oferta justa',
            desc: 'Te damos el mejor valor de mercado, aunque tenga deuda.',
          },
          {
            num: '03',
            title: 'Aplícalo de pronto',
            desc: 'Usa el crédito en cualquier unidad de nuestro inventario.',
          },
        ].map((step) => (
          <div key={step.num}>
            <div className="text-[#C0392B] font-black text-6xl">{step.num}</div>
            <h3 className="text-white font-bold text-xl mt-4">{step.title}</h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <a
          href="https://wa.me/17879130101?text=Hola%2C%20quisiera%20una%20tasaci%C3%B3n%20para%20mi%20trade-in."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#C0392B] hover:bg-[#A93226] text-white px-10 py-4 rounded-xl font-bold text-base transition-colors"
        >
          Solicitar Tasación Gratis
        </a>
      </div>
    </section>
  );
}
