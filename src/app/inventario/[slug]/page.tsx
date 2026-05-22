import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { mockCars } from '@/data/mockCars';

export function generateStaticParams() {
  return mockCars.map((car) => ({ slug: car.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const car = mockCars.find((c) => c.id === slug);
  if (!car) return { title: 'Vehículo no encontrado · Options Dealer' };
  return {
    title: `${car.año} ${car.marca} ${car.modelo} ${car.trim} · Options Dealer Ponce`,
    description: car.descripcion ?? `${car.marca} ${car.modelo} ${car.año} disponible en Options Dealer Ponce.`,
    openGraph: {
      images: [car.imagenHero],
      locale: 'es_PR',
    },
  };
}

export default async function VehiculoDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = mockCars.find((c) => c.id === slug);
  if (!car) notFound();

  const whatsappText = encodeURIComponent(
    `Hola, me interesa el ${car.año} ${car.marca} ${car.modelo} ${car.trim}. ¿Está disponible?`,
  );
  const whatsappHref = `https://wa.me/17879130101?text=${whatsappText}`;

  const related = mockCars
    .filter((c) => c.id !== car.id && c.tipoVehiculo === car.tipoVehiculo && c.estatus === 'disponible')
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="px-6 md:px-12 py-4 text-sm text-gray-500 border-b border-gray-100">
          <Link href="/" className="hover:text-[#C0392B]">Inicio</Link>
          {' · '}
          <Link href="/inventario" className="hover:text-[#C0392B]">Inventario</Link>
          {' · '}
          <span className="text-[#0D0D0D]">{car.marca} {car.modelo}</span>
        </div>

        {/* Hero: image + summary */}
        <section className="px-6 md:px-12 py-10 md:grid md:grid-cols-[1.4fr_1fr] gap-10">
          <div>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={car.imagenHero}
                alt={`${car.marca} ${car.modelo} ${car.año}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1">
                {car.garantiaFabrica && (
                  <span className="bg-[#C0392B] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    Garantía Activa
                  </span>
                )}
                {car.pocasMillas && (
                  <span className="bg-gray-800 text-white text-xs px-2.5 py-1 rounded-full">
                    Pocas Millas
                  </span>
                )}
                {car.estatus === 'reservado' && (
                  <span className="bg-yellow-600 text-white text-xs px-2.5 py-1 rounded-full">
                    Reservado
                  </span>
                )}
              </div>
            </div>

            {car.galeriaImagenes && car.galeriaImagenes.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {car.galeriaImagenes.slice(0, 4).map((img, i) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                    <img src={img} alt={`Vista ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 md:mt-0">
            <p className="text-gray-400 text-xs uppercase tracking-widest">
              {car.marca} · {car.año} · {car.tipoVehiculo}
            </p>
            <h1 className="font-black text-3xl md:text-4xl text-[#0D0D0D] mt-2 leading-tight">
              {car.modelo}
            </h1>
            <p className="text-gray-500 mt-1">{car.trim}</p>

            <div className="mt-6 border-t border-gray-100 pt-6">
              {car.noPrice || car.precio === 0 ? (
                <p className="text-gray-500 italic">Comunícate para más información</p>
              ) : (
                <>
                  <p className="text-[#C0392B] font-black text-4xl">
                    ${car.precio.toLocaleString('es-PR')}
                  </p>
                  {car.prontoSugerido > 0 && (
                    <p className="text-gray-400 text-sm mt-1">
                      Pronto sugerido: ${car.prontoSugerido.toLocaleString('es-PR')}
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-base text-center transition-colors hover:opacity-95"
              >
                Pregunta por este auto · WhatsApp
              </a>
              <a
                href="tel:+17879130101"
                className="w-full bg-[#C0392B] hover:bg-[#A93226] text-white py-4 rounded-xl font-bold text-base text-center transition-colors"
              >
                Llamar (787) 913-0101
              </a>
              <Link
                href="/financiamiento"
                className="w-full border-2 border-[#C0392B] text-[#C0392B] hover:bg-[#C0392B] hover:text-white py-4 rounded-xl font-bold text-base text-center transition-all"
              >
                Solicitar Financiamiento
              </Link>
            </div>

            <p className="text-gray-400 text-xs mt-4">
              VIN: <span className="font-mono">{car.vin}</span>
            </p>
          </div>
        </section>

        {/* Specs table */}
        <section className="px-6 md:px-12 py-10 bg-[#F5F5F5]">
          <h2 className="font-black text-2xl text-[#0D0D0D] mb-6">Especificaciones</h2>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-5">
            <SpecItem label="Año" value={car.año.toString()} />
            <SpecItem label="Millaje" value={`${car.millaje.toLocaleString()} mi`} />
            <SpecItem label="Transmisión" value={car.transmision} />
            <SpecItem label="Motor" value={car.motor} />
            {car.traccion && <SpecItem label="Tracción" value={car.traccion} />}
            {car.colorExterior && <SpecItem label="Color exterior" value={car.colorExterior} />}
            {car.colorInterior && <SpecItem label="Color interior" value={car.colorInterior} />}
            {car.numeroPuertas && <SpecItem label="Puertas" value={car.numeroPuertas.toString()} />}
            <SpecItem label="Tipo" value={car.tipoVehiculo} />
            <SpecItem label="Garantía de fábrica" value={car.garantiaFabrica ? 'Sí, activa' : 'No vigente'} />
          </dl>
        </section>

        {/* Description + features */}
        {(car.descripcion || car.features.length > 0) && (
          <section className="px-6 md:px-12 py-12 md:grid md:grid-cols-2 gap-10">
            {car.descripcion && (
              <div>
                <h2 className="font-black text-2xl text-[#0D0D0D] mb-3">Descripción</h2>
                <p className="text-gray-600 leading-relaxed">{car.descripcion}</p>
              </div>
            )}
            {car.features.length > 0 && (
              <div className="mt-8 md:mt-0">
                <h2 className="font-black text-2xl text-[#0D0D0D] mb-3">Equipamiento</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {car.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="w-4 h-4 bg-[#C0392B] rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center text-white text-[10px]">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Related units */}
        {related.length > 0 && (
          <section className="px-6 md:px-12 py-12 bg-[#F5F5F5]">
            <div className="flex justify-between items-end mb-6">
              <div>
                <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
                  SIMILARES
                </span>
                <h2 className="font-black text-2xl text-[#0D0D0D] mt-3">
                  Otros {car.tipoVehiculo === 'Pick-up' ? 'pick-ups' : car.tipoVehiculo.toLowerCase() + 's'} disponibles
                </h2>
              </div>
              <Link href="/inventario" className="text-[#C0392B] font-semibold text-sm hover:underline">
                Ver todo el inventario →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((c) => (
                <Link
                  key={c.id}
                  href={`/inventario/${c.id}`}
                  className="bg-white border border-gray-200 hover:border-[#C0392B] hover:shadow-lg rounded-2xl overflow-hidden transition-all"
                >
                  <div className="aspect-video">
                    <img src={c.imagenHero} alt={`${c.marca} ${c.modelo}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-gray-400 text-xs uppercase tracking-wide">{c.marca} · {c.año}</p>
                    <p className="text-[#0D0D0D] font-black text-lg mt-0.5">{c.modelo}</p>
                    <p className="text-gray-500 text-sm">{c.trim}</p>
                    <p className="text-[#C0392B] font-black text-xl mt-2">
                      {c.noPrice || c.precio === 0 ? 'Comunícate' : `$${c.precio.toLocaleString('es-PR')}`}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-gray-400 text-xs uppercase tracking-widest">{label}</dt>
      <dd className="text-[#0D0D0D] font-semibold mt-1">{value}</dd>
    </div>
  );
}
