import Image from "next/image";

import { HeroCarousel } from "@/components/hero-carousel";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/products";
import {
  brandValues,
  certificationData,
  createWhatsAppLink,
  faqEntries,
  heroMetrics,
  heroSlides,
  processVideos,
  whyHighlights,
} from "@/lib/site-content";

export function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader />

      <main id="conteudo">
        <section className="hero section">
          <div className="hero__copy">
            <span className="eyebrow">Gold Premium Series</span>
            <h1>Nova versão da landing com mais sofisticação, clareza e velocidade.</h1>
            <p>
              A experiência foi reconstruída a partir do deploy atual, com estrutura tipada,
              ativos locais e uma jornada visual mais forte para produtos, prova de qualidade e
              conversão.
            </p>

            <div className="button-row">
              <a className="button" href="#produtos">
                Explorar produtos
              </a>
              <a
                className="button button--ghost"
                href={createWhatsAppLink("Olá! Gostaria de atendimento para a linha Gold Premium.")}
                target="_blank"
                rel="noreferrer"
              >
                Atendimento oficial
              </a>
            </div>

            <div className="metric-grid">
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="metric-card">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <HeroCarousel slides={heroSlides} />
        </section>

        <section className="section" id="produtos">
          <div className="section-heading">
            <span className="eyebrow">Catálogo principal</span>
            <h2>Nossos produtos em uma grade mais clara e orientada à decisão.</h2>
            <p>
              Os cards foram reorganizados para destacar linha, preço, confiança visual e acesso
              rápido à ficha completa de cada produto.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="section" id="processos">
          <div className="section-heading">
            <span className="eyebrow">Audiovisual</span>
            <h2>Processos e bastidores apresentados como prova de qualidade.</h2>
            <p>
              O conteúdo audiovisual continua na jornada, agora com cards maiores, leitura mais
              direta e acesso imediato aos vídeos.
            </p>
          </div>

          <div className="video-grid">
            {processVideos.map((video) => (
              <a
                key={video.title}
                className="video-card"
                href={video.embedUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="video-card__thumb">
                  <img src={video.thumbnailUrl} alt={video.title} loading="lazy" />
                  <span>Assistir</span>
                </div>
                <div className="video-card__body">
                  <strong>{video.title}</strong>
                  <p>{video.summary}</p>
                  <small>{video.handle}</small>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">Pilares da marca</span>
            <h2>Qualidade, autenticidade e tecnologia em um bloco editorial mais forte.</h2>
            <p>
              Em vez de repetir informação, a nova composição reforça os pilares principais em um
              layout mais editorial e respirado.
            </p>
          </div>

          <div className="value-grid">
            {brandValues.map((value) => (
              <article key={value.title} className="value-card">
                <span>{value.title}</span>
                <p>{value.description}</p>
              </article>
            ))}
          </div>

          <div className="story-panel">
            <div className="story-panel__image">
              <Image
                src="/images/story/facility.png"
                alt="Fachada Landerlan Farmacêutica"
                fill
                sizes="(max-width: 960px) 100vw, 40vw"
              />
            </div>

            <div className="story-panel__content">
              <span className="eyebrow">Porque Landerlan</span>
              <h2>Uma narrativa mais consistente entre certificação, eficácia e trajetória.</h2>
              <div className="story-list">
                {whyHighlights.map((item) => (
                  <article key={item.title}>
                    <strong>{item.title}</strong>
                    {"subtitle" in item ? <small>{item.subtitle}</small> : null}
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="certificacao">
          <div className="feature-banner">
            <div>
              <span className="eyebrow">Certificação</span>
              <h2>{certificationData.title}</h2>
              <p>{certificationData.description}</p>

              <div className="fact-grid">
                {certificationData.facts.map((fact) => (
                  <div key={fact.label} className="fact-card">
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>

              <a className="button" href="/certificacao">
                Ver página de certificação
              </a>
            </div>

            <div className="feature-banner__image">
              <Image
                src={certificationData.image}
                alt="Certificado GMP"
                fill
                sizes="(max-width: 960px) 100vw, 34vw"
              />
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="section-heading">
            <span className="eyebrow">Perguntas frequentes</span>
            <h2>Respostas mais fáceis de escanear e mais próximas do CTA principal.</h2>
            <p>
              A seção foi simplificada com foco em leitura rápida, abertura sem dependência de
              bibliotecas extras e acesso direto ao atendimento.
            </p>
          </div>

          <div className="faq-list">
            {faqEntries.map((item) => (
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

