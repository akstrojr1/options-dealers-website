'use client';

import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;

const team = [
  {
    initials: 'OD',
    name: '[Nombre del Dueño]',
    role: 'Dueño / Owner',
    bio: 'Fundador de Options Dealers y pilar de la comunidad en Ponce desde 2015.',
  },
  {
    initials: 'GG',
    name: '[Nombre del Gerente]',
    role: 'Gerente General',
    bio: 'Supervisa todas las operaciones del concesionario con más de 10 años de experiencia.',
  },
  {
    initials: 'GV',
    name: '[Nombre del Gerente]',
    role: 'Gerente de Ventas',
    bio: 'Lidera el equipo de ventas y garantiza la mejor experiencia para cada cliente.',
  },
  {
    initials: 'V1',
    name: '[Nombre del Vendedor]',
    role: 'Asesor de Ventas',
    bio: 'Especialista en SUVs y financiamiento. Te ayuda a encontrar el auto perfecto.',
  },
  {
    initials: 'V2',
    name: '[Nombre del Vendedor]',
    role: 'Asesor de Ventas',
    bio: 'Experto en pick-ups y unidades de trabajo. Atención personalizada garantizada.',
  },
  {
    initials: 'RS',
    name: '[Nombre]',
    role: 'Redes Sociales',
    bio: 'Comparte la historia de Options Dealers con toda la isla a través de las redes.',
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#0D0D0D] py-20 px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease }}
        className="text-center mb-14"
      >
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          NUESTRO EQUIPO
        </span>
        <h2 className="font-black text-4xl text-white mt-4">
          Las personas detrás de Options.
        </h2>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
          Un equipo local, honesto y comprometido con ayudarte a conseguir tu próximo auto.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
      >
        {team.map((member) => (
          <motion.div
            key={member.role + member.initials}
            variants={{
              hidden: { opacity: 0, y: 32 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
            }}
            className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#C0392B] rounded-2xl p-6 flex flex-col items-center text-center transition-colors duration-200"
          >
            {/* Avatar circle */}
            <div className="w-20 h-20 rounded-full bg-[#C0392B]/15 border-2 border-[#C0392B] flex items-center justify-center mb-4 flex-shrink-0">
              <span className="text-[#C0392B] font-black text-xl">{member.initials}</span>
            </div>

            <p className="text-white font-bold text-base leading-snug">{member.name}</p>
            <p className="text-[#C0392B] text-xs font-semibold uppercase tracking-widest mt-1">
              {member.role}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mt-3">{member.bio}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center text-gray-600 text-xs mt-10"
      >
        * Fotos y nombres reales próximamente.
      </motion.p>
    </section>
  );
}
