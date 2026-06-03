import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { itens, total, comprador, endereco, frete } = body;

    // ⚠️ Substitua pelo Access Token real do Mercado Pago quando disponível
    // Acesse: https://www.mercadopago.com.br/developers
    // Vá em: Suas integrações → Credenciais → Access Token
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN || "SEU_ACCESS_TOKEN_AQUI";

    // URL base do projeto — configure no .env.local
    // Exemplo: NEXT_PUBLIC_URL=http://localhost:3001 (desenvolvimento)
    // Exemplo: NEXT_PUBLIC_URL=https://seusite.com.br (produção)
    const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3001";

    const preference = {
      items: itens.map((item: {
        nome: string;
        foto: string;
        preco: number;
        quantidade: number;
        tamanho: string;
        cor: string;
      }) => ({
        title: `${item.nome} (${item.tamanho} - ${item.cor})`,
        picture_url: item.foto,
        unit_price: item.preco,
        quantity: item.quantidade,
        currency_id: "BRL",
      })),

      // Frete como item adicional
      ...(frete && frete.valor > 0 && {
        shipments: {
          cost: frete.valor,
          mode: "not_specified",
        },
      }),

      payer: {
        name: comprador.nome.split(" ")[0],
        surname: comprador.nome.split(" ").slice(1).join(" "),
        email: comprador.email,
        phone: {
          area_code: comprador.telefone.slice(0, 2),
          number: comprador.telefone.slice(2),
        },
        identification: {
          type: "CPF",
          number: comprador.cpf,
        },
        address: {
          zip_code: endereco.cep,
          street_name: endereco.logradouro,
          street_number: endereco.numero,
        },
      },

      // URLs de retorno após pagamento
      back_urls: {
        success: `${baseUrl}/pedido/confirmado`,
        failure: `${baseUrl}/pedido/falha`,
        pending: `${baseUrl}/pedido/pendente`,
      },
      auto_return: "approved",

      // Referência interna do pedido
      external_reference: `DONNA-${Date.now()}`,

      // Validade da preferência: 24 horas
      expires: true,
      expiration_date_to: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),

      statement_descriptor: "DONNA AMORA BOUTIQUE",
    };

    const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(preference),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erro Mercado Pago:", data);
      return NextResponse.json(
        { erro: "Erro ao criar preferência de pagamento.", detalhe: data },
        { status: 500 }
      );
    }

    // Em produção usar: data.init_point
    // Em teste usar: data.sandbox_init_point
    return NextResponse.json({
      init_point: data.sandbox_init_point, // ⚠️ Troque para data.init_point em produção
      id: data.id,
    });

  } catch (error) {
    console.error("Erro interno:", error);
    return NextResponse.json(
      { erro: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}
