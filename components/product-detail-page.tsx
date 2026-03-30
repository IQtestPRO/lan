import Link from "next/link";
import Image from "next/image";

import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatPrice, getRelatedProducts, type Product } from "@/lib/products";
import { createWhatsAppLink } from "@/lib/site-content";

type ProductDetailPageProps = {
  product: Product;
};

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const relatedProducts = getRelatedProducts(product);
  const descriptionParagraphs = product.fullDescription.split("\n\n");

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

          <div className="detail-grid">
            <div className="detail-copy">
              <span className="eyebrow">{product.badge}</span>
              <div className="detail-meta">
                <span>{product.code}</span>
                <span>{product.summaryTag}</span>
                <span>{product.inStock ? "Disponível" : "Consulte disponibilidade"}</span>
              </div>

              <h1>{product.name}</h1>
              <p className="detail-copy__lead">{product.shortDescription}</p>

              <div className="detail-price-row">
                <strong>{formatPrice(product.price)}</strong>
                <span>
                  {product.rating.toFixed(1)} de 5 ({product.reviewCount} avaliações)
                </span>
              </div>

              <div className="button-row">
                <a
                  className="button"
                  href={createWhatsAppLink(`Olá! Quero falar sobre ${product.name}. Pode me ajudar?`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Falar sobre este produto
                </a>
                <Link className="button button--ghost" href="/#produtos">
                  Voltar ao catálogo
                </Link>
              </div>

              <ul className="tag-list">
                {Object.entries(product.specifications)
                  .slice(0, 4)
                  .map(([key, value]) => (
                    <li key={key}>
                      <strong>{key}</strong>
                      <span>{value}</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="detail-media">
              <div className="detail-media__frame">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Ficha técnica</span>
            <h2>Especificações organizadas para leitura rápida.</h2>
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
            <h2>Contexto comercial e técnico em uma composição mais limpa.</h2>
          </div>

          <div className="prose-card">
            {descriptionParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">FAQ do produto</span>
            <h2>Dúvidas mais comuns respondidas sem sair da página.</h2>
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

        <section className="section">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Relacionados</span>
            <h2>Produtos próximos para continuar a navegação.</h2>
          </div>

          <div className="product-grid product-grid--compact">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
