'use client';

import { useState } from "react";
import Link from "next/link";
import { Heart, SlidersHorizontal, X } from "lucide-react";

const produtos = [
  { id: 1, nome: "Vestido Midi Alfaiataria Amora", preco: "R$ 389,90", categoria: "Vestidos", foto1: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=500", foto2: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500" },
  { id: 2, nome: "Conjunto Linen Soft Glow", preco: "R$ 452,00", categoria: "Conjuntos", foto1: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500", foto2: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=500" },
  { id: 3, nome: "Blazer Clean Cut Premium", preco: "R$ 298,90", categoria: "Blazers", foto1: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500", foto2: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=500" },
  { id: 4, nome: "Macacão Utilitário Elegance", preco: "R$ 510,00", categoria: "Novidades", foto1: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=500", foto2: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500" },
  { id: 5, nome: "Saia Plissada Aurora", preco: "R$ 219,90", categoria: "Vestidos", foto1: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500", foto2: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=500" },
  { id: 6, nome: "Camisa Oversized Minimal", preco: "R$ 189,90", categoria: "Blazers", foto1: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500", foto2: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=500" },
  { id: 7, nome: "Vestido Slip Serenity", preco: "R$ 329,00", categoria: "Novidades", foto1: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=500", foto2: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500" },
  { id: 8, nome: "Conjunto Cropped Lux", preco: "R$ 374,90", categoria: "Conjuntos", foto1: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=500", foto2: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500" },
];

const categorias = ["Todos", "Vestidos", "Conjuntos", "Blazers", "Novidades"];
const tamanhos = ["P", "M", "G", "GG"];
const ordenacoes = ["Mais Recentes", "Menor Preço", "Maior Preço", "A - Z"];

export default function Colecoes() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [tamanhosSelecionados, setTamanhosSelecionados] = useState<string[]>([]);
  const [ordenacao, setOrdenacao] = useState("Mais Recentes");
  const [filtroMobileAberto, setFiltroMobileAberto] = useState(false);
  const [favoritos, setFavoritos] = useState<number[]>([]);

  const toggleTamanho = (t: string) => {
    setTamanhosSelecionados(prev =>
      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
    );
  };

  const toggleFavorito = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    setFavoritos(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  let produtosFiltrados = produtos.filter(p =>
    categoriaSelecionada === "Todos" || p.categoria === categoriaSelecionada
  );

  if (ordenacao === "Menor Preço") {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) =>
      parseFloat(a.preco.replace("R$ ", "").replace(",", ".")) - parseFloat(b.preco.replace("R$ ", "").replace(",", "."))
    );
  } else if (ordenacao === "Maior Preço") {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) =>
      parseFloat(b.preco.replace("R$ ", "").replace(",", ".")) - parseFloat(a.preco.replace("R$ ", "").replace(",", "."))
    );
  } else if (ordenacao === "A - Z") {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => a.nome.localeCompare(b.nome));
  }

  const FiltroPainel = () => (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium mb-4">Categorias</h3>
        <ul className="flex flex-col gap-2">
          {categorias.map(cat => (
            <li key={cat}>
              <button
                onClick={() => setCategoriaSelecionada(cat)}
                className={`text-sm font-light transition-colors ${categoriaSelecionada === cat ? "text-[#7c3aed] font-medium" : "text-[#4A3B32] hover:text-[#7c3aed]"}`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium mb-4">Tamanho</h3>
        <div className="flex flex-wrap gap-2">
          {tamanhos.map(t => (
            <button
              key={t}
              onClick={() => toggleTamanho(t)}
              className={`w-10 h-10 text-xs border transition-all ${tamanhosSelecionados.includes(t) ? "bg-[#4A3B32] text-white border-[#4A3B32]" : "border-[#D4C9BE] text-[#4A3B32] hover:border-[#4A3B32]"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#FBF9F6]">

      {/* Cabeçalho */}
      <section className="px-4 py-10 md:py-16 max-w-7xl mx-auto text-center">
        <nav className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4">
          <Link href="/" className="hover:text-[#7c3aed]">Início</Link>
          <span className="mx-2">/</span>
          <span className="text-[#4A3B32]">Coleções</span>
        </nav>
        <h1 className="font-serif text-4xl md:text-5xl text-[#4A3B32] font-light mb-3">A Coleção</h1>
        <p className="text-gray-400 text-sm font-light max-w-md mx-auto">
          Peças selecionadas que unem alfaiataria clássica ao design contemporâneo.
        </p>
      </section>

      {/* Barra de ordenação + filtro mobile */}
      <div className="border-t border-b border-[#EAE5DD] bg-white px-4 py-3 flex items-center justify-between max-w-7xl mx-auto">
        <button
          className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] md:hidden"
          onClick={() => setFiltroMobileAberto(true)}
        >
          <SlidersHorizontal className="w-4 h-4" /> Filtros
        </button>
        <p className="text-[11px] text-gray-400 hidden md:block">{produtosFiltrados.length} peças</p>
        <select
          value={ordenacao}
          onChange={e => setOrdenacao(e.target.value)}
          className="text-[11px] uppercase tracking-[0.15em] text-[#4A3B32] bg-transparent border-none outline-none cursor-pointer"
        >
          {ordenacoes.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      {/* Layout principal */}
      <div className="max-w-7xl mx-auto px-4 py-10 flex gap-10">

        {/* Filtros Desktop */}
        <aside className="hidden md:block w-52 flex-shrink-0">
          <FiltroPainel />
        </aside>

        {/* Grade de produtos */}
        <div className="flex-1">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
            {produtosFiltrados.map(produto => (
              <Link key={produto.id} href={`/colecoes/${produto.id}`} className="group cursor-pointer">
                <div className="relative overflow-hidden bg-white" style={{ aspectRatio: '3/4' }}>
                  <button
                    onClick={(e) => toggleFavorito(e, produto.id)}
                    className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 shadow hover:scale-110 transition-transform"
                  >
                    <Heart
                      className="w-4 h-4"
                      strokeWidth={1.5}
                      fill={favoritos.includes(produto.id) ? "#7c3aed" : "none"}
                      stroke={favoritos.includes(produto.id) ? "#7c3aed" : "#4A3B32"}
                    />
                  </button>
                  <img
                    src={produto.foto1}
                    alt={produto.nome}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 opacity-100 group-hover:opacity-0"
                  />
                  <img
                    src={produto.foto2}
                    alt={produto.nome}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-100 group-hover:scale-105 opacity-0 group-hover:opacity-100"
                  />
                </div>
                <div className="mt-3 px-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#A49386]">{produto.categoria}</span>
                  <p className="text-xs md:text-sm font-light text-[#4A3B32] mt-0.5 group-hover:text-[#7c3aed] transition-colors">{produto.nome}</p>
                  <p className="text-sm font-medium text-[#4A3B32] mt-1">{produto.preco}</p>
                </div>
              </Link>
            ))}
          </div>

          {produtosFiltrados.length === 0 && (
            <div className="text-center py-20 text-gray-400 text-sm">Nenhum produto encontrado.</div>
          )}
        </div>
      </div>

      {/* Filtro Mobile - Drawer */}
      {filtroMobileAberto && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFiltroMobileAberto(false)} />
          <div className="relative bg-white w-72 h-full ml-auto p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium">Filtros</h2>
              <button onClick={() => setFiltroMobileAberto(false)}>
                <X className="w-5 h-5 text-[#4A3B32]" />
              </button>
            </div>
            <FiltroPainel />
          </div>
        </div>
      )}
    </main>
  );
}
