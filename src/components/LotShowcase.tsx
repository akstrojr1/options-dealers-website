"use client";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export default function LotShowcase() {
  return (
    <div className="bg-white overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="mb-6">
            <span className="inline-block bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest mb-4">
              PONCE BYPASS KM 227
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[#0D0D0D] leading-tight">
              Ven a conocer el lote.
              <br />
              <span className="text-[#C0392B]">Te esperamos.</span>
            </h2>
            <p className="text-gray-500 mt-4 text-base md:text-lg max-w-xl mx-auto">
              Mas de 50 autos disponibles. Lunes a sabado, 9 AM a 6 PM.
            </p>
          </div>
        }
      >
        <img
          src="/images/lot-hero.jpg"
          alt="Lote Options Dealers - Ponce Bypass Km 227, Ponce PR"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
