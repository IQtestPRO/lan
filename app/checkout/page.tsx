import type { Metadata } from "next";
import Link from "next/link";

import { CheckoutSummary } from "@/components/cart-ui";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Resumo do pedido com fechamento consultivo via WhatsApp.",
};

export default function CheckoutPage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader compact />

      <main id="conteudo" className="detail-page detail-page--checkout">
        <section className="section detail-hero">
          <div className="breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span>Checkout</span>
          </div>

          <div className="section-heading section-heading--left">
            <span className="eyebrow">Checkout</span>
            <h1>Resumo visível, confiança clara e handoff direto para o atendimento oficial.</h1>
            <p>
              O checkout mantém o pedido organizado, mostra o total o tempo todo e prepara o
              fechamento consultivo com contexto pronto para o WhatsApp.
            </p>
          </div>

          <CheckoutSummary />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
