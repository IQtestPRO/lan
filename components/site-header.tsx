import Image from "next/image";
import Link from "next/link";

import { CartButton } from "@/components/cart-ui";
import { brand, createWhatsAppLink } from "@/lib/site-content";

type SiteHeaderProps = {
  compact?: boolean;
};

export function SiteHeader({ compact = false }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand-lockup" href="/">
          <Image
            src="/images/branding/logo-landerlan.jpeg"
            alt="Landerlan"
            width={48}
            height={48}
            priority
          />
          <div>
            <strong>{brand.name}</strong>
            <span>{brand.line}</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Navegação principal">
          <Link href="/#produtos">Produtos</Link>
          <Link href="/#processos">Processos</Link>
          <Link href="/certificacao">Certificação</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>

        <div className="site-header__actions">
          <CartButton />
          <a
            className={`button button--ghost ${compact ? "button--compact" : ""}`}
            href={createWhatsAppLink("Olá! Gostaria de falar com um especialista sobre a linha Gold Premium.")}
            target="_blank"
            rel="noreferrer"
          >
            Fale com um especialista
          </a>
        </div>
      </div>
    </header>
  );
}
