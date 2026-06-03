import Link from "next/link";
import { Clock } from "lucide-react";

export default function PedidoPendente() {
  return (
    <main className="min-h-screen bg-[#FBF9F6] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center py-20">
        <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-6">
          <Clock className="w-8 h-8 text-amber-400" strokeWidth={1.5} />
        </div>
        <h1 className="font-serif text-3xl text-[#4A3B32] font-light mb-3">
          Pagamento Pendente
        </h1>
        <p className="text-sm text-[#9C8778] font-light mb-2">
          Seu pedido foi recebido e está aguardando a confirmação do pagamento.
        </p>
        <p className="text-sm text-[#9C8778] font-light mb-8">
          Assim que confirmado, você receberá um e-mail com os detalhes.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#4A3B32] text-white text-[11px] uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#7c3aed] transition-colors duration-300"
        >
          Voltar ao Início
        </Link>
      </div>
    </main>
  );
}
