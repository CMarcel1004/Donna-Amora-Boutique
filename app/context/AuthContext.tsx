'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabaseClient';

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

  // Recupera sessão ativa ao carregar a página
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const meta = session.user.user_metadata;
        setUsuario({
          nome: meta?.nome ?? '',
          sobrenome: meta?.sobrenome ?? '',
          email: session.user.email ?? '',
        });
      }
    });

    // Escuta mudanças de sessão (login/logout em outras abas)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const meta = session.user.user_metadata;
        setUsuario({
          nome: meta?.nome ?? '',
          sobrenome: meta?.sobrenome ?? '',
          email: session.user.email ?? '',
        });
      } else {
        setUsuario(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const abrirModal = () => setIsModalAberto(true);
  const fecharModal = () => setIsModalAberto(false);

  const login = async (email: string, senha: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });

    if (error) {
      if (error.message.includes('Invalid login credentials')) {
        throw new Error('E-mail ou senha incorretos.');
      }
      if (error.message.includes('Email not confirmed')) {
        throw new Error('Confirme seu e-mail antes de entrar.');
      }
      throw new Error('Erro ao entrar. Tente novamente.');
    }

    if (data.user) {
      const meta = data.user.user_metadata;
      setUsuario({
        nome: meta?.nome ?? '',
        sobrenome: meta?.sobrenome ?? '',
        email: data.user.email ?? '',
      });
      fecharModal();
    }
  };

  const cadastrar = async (nome: string, sobrenome: string, email: string, senha: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
      options: {
        data: { nome, sobrenome },
      },
    });

    if (error) {
      if (error.message.includes('User already registered')) {
        throw new Error('Este e-mail já está cadastrado.');
      }
      throw new Error('Erro ao criar conta. Tente novamente.');
    }

    if (data.user) {
      setUsuario({ nome, sobrenome, email });
      fecharModal();
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUsuario(null);
  };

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
