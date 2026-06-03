'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="w-full bg-[#FBF9F6] px-2 md:px-4 pt-2 pb-10">
      
      {/* Grid com 4 colunas — o texto fica como camada sobreposta via -mx trick */}
      <div className="relative h-[80vh]">
        
        {/* Grid de imagens ocupando 100% da altura */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-3 h-full">
          <div className="relative overflow-hidden group">
            <Image src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop" alt="Look 1" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="25vw" priority />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div className="relative overflow-hidden group hidden md:block">
            <Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop" alt="Look 2" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="25vw" />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div className="relative overflow-hidden group hidden md:block">
            <Image src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=600&auto=format&fit=crop" alt="Look 3" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="25vw" />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div className="relative overflow-hidden group">
            <Image src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop" alt="Look 4" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="25vw" />
            <div className="absolute inset-0 bg-black/25" />
          </div>
        </div>

        {/* Texto — absolute relativo ao div com h-[80vh], não ao body */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="text-center px-4 pointer-events-auto">
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white tracking-wide leading-tight font-light"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)' }}
            >
              Sofisticação e Detalhe.
            </h1>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif italic text-white tracking-wide mt-2 font-light"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)' }}
            >
              Sua Expressão Premium.
            </h2>
            <div className="mt-8 md:mt-10">
              <Link
                href="/colecoes"
                className="inline-block bg-white text-[#4A3B32] text-xs sm:text-sm uppercase tracking-[0.25em] font-medium px-10 py-4 shadow-md transition-all duration-300 hover:bg-[#4A3B32] hover:text-white"
              >
                Ver Nova Coleção
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}