export default function ContatoPage() {
  const canais = [
    { href: "https://wa.me/5511968699811", emoji: "📱", nome: "WhatsApp", handle: "(11) 96869-9811" },
    { href: "https://www.instagram.com/donna_amora_boutique/", emoji: "📸", nome: "Instagram", handle: "@donna_amora_boutique" },
    { href: "https://facebook.com/donnaamoraboutique", emoji: "👍", nome: "Facebook", handle: "/donnaamoraboutique" },
    { href: "https://www.tiktok.com/@donnaamoraboutique", emoji: "🎵", nome: "TikTok", handle: "@donnaamoraboutique" },
    { href: "mailto:contato@donnaamoraboutique.com.br", emoji: "✉️", nome: "E-mail", handle: "contato@donnaamora.com.br" },
  ];

  return (
    <main className="bg-[#FDFBF8] px-4 pt-12 pb-20 flex justify-center">
      <div className="max-w-5xl w-full text-center">
        <p className="text-[11px] font-light tracking-[0.35em] uppercase text-[#9B8E85] mb-3">
          Donna Amora Boutique
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-5xl font-light text-[#4A3B32] leading-tight mb-4">
          Fale <em className="italic text-[#7c3aed]">conosco</em>
        </h1>
        <div className="w-10 h-px bg-[#EAE5DD] mx-auto my-6" />
        <p className="text-sm font-light text-[#9B8E85] tracking-wide leading-loose mb-12">
          Estamos por aqui para te atender com carinho.<br />
          Escolha o canal de sua preferência.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-10">
          {canais.map((canal) => (
            <a
              key={canal.nome}
              href={canal.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-8 bg-white border border-[#EAE5DD] rounded-2xl text-center no-underline transition-all duration-200 hover:-translate-y-1 hover:border-[#4A3B32]"
            >
              <span className="text-4xl">{canal.emoji}</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#9B8E85] font-light">
                {canal.nome}
              </span>
              <span className="text-[11px] text-[#C4B8B0] font-light -mt-1">
                {canal.handle}
              </span>
            </a>
          ))}
        </div>
        <p className="text-xs text-[#C4B8B0] font-light tracking-wide">
          Respondemos com amor e no menor tempo possível. 🤍
        </p>
      </div>
    </main>
  );
}
