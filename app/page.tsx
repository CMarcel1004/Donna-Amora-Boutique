'use client';

import Hero from "../components/Hero";
import Link from "next/link";
import { Heart } from "lucide-react";

const colecoes = [
  {
    href: "/colecoes",
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
    alt: "Vestidos & Conjuntos",
    label: "Vestidos & Conjuntos",
  },
  {
    href: "/acessorios",
    src: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=600&auto=format&fit=crop",
    alt: "Acessórios Finos",
    label: "Acessórios Finos",
  },
  {
    href: "/colecoes",
    src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop",
    alt: "Ver Novidades",
    label: "Ver Novidades",
  },
];

const produtos = [
  {
    src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop",
    nome: "Vestido Midi Alfaiataria Amora",
    preco: "R$ 389,90",
  },
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop",
    nome: "Conjunto Linen Soft Glow",
    preco: "R$ 452,00",
  },
  {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
    nome: "Blazer Clean Cut Premium",
    preco: "R$ 298,90",
  },
  {
    src: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=600&auto=format&fit=crop",
    nome: "Macacão Utilitário Elegance",
    preco: "R$ 510,00",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FBF9F6] flex flex-col overflow-x-hidden">

      <Hero />

      {/* Explore as Coleções */}
      <section className="w-full px-4 md:px-8 py-16 bg-[#FBF9F6]">
        <h2 className="text-center font-serif text-3xl md:text-4xl text-[#4A3B32] mb-10 font-light">
          Explore as Coleções
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {colecoes.map((col) => (
            <Link key={col.label} href={col.href} className="relative overflow-hidden group block" style={{ height: '380px' }}>
              <img
                src={col.src}
                alt={col.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-white text-[#4A3B32] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3 shadow-md">
                  {col.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Os Mais Desejados */}
      <section className="w-full px-4 md:px-8 py-16 bg-[#FBF9F6]">
        <div className="text-center mb-10">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9C8778] mb-2">Selected Pieces</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#4A3B32] font-light">Os Mais Desejados</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {produtos.map((p) => (
            <div key={p.nome} className="group cursor-pointer">
              <div className="relative overflow-hidden" style={{ height: '360px' }}>
                <img
                  src={p.src}
                  alt={p.nome}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow hover:scale-110 transition-transform">
                  <Heart className="w-4 h-4 text-[#4A3B32]" strokeWidth={1.5} />
                </button>
              </div>
              <div className="mt-3 px-1">
                <p className="text-[13px] text-[#4A3B32] font-light">{p.nome}</p>
                <p className="text-[13px] text-[#4A3B32] font-medium mt-1">{p.preco}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Barra de Diferenciais */}
      <section className="bg-white border-t border-[#EAE5DD] py-8 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-[#4A3B32]">
          <div className="flex flex-col items-center py-2">
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Frete Premium</span>
            <span className="text-[11px] text-gray-400 font-light mt-1">Envio personalizado para todo o país</span>
          </div>
          <div className="flex flex-col items-center py-2 border-y md:border-y-0 md:border-x border-[#EAE5DD]">
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Parcelamento sutil</span>
            <span className="text-[11px] text-gray-400 font-light mt-1">Até 6x sem juros no cartão</span>
          </div>
          <div className="flex flex-col items-center py-2">
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Compra Segura</span>
            <span className="text-[11px] text-gray-400 font-light mt-1">Ambiente 100% criptografado</span>
          </div>
        </div>
      </section>

    </div>
  );
}