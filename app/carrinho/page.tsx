'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, MapPin, Loader2 } from "lucide-react";
import { useCarrinho } from "../../context/CarrinhoContext";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

type OpcaoFrete = {
  tipo: string;
  prazo: string;
  valor: number;
};

export default function Carrinho() {
  const router = useRouter();
  const { itens, removerItem, alterarQuantidade, totalItens, totalPreco } = useCarrinho();
  const { usuario, abrirModal } = useAuth();

  const [cupom, setCupom] = useState("");
  const [cupomAplicado, setCupomAplicado] = useState(false);
  const [cupomErro, setCupomErro] = useState(false);

  const [cep, setCep] = useState("");
  const [cepErro, setCepErro] = useState("");
  const [calculandoFrete, setCalculandoFrete] = useState(false);
  const [opcoesFrete, setOpcoesFrete] = useState<OpcaoFrete[]>([]);
  const [freteSelecionado, setFreteSelecionado] = useState<OpcaoFrete | null>(null);
  const [enderecoEncontrado, setEnderecoEncontrado] = useState("");

  const CUPOM_VALIDO = "AMORA10";
  const desconto = cupomAplicado ? totalPreco * 0.1 : 0;
  const frete = freteSelecionado ? freteSelecionado.valor : 0;
  const total = totalPreco - desconto + frete;

  const aplicarCupom = () => {
    if (cupom.trim().toUpperCase() === CUPOM_VALIDO) {
      setCupomAplicado(true);
      setCupomErro(false);
    } else {
      setCupomErro(true);
      setCupomAplicado(false);
    }
  };

  const calcularFrete = async () => {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) {
      setCepErro("CEP inválido. Digite 8 números.");
      return;
    }

    setCalculandoFrete(true);
    setCepErro("");
    setOpcoesFrete([]);
    setFreteSelecionado(null);

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await res.json();

      if (data.erro) {
        setCepErro("CEP não encontrado. Verifique e tente novamente.");
        setCalculandoFrete(false);
        return;
      }

      setEnderecoEncontrado(`${data.localidade} - ${data.uf}`);

      const fretesPorRegiao: Record<string, OpcaoFrete[]> = {
        SP: [
          { tipo: "PAC", prazo: "3 a 5 dias úteis", valor: totalPreco >= 599 ? 0 : 19.90 },
          { tipo: "Sedex", prazo: "1 a 2 dias úteis", valor: 34.90 },
        ],
        RJ: [
          { tipo: "PAC", prazo: "4 a 6 dias úteis", valor: totalPreco >= 599 ? 0 : 24.90 },
          { tipo: "Sedex", prazo: "2 a 3 dias úteis", valor: 39.90 },
        ],
        MG: [
          { tipo: "PAC", prazo: "4 a 6 dias úteis", valor: totalPreco >= 599 ? 0 : 24.90 },
          { tipo: "Sedex", prazo: "2 a 3 dias úteis", valor: 39.90 },
        ],
        default: [
          { tipo: "PAC", prazo: "8 a 12 dias úteis", valor: totalPreco >= 599 ? 0 : 34.90 },
          { tipo: "Sedex", prazo: "3 a 5 dias úteis", valor: 54.90 },
        ],
      };

      const opcoes = fretesPorRegiao[data.uf] || fretesPorRegiao.default;
      setOpcoesFrete(opcoes);
      setFreteSelecionado(opcoes[0]);
    } catch {
      setCepErro("Erro ao calcular frete. Tente novamente.");
    } finally {
      setCalculandoFrete(false);
    }
  };

  const handleFinalizar = () => {
    if (!freteSelecionado) {
      setCepErro("Calcule o frete antes de finalizar.");
      return;
    }

    // Se não estiver logada, abre o modal e interrompe o fluxo
    if (!usuario) {
      abrirModal();
      return;
    }

    sessionStorage.setItem("frete", JSON.stringify(freteSelecionado));
    sessionStorage.setItem("desconto", JSON.stringify(desconto));
    sessionStorage.setItem("cep", cep);
    router.push("/checkout");
  };

  if (itens.length === 0) {
    return (
      <main className="min-h-screen bg-[#FBF9F6]">
        <div className="max-w-lg mx-auto px-4 py-32 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F5F0FF] flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-7 h-7 text-[#7c3aed]" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-3xl text-[#4A3B32] font-light mb-3">Seu carrinho está vazio</h1>
          <p className="text-sm text-gray-400 font-light mb-8">
            Explore nossas coleções e encontre peças que combinam com você.
          </p>
          <Link
            href="/colecoes"
            className="inline-block bg-[#4A3B32] text-white text-[11px] uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#7c3aed] transition-colors duration-300"
          >
            Ver Coleções
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF9F6]">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <nav className="text-[10px] uppercase tracking-[0.25em] text-gray-400 flex items-center gap-2">
          <Link href="/" className="hover:text-[#7c3aed] transition-colors">Início</Link>
          <span>/</span>
          <span className="text-[#4A3B32]">Carrinho</span>
        </nav>
      </div>

      {/* Título */}
      <section className="max-w-7xl mx-auto px-4 pt-6 pb-10">
        <h1 className="font-serif text-3xl md:text-4xl text-[#4A3B32] font-light">
          Meu Carrinho
          <span className="text-[#9C8778] text-xl ml-3 font-light">({totalItens} {totalItens === 1 ? 'item' : 'itens'})</span>
        </h1>
      </section>

      {/* Layout */}
      <section className="max-w-7xl mx-auto px-4 pb-20 flex flex-col lg:flex-row gap-10">

        {/* Lista de itens */}
        <div className="flex-1 flex flex-col gap-4">
          {itens.map((item, idx) => (
            <div key={`${item.id}-${item.tamanho}-${item.cor}-${idx}`} className="bg-white flex gap-4 p-4 border border-[#EAE5DD]">
              <div className="w-24 h-32 flex-shrink-0 overflow-hidden bg-[#FBF9F6]">
                <img src={item.foto} alt={item.nome} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-light text-[#4A3B32]">{item.nome}</p>
                    <p className="text-[11px] text-[#9C8778] mt-1 uppercase tracking-widest">
                      Tamanho: {item.tamanho} &nbsp;|&nbsp; Cor: {item.cor}
                    </p>
                  </div>
                  <button
                    onClick={() => removerItem(item.id, item.tamanho, item.cor)}
                    className="text-[#C4B5AA] hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-[#EAE5DD]">
                    <button
                      onClick={() => alterarQuantidade(item.id, item.tamanho, item.cor, -1)}
                      className="w-8 h-8 flex items-center justify-center text-[#4A3B32] hover:bg-[#F5F0FF] transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 h-8 flex items-center justify-center text-sm text-[#4A3B32] border-x border-[#EAE5DD]">
                      {item.quantidade}
                    </span>
                    <button
                      onClick={() => alterarQuantidade(item.id, item.tamanho, item.cor, 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#4A3B32] hover:bg-[#F5F0FF] transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-[#4A3B32]">
                    R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <Link
            href="/colecoes"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9C8778] hover:text-[#7c3aed] transition-colors mt-2"
          >
            ← Continuar Comprando
          </Link>
        </div>

        {/* Resumo + Frete + Cupom */}
        <div className="lg:w-96 flex flex-col gap-4">

          {/* Calcular Frete */}
          <div className="bg-white border border-[#EAE5DD] p-6">
            <h3 className="text-[11px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium mb-4 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" /> Calcular Frete
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={cep}
                onChange={e => { setCep(e.target.value); setCepErro(""); }}
                onKeyDown={e => e.key === "Enter" && calcularFrete()}
                placeholder="00000-000"
                maxLength={9}
                className="flex-1 border border-[#EAE5DD] px-3 py-2 text-sm text-[#4A3B32] outline-none focus:border-[#4A3B32] transition-colors placeholder:text-[#C4B5AA] font-light"
              />
              <button
                onClick={calcularFrete}
                disabled={calculandoFrete}
                className="bg-[#4A3B32] text-white text-[10px] uppercase tracking-[0.15em] px-4 hover:bg-[#7c3aed] transition-colors disabled:opacity-60 flex items-center gap-1"
              >
                {calculandoFrete ? <Loader2 className="w-3 h-3 animate-spin" /> : "Calcular"}
              </button>
            </div>

            {cepErro && <p className="text-[11px] text-red-400 mt-2">{cepErro}</p>}

            {enderecoEncontrado && (
              <p className="text-[11px] text-[#9C8778] mt-2">📍 {enderecoEncontrado}</p>
            )}

            {opcoesFrete.length > 0 && (
              <div className="flex flex-col gap-2 mt-4">
                {opcoesFrete.map(opcao => (
                  <label
                    key={opcao.tipo}
                    className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${freteSelecionado?.tipo === opcao.tipo ? "border-[#4A3B32] bg-[#FBF9F6]" : "border-[#EAE5DD] hover:border-[#4A3B32]"}`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="frete"
                        checked={freteSelecionado?.tipo === opcao.tipo}
                        onChange={() => setFreteSelecionado(opcao)}
                        className="accent-[#4A3B32]"
                      />
                      <div>
                        <p className="text-xs font-medium text-[#4A3B32]">{opcao.tipo}</p>
                        <p className="text-[10px] text-[#9C8778]">{opcao.prazo}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium ${opcao.valor === 0 ? "text-green-600" : "text-[#4A3B32]"}`}>
                      {opcao.valor === 0 ? "Grátis" : `R$ ${opcao.valor.toFixed(2).replace('.', ',')}`}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Cupom */}
          <div className="bg-white border border-[#EAE5DD] p-6">
            <h3 className="text-[11px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium mb-4 flex items-center gap-2">
              <Tag className="w-3.5 h-3.5" /> Cupom de Desconto
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={cupom}
                onChange={e => { setCupom(e.target.value); setCupomErro(false); }}
                placeholder="Digite seu cupom"
                className="flex-1 border border-[#EAE5DD] px-3 py-2 text-sm text-[#4A3B32] outline-none focus:border-[#4A3B32] transition-colors placeholder:text-[#C4B5AA] font-light"
              />
              <button
                onClick={aplicarCupom}
                className="bg-[#4A3B32] text-white text-[10px] uppercase tracking-[0.15em] px-4 hover:bg-[#7c3aed] transition-colors"
              >
                Aplicar
              </button>
            </div>
            {cupomAplicado && <p className="text-[11px] text-green-600 mt-2">✓ Cupom aplicado! 10% de desconto.</p>}
            {cupomErro && <p className="text-[11px] text-red-400 mt-2">Cupom inválido. Tente novamente.</p>}
            <p className="text-[10px] text-[#C4B5AA] mt-3">Use o cupom <strong>AMORA10</strong> para 10% off.</p>
          </div>

          {/* Resumo do pedido */}
          <div className="bg-white border border-[#EAE5DD] p-6 flex flex-col gap-4">
            <h2 className="text-[11px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium mb-2">
              Resumo do Pedido
            </h2>
            <div className="flex justify-between text-sm text-[#4A3B32]">
              <span className="font-light">Subtotal</span>
              <span>R$ {totalPreco.toFixed(2).replace('.', ',')}</span>
            </div>
            {cupomAplicado && (
              <div className="flex justify-between text-sm text-green-600">
                <span className="font-light">Desconto (10%)</span>
                <span>- R$ {desconto.toFixed(2).replace('.', ',')}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-[#4A3B32]">
              <span className="font-light">Frete</span>
              <span className={frete === 0 && freteSelecionado ? "text-green-600" : ""}>
                {!freteSelecionado ? "—" : frete === 0 ? "Grátis" : `R$ ${frete.toFixed(2).replace('.', ',')}`}
              </span>
            </div>
            <div className="w-full h-px bg-[#EAE5DD]" />
            <div className="flex justify-between items-center">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium">Total</span>
              <span className="text-xl font-medium text-[#4A3B32]">
                R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <p className="text-[10px] text-[#9C8778]">ou 6x de R$ {(total / 6).toFixed(2).replace('.', ',')} sem juros</p>

            <button
              onClick={handleFinalizar}
              className="w-full bg-[#4A3B32] text-white text-[11px] uppercase tracking-[0.25em] py-4 flex items-center justify-center gap-2 hover:bg-[#7c3aed] transition-colors duration-300 mt-2"
            >
              Finalizar Compra <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mensagens de apoio abaixo do botão */}
            {!freteSelecionado && (
              <p className="text-[10px] text-center text-[#9C8778]">Calcule o frete para continuar</p>
            )}
            {freteSelecionado && !usuario && (
              <p className="text-[10px] text-center text-[#9C8778]">
                Você precisará fazer login para finalizar
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
