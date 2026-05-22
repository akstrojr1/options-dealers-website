// ── REAL REVIEWS — sourced from Google (4.8★ · 8 reseñas) ─────────────────
const testimonials = [
  {
    stars: 5,
    quote: 'Los mejores — me ayudaron a sacar mi primer vehículo y estoy súper agradecido con ellos. Se los recomiendo.',
    name: 'Joel Medina',
    location: 'Google · hace un año',
  },
  {
    stars: 5,
    quote: 'El mejor servicio.',
    name: 'Hileyshka Roig',
    location: 'Google · hace 5 meses',
  },
  {
    stars: 5,
    quote: 'Son personas muy amables y serviciales. Una tremenda opción para conseguir un vehículo. ¡Los recomiendo!',
    name: 'Miguel Torres',
    location: 'Google · hace 2 años',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#F5F5F5] py-20 px-6 md:px-12">
      <div className="text-center mb-12">
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          RESEÑAS VERIFICADAS
        </span>
        <h2 className="font-black text-4xl text-[#0D0D0D] mt-4">
          Lo que dicen nuestros clientes.
        </h2>
        {/* Google rating summary */}
        <div className="mt-4 inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2 shadow-sm">
          <span className="text-yellow-400 text-sm tracking-tight">★★★★★</span>
          <span className="text-[#0D0D0D] font-black text-sm">4.8</span>
          <span className="text-gray-400 text-xs">· 8 reseñas en Google</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.stars }).map((_, i) => (
                <span key={i} className="text-yellow-400 text-sm">★</span>
              ))}
            </div>
            <p className="text-[#0D0D0D] text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="font-bold text-[#0D0D0D] text-sm">{t.name}</p>
              <p className="text-gray-400 text-xs mt-0.5">{t.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
