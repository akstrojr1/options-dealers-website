'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;

const razones = [
  {
    titulo: 'Financiamiento todo crédito',
    desc: 'Aprobación en menos de 24 horas. Aceptamos crédito desafiado, sin historial, y trade-ins con deuda.',
    href: '/financiamiento',
    cta: 'Pre-Califícate',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    titulo: 'Inventario verificado',
    desc: 'Cada unidad pasa inspección antes de salir al lote. Precio justo, sin sorpresas, sin letras pequeñas.',
    href: '/inventario',
    cta: 'Ver Inventario',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    titulo: 'Trade-in sin complicaciones',
    desc: 'Tasamos tu auto en menos de 20 minutos. Aceptamos vehículos aunque todavía tengan deuda.',
    href: '/vende-tu-auto',
    cta: 'Solicitar Tasación',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
];

export default function PorQueOptions() {
  return (
    <section className="bg-[#F5F5F5] py-20 px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease }}
        className="text-center mb-12"
      >
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          POR QUÉ OPTIONS
        </span>
        <h2 className="font-black text-4xl text-[#0D0D0D] mt-4">Simple. Rápido. Honesto.</h2>
        <p className="text-gray-500 mt-3 text-base">El dealer que trabaja para ti, no contra ti.</p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
        }}
        className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
      >
        {razones.map((r) => (
          <motion.div
            key={r.titulo}
            variants={{
              hidden: { opacity: 0, y: 32 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
            }}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className="bg-white rounded-2xl p-7 flex flex-col gap-4 border border-gray-200 hover:border-[#C0392B] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-[#C0392B] rounded-full flex items-center justify-center text-white flex-shrink-0">
              {r.icon}
            </div>
            <div>
              <h3 className="font-black text-xl text-[#0D0D0D]">{r.titulo}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">{r.desc}</p>
            </div>
            <Link
              href={r.href}
              className="mt-auto inline-block text-[#C0392B] font-bold text-sm hover:underline"
            >
              {r.cta} &rarr;
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
