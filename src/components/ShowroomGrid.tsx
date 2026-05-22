'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { mockCars } from '@/data/mockCars';
import type { Vehiculo } from '@/types/inventory';

const ALL_TYPES: Array<Vehiculo['tipoVehiculo'] | 'Todos'> = [
  'Todos',
  'SUV',
  'Pick-up',
  'Sedán',
  'Compacto',
];

const PRICE_FLOOR = 20_000;
const HAS_PRICING = mockCars.some((c) => !c.noPrice && c.precio > 0);
const PRICE_CEILING = HAS_PRICING
  ? Math.max(...mockCars.map((c) => c.precio))
  : PRICE_FLOOR;

const SORT_OPTIONS = [
  { label: 'Más reciente', value: 'newest' },
  { label: 'Precio: menor a mayor', value: 'price-asc' },
  { label: 'Precio: mayor a menor', value: 'price-desc' },
];

export default function ShowroomGrid() {
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState<Vehiculo['tipoVehiculo'] | 'Todos'>('Todos');
  const [maxPrice, setMaxPrice] = useState(PRICE_CEILING);
  const [garantiaOnly, setGarantiaOnly] = useState(false);
  const [sort, setSort] = useState('newest');

  const filtersActive =
    search.trim() !== '' ||
    activeType !== 'Todos' ||
    (HAS_PRICING && maxPrice < PRICE_CEILING) ||
    garantiaOnly;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = mockCars.filter((car) => {
      if (car.estatus === 'vendido') return false;
      if (activeType !== 'Todos' && car.tipoVehiculo !== activeType) return false;
      if (HAS_PRICING && car.precio > maxPrice) return false;
      if (garantiaOnly && !car.garantiaFabrica) return false;
      if (q && !car.marca.toLowerCase().includes(q) && !car.modelo.toLowerCase().includes(q))
        return false;
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.precio - b.precio);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.precio - a.precio);
    else list = [...list].sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));
    return list;
  }, [search, activeType, maxPrice, garantiaOnly, sort]);

  function clearFilters() {
    setSearch('');
    setActiveType('Todos');
    setMaxPrice(PRICE_CEILING);
    setGarantiaOnly(false);
  }

  return (
    <div className="bg-[#F5F5F5] py-16 px-6 md:px-12" id="inventario">
      <div className="mb-6">
        <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
          INVENTARIO COMPLETO
        </span>
        <h2 className="text-4xl font-black text-[#0D0D0D] mt-4">Nuestros Vehículos</h2>
        <p className="text-gray-500 mt-2">{mockCars.filter(c => c.estatus !== 'vendido').length} vehículos disponibles · Ponce, Puerto Rico</p>
      </div>

      <div className="md:grid md:grid-cols-[280px_1fr] gap-8 mt-10 items-start">
        <aside className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">
          <p className="text-[#0D0D0D] font-bold text-lg mb-5">Filtros</p>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar marca o modelo..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#C0392B] focus:outline-none"
          />

          <p className="text-gray-400 text-xs uppercase tracking-widest mt-6 mb-3">TIPO</p>
          <div className="flex flex-col gap-1">
            {ALL_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={
                  activeType === type
                    ? 'w-full text-left py-2 text-sm text-[#C0392B] font-semibold pl-3 border-l-2 border-[#C0392B]'
                    : 'w-full text-left py-2 text-sm text-gray-600 hover:text-[#C0392B] pl-3 transition-colors'
                }
              >
                {type}
              </button>
            ))}
          </div>

          {HAS_PRICING && (
            <>
              <p className="text-gray-400 text-xs uppercase tracking-widest mt-6 mb-2">PRECIO MÁXIMO</p>
              <input
                type="range"
                min={PRICE_FLOOR}
                max={PRICE_CEILING}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#C0392B]"
              />
              <p className="text-[#C0392B] font-bold text-sm mt-1">${maxPrice.toLocaleString()}</p>
            </>
          )}

          <p className="text-gray-400 text-xs uppercase tracking-widest mt-6 mb-2">GARANTÍA</p>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={garantiaOnly}
              onChange={(e) => setGarantiaOnly(e.target.checked)}
              className="accent-[#C0392B]"
            />
            Solo con garantía de fábrica
          </label>

          {filtersActive && (
            <button
              onClick={clearFilters}
              className="text-[#C0392B] text-xs mt-8 hover:underline"
            >
              Limpiar filtros
            </button>
          )}
        </aside>

        <div>
          <div className="flex justify-between items-center mb-5">
            <p className="text-gray-500 text-sm">
              <span className="font-semibold text-[#0D0D0D]">{filtered.length}</span> vehículos encontrados
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#C0392B]"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="text-gray-400 text-lg font-semibold">No se encontraron vehículos</p>
              <p className="text-gray-400 text-sm mt-1">Intenta ajustar los filtros.</p>
              <button
                onClick={clearFilters}
                className="mt-4 text-[#C0392B] font-semibold text-sm hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CarCard({ car }: { car: (typeof mockCars)[0] }) {
  return (
    <div className="bg-white border border-gray-200 hover:border-[#C0392B] hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-200">
      <div className="relative aspect-video">
        <img
          src={car.imagenHero}
          alt={`${car.marca} ${car.modelo}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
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
        </div>
      </div>
      <div className="px-4 pt-3 pb-4">
        <p className="text-gray-400 text-xs uppercase tracking-wide">
          {car.marca} · {car.año}
        </p>
        <p className="text-[#0D0D0D] font-black text-xl mt-0.5">{car.modelo}</p>
        <p className="text-gray-500 text-sm">{car.trim}</p>
        <p className="text-gray-400 text-xs mt-2">
          {car.millaje.toLocaleString()} mi · {car.transmision}
        </p>
        <div className="mt-3">
          {(car.noPrice || car.precio === 0) ? (
            <span className="text-gray-500 italic text-sm font-normal">Comunícate para más info</span>
          ) : (
            <span className="text-[#C0392B] font-black text-2xl">${car.precio.toLocaleString('es-PR')}</span>
          )}
        </div>
        {!car.noPrice && (
          <p className="text-gray-400 text-xs">
            Pronto sugerido: ${car.prontoSugerido.toLocaleString()}
          </p>
        )}
        <div className="mt-4 flex gap-2">
          <Link
            href={`/inventario/${car.id}`}
            className="border border-gray-200 hover:border-[#C0392B] hover:text-[#C0392B] text-[#0D0D0D] flex-1 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors"
          >
            Ver Detalles
          </Link>
          <Link
            href="/financiamiento"
            className="bg-[#C0392B] hover:bg-[#A93226] text-white flex-1 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors"
          >
            Financiar
          </Link>
        </div>
      </div>
    </div>
  );
}
