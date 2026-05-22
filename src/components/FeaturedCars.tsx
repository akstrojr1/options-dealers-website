'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { mockCars } from '@/data/mockCars';

const ease = [0.22, 1, 0.36, 1] as const;

function CarCard({ car }: { car: (typeof mockCars)[0] }) {
  return (
    <div className="bg-white border border-gray-200 hover:border-[#C0392B] hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-200 h-full flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        <motion.img
          src={car.imagenHero}
          alt={car.marca + ' ' + car.modelo}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.4, ease }}
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {car.garantiaFabrica && (
            <span className="bg-[#C0392B] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Garantia Activa
            </span>
          )}
          {car.pocasMillas && (
            <span className="bg-gray-800 text-white text-xs px-2.5 py-1 rounded-full">
              Pocas Millas
            </span>
          )}
        </div>
      </div>
      <div className="px-4 pt-3 pb-4 flex flex-col gap-1 flex-grow">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-[#0D0D0D] text-sm leading-snug">
            {car.año} {car.marca} {car.modelo}
          </h3>
          {car.estatus === 'disponible' && (
            <span className="text-[#C0392B] text-xs font-bold whitespace-nowrap">Disponible</span>
          )}
        </div>
        <p className="text-gray-400 text-xs mt-1">{car.trim} &middot; {car.millaje.toLocaleString()} mi</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-black text-xl text-[#0D0D0D]">
            ${car.precio.toLocaleString()}
          </span>
          <Link
            href={'/inventario/' + car.id}
            className="bg-[#C0392B] hover:bg-[#A93226] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
          >
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedCars() {
  const featured = mockCars.filter((c) => c.estatus === 'disponible').slice(0, 3);

  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease }}
        className="text-center mb-10"
      >
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          SELECCION VERIFICADA
        </span>
        <h2 className="text-4xl font-black text-[#0D0D0D] mt-4">Unidades Destacadas</h2>
        <p className="text-gray-500 mt-2">Autos usados listos para entrega inmediata en Ponce, PR.</p>
      </motion.div>

      <div className="md:hidden flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory mt-10">
        {featured.map((car, i) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: i * 0.1 }}
            className="snap-start min-w-[280px]"
          >
            <CarCard car={car} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
        }}
        className="hidden md:grid grid-cols-3 gap-6 mt-10"
      >
        {featured.map((car) => (
          <motion.div
            key={car.id}
            variants={{
              hidden: { opacity: 0, y: 36 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
            }}
          >
            <CarCard car={car} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease, delay: 0.2 }}
        className="mt-12 text-center"
      >
        <Link
          href="/inventario"
          className="border-2 border-[#C0392B] text-[#C0392B] hover:bg-[#C0392B] hover:text-white px-10 py-4 rounded-xl font-bold text-base transition-all inline-block"
        >
          Ver inventario completo - 50+ autos
        </Link>
      </motion.div>
    </section>
  );
}
