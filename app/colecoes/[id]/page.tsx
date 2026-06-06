'use client';

import { use, useState } from "react";
import Link from "next/link";
import { Heart, ChevronDown, ChevronUp, ShoppingBag, Check } from "lucide-react";
import { useCarrinho } from '../../context/CarrinhoContext';
import { produtos } from '../../data/produtos';

const tamanhos = ["P", "M", "G", "GG"];
const relacionados = (id: number) => produtos.filter(p => p.id !== id).slice(0, 4);

const coresNomes: Record<string, string> = {
  "#4A3B32": "Marrom",
  "#D4B8A8": "Nude",
  "#7c3aed": "Lilás",
  "#1a1a1a": "Preto",
  "#E8D5C0": "Bege",
  "#F5F0FF": "Off-white",
  "#D4C9BE": "Areia",
  "#ffffff": "Branco",
};

export default function ProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const produto = produtos.find(p => p.id === Number(id)) || produtos[0];

  const { adicionarItem } = useCarrinho();

  const [fotoAtiva, setFotoAtiva] = useState(0);
  const [corSelecionada, setCorSelecionada] = useState(0);
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState<string | null>(null);
  const [favorito, setFavorito] = useState(false);
  const [adicionado, setAdicionado] = useState(false);
  const [acordeaoAberto, setAcordeaoAberto] = useState<string | null>(null);

  const precoParcelado = (produto.preco / 6).toFixed(2).replace('.', ',');
  const precoFormatado = produto.preco.toFixed(2).replace('.', ',');

  const handleComprar = () => {
    if (!tamanhoSelecionado) return;
    adicionarItem({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      foto: produto.fotos[0],
      tamanho: tamanhoSelecionado,
      cor: coresNomes[produto.cores[corSelecionada]] || produto.cores[corSelecionada],
    });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  };

  const toggleAcordeao = (key: string) => {
    setAcordeaoAberto(prev => prev === key ? null : key);
  };

  const acordeoes = [
    { key: "descricao", titulo: "Descrição", conteudo: produto.descricao },
    { key: "composicao", titulo: "Composição e Material", conteudo: produto.composicao },
    { key: "cuidados", titulo: "Cuidados com a Peça", conteudo: produto.cuidados },
    { key: "envio", titulo: "Meios de Envio", conteudo: "Enviamos para todo o Brasil via Correios (PAC e SEDEX) e transportadoras parceiras. O prazo de entrega varia de acordo com a região. Frete grátis para compras acima de R$ 599,00." },
    { key: "pagamento", titulo: "Meios de Pagamento", conteudo: "Aceitamos cartões de crédito (até 6x sem juros), débito, Pix e boleto bancário. Pagamentos via Pix têm 5% de desconto." },
  ];

  return (
    <main className="min-h-screen bg-[#FBF9F6]">

      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <nav className="text-[10px] uppercase tracking-[0.25em] text-gray-400 flex items-center gap-2">
          <Link href="/" className="hover:text-[#7c3aed] transition-colors">Início</Link>
          <span>/</span>
          <Link href="/colecoes" className="hover:text-[#7c3aed] transition-colors">Coleções</Link>
          <span>/</span>
          <span className="text-[#4A3B32]">{produto.nome}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">

        <div className="flex flex-col-reverse md:flex-row gap-3 lg:w-[60%]">
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
            {produto.fotos.map((foto, i) => (
              <button
                key={i}
                onClick={() => setFotoAtiva(i)}
                className={`flex-shrink-0 w-16 h-20 md:w-20 md:h-24 overflow-hidden border-2 transition-all duration-200 ${
                  fotoAtiva === i ? "border-[#4A3B32]" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={foto} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <div className="flex-1 relative overflow-hidden bg-white" style={{ aspectRatio: '3/4' }}>
            <img
              key={fotoAtiva}
              src={produto.fotos[fotoAtiva]}
              alt={produto.nome}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <button
              onClick={() => setFavorito(!favorito)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform z-10"
            >
              <Heart
                className="w-5 h-5"
                strokeWidth={1.5}
                fill={favorito ? "#7c3aed" : "none"}
                stroke={favorito ? "#7c3aed" : "#4A3B32"}
              />
            </button>
          </div>
        </div>

        <div className="lg:w-[40%] flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#9C8778] mb-2">{produto.categoria}</span>
          <h1 className="font-serif text-2xl md:text-3xl text-[#4A3B32] font-light leading-snug mb-4">{produto.nome}</h1>

          <div className="mb-6">
            <p className="text-2xl font-medium text-[#4A3B32]">R$ {precoFormatado}</p>
            <p className="text-[12px] text-gray-400 font-light mt-1">ou 6x de R$ {precoParcelado} sem juros</p>
            <p className="text-[11px] text-[#7c3aed] font-medium mt-1">5% de desconto no Pix</p>
          </div>

          <div className="w-full h-px bg-[#EAE5DD] mb-6" />

          <div className="mb-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium mb-3">Cor</p>
            <div className="flex items-center gap-2">
              {produto.cores.map((cor, i) => (
                <button
                  key={i}
                  onClick={() => setCorSelecionada(i)}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                    corSelecionada === i ? "border-[#4A3B32] scale-110" : "border-[#D4C9BE] hover:border-[#4A3B32]"
                  }`}
                  style={{
                    backgroundColor: cor,
                    boxShadow: cor === '#ffffff' || cor === '#F5F0FF' ? 'inset 0 0 0 1px #D4C9BE' : 'none'
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium">Tamanho</p>
              <button className="text-[10px] uppercase tracking-[0.15em] text-[#9C8778] underline hover:text-[#7c3aed] transition-colors">
                Guia de tamanhos
              </button>
            </div>
            <div className="flex gap-2">
              {tamanhos.map(t => (
                <button
                  key={t}
                  onClick={() => setTamanhoSelecionado(t)}
                  className={`w-12 h-12 text-xs border transition-all duration-200 font-medium ${
                    tamanhoSelecionado === t
                      ? "bg-[#4A3B32] text-white border-[#4A3B32]"
                      : "border-[#D4C9BE] text-[#4A3B32] hover:border-[#4A3B32]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {!tamanhoSelecionado && (
              <p className="text-[10px] text-[#9C8778] mt-2">Selecione um tamanho para continuar</p>
            )}
          </div>

          <button
            onClick={handleComprar}
            disabled={!tamanhoSelecionado}
            className={`w-full py-4 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300 ${
              adicionado
                ? "bg-green-600 text-white"
                : tamanhoSelecionado
                ? "bg-[#4A3B32] text-white hover:bg-[#7c3aed]"
                : "bg-[#D4C9BE] text-white cursor-not-allowed"
            }`}
          >
            {adicionado ? (
              <><Check className="w-4 h-4" /> Adicionado ao carrinho</>
            ) : (
              <><ShoppingBag className="w-4 h-4" /> Adicionar ao Carrinho</>
            )}
          </button>

          <div className="w-full h-px bg-[#EAE5DD] mt-8 mb-4" />

          <div className="flex flex-col">
            {acordeoes.map(({ key, titulo, conteudo }) => (
              <div key={key} className="border-b border-[#EAE5DD]">
                <button
                  onClick={() => toggleAcordeao(key)}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#4A3B32] font-medium">{titulo}</span>
                  {acordeaoAberto === key ? <ChevronUp className="w-4 h-4 text-[#9C8778]" /> : <ChevronDown className="w-4 h-4 text-[#9C8778]" />}
                </button>
                {acordeaoAberto === key && (
                  <p className="text-sm text-[#6B5B50] font-light leading-relaxed pb-4">{conteudo}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-[#EAE5DD] mt-8">
        <div className="text-center mb-10">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9C8778] mb-2">Curadoria</p>
          <h2 className="font-serif text-2xl md:text-3xl text-[#4A3B32] font-light">Você Também Pode Gostar</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {relacionados(produto.id).map(p => (
            <Link key={p.id} href={`/colecoes/${p.id}`} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-white" style={{ aspectRatio: '3/4' }}>
                <img src={p.fotos[0]} alt={p.nome} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-3 px-1">
                <span className="text-[10px] uppercase tracking-widest text-[#A49386]">{p.categoria}</span>
                <p className="text-xs md:text-sm font-light text-[#4A3B32] mt-0.5 group-hover:text-[#7c3aed] transition-colors">{p.nome}</p>
                <p className="text-sm font-medium text-[#4A3B32] mt-1">R$ {p.preco.toFixed(2).replace('.', ',')}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}