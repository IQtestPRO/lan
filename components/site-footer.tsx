import Link from "next/link";

import { brand, createWhatsAppLink, offerConditions, securityPoints } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <span className="eyebrow">Contato oficial</span>
          <h2>Suporte consultivo com foco em clareza e autenticidade.</h2>
          <p>
            O novo projeto prioriza confiança, contexto técnico e caminhos curtos para
            atendimento.
          </p>
        </div>

        <div>
          <h3>Atendimento</h3>
          <ul className="footer-list">
            <li>
              WhatsApp:{" "}
              <a
                href={createWhatsAppLink("Olá! Gostaria de falar com o atendimento oficial da Landerlan.")}
                target="_blank"
                rel="noreferrer"
              >
                {brand.whatsappDisplay}
              </a>
            </li>
            <li>
              Email: <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>Horário: {brand.hours}</li>
          </ul>
        </div>

        <div>
          <h3>Navegação</h3>
          <ul className="footer-list">
            <li>
              <Link href="/">Início</Link>
            </li>
            <li>
              <Link href="/#produtos">Produtos</Link>
            </li>
            <li>
              <Link href="/#processos">Processos</Link>
            </li>
            <li>
              <Link href="/certificacao">Certificação</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-panels">
        <section className="panel">
          <h3>Segurança e confiabilidade</h3>
          <ul className="panel-list">
            {securityPoints.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel panel--accent">
          <h3>Condições da oferta</h3>
          <ul className="panel-list">
            {offerConditions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="site-footer__bar">
        <span>© 2026 {brand.name} Gold Premium Series.</span>
        <a
          href={createWhatsAppLink("Olá! Gostaria de saber mais sobre os produtos Landerlan.")}
          target="_blank"
          rel="noreferrer"
        >
          Fale conosco
        </a>
      </div>
    </footer>
  );
}
