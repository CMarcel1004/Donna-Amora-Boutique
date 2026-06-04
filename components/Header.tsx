'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, User, ShoppingBag, Menu, X, LogOut } from 'lucide-react';
import { useCarrinho } from '../context/CarrinhoContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItens } = useCarrinho();
  const { usuario, abrirModal, logout } = useAuth();

  return (
    <header className="w-full bg-white border-b border-[#EAE5DD] z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PARTE SUPERIOR: Logo e Ícones */}
        <div className="flex items-center justify-between py-6">

          {/* Lado Esquerdo: Busca (Desktop) e Menu (Mobile) */}
          <div className="flex-1 flex items-center">
            <button
              className="md:hidden text-[#4A3B32]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <button className="hidden md:block text-[#4A3B32] hover:text-[#7c3aed] transition-colors">
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Centro: Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <img
                src="/logoDA.jpeg"
                alt="Donna Amora Boutique"
                className="w-24 md:w-32 h-auto object-contain"
              />
            </Link>
          </div>

          {/* Lado Direito: Conta e Carrinho */}
          <div className="flex-1 flex items-center justify-end gap-5">

            {/* Ícone de usuário — desktop */}
            {usuario ? (
              // Logada: mostra nome + botão de sair
              <div className="hidden md:flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[2px] text-[#7a2d50] font-medium">
                  Olá, {usuario.nome}
                </span>
                <button
                  onClick={logout}
                  title="Sair"
                  className="text-[#4A3B32] hover:text-[#7c3aed] transition-colors"
                >
                  <LogOut className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
            ) : (
              // Deslogada: abre o modal
              <button
                onClick={abrirModal}
                className="hidden md:block text-[#4A3B32] hover:text-[#7c3aed] transition-colors"
                title="Entrar / Criar Conta"
              >
                <User className="w-5 h-5 stroke-[1.5]" />
              </button>
            )}

            {/* Carrinho */}
            <Link href="/carrinho" className="text-[#4A3B32] hover:text-[#7c3aed] transition-colors relative">
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <span className="absolute -top-1.5 -right-1.5 bg-[#4A3A32] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {totalItens}
              </span>
            </Link>
          </div>
        </div>

        {/* NAVEGAÇÃO PRINCIPAL (Desktop) */}
        <nav className="hidden md:flex items-center justify-center gap-4 pb-8 mt-4">
          <Link href="/" className="px-8 py-2.5 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Início</Link>
          <Link href="/colecoes" className="px-8 py-2.5 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Coleções</Link>
          <Link href="/acessorios" className="px-8 py-2.5 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Acessórios</Link>
          <Link href="/contato" className="px-8 py-2.5 text-[12px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium rounded-full border border-transparent hover:bg-[#F5F0FF] hover:text-[#7c3aed]">Contato</Link>
        </nav>

        {/* MENU MOBILE */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-[#EAE5DD] py-4 flex flex-col gap-4">
            <Link href="/" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Início</Link>
            <Link href="/colecoes" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Coleções</Link>
            <Link href="/acessorios" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Acessórios</Link>
            <Link href="/contato" className="text-sm uppercase tracking-widest text-[#4A3B32] px-2 py-1" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            {/* Conta no mobile */}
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
