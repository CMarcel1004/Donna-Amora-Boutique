'use client';

import { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../app/context/AuthContext';

export default function AuthModal() {
  const { isModalAberto, fecharModal, login, cadastrar } = useAuth();

  const [aba, setAba] = useState<'login' | 'cadastro'>('login');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  // Campos login
  const [emailLogin, setEmailLogin] = useState('');
  const [senhaLogin, setSenhaLogin] = useState('');

  // Campos cadastro
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [emailCad, setEmailCad] = useState('');
  const [senhaCad, setSenhaCad] = useState('');
  const [aceitouTermos, setAceitouTermos] = useState(false);

  if (!isModalAberto) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      await login(emailLogin, senhaLogin);
    } catch {
      setErro('E-mail ou senha inválidos.');
    } finally {
      setCarregando(false);
    }
  };

  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    if (!aceitouTermos) {
      setErro('Aceite os termos para continuar.');
      return;
    }
    if (senhaCad.length < 8) {
      setErro('A senha deve ter pelo menos 8 caracteres.');
      return;
    }
    setCarregando(true);
    try {
      await cadastrar(nome, sobrenome, emailCad, senhaCad);
    } catch {
      setErro('Erro ao criar conta. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  const trocarAba = (novaAba: 'login' | 'cadastro') => {
    setAba(novaAba);
    setErro('');
    setMostrarSenha(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={fecharModal}
      >
        {/* Modal */}
        <div
          className="relative w-full max-w-md bg-[#FDF8F5] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >

          {/* Botão fechar */}
          <button
            onClick={fecharModal}
            className="absolute top-4 right-4 z-10 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header do modal */}
          <div
            className="px-8 pt-8 pb-6 text-center"
            style={{ background: 'linear-gradient(135deg, #5a2d4e 0%, #8b3a62 50%, #c4737a 100%)' }}
          >
            <p className="text-[10px] uppercase tracking-[4px] text-[#f5d8cc] font-light mb-1">
              Donna Amora
            </p>
            <h2 className="font-serif text-2xl text-white font-light tracking-wide">
              Bem-vinda
            </h2>
            <p className="font-serif italic text-[13px] text-[#f5d8cc] mt-1 font-light">
              Sofisticação e Detalhe, Sua Expressão Premium
            </p>
          </div>

          {/* Abas */}
          <div className="flex border-b border-[#E8D5C8]">
            <button
              onClick={() => trocarAba('login')}
              className={`flex-1 py-3.5 text-[11px] uppercase tracking-[2.5px] font-medium transition-colors border-b-2 -mb-px outline-none ${aba === 'login'
                ? 'text-[#7a2d50] border-[#7a2d50]'
                : 'text-[#B89FA0] border-transparent hover:text-[#7a2d50]'
                }`}
            >Entrar

            </button>
            <button
              onClick={() => trocarAba('cadastro')}
              className={`flex-1 py-3.5 text-[11px] uppercase tracking-[2.5px] font-medium transition-colors border-b-2 -mb-px outline-none ${aba === 'cadastro'
                ? 'text-[#7a2d50] border-[#7a2d50]'
                : 'text-[#B89FA0] border-transparent hover:text-[#7a2d50]'
                }`}
            >Criar Conta

            </button>
          </div>

          {/* Corpo */}
          <div className="px-8 py-7">

            {/* Ornamento */}
            <div className="flex justify-center mb-6">
              <img
                src="/logoDA.jpeg"
                alt="Donna Amora"
                className="w-16 h-16 object-contain rounded-sm"
              />
            </div>

            {/* Erro */}
            {erro && (
              <p className="text-[12px] text-[#993556] bg-[#FBEAF0] border border-[#F4C0D1] px-3 py-2 mb-4 text-center">
                {erro}
              </p>
            )}

            {/* FORMULÁRIO LOGIN */}
            {aba === 'login' && (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[2px] text-[#9A7A80] mb-1.5">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={emailLogin}
                    onChange={(e) => setEmailLogin(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full border border-[#DCC8C0] px-3.5 py-2.5 text-[14px] text-[#3a2030] placeholder-[#C4A8A8] focus:outline-none focus:border-[#8b3a62] bg-white font-light transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[2px] text-[#9A7A80] mb-1.5">
                    Senha
                  </label>
                  <div className="relative">
                    <input
                      type={mostrarSenha ? 'text' : 'password'}
                      required
                      value={senhaLogin}
                      onChange={(e) => setSenhaLogin(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-[#DCC8C0] px-3.5 py-2.5 pr-10 text-[14px] text-[#3a2030] placeholder-[#C4A8A8] focus:outline-none focus:border-[#8b3a62] bg-white font-light transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setMostrarSenha(!mostrarSenha)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B89FA0] hover:text-[#7a2d50] transition-colors"
                    >
                      {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[#7a2d50] w-3.5 h-3.5" />
                    <span className="text-[12px] text-[#9A7A80]">Lembrar-me</span>
                  </label>
                  <button type="button" className="text-[12px] text-[#8b3a62] hover:underline">
                    Esqueci a senha
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={carregando}
                  className="w-full bg-[#7a2d50] text-white text-[11px] uppercase tracking-[3px] py-3.5 font-medium hover:bg-[#5a2038] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {carregando ? 'Entrando...' : 'Entrar'}
                </button>

                <p className="text-center text-[12px] text-[#B89FA0]">
                  Não tem conta?{' '}
                  <button
                    type="button"
                    onClick={() => trocarAba('cadastro')}
                    className="text-[#8b3a62] hover:underline"
                  >
                    Cadastre-se
                  </button>
                </p>
              </form>
            )}

            {/* FORMULÁRIO CADASTRO */}
            {aba === 'cadastro' && (
              <form onSubmit={handleCadastro} className="space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[2px] text-[#9A7A80] mb-1.5">
                      Nome
                    </label>
                    <input
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ana"
                      className="w-full border border-[#DCC8C0] px-3.5 py-2.5 text-[14px] text-[#3a2030] placeholder-[#C4A8A8] focus:outline-none focus:border-[#8b3a62] bg-white font-light transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[2px] text-[#9A7A80] mb-1.5">
                      Sobrenome
                    </label>
                    <input
                      type="text"
                      required
                      value={sobrenome}
                      onChange={(e) => setSobrenome(e.target.value)}
                      placeholder="Silva"
                      className="w-full border border-[#DCC8C0] px-3.5 py-2.5 text-[14px] text-[#3a2030] placeholder-[#C4A8A8] focus:outline-none focus:border-[#8b3a62] bg-white font-light transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[2px] text-[#9A7A80] mb-1.5">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={emailCad}
                    onChange={(e) => setEmailCad(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full border border-[#DCC8C0] px-3.5 py-2.5 text-[14px] text-[#3a2030] placeholder-[#C4A8A8] focus:outline-none focus:border-[#8b3a62] bg-white font-light transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[2px] text-[#9A7A80] mb-1.5">
                    Senha
                  </label>
                  <div className="relative">
                    <input
                      type={mostrarSenha ? 'text' : 'password'}
                      required
                      value={senhaCad}
                      onChange={(e) => setSenhaCad(e.target.value)}
                      placeholder="Mínimo 8 caracteres"
                      className="w-full border border-[#DCC8C0] px-3.5 py-2.5 pr-10 text-[14px] text-[#3a2030] placeholder-[#C4A8A8] focus:outline-none focus:border-[#8b3a62] bg-white font-light transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setMostrarSenha(!mostrarSenha)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B89FA0] hover:text-[#7a2d50] transition-colors"
                    >
                      {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={aceitouTermos}
                    onChange={(e) => setAceitouTermos(e.target.checked)}
                    className="accent-[#7a2d50] w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-[12px] text-[#9A7A80] leading-relaxed">
                    Aceito os{' '}
                    <button type="button" className="text-[#8b3a62] hover:underline">
                      termos e condições
                    </button>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={carregando}
                  className="w-full bg-[#7a2d50] text-white text-[11px] uppercase tracking-[3px] py-3.5 font-medium hover:bg-[#5a2038] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {carregando ? 'Criando conta...' : 'Criar Conta'}
                </button>

                <p className="text-center text-[12px] text-[#B89FA0]">
                  Já tem conta?{' '}
                  <button
                    type="button"
                    onClick={() => trocarAba('login')}
                    className="text-[#8b3a62] hover:underline"
                  >
                    Entrar
                  </button>
                </p>
              </form>
            )}

          </div>
        </div>
      </div>
    </>
  );
}
