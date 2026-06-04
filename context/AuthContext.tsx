'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type Usuario = {
  nome: string;
  sobrenome: string;
  email: string;
};

type AuthContextType = {
  usuario: Usuario | null;
  isModalAberto: boolean;
  abrirModal: () => void;
  fecharModal: () => void;
  login: (email: string, senha: string) => Promise<void>;
  cadastrar: (nome: string, sobrenome: string, email: string, senha: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [isModalAberto, setIsModalAberto] = useState(false);

  const abrirModal = () => setIsModalAberto(true);
  const fecharModal = () => setIsModalAberto(false);

  // Substitua estas funções pela integração com seu backend/auth real
  const login = async (email: string, senha: string) => {
    // Exemplo: const res = await fetch('/api/auth/login', { ... })
    setUsuario({ nome: 'Usuária', sobrenome: '', email });
    fecharModal();
  };

  const cadastrar = async (nome: string, sobrenome: string, email: string, senha: string) => {
    // Exemplo: const res = await fetch('/api/auth/cadastro', { ... })
    setUsuario({ nome, sobrenome, email });
    fecharModal();
  };

  const logout = () => setUsuario(null);

  return (
    <AuthContext.Provider value={{ usuario, isModalAberto, abrirModal, fecharModal, login, cadastrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
