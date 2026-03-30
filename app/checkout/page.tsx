import type { Metadata } from "next";
import Link from "next/link";

import { CheckoutSummary } from "@/components/cart-ui";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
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

      <main id="conteudo" className="detail-page">
        <section className="section detail-hero">
          <div className="breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <span>Checkout</span>
          </div>

          <div className="section-heading section-heading--left">
            <span className="eyebrow">Checkout</span>
            <h1>Resumo do pedido e fechamento consultivo.</h1>
            <p>
              A nova versão mantém o fluxo de carrinho e encaminha a finalização para o
              atendimento oficial com contexto do pedido já pronto.
            </p>
          </div>

          <CheckoutSummary />
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
