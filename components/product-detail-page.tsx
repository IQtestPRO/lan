import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "@/components/cart-ui";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatPrice, getRelatedProducts, type Product } from "@/lib/products";
import { createWhatsAppLink } from "@/lib/site-content";

type ProductDetailPageProps = {
  product: Product;
};

const segmentBenefits: Record<Product["segment"], Array<{ title: string; description: string }>> = {
  performance: [
    {
      title: "Resposta de performance",
      description:
        "Composição posicionada para protocolos de força, volume e acompanhamento consultivo mais próximo.",
    },
    {
      title: "Leitura técnica rápida",
      description:
        "Código, concentração, via e apresentação aparecem logo no topo para acelerar comparação.",
    },
    {
      title: "Prova comercial",
      description:
        "Preço de referência, avaliação social e disponibilidade ajudam a reduzir fricção antes do contato.",
    },
  ],
  definition: [
    {
      title: "Foco em definição",
      description:
        "A leitura prioriza o contexto de acabamento, densidade e composição mais limpa na tomada de decisão.",
    },
    {
      title: "Comparação objetiva",
      description:
        "Os principais atributos ficam agrupados para comparação rápida com outras opções da linha.",
    },
    {
      title: "Fechamento consultivo",
      description:
        "A jornada termina em atendimento oficial para validar protocolo, disponibilidade e condições finais.",
    },
  ],
  oral: [
    {
      title: "Entrada direta",
      description:
        "A apresentação oral ganha destaque para facilitar a leitura de dosagem, volume total e proposta comercial.",
    },
    {
      title: "Decisão mais curta",
      description:
        "Benefícios, prova social e CTA principal ficam concentrados antes da descrição longa.",
    },
    {
      title: "Resumo confiável",
      description:
        "A especificação técnica continua completa, mas a página prioriza clareza antes de profundidade.",
    },
  ],
  metabolic: [
    {
      title: "Contexto metabólico premium",
      description:
        "A página enfatiza refrigeração, apresentação e frequência de uso logo na primeira dobra.",
    },
    {
      title: "Critérios de segurança",
      description:
        "Armazenamento, via e recomendação profissional aparecem lado a lado com a decisão comercial.",
    },
    {
      title: "Handoff sem ruído",
      description:
        "O contato oficial recebe o pedido com contexto do item e resumo pronto para continuidade.",
    },
  ],
};

function getDecisionFacts(product: Product) {
  return [
    { label: "Linha", value: product.badge },
    { label: "Perfil", value: product.summaryTag },
    { label: "Status", value: product.inStock ? "Disponível para atendimento" : "Consultar estoque" },
  ];
}

function getProofChips(product: Product) {
  return [
    `${product.rating.toFixed(1)} de 5 com ${product.reviewCount} avaliações`,
    product.specifications.concentracao ?? "Especificação confirmada",
    product.specifications.volume ?? "Apresentação oficial",
  ];
}

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const relatedProducts = getRelatedProducts(product);
  const descriptionParagraphs = product.fullDescription.split("\n\n");
  const decisionFacts = getDecisionFacts(product);
  const proofChips = getProofChips(product);
  const whyChooseCards = segmentBenefits[product.segment];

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
            <Link href="/#produtos">Produtos</Link>
            <span>/</span>
            <span>{product.name}</span>
          </div>

          <div className="detail-grid detail-grid--buybox">
            <div className="detail-media">
              <div className="detail-media__frame">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 42vw"
                />
              </div>
            </div>

            <div className="detail-copy detail-buybox">
              <span className="eyebrow">{product.badge}</span>

              <div className="detail-meta">
                <span>{product.code}</span>
                <span>{product.summaryTag}</span>
                <span>{product.inStock ? "Disponível" : "Sob consulta"}</span>
              </div>

              <h1>{product.name}</h1>
              <p className="detail-copy__lead">{product.shortDescription}</p>

              <div className="detail-price-row">
                <strong>{formatPrice(product.price)}</strong>
                <span>
                  {product.rating.toFixed(1)} de 5 ({product.reviewCount} avaliações)
                </span>
              </div>

              <div className="detail-proof-list">
                {proofChips.map((item) => (
                  <span key={item} className="proof-chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="button-row">
                <a
                  className="button"
                  href={createWhatsAppLink(
                    `Olá! Quero solicitar atendimento oficial para ${product.name}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Solicitar atendimento oficial
                </a>
                <AddToCartButton
                  product={product}
                  label="Adicionar ao pedido"
                  variant="ghost"
                />
              </div>

              <ul className="tag-list">
                {decisionFacts.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong>
                    <span>{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Por que escolher</span>
            <h2>Uma página de decisão com benefícios, prova e contexto antes da ficha técnica.</h2>
          </div>

          <div className="benefit-grid">
            {whyChooseCards.map((card) => (
              <article key={card.title} className="benefit-card">
                <span>{card.title}</span>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Ficha técnica</span>
            <h2>Especificações organizadas para leitura rápida e comparação objetiva.</h2>
          </div>

          <div className="spec-grid">
            {Object.entries(product.specifications).map(([key, value]) => (
              <article key={key} className="spec-card">
                <span>{key}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section detail-copy-block">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Descrição completa</span>
            <h2>Profundidade comercial e técnica depois da decisão principal já resolvida.</h2>
          </div>

          <div className="prose-card">
            {descriptionParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Relacionados</span>
            <h2>Produtos próximos para continuar a jornada sem quebrar o contexto.</h2>
          </div>

          <div className="product-grid product-grid--compact">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">FAQ do produto</span>
            <h2>Dúvidas comuns respondidas no final da jornada, sem tirar foco do CTA.</h2>
          </div>

          <div className="faq-list">
            {product.faq.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
