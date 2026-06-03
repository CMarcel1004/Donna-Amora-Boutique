import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PedidoFalha() {
  return (
    <main className="min-h-screen bg-[#FBF9F6] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center py-20">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-8 h-8 text-red-400" strokeWidth={1.5} />
        </div>
        <h1 className="font-serif text-3xl text-[#4A3B32] font-light mb-3">
          Pagamento não realizado
        </h1>
        <p className="text-sm text-[#9C8778] font-light mb-8">
          Houve um problema com o seu pagamento. Por favor, tente novamente ou escolha outra forma de pagamento.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/carrinho"
            className="inline-block bg-[#4A3B32] text-white text-[11px] uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#7c3aed] transition-colors duration-300"
          >
            Tentar Novamente
          </Link>
          <Link
            href="/contato"
            className="inline-block border border-[#4A3B32] text-[#4A3B32] text-[11px] uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#F5F0FF] hover:border-[#7c3aed] hover:text-[#7c3aed] transition-colors duration-300"
          >
            Falar Conosco
          </Link>
        </div>
      </div>
    </main>
  );
}
