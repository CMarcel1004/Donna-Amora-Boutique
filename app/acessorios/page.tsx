'use client';

import { useState } from "react";
import Link from "next/link";
import { Heart, SlidersHorizontal, X, ShoppingBag, Check } from "lucide-react";
import { useCarrinho } from '../context/CarrinhoContext';

const acessorios = [
  {
    id: 101,
    nome: "Colar Dourado Vintage Amora",
    preco: 189.90,
    categoria: "Colares",
    foto1: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 102,
    nome: "Brinco Argola Slim Gold",
    preco: 97.90,
    categoria: "Brincos",
    foto1: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1573408301185-9519a0b4eb7d?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 103,
    nome: "Bolsa Structured Nude",
    preco: 498.00,
    categoria: "Bolsas",
    foto1: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 104,
    nome: "Pulseira Elo Delicado",
    preco: 129.90,
    categoria: "Pulseiras",
    foto1: "https://images.unsplash.com/photo-1573408301185-9519a0b4eb7d?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 105,
    nome: "Cinto Fino Couro Premium",
    preco: 154.90,
    categoria: "Cintos",
    foto1: "https://images.unsplash.com/photo-1624623278313-a930126a11c3?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 106,
    nome: "Anel Cravejado Rose",
    preco: 112.00,
    categoria: "Anéis",
    foto1: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 107,
    nome: "Bolsa Mini Crossbody Caramelo",
    preco: 379.00,
    categoria: "Bolsas",
    foto1: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 108,
    nome: "Colar Pérola Moderna",
    preco: 214.90,
    categoria: "Colares",
    foto1: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 109,
    nome: "Brinco Pedraria Noite",
    preco: 143.00,
    categoria: "Brincos",
    foto1: "https://images.unsplash.com/photo-1573408301185-9519a0b4eb7d?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 110,
    nome: "Pulseira Charm Dourada",
    preco: 167.90,
    categoria: "Pulseiras",
    foto1: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1573408301185-9519a0b4eb7d?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 111,
    nome: "Cinto Largo Trançado",
    preco: 198.00,
    categoria: "Cintos",
    foto1: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1624623278313-a930126a11c3?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 112,
    nome: "Anel Minimalista Prata",
    preco: 89.90,
    categoria: "Anéis",
    foto1: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop",
    foto2: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=500&auto=format&fit=crop",
  },
];

type Acessorio = typeof acessorios[0];

const categorias = ["Todos", "Colares", "Brincos", "Bolsas", "Pulseiras", "Cintos", "Anéis"];
const ordenacoes = ["Mais Recentes", "Menor Preço", "Maior Preço", "A - Z"];

export default function Acessorios() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [ordenacao, setOrdenacao] = useState("Mais Recentes");
  const [filtroMobileAberto, setFiltroMobileAberto] = useState(false);
  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [modalProduto, setModalProduto] = useState<Acessorio | null>(null);
  const [adicionado, setAdicionado] = useState(false);

  const { adicionarItem } = useCarrinho();

  const toggleFavorito = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    setFavoritos(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleAdicionar = () => {
    if (!modalProduto) return;
    adicionarItem({
      id: modalProduto.id,
      nome: modalProduto.nome,
      preco: modalProduto.preco,
      foto: modalProduto.foto1,
      tamanho: 'Único',
      cor: 'Único',
    });
    setAdicionado(true);
    setTimeout(() => {
      setAdicionado(false);
    }, 2000);
  };

  let produtosFiltrados = acessorios.filter(p =>
    categoriaSelecionada === "Todos" || p.categoria === categoriaSelecionada
  );

  if (ordenacao === "Menor Preço") {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => a.preco - b.preco);
  } else if (ordenacao === "Maior Preço") {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => b.preco - a.preco);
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
                className={`text-sm font-light transition-colors ${
                  categoriaSelecionada === cat
                    ? "text-[#7c3aed] font-medium"
                    : "text-[#4A3B32] hover:text-[#7c3aed]"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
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
          <span className="text-[#4A3B32]">Acessórios</span>
        </nav>
        <h1 className="font-serif text-4xl md:text-5xl text-[#4A3B32] font-light mb-3">Acessórios Finos</h1>
        <p className="text-gray-400 text-sm font-light max-w-md mx-auto">
          Detalhes que completam o look. Joias, bolsas e cintos selecionados com curadoria especial.
        </p>
      </section>

      {/* Barra de ordenação */}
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
              <div
                key={produto.id}
                className="group cursor-pointer"
                onClick={() => { setModalProduto(produto); setAdicionado(false); }}
              >
                <div className="relative overflow-hidden bg-white" style={{ aspectRatio: '1/1' }}>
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
                  <p className="text-sm font-medium text-[#4A3B32] mt-1">R$ {produto.preco.toFixed(2).replace('.', ',')}</p>
                </div>
              </div>
            ))}
          </div>

          {produtosFiltrados.length === 0 && (
            <div className="text-center py-20 text-gray-400 text-sm">Nenhum acessório encontrado.</div>
          )}
        </div>
      </div>

      {/* Modal do produto */}
      {modalProduto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setModalProduto(null)} />
          <div className="relative bg-white w-full max-w-md shadow-xl z-10">
            <button
              onClick={() => setModalProduto(null)}
              className="absolute top-4 right-4 z-10 text-[#4A3B32] hover:text-[#7c3aed] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full" style={{ aspectRatio: '4/3' }}>
              <img
                src={modalProduto.foto1}
                alt={modalProduto.nome}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <span className="text-[10px] uppercase tracking-widest text-[#A49386]">{modalProduto.categoria}</span>
              <h2 className="font-serif text-xl text-[#4A3B32] font-light mt-1 mb-2">{modalProduto.nome}</h2>

              <div className="mb-4">
                <p className="text-xl font-medium text-[#4A3B32]">
                  R$ {modalProduto.preco.toFixed(2).replace('.', ',')}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">
                  ou 6x de R$ {(modalProduto.preco / 6).toFixed(2).replace('.', ',')} sem juros
                </p>
                <p className="text-[11px] text-[#7c3aed] mt-0.5">5% de desconto no Pix</p>
              </div>

              <button
                onClick={handleAdicionar}
                className={`w-full py-4 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300 ${
                  adicionado
                    ? "bg-green-600 text-white"
                    : "bg-[#4A3B32] text-white hover:bg-[#7c3aed]"
                }`}
              >
                {adicionado ? (
                  <><Check className="w-4 h-4" /> Adicionado ao carrinho</>
                ) : (
                  <><ShoppingBag className="w-4 h-4" /> Adicionar ao Carrinho</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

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