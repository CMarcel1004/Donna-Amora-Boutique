'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type ItemCarrinho = {
  id: number;
  nome: string;
  preco: number;
  foto: string;
  tamanho: string;
  cor: string;
  quantidade: number;
};

type CarrinhoContextType = {
  itens: ItemCarrinho[];
  adicionarItem: (item: Omit<ItemCarrinho, 'quantidade'>) => void;
  removerItem: (id: number, tamanho: string, cor: string) => void;
  alterarQuantidade: (id: number, tamanho: string, cor: string, delta: number) => void;
  limparCarrinho: () => void;
  totalItens: number;
  totalPreco: number;
};

const CarrinhoContext = createContext<CarrinhoContextType | null>(null);

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);

  const adicionarItem = (novoItem: Omit<ItemCarrinho, 'quantidade'>) => {
    setItens(prev => {
      const existente = prev.find(
        i => i.id === novoItem.id && i.tamanho === novoItem.tamanho && i.cor === novoItem.cor
      );
      if (existente) {
        return prev.map(i =>
          i.id === novoItem.id && i.tamanho === novoItem.tamanho && i.cor === novoItem.cor
            ? { ...i, quantidade: i.quantidade + 1 }
            : i
        );
      }
      return [...prev, { ...novoItem, quantidade: 1 }];
    });
  };

  const removerItem = (id: number, tamanho: string, cor: string) => {
    setItens(prev => prev.filter(i => !(i.id === id && i.tamanho === tamanho && i.cor === cor)));
  };

  const alterarQuantidade = (id: number, tamanho: string, cor: string, delta: number) => {
    setItens(prev =>
      prev
        .map(i =>
          i.id === id && i.tamanho === tamanho && i.cor === cor
            ? { ...i, quantidade: i.quantidade + delta }
            : i
        )
        .filter(i => i.quantidade > 0)
    );
  };

  const limparCarrinho = () => setItens([]);

  const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0);
  const totalPreco = itens.reduce((acc, i) => acc + i.preco * i.quantidade, 0);

  return (
    <CarrinhoContext.Provider value={{ itens, adicionarItem, removerItem, alterarQuantidade, limparCarrinho, totalItens, totalPreco }}>
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  const ctx = useContext(CarrinhoContext);
  if (!ctx) throw new Error('useCarrinho deve ser usado dentro de CarrinhoProvider');
  return ctx;
}
