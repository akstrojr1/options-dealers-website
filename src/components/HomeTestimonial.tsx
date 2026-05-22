import Link from 'next/link';

export default function HomeTestimonial() {
  return (
    <section className="bg-[#0D0D0D] py-20 px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-[#C0392B] text-lg tracking-widest">★★★★★</span>

        <blockquote className="mt-6 text-white font-black text-2xl md:text-3xl leading-snug">
          &ldquo;Me ayudaron con el financiamiento cuando otros dealers me dijeron que no.
          El proceso fue claro y sin presión. Súper recomendados.&rdquo;
        </blockquote>

        <div className="mt-8">
          <p className="text-white font-bold text-sm">Carlos M.</p>
          <p className="text-gray-500 text-xs mt-0.5">Ponce, Puerto Rico</p>
        </div>

        <Link
          href="/inventario"
          className="inline-block mt-10 border-2 border-white/30 hover:border-[#C0392B] hover:bg-[#C0392B] text-white px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200"
        >
          Ver Inventario Disponible →
        </Link>
      </div>
    </section>
  );
}
