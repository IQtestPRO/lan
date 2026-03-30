import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { certificateStatement, certificationData, createWhatsAppLink } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Certificação GMP",
  description:
    "Página dedicada ao certificado GMP com imagem, escopo e destaques da operação.",
};

export default function CertificationPage() {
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
            <span>Certificação</span>
          </div>

          <div className="detail-grid">
            <div className="detail-copy">
              <span className="eyebrow">Certificação</span>
              <h1>{certificationData.title}</h1>
              <p className="detail-copy__lead">{certificationData.description}</p>
              <p>{certificationData.scope}</p>

              <div className="button-row">
                <a className="button" href="/documents/certificado-gmp.txt" download>
                  Baixar declaração
                </a>
                <a
                  className="button button--ghost"
                  href={createWhatsAppLink("Olá! Gostaria de validar a certificação GMP apresentada no site.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Validar com atendimento
                </a>
              </div>

              <div className="fact-grid fact-grid--stacked">
                {certificationData.facts.map((fact) => (
                  <div key={fact.label} className="fact-card">
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-media">
              <div className="detail-media__frame detail-media__frame--portrait">
                <Image
                  src={certificationData.image}
                  alt="Certificado GMP"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 38vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section detail-copy-block">
          <div className="section-heading section-heading--left">
            <span className="eyebrow">Texto da declaração</span>
            <h2>Versão local do documento para leitura e download.</h2>
          </div>

          <div className="prose-card prose-card--dense">
            {certificateStatement.split("\n\n").map((block) => (
              <p key={block}>{block}</p>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
