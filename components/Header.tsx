'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, User, ShoppingBag, Menu, X, LogOut } from 'lucide-react';
import { useCarrinho } from '../app/context/CarrinhoContext';
import { useAuth } from '../app/context/AuthContext';
import { produtos } from '../app/data/produtos';

// Acessórios para busca
const acessorios = [
  { id: 101, nome: "Colar Dourado Vintage Amora", preco: 189.90, categoria: "Colares", foto: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 102, nome: "Brinco Argola Slim Gold", preco: 97.90, categoria: "Brincos", foto: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 103, nome: "Bolsa Structured Nude", preco: 498.00, categoria: "Bolsas", foto: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 104, nome: "Pulseira Elo Delicado", preco: 129.90, categoria: "Pulseiras", foto: "https://images.unsplash.com/photo-1573408301185-9519a0b4eb7d?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 105, nome: "Cinto Fino Couro Premium", preco: 154.90, categoria: "Cintos", foto: "https://images.unsplash.com/photo-1624623278313-a930126a11c3?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 106, nome: "Anel Cravejado Rose", preco: 112.00, categoria: "Anéis", foto: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 107, nome: "Bolsa Mini Crossbody Caramelo", preco: 379.00, categoria: "Bolsas", foto: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 108, nome: "Colar Pérola Moderna", preco: 214.90, categoria: "Colares", foto: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 109, nome: "Brinco Pedraria Noite", preco: 143.00, categoria: "Brincos", foto: "https://images.unsplash.com/photo-1573408301185-9519a0b4eb7d?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 110, nome: "Pulseira Charm Dourada", preco: 167.90, categoria: "Pulseiras", foto: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 111, nome: "Cinto Largo Trançado", preco: 198.00, categoria: "Cintos", foto: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
  { id: 112, nome: "Anel Minimalista Prata", preco: 89.90, categoria: "Anéis", foto: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop", tipo: "acessorio" },
];

// Unifica todos os itens para busca
const todosProdutos = [
  ...produtos.map(p => ({ id: p.id, nome: p.nome, preco: p.preco, categoria: p.categoria, foto: p.fotos[0], tipo: "colecao" })),
  ...acessorios,
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [termoBusca, setTermoBusca] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const buscaRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { totalItens } = useCarrinho();
  const { usuario, abrirModal, logout } = useAuth();

  // Filtra em todos os produtos + acessórios
  const resultados = termoBusca.trim().length >= 2
    ? todosProdutos.filter(p =>
        p.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
        p.categoria.toLowerCase().includes(termoBusca.toLowerCase())
      )
    : [];

  useEffect(() => {
    if (buscaAberta) inputRef.current?.focus();
  }, [buscaAberta]);

  useEffect(() => {
    const handleClickFora = (e: MouseEvent) => {
      if (buscaRef.current && !buscaRef.current.contains(e.target as Node)) {
        fecharBusca();
      }
    };
    document.addEventListener('mousedown', handleClickFora);
    return () => document.removeEventListener('mousedown', handleClickFora);
  }, []);

  const fecharBusca = () => {
    setBuscaAberta(false);
    setTermoBusca('');
  };

  const irParaProduto = (item: typeof todosProdutos[0]) => {
    fecharBusca();
    if (item.tipo === 'acessorio') {
      router.push('/acessorios');
    } else {
      router.push(`/colecoes/${item.id}`);
    }
  };

  return (
    <header className="w-full bg-white border-b border-[#EAE5DD] z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PARTE SUPERIOR */}
        <div className="flex items-center justify-between py-4">

          {/* Lado Esquerdo: Logo + Busca */}
          <div className="flex items-center gap-4">

            {/* Menu mobile */}
            <button
              className="md:hidden text-[#4A3B32]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link href="/">
              <img
                src="/logoDA.jpeg"
                alt="Donna Amora Boutique"
                className="w-20 md:w-24 h-auto object-contain"
              />
            </Link>

            {/* Busca inline — Desktop */}
            <div ref={buscaRef} className="hidden md:block relative">
              {buscaAberta ? (
                <div className="flex items-center gap-2 border-b border-[#4A3B32] pb-1">
                  <Search className="w-4 h-4 text-[#9e8e85]" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={termoBusca}
                    onChange={(e) => setTermoBusca(e.target.value)}
                    placeholder="Buscar produtos..."
                    className="text-sm text-[#4A3B32] placeholder-[#9e8e85] outline-none w-56 bg-transparent"
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') fecharBusca();
                      if (e.key === 'Enter' && resultados.length > 0) irParaProduto(resultados[0]);
                    }}
                  />
                  <button onClick={fecharBusca} className="text-[#4A3B32] hover:text-[#7c3aed] transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setBuscaAberta(true)}
                  className="text-[#4A3B32] hover:text-[#7c3aed] transition-colors"
                  title="Buscar"
                >
                  <Search className="w-5 h-5 stroke-[1.5]" />
                </button>
              )}

              {/* Dropdown de resultados */}
              {buscaAberta && termoBusca.trim().length >= 2 && (
                <div className="absolute top-full left-0 mt-3 w-80 bg-white border border-[#EAE5DD] shadow-lg z-50">
                  {resultados.length > 0 ? (
                    resultados.map(p => (
                      <button
                        key={`${p.tipo}-${p.id}`}
                        onClick={() => irParaProduto(p)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0FF] transition-colors text-left group"
                      >
                        <img
                          src={p.foto}
                          alt={p.nome}
                          className="w-10 h-12 object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[#4A3B32] font-medium truncate group-hover:text-[#7c3aed] transition-colors">
                            {p.nome}
                          </p>
                          <p className="text-[10px] uppercase tracking-wider text-[#9C8778] mt-0.5">
                            {p.categoria}
                            {p.tipo === 'acessorio' && (
                              <span className="ml-1 text-[#7c3aed]">· Acessório</span>
                            )}
                          </p>
                          <p className="text-xs font-medium text-[#4A3B32] mt-1">
                            R$ {p.preco.toFixed(2).replace('.', ',')}
                          </p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-6 text-center">
                      <p className="text-sm text-[#9C8778]">Nenhum produto encontrado</p>
                      <p className="text-[11px] text-[#C4B8B0] mt-1">Tente outro termo</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Lado Direito: Conta e Carrinho */}
          <div className="flex items-center gap-5">
            {usuario ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[2px] text-[#7a2d50] font-medium">
                  Olá, {usuario.nome}
                </span>
                <button onClick={logout} title="Sair" className="text-[#4A3B32] hover:text-[#7c3aed] transition-colors">
                  <LogOut className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
            ) : (
              <button onClick={abrirModal} className="hidden md:block text-[#4A3B32] hover:text-[#7c3aed] transition-colors" title="Entrar / Criar Conta">
                <User className="w-5 h-5 stroke-[1.5]" />
              </button>
            )}

            <Link href="/carrinho" className="text-[#4A3B32] hover:text-[#7c3aed] transition-colors relative">
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <span className="absolute -top-1.5 -right-1.5 bg-[#4A3A32] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {totalItens}
              </span>
            </Link>
          </div>
        </div>

        {/* NAVEGAÇÃO PRINCIPAL (Desktop) */}
        <nav className="hidden md:flex items-center justify-center gap-4 pb-5">
          <Link href="/" className="px-8 py-2 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Início</Link>
          <Link href="/colecoes" className="px-8 py-2 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Coleções</Link>
          <Link href="/acessorios" className="px-8 py-2 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Acessórios</Link>
          <Link href="/contato" className="px-8 py-2 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Contato</Link>
        </nav>

        {/* MENU MOBILE */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-[#EAE5DD] py-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-[#EAE5DD] pb-3">
              <Search className="w-4 h-4 text-[#9e8e85]" />
              <input
                type="text"
                placeholder="Buscar produtos..."
                className="text-sm text-[#4A3B32] placeholder-[#9e8e85] outline-none w-full bg-transparent"
              />
            </div>
            <Link href="/" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Início</Link>
            <Link href="/colecoes" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Coleções</Link>
            <Link href="/acessorios" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Acessórios</Link>
            <Link href="/contato" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            {usuario ? (
              <button onClick={logout} className="text-sm uppercase tracking-widest text-[#7a2d50] px-2 py-1 text-left">
                Sair ({usuario.nome})
              </button>
            ) : (
              <button onClick={() => { abrirModal(); setIsMenuOpen(false); }} className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1 text-left">
                Entrar / Cadastro
              </button>
            )}
          </nav>
        )}

      </div>
    </header>
  );
}