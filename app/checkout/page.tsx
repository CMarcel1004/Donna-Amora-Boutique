'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { useCarrinho } from '../context/CarrinhoContext';
import { useAuth } from '../context/AuthContext';

type OpcaoFrete = {
  tipo: string;
  prazo: string;
  valor: number;
};

export default function Checkout() {
  const router = useRouter();
  const { itens, totalPreco, limparCarrinho } = useCarrinho();
  const { usuario } = useAuth();

  const [frete, setFrete] = useState<OpcaoFrete | null>(null);
  const [desconto, setDesconto] = useState(0);
  const [cep, setCep] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const [endereco, setEndereco] = useState({
    logradouro: "",
    bairro: "",
    cidade: "",
    uf: "",
  });

  const [form, setForm] = useState({
    nome: "",
    email: "",
    cpf: "",
    telefone: "",
    numero: "",
    complemento: "",
  });

  // Preenche nome e email automaticamente se usuário estiver logado
  useEffect(() => {
    if (usuario) {
      setForm(prev => ({
        ...prev,
        nome: `${usuario.nome} ${usuario.sobrenome}`.trim(),
        email: usuario.email,
      }));
    }
  }, [usuario]);

  useEffect(() => {
    if (itens.length === 0) {
      router.push("/carrinho");
      return;
    }

    const freteStr = sessionStorage.getItem("frete");
    const descontoStr = sessionStorage.getItem("desconto");
    const cepStr = sessionStorage.getItem("cep");

    if (!freteStr) {
      router.push("/carrinho");
      return;
    }

    setFrete(JSON.parse(freteStr));
    setDesconto(descontoStr ? JSON.parse(descontoStr) : 0);

    if (cepStr) {
      const cepLimpo = cepStr.replace(/\D/g, "");
      setCep(cepStr);
      fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(r => r.json())
        .then(data => {
          if (!data.erro) {
            setEndereco({
              logradouro: data.logradouro || "",
              bairro: data.bairro || "",
              cidade: data.localidade || "",
              uf: data.uf || "",
            });
          }
        });
    }
  }, []);

  const total = totalPreco - desconto + (frete?.valor || 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const formatarCPF = (v: string) => {
    return v.replace(/\D/g, "").slice(0, 11)
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatarTelefone = (v: string) => {
    return v.replace(/\D/g, "").slice(0, 11)
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  };

  const validarForm = () => {
    if (!form.nome.trim()) return "Informe seu nome completo.";
    if (!form.email.includes("@")) return "Informe um e-mail válido.";
    if (form.cpf.replace(/\D/g, "").length !== 11) return "Informe um CPF válido.";
    if (form.telefone.replace(/\D/g, "").length < 10) return "Informe um telefone válido.";
    if (!form.numero.trim()) return "Informe o número do endereço.";
    return null;
  };

  const handlePagar = async () => {
    const erroValidacao = validarForm();
    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setCarregando(true);
    setErro("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itens,
          total,
          comprador: {
            nome: form.nome,
            email: form.email,
            cpf: form.cpf.replace(/\D/g, ""),
            telefone: form.telefone.replace(/\D/g, ""),
          },
          endereco: {
            cep: cep.replace(/\D/g, ""),
            logradouro: endereco.logradouro,
            numero: form.numero,
            complemento: form.complemento,
            bairro: endereco.bairro,
            cidade: endereco.cidade,
            uf: endereco.uf,
          },
          frete,
        }),
      });

      const data = await res.json();

      if (data.init_point) {
        limparCarrinho();
        sessionStorage.removeItem("frete");
        sessionStorage.removeItem("desconto");
        sessionStorage.removeItem("cep");
        window.location.href = data.init_point;
      } else {
        setErro("Erro ao gerar pagamento. Tente novamente.");
      }
    } catch {
      setErro("Erro de conexão. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  };

  const inputClass = "w-full border border-[#EAE5DD] px-3 py-2.5 text-sm text-[#4A3B32] outline-none focus:border-[#4A3B32] transition-colors placeholder:text-[#C4B5AA] font-light bg-white";
  const inputReadonlyClass = "w-full border border-[#EAE5DD] px-3 py-2.5 text-sm text-[#9C8778] outline-none font-light bg-[#FBF9F6]";
  const labelClass = "text-[10px] uppercase tracking-[0.2em] text-[#9C8778] mb-1 block";

  return (
    <main className="min-h-screen bg-[#FBF9F6]">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <nav className="text-[10px] uppercase tracking-[0.25em] text-gray-400 flex items-center gap-2">
          <Link href="/" className="hover:text-[#7c3aed] transition-colors">Início</Link>
          <span>/</span>
          <Link href="/carrinho" className="hover:text-[#7c3aed] transition-colors">Carrinho</Link>
          <span>/</span>
          <span className="text-[#4A3B32]">Checkout</span>
        </nav>
      </div>

      {/* Título */}
      <section className="max-w-7xl mx-auto px-4 pt-6 pb-10">
        <h1 className="font-serif text-3xl md:text-4xl text-[#4A3B32] font-light">
          Finalizar Compra
        </h1>
        {usuario && (
          <p className="text-sm text-[#9C8778] font-light mt-2">
            Olá, <span className="text-[#7c3aed] font-medium">{usuario.nome}</span>! Seus dados foram preenchidos automaticamente.
          </p>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-20 flex flex-col lg:flex-row gap-10">

        {/* Formulário */}
        <div className="flex-1 flex flex-col gap-6">

          {/* Dados Pessoais */}
          <div className="bg-white border border-[#EAE5DD] p-6">
            <h2 className="text-[11px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium mb-6">
              Dados Pessoais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={labelClass}>
                  Nome completo *
                  {usuario && <span className="ml-2 text-[#7c3aed] normal-case tracking-normal">preenchido automaticamente</span>}
                </label>
                <input
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  E-mail *
                  {usuario && <span className="ml-2 text-[#7c3aed] normal-case tracking-normal">preenchido automaticamente</span>}
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className={usuario ? inputReadonlyClass : inputClass}
                  readOnly={!!usuario}
                />
              </div>
              <div>
                <label className={labelClass}>Telefone *</label>
                <input
                  name="telefone"
                  value={form.telefone}
                  onChange={e => setForm(prev => ({ ...prev, telefone: formatarTelefone(e.target.value) }))}
                  placeholder="(11) 99999-9999"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>CPF *</label>
                <input
                  name="cpf"
                  value={form.cpf}
                  onChange={e => setForm(prev => ({ ...prev, cpf: formatarCPF(e.target.value) }))}
                  placeholder="000.000.000-00"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Endereço de Entrega */}
          <div className="bg-white border border-[#EAE5DD] p-6">
            <h2 className="text-[11px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium mb-6">
              Endereço de Entrega
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>CEP</label>
                <input value={cep} readOnly className={inputReadonlyClass} />
              </div>
              <div>
                <label className={labelClass}>Cidade / UF</label>
                <input value={`${endereco.cidade}${endereco.uf ? ` - ${endereco.uf}` : ""}`} readOnly className={inputReadonlyClass} />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Logradouro</label>
                <input value={endereco.logradouro} readOnly className={inputReadonlyClass} />
              </div>
              <div>
                <label className={labelClass}>Número *</label>
                <input name="numero" value={form.numero} onChange={handleChange} placeholder="Ex: 123" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Complemento</label>
                <input name="complemento" value={form.complemento} onChange={handleChange} placeholder="Apto, bloco... (opcional)" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Bairro</label>
                <input value={endereco.bairro} readOnly className={inputReadonlyClass} />
              </div>
            </div>
          </div>

          {erro && (
            <div className="bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-500">
              {erro}
            </div>
          )}
        </div>

        {/* Resumo */}
        <div className="lg:w-96">
          <div className="bg-white border border-[#EAE5DD] p-6 flex flex-col gap-4 sticky top-6">
            <h2 className="text-[11px] uppercase tracking-[0.25em] text-[#4A3B32] font-medium mb-2">
              Resumo do Pedido
            </h2>

            <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
              {itens.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <img src={item.foto} alt={item.nome} className="w-12 h-16 object-cover flex-shrink-0 bg-[#FBF9F6]" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-light text-[#4A3B32] truncate">{item.nome}</p>
                    <p className="text-[10px] text-[#9C8778]">{item.tamanho} | {item.cor} | Qtd: {item.quantidade}</p>
                  </div>
                  <p className="text-xs font-medium text-[#4A3B32] flex-shrink-0">
                    R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-[#EAE5DD]" />

            <div className="flex justify-between text-sm text-[#4A3B32]">
              <span className="font-light">Subtotal</span>
              <span>R$ {totalPreco.toFixed(2).replace('.', ',')}</span>
            </div>
            {desconto > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span className="font-light">Desconto</span>
                <span>- R$ {desconto.toFixed(2).replace('.', ',')}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-[#4A3B32]">
              <span className="font-light">Frete ({frete?.tipo})</span>
              <span className={frete?.valor === 0 ? "text-green-600" : ""}>
                {frete?.valor === 0 ? "Grátis" : `R$ ${frete?.valor.toFixed(2).replace('.', ',')}`}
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
              onClick={handlePagar}
              disabled={carregando}
              className="w-full bg-[#4A3B32] text-white text-[11px] uppercase tracking-[0.25em] py-4 flex items-center justify-center gap-2 hover:bg-[#7c3aed] transition-colors duration-300 mt-2 disabled:opacity-60"
            >
              {carregando ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Processando...</>
              ) : (
                <>Ir para Pagamento <ArrowRight className="w-4 h-4" /></>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-[#9C8778] mt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Pagamento seguro via Mercado Pago
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}