import Image from "next/image";

import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { HeroCarousel } from "@/components/hero-carousel";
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
            <h1>Catálogo premium com prova visível e caminho curto para atendimento oficial.</h1>
            <p>
              A nova fase aprofunda a linguagem preta e dourada, reduz ruído mobile e aproxima a
              decisão de compra da certificação, da autenticidade e do fechamento consultivo.
            </p>

            <div className="button-row">
              <a
                className="button"
                href={createWhatsAppLink(
                  "Olá! Quero solicitar atendimento oficial para a linha Gold Premium."
                )}
                target="_blank"
                rel="noreferrer"
              >
                Solicitar atendimento oficial
              </a>
              <a className="button button--ghost" href="#produtos">
                Explorar produtos
              </a>
            </div>

            <div className="metric-grid">
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="metric-card">
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <HeroCarousel slides={heroSlides} />
        </section>

        <section className="section section--tight">
          <div className="proof-strip" aria-label="Pontos de prova">
            {whyHighlights.map((item) => (
              <article key={item.title} className="proof-card">
                <span>{item.title}</span>
                <strong>{"subtitle" in item ? item.subtitle : "Atendimento consultivo"}</strong>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="produtos">
          <div className="section-heading">
            <span className="eyebrow">Catálogo principal</span>
            <h2>Cards mais estáveis para comparar linha, preço, prova e próximo passo.</h2>
            <p>
              A grade foi reorganizada para manter leitura consistente em desktop e mobile, com
              detalhes claros, CTA primário direto e aprofundamento rápido por produto.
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
            <h2>Processos e bastidores usados como bloco de prova antes da conversão.</h2>
            <p>
              Os vídeos seguem como apoio de autenticidade, agora encaixados em cards maiores e
              mais próximos do restante da narrativa premium.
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
            <h2>Qualidade, autenticidade e tecnologia em uma leitura mais editorial.</h2>
            <p>
              A narrativa foi comprimida em blocos mais fortes para conectar atributo de marca,
              estrutura fabril e contexto de confiança sem repetir argumentos.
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

              <div className="button-row">
                <a className="button" href="/certificacao">
                  Ver página de certificação
                </a>
                <a
                  className="button button--ghost"
                  href={createWhatsAppLink(
                    "Olá! Quero validar a certificação GMP apresentada na landing."
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Validar com atendimento
                </a>
              </div>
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
            <h2>Respostas curtas e próximas do CTA final para reduzir fricção.</h2>
            <p>
              A seção continua simples de escanear, mas agora reforça o handoff consultivo como
              próximo passo natural ao fim da leitura.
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
